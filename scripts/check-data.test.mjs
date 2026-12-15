// Tests for scripts/check-data.mjs:  npm test
//
// Each test copies the site's content/, data/ and archetypes/ into a temporary folder
// (assets/, static/ and layouts/ are linked, not copied), breaks one thing
// in it and checks that the checker names it. The first ones are mistakes
// Hugo builds without a word while dropping content.

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { checkSite } from "./check-data.mjs";

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const schemaFile = path.join(repo, "scripts/schema.yaml");

/** A copy of the site to break. Returns its root. */
function copySite() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "check-data-"));
  for (const folder of ["content", "data", "archetypes"]) fs.cpSync(path.join(repo, folder), path.join(root, folder), { recursive: true });
  for (const folder of ["assets", "static", "layouts"]) fs.symlinkSync(path.join(repo, folder), path.join(root, folder));
  return root;
}

/** Replace text in a file of the copy; the text must be there. `from` may
 * be a regular expression, so a test does not depend on the exact content
 * (which item comes first, what a list holds): its first match is replaced. */
function edit(root, file, from, to) {
  const full = path.join(root, file);
  const source = fs.readFileSync(full, "utf8");
  const found = from instanceof RegExp ? from.test(source) : source.includes(from);
  assert.ok(found, `test setup: ${file} does not contain ${from instanceof RegExp ? from : JSON.stringify(from)}`);
  fs.writeFileSync(full, source.replace(from, to));
}

/** Set a one-line front-matter field of a page in the copy: replace its
 * line, or add it after the title if the page has none. */
function setField(root, file, key, value) {
  const full = path.join(root, file);
  const source = fs.readFileSync(full, "utf8");
  const line = new RegExp(`^${key}:.*$`, "m");
  fs.writeFileSync(full, line.test(source)
    ? source.replace(line, `${key}: ${value}`)
    : source.replace(/^title:.*$/m, (title) => `${title}\n${key}: ${value}`));
}

/** Check a copy broken by change(root); returns its errors. */
function errorsAfter(change) {
  const root = copySite();
  try {
    change(root);
    return checkSite({ root, schemaFile }).errors;
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

/** Exactly one error, and it says all of these (text, or a regular
 * expression where a position in a list may change). */
function assertOneError(errors, ...parts) {
  assert.equal(errors.length, 1, `expected one error, got:\n${errors.join("\n")}`);
  for (const part of parts) {
    const says = part instanceof RegExp ? part.test(errors[0]) : errors[0].includes(part);
    assert.ok(says, `"${errors[0]}" should mention ${part instanceof RegExp ? part : JSON.stringify(part)}`);
  }
}

test("the site as it is passes", () => {
  const { errors } = checkSite({ root: repo, schemaFile });
  assert.deepEqual(errors, []);
});

// ---------- Mistakes Hugo builds without a word ----------

test("a trailing slash on a dataset's project", () => {
  const errors = errorsAfter((root) => edit(root, "content/resources/datasets/aging.md",
    "project: /research/projects/aging", "project: /research/projects/aging/"));
  assertOneError(errors, "content/resources/datasets/aging.md: project", "without the slash");
});

test("a project type that does not fit its folder", () => {
  const partner = errorsAfter((root) => edit(root, "content/partners/projects/cheese3d.md",
    "project_type: partner", "project_type: platform"));
  assertOneError(partner, "content/partners/projects/cheese3d.md: project_type", "should be partner here");
  const research = errorsAfter((root) => edit(root, "content/research/projects/autism.md",
    "project_type: personal", "project_type: partner"));
  assertOneError(research, "content/research/projects/autism.md: project_type", "is none of: =platform | =personal");
});

test("a misspelled key in a block of data/tags.yaml", () => {
  const errors = errorsAfter((root) => edit(root, "data/tags.yaml", /(id: lead-pi[^}\n]*?)\bplural:/, "$1plurals:"));
  assert.ok(errors.some((e) => /^data\/tags\.yaml: lead-role: \[\d+\]\.plurals: is not a field here/.test(e)), errors.join("\n"));
});

test("a featured dataset that is a page in another folder", () => {
  const errors = errorsAfter((root) => edit(root, "content/resources/_index.md",
    /path: \/resources\/datasets\/[a-z0-9-]+/, "path: /resources/tools/one"));
  assertOneError(errors, /content\/resources\/_index\.md: datasets\.featured\[\d+\]\.path/, "should be a page in /resources/datasets/");
});

test("a modality typo in data/dataset_contents.yaml", () => {
  const errors = errorsAfter((root) => edit(root, "data/dataset_contents.yaml",
    /modality: [a-z-]+/, "modality: neuropixel"));
  assertOneError(errors, /data\/dataset_contents\.yaml: \[\d+\]\.modality/, '"neuropixel" is not an id in data/tags.yaml (modality)');
});

test("a misspelled front-matter key", () => {
  const errors = errorsAfter((root) => edit(root, "content/resources/tools/one.md", "tool_category:", "tool_categories:"));
  assert.equal(errors.length, 2, errors.join("\n"));
  assert.ok(errors.some((e) => e.includes("tools/one.md: tool_category: is missing")));
  assert.ok(errors.some((e) => e.includes("tools/one.md: tool_categories: is not a field here")));
});

test("an event with a required field missing", () => {
  const errors = errorsAfter((root) => edit(root, "data/events.yaml", /\n  format: \w+/.exec(fs.readFileSync(path.join(repo, "data/events.yaml"), "utf8"))[0], ""));
  assertOneError(errors, "data/events.yaml: [0].format: is missing");
});

// ---------- References ----------

test("an unknown tag id in front matter", () => {
  const errors = errorsAfter((root) => edit(root, "content/resources/datasets/aging.md", "- behavior", "- behaviour"));
  assertOneError(errors, "aging.md: modality", '"behaviour" is not an id in data/tags.yaml (modality)');
});

test("a DOI that is not in data/papers.json", () => {
  const errors = errorsAfter((root) => edit(root, "content/resources/datasets/brainwide-map.md",
    "- 10.1038/s41586-025-09235-0", "- 10.1038/s41586-025-00000-0"));
  assertOneError(errors, "brainwide-map.md: papers[0]", "is not in data/papers.json");
});

test("a page path that is not a page", () => {
  const errors = errorsAfter((root) => edit(root, "content/research/_index.md",
    /\/research\/projects\/[a-z0-9-]+/, "/research/projects/no-such-page"));
  assertOneError(errors, /research\/_index\.md: projects\.featured\[\d+\]/, "is not a page on this site");
});

test("a picture that is not there", () => {
  const errors = errorsAfter((root) => edit(root, "content/resources/datasets/aging.md",
    "img/datasets/aging.png", "img/datasets/ageing.png"));
  assertOneError(errors, "aging.md: image.src", "no file img/datasets/ageing.png");
});

test("a link to a page that does not exist", () => {
  const errors = errorsAfter((root) => edit(root, "data/site_menu.yaml", /url: \/partners\/[a-z0-9-]+\//, "url: /partners/no-such-page/"));
  assertOneError(errors, /data\/site_menu\.yaml: areas\[\d+\]\.pages\[\d+\]\.url/, "not a page on this site");
});

test("an FAQ question in a group that does not exist", () => {
  const errors = errorsAfter((root) => edit(root, "data/faq.yaml", /group: [a-z0-9-]+/, "group: no-such-group"));
  assertOneError(errors, "data/faq.yaml", "group", '"no-such-group" is not an id in data/tags.yaml (faq-group)');
});

// ---------- Shape ----------

test("an id used twice", () => {
  // The second question takes the first one's id, whatever they are
  const [first, second] = [...fs.readFileSync(path.join(repo, "data/faq.yaml"), "utf8").matchAll(/^- id: ([a-z0-9-]+)$/gm)].map((m) => m[1]);
  const errors = errorsAfter((root) => edit(root, "data/faq.yaml", `- id: ${second}\n`, `- id: ${first}\n`));
  assert.ok(errors.some((e) => e.includes(`id "${first}" is used twice`)), errors.join("\n"));
});

test("a date not written YYYY-MM-DD", () => {
  // The first item's date, whatever it is: new items go at the top
  const first = fs.readFileSync(path.join(repo, "data/news.yaml"), "utf8").match(/^  date: .*$/m)[0];
  const errors = errorsAfter((root) => edit(root, "data/news.yaml", first, "  date: 7 October 2026"));
  assertOneError(errors, "data/news.yaml: [0].date", "YYYY-MM-DD");
});

test("a page with no entry in the schema", () => {
  const errors = errorsAfter((root) => fs.writeFileSync(path.join(root, "content/about/press.md"), "---\ntitle: Press\ndescription: x\n---\n"));
  assertOneError(errors, "content/about/press.md", "has no entry in scripts/schema.yaml");
});

test("a data file with no entry in the schema", () => {
  const errors = errorsAfter((root) => fs.writeFileSync(path.join(root, "data/press.yaml"), "- title: x\n"));
  assertOneError(errors, "data/press.yaml", "has no entry in scripts/schema.yaml");
});

// ---------- Archetypes ----------

test("archetypes: blanks and example values are fine, and they mention every field", () => {
  const { errors, unmentioned } = checkSite({ root: repo, schemaFile });
  assert.ok(!errors.some((e) => e.startsWith("archetypes/")), errors.join("\n"));
  assert.deepEqual(unmentioned, []);
});

test("archetypes: a field left out is listed, Hugo's own fields never", () => {
  const root = copySite();
  try {
    edit(root, "archetypes/tool.md", "\nimage:\n", "\n");
    const { unmentioned } = checkSite({ root, schemaFile });
    assert.deepEqual(unmentioned, ["archetypes/tool.md: image"]);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
});

test("a link to the wrong kind of page", () => {
  const errors = errorsAfter((root) => edit(root, "content/resources/datasets/aging.md",
    "project: /research/projects/aging", "project: /resources/tools/one"));
  assertOneError(errors, "datasets/aging.md: project", "should be a page in /research/projects/, /partners/projects/, /partners/affiliates/");
});

test("a tool in related: (it goes in tools:)", () => {
  const errors = errorsAfter((root) => setField(root, "content/research/projects/ibl-brainwidebench.md",
    "related", "[/resources/tools/iblsorter]"));
  assertOneError(errors, "ibl-brainwidebench.md: related[0]", "should be a page in /research/projects/, /partners/projects/, /partners/affiliates/, /resources/datasets/");
});

test("a tool in tools: that is not a tool", () => {
  const errors = errorsAfter((root) => setField(root, "content/resources/datasets/brainwide-map.md",
    "tools", "[/resources/datasets/behavior]"));
  assertOneError(errors, "datasets/brainwide-map.md: tools[0]", "should be a page in /resources/tools/");
});

test("archetypes: a field the schema does not have", () => {
  const errors = errorsAfter((root) => edit(root, "archetypes/tool.md", "tool_category: []", "tool_categories: []"));
  assertOneError(errors, "archetypes/tool.md: tool_categories: is not a field here");
});

test("archetypes: a value of the wrong kind", () => {
  const errors = errorsAfter((root) => edit(root, "archetypes/dataset.md", "modality: [neuropixels, behavior]", "modality: neuropixels"));
  assertOneError(errors, "archetypes/dataset.md: modality: should be a list");
});

test("archetypes: one the schema does not name", () => {
  const errors = errorsAfter((root) => fs.copyFileSync(path.join(root, "archetypes/tool.md"), path.join(root, "archetypes/widget.md")));
  assertOneError(errors, "archetypes/widget.md", "no page entry in scripts/schema.yaml says archetype: widget");
});

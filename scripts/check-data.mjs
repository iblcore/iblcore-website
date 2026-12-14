// Check the site's data against scripts/schema.yaml: every file in data/
// and the front matter of every page in content/.
//
//     node scripts/check-data.mjs            # errors fail, placeholders are listed
//     node scripts/check-data.mjs --strict   # placeholders fail too (before launch)
//
// It also checks archetypes/ against the same schema, so a new page starts
// from fields the check accepts: each archetype is named by the page entry
// it makes (archetype: in schema.yaml), and may not have a field that entry
// lacks or a value of the wrong kind. Its blanks and example values are
// fine; the fields it leaves out are listed.
//
// Hugo stops on some mistakes itself (an unknown tag id it looks up), but
// not on others: a misspelled key, a missing field, a trailing slash on a
// page path or a tag no template looks up are dropped without a word. This
// finds them before the build. How to read the schema is at its top.

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

const BASE_TYPES = new Set([
  "str", "md", "int", "number", "bool", "any", "date", "url", "link", "page",
  "asset", "icon", "doi", "card", "data", "id",
]);

/** Every file under a folder, as paths relative to it, with / separators. */
function walk(root, folder) {
  const dir = path.join(root, folder);
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile())
    .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"))
    .sort();
}

/** A glob with * (any characters but /) as a regular expression. */
function globToRegExp(glob) {
  return new RegExp(`^${glob.split("*").map((part) => part.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join("[^/]*")}$`);
}

/** The YAML front matter of a content file, or null if it has none. */
function frontMatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\s*(\r?\n|$)/);
  return match ? match[1] : null;
}

/** The site path Hugo gives a content file: content/a/b.md is /a/b, content/a/_index.md is /a. */
function pagePath(file) {
  const rel = file.replace(/^content\//, "").replace(/\.md$/, "");
  if (rel === "_index") return "/";
  return `/${rel.replace(/\/_index$/, "")}`;
}

const absent = (value) => value === undefined || value === null || value === "";
// A required list may not be empty either (tool_category: [], modality: [])
const emptyList = (value) => Array.isArray(value) && value.length === 0;

/** Where a field is: "content/x.md: labs[0].name". */
const at = (where, key) => (where.endsWith(": ") ? `${where}${key}` : `${where}.${key}`);

/**
 * Check a site folder against a schema. Returns { errors, warnings,
 * placeholders, unmentioned }: errors and warnings are strings,
 * placeholders a list of { file, marker, count }, and unmentioned the
 * fields an archetype leaves out ("archetypes/tool.md: image").
 */
export function checkSite({ root, schemaFile }) {
  const errors = [];
  const warnings = [];
  const schema = parse(fs.readFileSync(schemaFile, "utf8"));
  const types = schema.types ?? {};

  // ---------- What exists: pages, files, papers ----------
  const contentFiles = walk(root, "content").filter((f) => f.endsWith(".md"));
  const pages = new Set(contentFiles.map(pagePath));
  const staticFiles = new Set(walk(root, "static").map((f) => f.replace(/^static\//, "")));
  const assetFiles = new Set(walk(root, "assets").map((f) => f.replace(/^assets\//, "")));
  const dataFiles = walk(root, "data").filter((f) => /\.(ya?ml|json)$/.test(f));
  const dataNames = new Set(dataFiles.map((f) => f.replace(/^data\//, "").replace(/\.(ya?ml|json)$/, "")));
  const dois = [];
  const papersFile = path.join(root, "data/papers.json");
  if (fs.existsSync(papersFile)) {
    for (const paper of JSON.parse(fs.readFileSync(papersFile, "utf8"))) {
      for (const version of paper.versions ?? []) if (version.doi) dois.push(version.doi.toLowerCase());
    }
  }
  // As helpers/paper-by-doi: case ignored, and a DOI without eLife's
  // version number finds the versioned one.
  const knownDoi = (doi) => {
    const wanted = String(doi).toLowerCase();
    return dois.some((d) => d === wanted || d.startsWith(`${wanted}.`));
  };

  // ---------- Ids and references, resolved once everything is read ----------
  const ids = new Map();        // name -> Map(id -> where)
  const idSources = new Map();  // name -> where its ids are written
  const refs = [];              // { name, id, where }

  // Archetypes are checked for their shape only: blanks and example
  // values (img/datasets/<name>.png) are expected, so nothing is required
  // and nothing has to exist.
  let archetype = false;
  const unmentioned = new Set();
  const mentioned = new Set();

  const fail = (where, message) => errors.push(`${where.replace(/: $/, "")}: ${message}`);

  /** Merge a mapping's $extends into one { key: type } object. */
  function fields(type, seen = []) {
    if (typeof type === "string") {
      if (!(type in types)) throw new Error(`schema: no type called "${type}"`);
      if (seen.includes(type)) throw new Error(`schema: "${type}" extends itself`);
      return fields(types[type], [...seen, type]);
    }
    const { $extends, ...own } = type;
    const parents = [$extends ?? []].flat().map((parent) => fields(parent, seen));
    return Object.assign({}, ...parents, own);
  }

  function checkObject(value, type, where, file) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      return fail(where, `should be a mapping of fields, not ${JSON.stringify(value)}`);
    }
    const spec = fields(type);
    const known = new Set();
    for (const [rawKey, fieldType] of Object.entries(spec)) {
      const optional = rawKey.endsWith("?");
      const key = optional ? rawKey.slice(0, -1) : rawKey;
      known.add(key);
      if (absent(value[key])) {
        if (archetype) {
          // In a list, a field one item shows is mentioned for them all
          const field = at(where, key).replace(/\[\d+\]/g, "[]");
          (key in value ? mentioned : unmentioned).add(field);
        } else if (!optional) {
          fail(at(where, key), "is missing");
        }
        continue;
      }
      if (!archetype && !optional && emptyList(value[key])) {
        fail(at(where, key), "is empty: it needs at least one");
        continue;
      }
      if (archetype) mentioned.add(at(where, key).replace(/\[\d+\]/g, "[]"));
      check(value[key], fieldType, at(where, key), file);
    }
    for (const key of Object.keys(value)) {
      if (!known.has(key)) {
        fail(at(where, key), `is not a field here (a typo?); expected one of: ${[...known].join(", ")}`);
      }
    }
  }

  function check(value, type, where, file) {
    if (Array.isArray(type)) {
      if (!Array.isArray(value)) return fail(where, `should be a list, not ${JSON.stringify(value)}`);
      value.forEach((item, i) => {
        if (absent(item)) fail(`${where}[${i}]`, "is empty");
        else check(item, type[0], `${where}[${i}]`, file);
      });
      return;
    }
    if (typeof type === "object" && type !== null) return checkObject(value, type, where, file);
    if (typeof type !== "string") throw new Error(`schema: cannot read the type of ${where}`);
    if (type.includes("|") && !type.startsWith("map<")) {
      // A choice of folders (page:/a/ | page:/b/, named types included):
      // the folder the path is in decides, so its own error is the one
      // given ("is not a page", "without the slash"), not "none of".
      const options = expand(type);
      if (options.every((option) => option.startsWith("page:"))) {
        const folder = typeof value === "string" && options.find((option) => value.startsWith(option.slice("page:".length)));
        if (folder) return check(value, folder, where, file);
        return fail(where, `${JSON.stringify(value)} should be a page in ${options.map((option) => option.slice("page:".length)).join(", ")}`);
      }
      const before = errors.length;
      const refsBefore = refs.length;
      for (const option of type.split("|").map((t) => t.trim())) {
        check(value, option, where, file);
        if (errors.length === before) return;
        errors.length = before;
        refs.length = refsBefore;
      }
      return fail(where, `${JSON.stringify(value)} is none of: ${type}`);
    }
    if (type in types) return check(value, types[type], where, file);
    checkBase(value, type, where, file);
  }

  /** A | type as its plain options, named types written out. */
  function expand(type) {
    return type.split("|").map((t) => t.trim())
      .flatMap((t) => (typeof types[t] === "string" ? expand(types[t]) : [t]));
  }

  function checkBase(value, type, where, file) {
    const text = typeof value === "string" ? value : null;
    const map = type.match(/^map<\s*([^,]+?)\s*,\s*(.+?)\s*>$/);
    if (map) {
      if (typeof value !== "object" || value === null || Array.isArray(value)) {
        return fail(where, "should be a mapping");
      }
      const [, keyType, rawValueType] = map;
      const nullable = rawValueType.endsWith("?");
      const valueType = nullable ? rawValueType.slice(0, -1) : rawValueType;
      for (const [key, item] of Object.entries(value)) {
        check(key, keyType, at(where, key), file);
        if (absent(item)) { if (!nullable) fail(at(where, key), "is empty"); }
        else check(item, valueType, at(where, key), file);
      }
      return;
    }
    if (type.startsWith("=")) {   // exactly this value
      if (String(value) !== type.slice(1)) fail(where, `should be ${type.slice(1)} here, not ${JSON.stringify(value)}`);
      return;
    }
    const [kind, arg] = type.includes(":") ? [type.slice(0, type.indexOf(":")), type.slice(type.indexOf(":") + 1)] : [type, null];
    switch (kind) {
      case "any": return;
      case "str":
      case "md":
        if (text === null) fail(where, `should be text, not ${JSON.stringify(value)} (put it in quotes)`);
        return;
      case "int":
        if (!Number.isInteger(value)) fail(where, `should be a whole number, not ${JSON.stringify(value)}`);
        return;
      case "number":
        if (typeof value !== "number") fail(where, `should be a number, not ${JSON.stringify(value)}`);
        return;
      case "bool":
        if (typeof value !== "boolean") fail(where, `should be true or false, not ${JSON.stringify(value)}`);
        return;
      case "date": {
        const ok = text !== null && /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text))
          && new Date(text).toISOString().startsWith(text);
        if (!ok) fail(where, `should be a date written YYYY-MM-DD, not ${JSON.stringify(value)}`);
        return;
      }
      case "url":
        if (text === null || !/^https?:\/\/\S+$/.test(text)) return fail(where, `should be a full web address (https://...), not ${JSON.stringify(value)}`);
        if (text.startsWith("http://")) warnings.push(`${where.replace(/: $/, "")}: ${text} is http://; use https:// if the site has it`);
        return;
      case "link": {
        if (text === null) return fail(where, `should be an address, not ${JSON.stringify(value)}`);
        if (/^(https?:\/\/|mailto:)\S+$/.test(text)) {
          if (text.startsWith("http://")) warnings.push(`${where.replace(/: $/, "")}: ${text} is http://; use https:// if the site has it`);
          return;
        }
        if (text.startsWith("#")) return;
        if (!text.startsWith("/")) { fail(where, `${JSON.stringify(text)} should be a full address (https://...) or a path on this site starting with /`); return; }
        if (archetype) return;
        const target = text.split(/[#?]/)[0];
        const asPage = target.length > 1 ? target.replace(/\/$/, "") : target;
        if (!pages.has(asPage) && !staticFiles.has(target.replace(/^\//, ""))) {
          fail(where, `${text} is not a page on this site or a file in static/`);
        }
        return;
      }
      case "page": {
        if (text === null) return fail(where, `should be a site path, not ${JSON.stringify(value)}`);
        if (!text.startsWith("/")) return fail(where, `${text} should start with /`);
        if (arg && !text.startsWith(arg)) return fail(where, `${text} should be a page in ${arg}`);
        if (text.length > 1 && text.endsWith("/")) {
          return fail(where, `write ${text} without the slash at the end (${text.replace(/\/+$/, "")}): templates compare paths exactly`);
        }
        if (!archetype && !pages.has(text)) fail(where, `${text} is not a page on this site`);
        return;
      }
      case "asset":
        if (text === null) return fail(where, `should be a file path, not ${JSON.stringify(value)}`);
        if (text.startsWith("/")) return fail(where, `write ${text} without the leading slash`);
        if (!archetype && !assetFiles.has(text) && !staticFiles.has(text)) fail(where, `there is no file ${text} under assets/ or static/`);
        return;
      case "icon":
        if (text === null || (!archetype && !assetFiles.has(`icons/${text}.svg`))) fail(where, `there is no icon assets/icons/${value}.svg`);
        return;
      case "doi":
        if (text === null || (!archetype && !knownDoi(text))) fail(where, `DOI ${JSON.stringify(value)} is not in data/papers.json (scripts/fetch-publications.py)`);
        return;
      case "card":
        if (text === null || (!archetype && !fs.existsSync(path.join(root, `layouts/partials/helpers/${text}-card.html`)))) {
          fail(where, `there is no card helper layouts/partials/helpers/${value}-card.html`);
        }
        return;
      case "data":
        if (!archetype && !dataNames.has(String(value))) fail(where, `there is no data file data/${value}.yaml`);
        return;
      case "id": {
        if (typeof value !== "string") return fail(where, `should be an id: text, not ${JSON.stringify(value)} (a number reads differently in front matter and data)`);
        if (archetype) return;
        const name = file.name;
        if (!ids.has(name)) { ids.set(name, new Map()); idSources.set(name, file.label); }
        const seen = ids.get(name);
        const id = String(value);
        if (seen.has(id)) fail(where, `id "${id}" is used twice (also at ${seen.get(id)})`);
        else seen.set(id, where);
        return;
      }
      case "ref":
      case "tag":
        if (typeof value !== "string") return fail(where, `should be an id: text, not ${JSON.stringify(value)}`);
        if (archetype) return;
        refs.push({ name: kind === "tag" ? `tags/${arg}` : arg, id: String(value), where });
        return;
      default:
        throw new Error(`schema: unknown type "${type}" (at ${where})`);
    }
  }

  // ---------- data/ ----------
  const dataEntries = Object.entries(schema.data ?? {});
  const dataEntry = (name) => dataEntries.find(([pattern]) => globToRegExp(pattern).test(name));
  for (const file of dataFiles) {
    const name = file.replace(/^data\//, "").replace(/\.(ya?ml|json)$/, "");
    const entry = dataEntry(name);
    if (entry?.[1] === "generated") continue;
    let value;
    try {
      value = parse(fs.readFileSync(path.join(root, file), "utf8"));
    } catch (error) {
      fail(file, `is not valid YAML: ${error.message.split("\n")[0]}`);
      continue;
    }
    if (entry) { check(value ?? [], entry[1], `${file}: `, { name, label: file }); continue; }
    // A file of blocks (data/tags.yaml): each block is checked as <file>/<block>
    if (value && typeof value === "object" && !Array.isArray(value)) {
      for (const [block, items] of Object.entries(value)) {
        const blockEntry = dataEntry(`${name}/${block}`);
        if (!blockEntry) { fail(`${file}: ${block}`, `has no entry in scripts/schema.yaml (data: ${name}/${block})`); continue; }
        check(items ?? [], blockEntry[1], `${file}: ${block}: `, { name: `${name}/${block}`, label: `${file} (${block})` });
      }
      continue;
    }
    fail(file, "has no entry in scripts/schema.yaml (data:), so it cannot be checked");
  }

  // ---------- content/ ----------
  const common = schema.common ?? {};
  for (const file of contentFiles) {
    const entry = (schema.pages ?? []).find((p) => p.files.some((glob) => globToRegExp(glob).test(file)));
    if (!entry) { fail(file, "has no entry in scripts/schema.yaml (pages:), so it cannot be checked"); continue; }
    const source = frontMatter(fs.readFileSync(path.join(root, file), "utf8"));
    if (source === null) { fail(file, "has no front matter between --- lines"); continue; }
    let value;
    try {
      value = parse(source) ?? {};
    } catch (error) {
      fail(file, `front matter is not valid YAML: ${error.message.split("\n")[0]}`);
      continue;
    }
    const spec = { ...fields(common), ...fields(entry.fields) };
    checkObject(value, spec, `${file}: `, { name: file, label: file });
  }

  // ---------- archetypes/ ----------
  const archetypeFiles = walk(root, "archetypes").filter((f) => f.endsWith(".md"));
  for (const entry of schema.pages ?? []) {
    if (entry.archetype && !archetypeFiles.includes(`archetypes/${entry.archetype}.md`)) {
      fail(`scripts/schema.yaml`, `pages for ${entry.files.join(", ")} name archetype ${entry.archetype}, but there is no archetypes/${entry.archetype}.md`);
    }
  }
  for (const file of archetypeFiles) {
    const name = path.basename(file, ".md");
    const entry = (schema.pages ?? []).find((p) => p.archetype === name);
    if (!entry) { fail(file, `no page entry in scripts/schema.yaml says archetype: ${name}, so it cannot be checked`); continue; }
    // Hugo fills in {{ ... }} when it makes the page; any text will do here
    const source = frontMatter(fs.readFileSync(path.join(root, file), "utf8").replace(/\{\{[\s\S]*?\}\}/g, "Example"));
    if (source === null) { fail(file, "has no front matter between --- lines"); continue; }
    let value;
    try {
      value = parse(source) ?? {};
    } catch (error) {
      fail(file, `front matter is not valid YAML: ${error.message.split("\n")[0]}`);
      continue;
    }
    archetype = true;
    checkObject(value, { ...fields(common), ...fields(entry.fields) }, `${file}: `, { name: file, label: file });
    archetype = false;
    // Hugo's own fields (layout, draft, aliases...) need no mention
    for (const key of Object.keys(fields(common))) unmentioned.delete(`${file}: ${key.replace(/\?$/, "")}`);
  }

  // ---------- References ----------
  for (const { name, id, where } of refs) {
    const known = ids.get(name);
    if (!known) fail(where, `"${id}" should be an id from ${name}, but no ids are written there`);
    else if (!known.has(id)) fail(where, `"${id}" is not an id in ${idSources.get(name)}`);
  }

  // ---------- Placeholders ----------
  const placeholders = [];
  for (const file of [...contentFiles, ...dataFiles.filter((f) => !f.endsWith(".json"))]) {
    const source = fs.readFileSync(path.join(root, file), "utf8");
    for (const marker of schema.placeholders ?? []) {
      const count = source.split(marker).length - 1;
      if (count) placeholders.push({ file, marker, count });
    }
  }

  return { errors, warnings, placeholders, unmentioned: [...unmentioned].filter((field) => !mentioned.has(field)) };
}

// ---------- Command line ----------
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const strict = process.argv.includes("--strict");
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const { errors, warnings, placeholders, unmentioned } = checkSite({ root, schemaFile: path.join(root, "scripts/schema.yaml") });

  for (const warning of warnings) console.log(`warning: ${warning}`);
  if (placeholders.length) {
    const total = placeholders.reduce((sum, p) => sum + p.count, 0);
    const files = new Set(placeholders.map((p) => p.file));
    const list = strict ? console.error : console.log;
    list(`${strict ? "error" : "note"}: ${total} placeholders still to replace, in ${files.size} files:`);
    for (const file of files) {
      const here = placeholders.filter((p) => p.file === file);
      list(`  ${file}: ${here.map((p) => `${p.marker} (${p.count})`).join(", ")}`);
    }
  }
  if (unmentioned.length) {
    console.log("note: fields an archetype leaves out (an author starting from it will not know them):");
    for (const field of unmentioned) console.log(`  ${field}`);
  }
  for (const error of errors) console.error(`error: ${error}`);
  const failed = errors.length > 0 || (strict && placeholders.length > 0);
  console.log(failed
    ? `\ncheck-data: ${errors.length} error${errors.length === 1 ? "" : "s"}`
    : "\ncheck-data: the data fits scripts/schema.yaml");
  process.exit(failed ? 1 : 0);
}

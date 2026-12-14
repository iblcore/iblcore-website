// Tests for scripts/check-links.mjs:  npm test
//
// Each test writes a few pages into a temporary folder, as Hugo would
// build them, and checks what the link check finds.

import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { checkLinks } from "./check-links.mjs";

/** A built site from { "path/index.html": "<html>" }; returns its result. */
function check(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "check-links-"));
  try {
    for (const [file, html] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
      fs.writeFileSync(path.join(root, file), html);
    }
    return checkLinks(root);
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

const brokenUrls = (result) => [...result.broken.keys()];

test("links to pages, files and anchors that exist pass", () => {
  const result = check({
    "index.html": '<a href="/about/">About</a><a href="/about/#team">Team</a><img src="/img/a.webp" srcset="/img/a.webp 480w, /img/b.webp 720w"><a href="#top">Top</a><p id="top"></p>',
    "about/index.html": '<h2 id="team">Team</h2><a href="../">Home</a><video src="/v.mp4" poster="/v.jpg"></video>',
    "img/a.webp": "", "img/b.webp": "", "v.mp4": "", "v.jpg": "",
  });
  assert.deepEqual(brokenUrls(result), []);
  assert.equal(result.pages, 2);
});

test("a link to a page that is not there", () => {
  assert.deepEqual(brokenUrls(check({ "index.html": '<a href="/nowhere/">x</a>' })), ["/nowhere/"]);
});

test("an anchor that is not on its page", () => {
  const result = check({
    "index.html": '<a href="/about/#people">x</a><a href="#missing">y</a>',
    "about/index.html": '<h2 id="team">Team</h2>',
  });
  assert.deepEqual(brokenUrls(result), ["/about/#people", "#missing"]);
});

test("an anchor sent to the home page by mistake (/#x instead of #x)", () => {
  const result = check({
    "index.html": "<p>Home</p>",
    "data/index.html": '<a href="/#access">Access</a><h2 id="access">Access</h2>',
  });
  assert.deepEqual(brokenUrls(result), ["/#access"]);
});

test("a picture in a srcset that is not there", () => {
  const result = check({ "index.html": '<img src="/a.webp" srcset="/a.webp 480w, /b.webp 720w">', "a.webp": "" });
  assert.deepEqual(brokenUrls(result), ["/b.webp"]);
});

test("minified HTML, with unquoted attributes", () => {
  const result = check({ "index.html": "<a href=/gone/>x</a><a href=#here>y</a><p id=here></p>" });
  assert.deepEqual(brokenUrls(result), ["/gone/"]);
});

test("an id used twice on a page", () => {
  assert.deepEqual(check({ "index.html": '<p id="a"></p><p id="a"></p>' }).duplicates, ["index.html: #a"]);
});

test("other sites, mail and code are not checked", () => {
  const result = check({
    "index.html": '<a href="https://example.org/x">x</a><a href="mailto:a@b.org">m</a><script>const a = \'<a href="/nowhere/">\'</script><!-- <a href="/gone/"> -->',
  });
  assert.deepEqual(brokenUrls(result), []);
});

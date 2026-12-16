// Check every internal link in the built site.
//
//     hugo && node scripts/check-links.mjs           # checks public/
//     node scripts/check-links.mjs path/to/build     # checks another build
//
// Every href, src, srcset and poster that points into the site must reach
// a file, and every #anchor an id on the page it points to; no page may
// use an id twice (an anchor would only ever reach the first). Addresses
// on other sites are not fetched. Works on minified HTML too, where Hugo
// drops the quotes around attribute values it can.

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

// Broken links already known, each with why it is broken and what fixes
// it. They are listed, not failed, so the check can guard everything else
// meanwhile. Remove an entry when it is fixed.
const KNOWN = {
  // "/path/#anchor": "why it is broken, and what fixes it",
};

// An attribute and its value, quoted or not: href="x", href='x', href=x
const ATTRIBUTE = /\s(href|src|srcset|poster|id)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/gi;

/** Every .html file under a folder, relative to it. */
function htmlFiles(root) {
  return fs.readdirSync(root, { withFileTypes: true, recursive: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".html"))
    .map((entry) => path.relative(root, path.join(entry.parentPath, entry.name)).split(path.sep).join("/"))
    .sort();
}

/** The HTML without comments, scripts and styles, whose text is not markup. */
function markup(html) {
  return html.replace(/<!--[\s\S]*?-->/g, "").replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, "<$1>");
}

const decode = (value) => value.replace(/&amp;/g, "&").replace(/&#43;/g, "+").replace(/&quot;/g, '"');

/**
 * Check a built site. Returns { broken, known, duplicates, pages }:
 * broken and known map each bad target to the pages that link to it;
 * duplicates lists "page: #id" for ids used more than once.
 */
export function checkLinks(root) {
  const pages = htmlFiles(root);
  const ids = new Map();       // page file -> Set of ids
  const links = [];            // { page, url }
  const duplicates = [];

  for (const page of pages) {
    const pageIds = new Set();
    for (const match of markup(fs.readFileSync(path.join(root, page), "utf8")).matchAll(ATTRIBUTE)) {
      const name = match[1].toLowerCase();
      const value = decode(match[2] ?? match[3] ?? match[4] ?? "");
      if (name === "id") {
        if (pageIds.has(value)) duplicates.push(`${page}: #${value}`);
        pageIds.add(value);
      } else if (name === "srcset") {
        for (const candidate of value.split(",")) {
          const url = candidate.trim().split(/\s+/)[0];
          if (url) links.push({ page, url });
        }
      } else {
        links.push({ page, url: value });
      }
    }
    ids.set(page, pageIds);
  }

  /** The built file a path on this site serves, or null. */
  function target(pathname) {
    const file = decodeURIComponent(pathname).replace(/^\//, "");
    const full = path.join(root, file);
    if (fs.existsSync(full) && fs.statSync(full).isFile()) return file;
    const index = path.posix.join(file, "index.html");
    if (fs.existsSync(path.join(root, index))) return index;
    return null;
  }

  const broken = new Map();
  const known = new Map();
  const note = (map, url, page) => map.set(url, [...(map.get(url) ?? []), page]);

  for (const { page, url } of links) {
    if (url === "" || /^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith("//")) continue; // https:, mailto:, data:...
    const [pathPart, anchor] = url.split("#");
    const pathname = pathPart.split("?")[0];
    // Resolve against the page's own address
    const resolved = pathname === ""
      ? page
      : target(pathname.startsWith("/") ? pathname : path.posix.join("/", path.posix.dirname(page), pathname));
    const ok = resolved !== null && (anchor === undefined || anchor === "" || ids.get(resolved)?.has(decodeURIComponent(anchor)));
    if (ok) continue;
    note(url in KNOWN ? known : broken, url, page);
  }

  return { broken, known, duplicates, pages: pages.length };
}

// ---------- Command line ----------
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const root = path.resolve(process.argv[2] ?? path.join(repo, "public"));
  if (!fs.existsSync(root)) {
    console.error(`check-links: there is no build at ${root}; run hugo first`);
    process.exit(1);
  }
  const { broken, known, duplicates, pages } = checkLinks(root);

  const describe = (pagesLinking) => {
    const unique = [...new Set(pagesLinking)];
    return unique.length > 3 ? `${unique.slice(0, 3).join(", ")} and ${unique.length - 3} more` : unique.join(", ");
  };
  for (const [url, from] of known) console.log(`known: ${url} (${KNOWN[url]}), on ${describe(from)}`);
  for (const [url, from] of broken) console.error(`error: ${url} leads nowhere, on ${describe(from)}`);
  for (const duplicate of duplicates) console.error(`error: id used twice: ${duplicate}`);

  const failed = broken.size + duplicates.length;
  console.log(failed
    ? `\ncheck-links: ${broken.size} broken link${broken.size === 1 ? "" : "s"} and ${duplicates.length} duplicate id${duplicates.length === 1 ? "" : "s"} in ${pages} pages`
    : `\ncheck-links: every internal link and anchor in ${pages} pages leads somewhere`);
  process.exit(failed ? 1 : 0);
}

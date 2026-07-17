/*
 * fetch-feeds.mjs — refresh the "Writing" lists from RSS.
 *
 * Usage:   node tools/fetch-feeds.mjs
 *
 * Pulls the latest posts from Medium, developers.de and Substack and rewrites
 * the `writing` block inside js/data.js. Everything else in data.js is left
 * untouched. Zero dependencies — needs Node 18+ (built-in fetch).
 *
 * Run it whenever you publish something new, or wire it into CI (see README).
 */

import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_PATH = join(__dirname, "..", "js", "data.js");

const FEEDS = {
  tech: [
    { url: "https://medium.com/feed/@pole.indraneel", source: "Medium" },
    { url: "https://developers.de/author/indraneel/feed/", source: "developers.de" },
  ],
  marathi: [
    { url: "https://indraneelpole.substack.com/feed", source: "अनुदिनी" },
  ],
};

const MAX_PER_TRACK = 12;

function tag(xml, name) {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, "i"));
  return m ? m[1] : "";
}
function clean(s) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&#8217;|&#x2019;/g, "’").replace(/&#8216;/g, "‘")
    .replace(/&#8220;/g, "“").replace(/&#8221;/g, "”")
    .replace(/&#8230;/g, "…").replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
}
function fmtDate(str) {
  const d = new Date(str);
  if (isNaN(d)) return "";
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

async function parseFeed(feed) {
  const res = await fetch(feed.url, { headers: { "User-Agent": "portfolio-feed-fetcher" } });
  if (!res.ok) throw new Error(`${feed.url} -> HTTP ${res.status}`);
  const xml = await res.text();
  const items = xml.split(/<item[>\s]/).slice(1);
  return items.map((raw) => {
    const item = "<item " + raw;
    const desc = clean(tag(item, "description")).slice(0, 160);
    return {
      title: clean(tag(item, "title")),
      date: fmtDate(clean(tag(item, "pubDate"))),
      source: feed.source,
      excerpt: desc + (desc.length >= 160 ? "…" : ""),
      url: clean(tag(item, "link")),
      _ts: new Date(clean(tag(item, "pubDate"))).getTime() || 0,
    };
  });
}

async function collect(feeds) {
  const all = [];
  for (const f of feeds) {
    try {
      all.push(...(await parseFeed(f)));
      console.log(`  ok  ${f.source} (${f.url})`);
    } catch (e) {
      console.warn(`  skip ${f.source}: ${e.message}`);
    }
  }
  return all
    .filter((a) => a.title && a.url)
    .sort((a, b) => b._ts - a._ts)
    .slice(0, MAX_PER_TRACK)
    .map(({ _ts, ...rest }) => rest);
}

const j = (v) => JSON.stringify(v);
function serializeItems(items, indent) {
  return items
    .map((a) => `${indent}{ title: ${j(a.title)}, date: ${j(a.date)}, source: ${j(a.source)}, excerpt: ${j(a.excerpt)}, url: ${j(a.url)} }`)
    .join(",\n");
}

async function main() {
  console.log("Fetching feeds…");
  const tech = await collect(FEEDS.tech);
  const marathi = await collect(FEEDS.marathi);

  if (!tech.length && !marathi.length) {
    console.error("No items fetched — leaving data.js unchanged.");
    process.exit(1);
  }

  let src = await readFile(DATA_PATH, "utf8");
  const block =
    `  writing: {\n` +
    `    tech: [\n${serializeItems(tech, "      ")}\n    ],\n` +
    `    marathi: [\n${serializeItems(marathi, "      ")}\n    ],\n` +
    `  },`;

  // Replace the existing writing: { ... }, block.
  const re = /  writing:\s*\{[\s\S]*?\n  \},/;
  if (!re.test(src)) {
    console.error("Could not locate the writing block in data.js.");
    process.exit(1);
  }
  src = src.replace(re, block);
  await writeFile(DATA_PATH, src, "utf8");
  console.log(`\nUpdated js/data.js — tech: ${tech.length}, marathi: ${marathi.length}.`);
}

main().catch((e) => { console.error(e); process.exit(1); });

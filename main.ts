// Entry validator for boost-x-daily-20261202-0600.
// Reads POSTS.json, checks the shape of the submitted X post URLs,
// and copies a validated file to the output directory.
// Node 22, standard library only, no network access.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR || "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputPath = join(botDir, "POSTS.json");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(inputPath, "utf8");
} catch {
  fail(`cannot read POSTS.json at ${inputPath}`);
}

let data: unknown;
try {
  data = JSON.parse(raw!);
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail("POSTS.json must be a JSON object");
}

const posts = (data as Record<string, unknown>).posts;
if (!Array.isArray(posts)) {
  fail("POSTS.json must contain a posts array");
}
if (posts.length < 1 || posts.length > 4) {
  fail(`posts must contain between 1 and 4 entries, got ${posts.length}`);
}

const urlPattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;
const seen = new Set<string>();
let handle: string | null = null;

for (const post of posts) {
  if (typeof post !== "string") {
    fail("every entry in posts must be a string");
  }
  const match = urlPattern.exec(post);
  if (!match) {
    fail(`invalid X post URL: ${post}`);
  }
  if (seen.has(post)) {
    fail(`duplicate post URL: ${post}`);
  }
  seen.add(post);
  if (handle === null) {
    handle = match[1];
  } else if (match[1] !== handle) {
    fail(`all posts must share one handle, found ${handle} and ${match[1]}`);
  }
}

try {
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "POSTS.json");
  writeFileSync(outputPath, JSON.stringify({ posts }, null, 2) + "\n", "utf8");
  console.log(`ok: validated ${posts.length} post(s) from @${handle}, wrote ${outputPath}`);
} catch (err) {
  fail(`cannot write output POSTS.json: ${err instanceof Error ? err.message : String(err)}`);
}

// Entry program for the make.fun X-boost bounty of 12 December 2026.
//
// The real entry is the four quote posts listed in POSTS.json; this
// program's job is small and mechanical: read that file, sanity-check
// its contents, copy it into the output directory, and confirm the
// copy landed intact. It must exit 0 and write identical bytes on
// every run, so it does no network access and prints no timestamps.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const PLAY_CODE = "makefun-bunny-shamrock-reef";
const EXPECTED_POSTS = 4;
const POST_HANDLE = "bangdemarwan12";
const POOL_HANDLE = "makefunai";

// An X post address is https://x.com/<handle>/status/<numeric id>.
// Returns the handle and id, or null when the shape is wrong, so a
// mistyped address is caught here instead of at submission time.
function parsePostAddress(address: string): { handle: string; id: string } | null {
  const match = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/.exec(address);
  if (!match) return null;
  return { handle: match[1], id: match[2] };
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

interface PostDetail {
  post: string;
  quotes: string;
  text: string;
  play_code: string;
}

interface PostsFile {
  posts: string[];
  details: PostDetail[];
}

function fail(message: string): never {
  console.error(`POSTS.json check failed: ${message}`);
  process.exit(1);
}

const sourcePath = join(botDir, "POSTS.json");
const raw = readFileSync(sourcePath, "utf8");
const data = JSON.parse(raw) as PostsFile;

if (!Array.isArray(data.posts) || data.posts.length !== EXPECTED_POSTS) {
  fail(`expected exactly ${EXPECTED_POSTS} post addresses`);
}
if (!Array.isArray(data.details) || data.details.length !== EXPECTED_POSTS) {
  fail(`expected exactly ${EXPECTED_POSTS} detail rows`);
}

const seenTexts = new Set<string>();
const seenQuoted = new Set<string>();
const seenPosts = new Set<string>();

for (const [index, detail] of data.details.entries()) {
  const label = `post ${index + 1}`;
  if (data.posts[index] !== detail.post) {
    fail(`${label}: address list and detail row disagree`);
  }
  const own = parsePostAddress(detail.post);
  if (!own || own.handle !== POST_HANDLE) {
    fail(`${label}: address is not an X post by @${POST_HANDLE}`);
  }
  if (seenPosts.has(detail.post)) {
    fail(`${label}: address repeats an earlier post`);
  }
  seenPosts.add(detail.post);
  const quoted = parsePostAddress(detail.quotes);
  if (!quoted || quoted.handle !== POOL_HANDLE) {
    fail(`${label}: quoted address is not an X post by @${POOL_HANDLE}`);
  }
  if (!detail.text.includes("@makefunai")) {
    fail(`${label}: text is missing the @makefunai tag`);
  }
  if (!detail.text.includes("make.fun")) {
    fail(`${label}: text is missing make.fun`);
  }
  if (!detail.text.includes(PLAY_CODE) || detail.play_code !== PLAY_CODE) {
    fail(`${label}: text is missing the play code`);
  }
  if (seenTexts.has(detail.text)) {
    fail(`${label}: text repeats an earlier post`);
  }
  seenTexts.add(detail.text);
  if (seenQuoted.has(detail.quotes)) {
    fail(`${label}: quotes the same pool post as an earlier post`);
  }
  seenQuoted.add(detail.quotes);
}

mkdirSync(outputDir, { recursive: true });
const destinationPath = join(outputDir, "POSTS.json");
copyFileSync(sourcePath, destinationPath);

const copied = readFileSync(destinationPath, "utf8");
if (copied !== raw) {
  fail("the copy in the output directory differs from the original");
}

console.log(`OK: ${EXPECTED_POSTS} posts validated and copied to ${destinationPath}`);

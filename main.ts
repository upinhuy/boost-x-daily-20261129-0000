// Boost-X daily entry program (Node 22, standard library only).
//
// The entry itself is four posts on X, all from one public account
// (@Clay99Mrx), each quoting a different one of make.fun's newest posts
// on @makefunai. This program does the one thing the bounty asks of it:
// it copies POSTS.json from the repository root to the output directory,
// where the gate reads it. Nothing this program writes about the posts is
// scored — the house reads the posts themselves from X, through FxTwitter,
// and scores them 2 points per repost, 2 per quote and 1 per like.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const source = join(BOT_DIR, 'POSTS.json');
const target = join(OUTPUT_DIR, 'POSTS.json');

// Read the list first so a malformed file fails loudly here, instead of
// silently shipping an entry the gate cannot read.
const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
if (typeof parsed !== 'object' || parsed === null) {
  console.error('POSTS.json must be a JSON object with a "posts" array.');
  process.exit(1);
}
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  console.error('POSTS.json must be a JSON object with a "posts" array.');
  process.exit(1);
}
if (posts.length < 1 || posts.length > 4) {
  console.error(`POSTS.json must list 1 to 4 posts, found ${posts.length}.`);
  process.exit(1);
}

// Every item must be an X post address (x.com or twitter.com, id digits
// only); a stray string here would fail the gate after submission, so
// refuse it now while the fix is still cheap.
const STATUS_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/\w+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== 'string' || !STATUS_URL.test(post)) {
    console.error(`Not an X post address: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, target);
console.log(`Copied POSTS.json with ${posts.length} post(s) to ${target}.`);

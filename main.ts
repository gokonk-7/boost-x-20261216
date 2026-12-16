// Entry for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261216-2000), Node 22, standard library only.
//
// The entry is the four X posts in POSTS.json: a quote of the Nimvo post,
// a reply to its CSV-to-JSON cleaner thread post, a quote of the ZenMode
// post, and a reply to its bounty-entrants thread post. Each carries
// make.fun, a tag of @makefunai and the play code
// makefun-latch-earmuff-keystone in its own words, and the same account
// liked every make.fun post answered. The house reads POSTS.json from
// this repository and the posts' reposts, quotes and likes from X.
//
// This program writes /output/entry.txt first, validates POSTS.json,
// copies it into the output directory, reads the copy back and exits 0,
// deterministically, with no network access. Nothing it writes is scored.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const slug = 'boost-x-daily-20261216-2000';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), slug + '\n');

// Refuse a malformed list here rather than hand the house a bad file:
// POSTS.json must name 1 to 4 X post addresses, all from the one account,
// with no address repeated.
const listed = JSON.parse(readFileSync(join(botDir, 'POSTS.json'), 'utf8')) as { posts?: unknown };
const posts = Array.isArray(listed.posts) ? listed.posts : [];
const address = /^https:\/\/(x|twitter)\.com\/nurhamdani_96\/status\/\d+$/;
if (
  posts.length < 1 ||
  posts.length > 4 ||
  new Set(posts).size !== posts.length ||
  !posts.every((p) => typeof p === 'string' && address.test(p))
) {
  console.error('POSTS.json must list 1 to 4 distinct https://x.com/nurhamdani_96/status/<id> addresses');
  process.exit(1);
}

// One post per pool post means four different post ids, never one post
// listed under two spellings of the host. X ids grow with time, so the
// list stays in the order the posts were made: strictly increasing.
const postIds = posts.map((p) => BigInt(String(p).split('/status/')[1]));
if (new Set(postIds.map(String)).size !== postIds.length) {
  console.error('POSTS.json lists the same post id more than once');
  process.exit(1);
}
for (let i = 1; i < postIds.length; i++) {
  if (postIds[i] <= postIds[i - 1]) {
    console.error('POSTS.json must list the posts oldest first, by increasing id');
    process.exit(1);
  }
}

// Every listed post was made inside the bounty window, so its id sits
// above the pool's floor post (2130763312912814529); an older id would
// be a post from before this bounty opened, never an entry post.
const floorPostId = 2130763312912814529n;
if (!postIds.every((id) => id > floorPostId)) {
  console.error('POSTS.json names a post at or below the pool floor post');
  process.exit(1);
}

try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}

// Read the copy back: a truncated write must fail here, not at the house.
const copied = JSON.parse(readFileSync(join(outputDir, 'POSTS.json'), 'utf8')) as { posts?: unknown };
if (JSON.stringify(copied.posts) !== JSON.stringify(posts)) {
  console.error('the copied POSTS.json does not match the validated list');
  process.exit(1);
}
if (readFileSync(join(outputDir, 'entry.txt'), 'utf8') !== slug + '\n') {
  console.error('entry.txt does not hold the bounty slug');
  process.exit(1);
}
console.log(`POSTS.json: ${posts.length} post(s) validated and copied`);

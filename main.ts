// boostx-1204: entry program for make.fun's Boost-X Dec-4 round (Node 22,
// standard library only). The entry is the four X posts themselves, each a
// quote of a different @makefunai pool post, all from @ibx1112599. This
// program only hands POSTS.json to the grader: it reads the list from the
// repository root, checks it is a list of 1 to 4 post addresses, and writes
// an identical copy to /output/POSTS.json. It exits non-zero if the list is
// missing or malformed, so a broken list fails loudly instead of silently.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourcePath = join(BOT_DIR, 'POSTS.json');
const raw = readFileSync(sourcePath, 'utf8');
const parsed = JSON.parse(raw);

if (!parsed || !Array.isArray(parsed.posts)) {
  console.error('POSTS.json must hold an object with a "posts" list.');
  process.exit(1);
}
if (parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error(`POSTS.json must name 1 to 4 posts, found ${parsed.posts.length}.`);
  process.exit(1);
}
for (const url of parsed.posts) {
  if (typeof url !== 'string' || !/^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/.+\/status\/\d+/.test(url)) {
    console.error(`Not a post address: ${url}`);
    process.exit(1);
  }
}
if (new Set(parsed.posts).size !== parsed.posts.length) {
  console.error('POSTS.json names the same post twice.');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw);
console.log(`wrote ${parsed.posts.length} post addresses to ${join(OUTPUT_DIR, 'POSTS.json')}`);

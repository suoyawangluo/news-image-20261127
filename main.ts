// news-image-20261127 entry (Node 22, standard library only).
//
// The entry image is the entry.png beside this file: a newspaper front page
// summing up the world news of Friday 27 November 2026 — the drone strike in
// Kuwait that killed two Italian workers, the Thanksgiving storm that forced
// the 100th Macy's parade to be postponed, and UK net migration falling to
// its lowest since 1997, with Gaza and the World Chess Championship in the
// roundup. The program verifies the image's sha256, then copies it to
// /output/entry.png. No network; two runs write the same bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const EXPECTED_SHA256 =
  '3c47d54a7b86fe8d069b537f71f6cb011f3e0a0e059cc899a89bac9a963d661b';

const source = new URL('./entry.png', import.meta.url);
const bytes = readFileSync(source);
const actual = createHash('sha256').update(bytes).digest('hex');
if (actual !== EXPECTED_SHA256) {
  throw new Error(`entry.png sha256 mismatch: expected ${EXPECTED_SHA256}, got ${actual}`);
}

copyFileSync(source, join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', 'entry.png'));

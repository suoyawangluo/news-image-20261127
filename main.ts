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
//   MAKEFUN_OUTPUT_DIR=out node main.ts
// (the output directory is created if it does not exist yet)

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const EXPECTED_SHA256 =
  '3c47d54a7b86fe8d069b537f71f6cb011f3e0a0e059cc899a89bac9a963d661b';
const IMAGE_NAME = 'entry.png';

// Resolve the source image next to this file and the destination directory:
// MAKEFUN_OUTPUT_DIR when set, /output otherwise.
function resolvePaths() {
  const source = new URL(`./${IMAGE_NAME}`, import.meta.url);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  return { source, outDir, dest: join(outDir, IMAGE_NAME) };
}

// Read the image and check its sha256 against the pinned value. Any mismatch
// means the committed image is not the one that was reviewed, so fail loudly
// instead of shipping a different picture.
function verifyImage(source) {
  const bytes = readFileSync(source);
  const actual = createHash('sha256').update(bytes).digest('hex');
  if (actual !== EXPECTED_SHA256) {
    throw new Error(
      `${IMAGE_NAME} sha256 mismatch: expected ${EXPECTED_SHA256}, got ${actual}`,
    );
  }
  return bytes;
}

// The grader's output directory may not exist yet (a fresh container, or a
// local run pointing at a new folder). Create it, including parents, so the
// copy below never fails with ENOENT.
function ensureOutputDir(outDir) {
  if (!existsSync(outDir)) {
    mkdirSync(outDir, { recursive: true });
  }
}

function copyToOutput(source, dest) {
  copyFileSync(source, dest);
  console.log(`wrote ${dest} (${IMAGE_NAME}, sha256 ${EXPECTED_SHA256})`);
}

function main() {
  const { source, outDir, dest } = resolvePaths();
  verifyImage(source);
  ensureOutputDir(outDir);
  copyToOutput(source, dest);
}

main();

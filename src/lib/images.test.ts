import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { ALL_PHOTOS } from '../data/images.ts';

const root = process.cwd();
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

// A photo "family" is its path without the size suffix and extension.
const family = (u: string) => u.replace(/-(\d{3,4}|max)(?=\.)/, '').replace(/\.(webp|avif|jpe?g|png)$/, '');
const PHOTO_PATH = /\/(?:images|img)\/(?!phone-screens\/)[A-Za-z0-9_-]+\.(?:webp|avif|jpe?g|png)/g;

test('photo registry: every photo has its own file family and its own role', () => {
  const bases = ALL_PHOTOS.map((p) => p.base);
  assert.equal(new Set(bases).size, bases.length, 'two registry entries point at the same photo');
  const roles = ALL_PHOTOS.map((p) => p.usedIn);
  assert.equal(new Set(roles).size, roles.length, 'two registry entries claim the same place');
  for (const p of ALL_PHOTOS) {
    for (const w of p.widths) {
      assert.ok(existsSync(path.join(root, 'public', `${p.base}-${w}.webp`)), `missing ${p.base}-${w}.webp`);
      if (p.avif) assert.ok(existsSync(path.join(root, 'public', `${p.base}-${w}.avif`)), `missing ${p.base}-${w}.avif`);
    }
  }
});

test('photo registry: no photo is written into more than one source file, and none bypasses the registry', () => {
  const where = new Map<string, Set<string>>();
  for (const file of walk(path.join(root, 'src'))) {
    if (!/\.(tsx?|css)$/.test(file) || file.endsWith('.test.ts') || file.endsWith(path.join('data', 'images.ts'))) continue;
    for (const m of readFileSync(file, 'utf8').matchAll(PHOTO_PATH)) {
      const fam = family(m[0]);
      if (!where.has(fam)) where.set(fam, new Set());
      where.get(fam)!.add(path.relative(root, file));
    }
  }
  const cssBases = new Set(ALL_PHOTOS.filter((p) => p.css).map((p) => p.base));
  for (const [fam, files] of where) {
    assert.ok(cssBases.has(fam), `${fam} is used in ${[...files].join(', ')} but is not a CSS entry in src/data/images.ts`);
    assert.equal(files.size, 1, `${fam} appears in more than one file: ${[...files].join(', ')}`);
  }
});

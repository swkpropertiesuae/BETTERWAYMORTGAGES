import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';

// The website shows the team by name, but the repository's documents (README, docs, pull request template) describe
// roles, never people. Team members' name parts are kept here only as SHA-256 prefixes, so this guard does not itself
// publish them. Add a new person's name parts the same way:
//   node -e "console.log(require('crypto').createHash('sha256').update('name'.toLowerCase()).digest('hex').slice(0,16))"
const NAME_HASHES = new Set([
  'fe5cb28787292b3c', '589a580f86a8cdd4', '70aa540496e51218', '1237d3c52dbcb5d4', 'bd3dae5fb91f88a4',
  'a95dc4e899ac156e', '3f5b88ecafa0f2f3', 'c9195c88bc434f9d', 'cb95acd0fc583698', '8dd4dbe3f9ba25d7',
  '5f8b94103b61ea6c', '03b0c33037362671', '37d723aa09a04f36', 'a5c383ee8e73ccf9', 'a95b50b7bda3675a',
  'ef44d30c7cd20680', '19b24830b3da3037', 'dddb2a3c057705bf', '09ddf603aa242695',
  // Russian spellings
  'd41a6c7a702f02da', '4bf5ac5f731f4ecd', 'b626eabc65b8e0de', 'fbc7b82c327d1db9', '52ea2fb438796c43',
  '2f6bfe00f5f57e73', '1c57af4fbf1ec268', 'ebfc653f5e6fe95e', 'e86a78b73c229093', 'cbc7be7ab39a9b04',
]);

const repo = (rel: string) => path.resolve(process.cwd(), rel);
const hash = (word: string) => createHash('sha256').update(word.toLowerCase()).digest('hex').slice(0, 16);
const TEXT = /\.(?:md|ts|tsx|mjs|js|json|txt|example|sh|yml|yaml|css|svg|html)$/;

function walk(dir: string, out: string[] = []): string[] {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry.startsWith('.next') || entry === '.open-next') continue;
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function namesIn(text: string): string[] {
  return [...new Set(text.match(/[\p{L}]+/gu) ?? [])].filter((w) => NAME_HASHES.has(hash(w)));
}

test('GitHub documents contain no team member names', () => {
  const rootDocs = readdirSync(process.cwd()).filter((f) => f.endsWith('.md')).map(repo);
  const files = [...walk(repo('docs')), ...walk(repo('.github')), ...rootDocs, repo('.env.example')].filter((f) =>
    existsSync(f),
  );
  assert.ok(files.length > 5, 'expected the documents to be scanned');
  for (const file of files) {
    const rel = path.relative(process.cwd(), file);
    assert.deepEqual(namesIn(rel), [], `team member name in file path ${rel}`);
    if (!TEXT.test(file) || statSync(file).size > 2_000_000) continue;
    assert.deepEqual(namesIn(readFileSync(file, 'utf8')), [], `team member name in ${rel}`);
  }
});

test('GitHub documents contain no personal paths or account handles', () => {
  const docs = [...walk(repo('docs')), ...walk(repo('.github')), repo('README.md'), repo('.env.example')].filter(
    (f) => existsSync(f) && TEXT.test(f),
  );
  for (const file of docs) {
    const text = readFileSync(file, 'utf8');
    const rel = path.relative(process.cwd(), file);
    assert.doesNotMatch(text, /[A-Z]:[\\/]Users[\\/]|\/home\/[a-z]+\/|\/Users\/[a-z]+\//i, `personal file path in ${rel}`);
    assert.doesNotMatch(text, /@gmail\.com|swkproperties/i, `personal or account handle in ${rel}`);
  }
});

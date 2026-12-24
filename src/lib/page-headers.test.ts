import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { ALL_TEAM_MEMBERS } from '../data/team.ts';

const root = process.cwd();
const read = (f: string) => readFileSync(path.join(root, f), 'utf8');
const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

test('inner pages have a plain ground: no photograph is loaded from the stylesheet behind a heading', () => {
  assert.doesNotMatch(read('src/app/brand.css'), /page-masthead-night/);
  assert.match(read('src/app/brand.css'), /\.nxh-card--inner\.bw-pagehero \{/);
});

test('About us, Our team and Contact show real people in the header, and every portrait exists', () => {
  assert.match(read('src/app/(en)/about-us/page.tsx'), /aside=\{<DirectorPortraits \/>\}/);
  assert.match(read('src/app/(en)/our-underwriters/page.tsx'), /aside=\{<TeamWall \/>\}/);
  assert.match(read('src/app/(en)/contact/page.tsx'), /aside=\{<AdviserList \/>\}/);
  for (const m of ALL_TEAM_MEMBERS) {
    assert.ok(existsSync(path.join(root, 'public', m.avatarWebp)), `missing ${m.avatarWebp}`);
    if (m.main) assert.ok(existsSync(path.join(root, 'public', `${m.main}-sm.webp`)), `missing ${m.main}-sm.webp`);
  }
});

test('headers speak plainly: retired jargon does not come back', () => {
  const jargon = /DLD statutory framework|LTV Compass|KFS Radar|Advisory Protocol|Partner Protocol|DBR Simulator|Encrypted OS|Ungated|Worked statutory|Zero Email Gate|essential &amp; neglected/;
  for (const f of walk(path.join(root, 'src')).filter((x) => x.endsWith('.tsx'))) {
    assert.doesNotMatch(readFileSync(f, 'utf8'), jargon, `jargon in ${path.relative(root, f)}`);
  }
});

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { ALL_TEAM_MEMBERS, EXECUTIVE_LEADERSHIP } from '../data/team.ts';

// GitHub documents describe roles, never people, and carry no personal paths or account handles.
const repo = (rel: string) => path.resolve(process.cwd(), rel);

function docFiles(): string[] {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir)) {
      const full = path.join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else if (/\.(?:md|sh|example)$/.test(entry) || entry === '.env.example') out.push(full);
    }
  };
  walk(repo('docs'));
  walk(repo('.github'));
  for (const f of ['README.md', '.env.example']) if (existsSync(repo(f))) out.push(repo(f));
  return out;
}

test('GitHub documents name no team member and contain no personal paths or account handles', () => {
  const names = new Set<string>();
  for (const m of [...EXECUTIVE_LEADERSHIP, ...ALL_TEAM_MEMBERS]) {
    for (const part of m.name.split(/\s+/)) if (part.length >= 4) names.add(part);
  }
  assert.ok(names.size > 0, 'team list is empty');
  const patterns: [RegExp, string][] = [
    ...[...names].map((n) => [new RegExp(`\\b${n}\\b`, 'i'), `team member name "${n}"`] as [RegExp, string]),
    [/[A-Z]:[\\/]Users[\\/]|\/home\/[a-z]+\/|\/Users\/[a-z]+\//i, 'personal file path'],
    [/@gmail\.com|swkproperties/i, 'personal or account handle'],
  ];
  const files = docFiles();
  assert.ok(files.length >= 5, 'expected the README and docs to be scanned');
  for (const file of files) {
    const content = readFileSync(file, 'utf8');
    const rel = path.relative(process.cwd(), file);
    for (const [pattern, reason] of patterns) assert.doesNotMatch(content, pattern, `${reason} in ${rel}`);
  }
});

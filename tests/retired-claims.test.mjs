import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const RETIRED_PATTERNS = [
  /\bmulti[- ]?model\b/i,
  /\bmulti[- ]?brain\b/i,
  /\bmulti[- ]?company\b/i,
  /\bmulti[- ]?ai\b/i,
  /\bpanel of ais?\b/i,
  /\bai panel\b/i,
  /\bcouncil of ais?\b/i,
  /\bai council\b/i,
  /\bmodel council\b/i,
  /\bcross[- ]?family\b/i,
  /\bmodels from several companies check every\b/i,
  /\bwhat the panel found\b/i,
];

const SINGLE_ENGINE_FILES = [
  'README.md',
  '.claude-plugin/marketplace.json',
  '.claude-plugin/plugin.json',
  '.cursor-plugin/marketplace.json',
  'claude/.claude-plugin/plugin.json',
  'claude/commands/review.md',
  'claude/commands/megalens-review.md',
  'claude/commands/megalens-review-remote.md',
  'codex/.agents/plugins/marketplace.json',
  'codex/.codex-plugin/plugin.json',
  'codex/GUIDE.md',
  'codex/prompts/megalens-review.md',
  'cursor/GUIDE.md',
  'cursor/commands/megalens-review.md',
  'cursor/package.json',
  'cursor/skills/megalens-code-review/SKILL.md',
  'docs/claude-code.md',
  'scripts/hosts/text.mjs',
];

test('retired old-positioning phrases never appear in plugin listings, guides, or commands', () => {
  const hits = [];
  for (const rel of SINGLE_ENGINE_FILES) {
    const abs = path.join(ROOT, rel);
    if (!fs.existsSync(abs)) continue;
    const text = fs.readFileSync(abs, 'utf8');
    for (const pat of RETIRED_PATTERNS) {
      const m = text.match(pat);
      if (m) hits.push(`${rel}: matched ${pat} (${m[0]})`);
    }
  }
  assert.deepEqual(hits, [], `Retired positioning found:\n${hits.join('\n')}`);
});

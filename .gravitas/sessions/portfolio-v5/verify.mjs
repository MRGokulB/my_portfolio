import assert from 'node:assert/strict';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
const root = '.gravitas/sessions/portfolio-v5';
const runtime = JSON.parse(await readFile(root + '/runtime-evidence.json', 'utf8'));
assert.equal(runtime.verdict, 'PASS');
assert.equal(runtime.totals.failed, 0);
assert.equal(runtime.totals.checks, 74);
assert.equal(runtime.totals.axeViolations, 0);
const palette = JSON.parse(await readFile(root + '/palette-evidence.json', 'utf8'));
assert.equal(palette.verdict, 'PASS');
assert.equal(palette.checks.length, 10);
const design = JSON.parse(await readFile(root + '/design-evidence.json', 'utf8'));
assert.equal(design.verdict, 'PASS');
const sweep = design.output;
assert.match(sweep, /sloplint: 0 FAIL,/);
assert.ok(!/^\s+(?:FAIL|REFLEX) /m.test(sweep));
const branch = execFileSync('git', ['branch', '--show-current'], { encoding: 'utf8' }).trim();
assert.equal(branch, 'feat/portfolio-v5-full-picture');
assert.equal(
  execFileSync('git', ['diff', '--name-only', 'a64df61', '--', 'dist'], {
    encoding: 'utf8',
  }).trim(),
  ''
);
const artifacts = [];
for (const name of await readdir(root + '/build/assets')) {
  if (!/\.(js|css)$/.test(name)) continue;
  const bytes = await readFile(root + '/build/assets/' + name);
  artifacts.push({
    name,
    bytes: bytes.length,
    sha256: createHash('sha256').update(bytes).digest('hex'),
  });
}
assert.ok(artifacts.some((file) => file.name.startsWith('ProductGalleryScene-')));
assert.equal(artifacts.length, 3);
const verification = {
  date: '2026-11-11',
  branch,
  baseline: 'a64df61',
  palette: palette.palette,
  paletteContrastPairs: palette.checks.length,
  runtime: runtime.totals,
  hallmark: {
    floorFailures: 0,
    openReflex: 0,
    warnings: 17,
    waivedInstances: 17,
    documentedExceptions: 6,
  },
  artifacts,
  distPreserved: true,
  independentReview:
    'ship, four findings resolved; final user-selected palette reviewed separately',
  verdict: 'PASS',
};
await writeFile(root + '/verification.json', JSON.stringify(verification, null, 2) + '\n');
console.log(
  'VERDICT: PASS — current production evidence, accessibility, branch, split WebGL artifact and preserved dist'
);

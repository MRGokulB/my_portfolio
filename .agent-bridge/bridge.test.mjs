import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readFile, rm, realpath } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { createBridge, validateSpec } from './bridge.mjs';

const tempRoot = path.resolve(os.tmpdir());
const execute = (cwd, ...args) => {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8', windowsHide: true });
  assert.equal(result.status, 0, result.stderr);
  return result.stdout.trim();
};
async function fixture(t, { worker = false, invoke, enabled = true } = {}) {
  const container = await mkdtemp(path.join(tempRoot, 'portfolio-bridge-test-'));
  t.after(async () => {
    const resolved = path.resolve(container);
    assert.ok(resolved.startsWith(tempRoot + path.sep) && path.basename(resolved).startsWith('portfolio-bridge-test-'));
    await rm(resolved, { recursive: true, force: true });
  });
  const root = path.join(container, 'coordinator');
  await mkdir(path.join(root, 'src'), { recursive: true });
  await writeFile(path.join(root, '.gitignore'), '.agent-bridge/local/\n');
  await writeFile(path.join(root, 'src', 'work.mjs'), 'export const value = 1;\n');
  await writeFile(path.join(root, 'README.md'), 'Fixture\n');
  execute(root, 'init', '-b', 'main');
  execute(root, 'config', 'user.name', 'Bridge fixture');
  execute(root, 'config', 'user.email', 'fixture@example.invalid');
  execute(root, 'config', 'commit.gpgsign', 'false');
  const noHooks = path.join(root, '.git', 'empty-hooks');
  await mkdir(noHooks);
  execute(root, 'config', 'core.hooksPath', noHooks);
  execute(root, 'add', '.');
  execute(root, 'commit', '-m', 'Fixture baseline');
  let workspace = root;
  if (worker) {
    workspace = path.join(container, 'worker');
    execute(root, 'worktree', 'add', '-b', 'worker/task', workspace);
  }
  const bridge = createBridge(root, { invoke });
  if (enabled) await bridge.mode('bridge');
  return { root: await realpath(root), workspace: await realpath(workspace), bridge };
}
const spec = (id, workspace = '.', mode = 'inspect') => ({ id, title: 'Bounded fixture', workspace, mode, readPaths: ['src/work.mjs'], allowedPaths: mode === 'edit' ? ['src/work.mjs'] : [], objective: 'Inspect the supplied fixture or make the scoped change.', acceptance: ['Report executable evidence'], checks: [['--check', 'src/work.mjs']] });
const config = { cli: 'fake-agy', enabled: true, model: 'gemini-3.8-flash-high', subscriptionConfirmed: true, overagesDisabledConfirmed: true, timeoutSeconds: 30 };
const success = response => ({ code: 0, stdout: JSON.stringify({ status: 'SUCCESS', response }), stderr: '' });

test('task validation rejects traversal, empty scopes and unfilled templates', () => {
  assert.throws(() => validateSpec({ ...spec('p001'), readPaths: ['../private'] }), /relative/);
  assert.throws(() => validateSpec({ ...spec('p001'), objective: 'REPLACE me' }), /placeholders/);
  assert.throws(() => validateSpec({ ...spec('p001'), mode: 'edit' }), /explicit file scope/);
});
test('editing in the coordinator checkout is refused', async t => {
  const { bridge } = await fixture(t);
  await assert.rejects(bridge.prepare(spec('p002', '.', 'edit')), /separate Git worktree/);
});
test('manual report needs checks and a current coordinator review before acceptance', async t => {
  const { root, bridge } = await fixture(t);
  await bridge.prepare(spec('p003'));
  const report = path.join(root, '.agent-bridge/local/manual-report.md');
  await writeFile(report, 'Inspected the named source. No source files changed.');
  await assert.rejects(bridge.submit('p003', report), /Claim/);
  await bridge.claim('p003');
  await bridge.submit('p003', report);
  await assert.rejects(bridge.accept('p003', report), /verification/);
  await bridge.verify('p003');
  await bridge.accept('p003', report);
  assert.equal((await bridge.status()).tasks[0].status, 'accepted');
});
test('exclusive claim serializes workers and preserves the current owner', async t => {
  const { bridge } = await fixture(t);
  await bridge.prepare(spec('p004'));
  await bridge.prepare(spec('p005'));
  await bridge.claim('p004');
  await assert.rejects(bridge.claim('p005'), /already claimed/);
  await bridge.block('p004', 'Stopped manually for fixture');
  await bridge.claim('p005');
  await bridge.block('p005', 'Fixture finished');
});
test('immutable task changes are detected and failed claims release their lock', async t => {
  const { root, bridge } = await fixture(t);
  await bridge.prepare(spec('p006'));
  await bridge.prepare(spec('p007'));
  const task = path.join(root, '.agent-bridge/local/p006/task.json');
  await writeFile(task, await readFile(task, 'utf8') + ' ');
  await assert.rejects(bridge.claim('p006'), /Immutable task/);
  await bridge.claim('p007');
  await bridge.block('p007', 'Fixture finished');
});
test('CLI dispatch pins the model, verifies edits and invalidates acceptance after a source change', async t => {
  let workspace;
  const fixtureData = await fixture(t, { worker: true, invoke: async (cli, args, options) => {
    assert.equal(cli, 'fake-agy');
    assert.equal(args[args.indexOf('--model') + 1], config.model);
    assert.equal(args[args.indexOf('--print-timeout') + 1], '30s');
    assert.ok(!args.includes('--continue') && !args.includes('--dangerously-skip-permissions'));
    assert.equal(options.cwd, workspace);
    await writeFile(path.join(workspace, 'src/work.mjs'), 'export const value = 2;\n');
    return success('Changed only src/work.mjs. Node syntax check is assigned to the coordinator.');
  } });
  workspace = fixtureData.workspace;
  const { root, bridge } = fixtureData;
  await bridge.prepare(spec('p008', workspace, 'edit'));
  assert.equal((await bridge.run('p008', config)).status, 'ready_for_review');
  assert.deepEqual((await bridge.verify('p008')).files, ['src/work.mjs']);
  const review = path.join(root, '.agent-bridge/local/review.md');
  await writeFile(review, 'Reviewed the source diff and current executable syntax evidence.');
  await writeFile(path.join(workspace, 'src/work.mjs'), 'export const value = 3;\n');
  await assert.rejects(bridge.accept('p008', review), /Current source/);
  await bridge.verify('p008');
  await bridge.accept('p008', review);
});
test('out-of-scope worker edits are preserved and block a claimed success', async t => {
  let workspace;
  const f = await fixture(t, { worker: true, invoke: async () => {
    await writeFile(path.join(workspace, 'README.md'), 'Unassigned edit\n');
    return success('Everything is complete.');
  } });
  workspace = f.workspace;
  await f.bridge.prepare(spec('p009', workspace, 'edit'));
  await assert.rejects(f.bridge.run('p009', config), /Out-of-scope/);
  assert.equal((await f.bridge.status()).tasks[0].status, 'blocked');
  assert.match(await readFile(path.join(workspace, 'README.md'), 'utf8'), /Unassigned/);
});
test('unknown-model errors and permission soft-denials block completion and bound retries', async t => {
  let calls = 0;
  const { bridge } = await fixture(t, { invoke: async () => ++calls === 1
    ? { code: 1, stdout: JSON.stringify({ status: 'ERROR', error: 'Unknown pinned model' }), stderr: '' }
    : { ...success('Done'), stderr: 'Tool soft-denied: permission required' } });
  await bridge.prepare(spec('p010'));
  await assert.rejects(bridge.run('p010', config), /Unknown pinned model/);
  await assert.rejects(bridge.run('p010', config), /unavailable permissions/);
  await assert.rejects(bridge.run('p010', config), /maximum two attempts/);
  assert.equal(calls, 2);
});
test('failed deterministic checks cannot produce an accepted task', async t => {
  const { root, bridge } = await fixture(t, { invoke: async () => success('Inspected source.') });
  await bridge.prepare({ ...spec('p011'), checks: [['--eval', 'process.exit(7)']] });
  await bridge.run('p011', config);
  await assert.rejects(bridge.verify('p011'), /Checks failed/);
  const review = path.join(root, '.agent-bridge/local/review.md');
  await writeFile(review, 'A reviewer cannot override a failed required executable check.');
  await assert.rejects(bridge.accept('p011', review), /verification/);
});
test('unconfirmed billing or a different model never invokes the worker', async t => {
  let calls = 0;
  const { bridge } = await fixture(t, { invoke: async () => { calls++; return success('No'); } });
  await bridge.prepare(spec('p012'));
  await assert.rejects(bridge.run('p012', { ...config, subscriptionConfirmed: false }), /Confirm/);
  await assert.rejects(bridge.run('p012', { ...config, overagesDisabledConfirmed: 'false' }), /Confirm/);
  await assert.rejects(bridge.run('p012', { ...config, model: '' }), /requires Gemini 3.8 Flash High/);
  await assert.rejects(bridge.run('p012', { ...config, model: 'gemini-3.8-flash-medium' }), /No fallback/);
  assert.equal(calls, 0);
  assert.equal((await bridge.status()).tasks[0].attempts, 0);
});
test('normal mode is the default and switching off preserves config without dispatching', async t => {
  let calls = 0;
  const { root, bridge } = await fixture(t, { enabled: false, invoke: async () => { calls++; return success('No'); } });
  assert.equal((await bridge.mode()).mode, 'normal');
  await bridge.prepare(spec('p016'));
  await assert.rejects(bridge.claim('p016'), /dispatch is off/);
  await assert.rejects(bridge.run('p016', { ...config, enabled: false }), /dispatch is off/);
  await bridge.mode('bridge');
  const localConfig = path.join(root, '.agent-bridge/local/config.json');
  const existing = JSON.parse(await readFile(localConfig, 'utf8'));
  await writeFile(localConfig, JSON.stringify({ ...existing, cli: 'kept-executable', subscriptionConfirmed: true }));
  await bridge.claim('p016');
  await assert.rejects(bridge.mode('normal'), /active worker/);
  await bridge.block('p016', 'Fixture worker finished');
  await bridge.mode('normal');
  const after = JSON.parse(await readFile(localConfig, 'utf8'));
  assert.equal(after.enabled, false);
  assert.equal(after.cli, 'kept-executable');
  assert.equal(after.subscriptionConfirmed, true);
  assert.equal(after.model, 'gemini-3.8-flash-high');
  assert.equal(calls, 0);
});

test('a branch switch at the same commit is rejected', async t => {
  const { root, bridge } = await fixture(t);
  await bridge.prepare(spec('p013'));
  execute(root, 'switch', '-c', 'unassigned-branch');
  await assert.rejects(bridge.claim('p013'), /branch changed/);
});
test('recovery requires explicit stopped-worker evidence and exposes lock ownership', async t => {
  const { bridge } = await fixture(t);
  await bridge.prepare(spec('p014'));
  await bridge.claim('p014');
  assert.equal((await bridge.status()).lock.id, 'p014');
  await assert.rejects(bridge.recover('p014', 'PID ended'), /Stop the worker/);
  await bridge.recover('p014', 'worker-stopped: fixture IDE stopped; source diff inspected and preserved');
  const status = await bridge.status();
  assert.equal(status.tasks[0].status, 'blocked');
  assert.equal(status.lock, null);
});
test('fingerprints distinguish changes redistributed across multiple files', async t => {
  let workspace;
  const f = await fixture(t, { worker: true, invoke: async () => {
    await writeFile(path.join(workspace, 'a'), '');
    await writeFile(path.join(workspace, 'b'), 'bc');
    return success('Added the two allowed fixture files.');
  } });
  workspace = f.workspace;
  await f.bridge.prepare({ ...spec('p015', workspace, 'edit'), allowedPaths: ['a', 'b'], checks: [['--eval', 'process.exit(0)']] });
  await f.bridge.run('p015', config);
  await f.bridge.verify('p015');
  const review = path.join(f.root, '.agent-bridge/local/review.md');
  await writeFile(review, 'Reviewed both files and their independently executed checks.');
  await writeFile(path.join(workspace, 'a'), 'b');
  await writeFile(path.join(workspace, 'b'), 'c');
  await assert.rejects(f.bridge.accept('p015', review), /Current source/);
});

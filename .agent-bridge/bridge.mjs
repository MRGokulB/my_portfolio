import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile, open, unlink, readdir, realpath, lstat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const hash = value => createHash('sha256').update(value).digest('hex');
const same = (a, b) => process.platform === 'win32' ? a.toLowerCase() === b.toLowerCase() : a === b;
const git = (cwd, ...args) => {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8', windowsHide: true, maxBuffer: 2 ** 22 });
  if (result.error || result.status !== 0) throw new Error(result.error?.message || result.stderr.trim());
  return result.stdout.trimEnd();
};
const json = async file => JSON.parse(await readFile(file, 'utf8'));
const save = (file, value) => writeFile(file, JSON.stringify(value, null, 2) + '\n');
const idPattern = /^[a-z][a-z0-9-]{1,47}$/;
const workerModel = 'gemini-3.8-flash-high';
const validPath = value => typeof value === 'string' && value.length > 0 && !path.isAbsolute(value) && !value.includes('\\') && !value.split('/').some(part => ['..', '.git'].includes(part));

export function validateSpec(spec) {
  if (!idPattern.test(spec.id)) throw new Error('Use an ID such as p001 or contact-spacing.');
  if (!['inspect', 'edit'].includes(spec.mode)) throw new Error('mode must be inspect or edit.');
  if (typeof spec.title !== 'string' || !spec.title.trim() || typeof spec.objective !== 'string' || !spec.objective.trim()) throw new Error('A title and objective are required.');
  if (JSON.stringify(spec).length > 12000 || /REPLACE/.test(JSON.stringify(spec))) throw new Error('Bound the task to 12KB and replace template placeholders.');
  for (const key of ['readPaths', 'allowedPaths', 'acceptance', 'checks']) if (!Array.isArray(spec[key])) throw new Error(`${key} must be an array.`);
  if (![...spec.readPaths, ...spec.allowedPaths].every(validPath)) throw new Error('Use relative forward-slash paths without traversal or .git.');
  if (spec.mode === 'inspect' && spec.allowedPaths.length) throw new Error('Inspection tasks cannot allow edits.');
  if (spec.mode === 'edit' && !spec.allowedPaths.length) throw new Error('Editing tasks need an explicit file scope.');
  if (!spec.acceptance.length || !spec.acceptance.every(item => typeof item === 'string' && item.trim())) throw new Error('Observable acceptance criteria are required.');
  if (!spec.checks.length || spec.checks.length > 8 || !spec.checks.every(args => Array.isArray(args) && args.length > 0 && args.length <= 20 && args.every(arg => typeof arg === 'string'))) throw new Error('Provide 1–8 Node check argument arrays.');
  return spec;
}

export async function invokeCli(command, args, { cwd, timeoutSeconds }) {
  // Inference uses the official executable and argument arrays, never a shell command string.
  const env = { ...process.env };
  for (const key of ['GEMINI_API_KEY', 'GOOGLE_API_KEY', 'GOOGLE_APPLICATION_CREDENTIALS', 'AGY_ADC_AUTH', 'GOOGLE_GENAI_USE_VERTEXAI']) delete env[key];
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, env, windowsHide: true, shell: false });
    let stdout = '', stderr = '', failure;
    const stop = reason => {
      failure = reason;
      if (child.pid && process.platform === 'win32') spawnSync('taskkill', ['/PID', String(child.pid), '/T', '/F'], { windowsHide: true, stdio: 'ignore' });
      else child.kill('SIGTERM');
    };
    const timer = setTimeout(() => stop('Worker timeout; inspect the preserved worktree before retrying.'), (timeoutSeconds + 10) * 1000);
    child.stdout.on('data', data => { stdout += data; if (stdout.length > 8 * 1024 * 1024) stop('Worker output exceeded 8MB.'); });
    child.stderr.on('data', data => { stderr += data; if (stderr.length > 2 * 1024 * 1024) stop('Worker diagnostics exceeded 2MB.'); });
    child.once('error', error => { clearTimeout(timer); reject(error); });
    child.once('close', code => { clearTimeout(timer); resolve({ code, stdout, stderr, failure }); });
  });
}

export function createBridge(root, { invoke = invokeCli } = {}) {
  root = path.resolve(root);
  const local = path.join(root, '.agent-bridge', 'local');
  const lock = path.join(local, 'worker.lock');
  const configFile = path.join(local, 'config.json');
  const configuration = async () => {
    try { return await json(configFile); }
    catch (error) { if (error.code === 'ENOENT') return { cli: 'agy', enabled: false, model: workerModel, subscriptionConfirmed: false, overagesDisabledConfirmed: false, timeoutSeconds: 900 }; throw error; }
  };
  const dir = id => { if (!idPattern.test(id)) throw new Error('Invalid task ID.'); return path.join(local, id); };
  const load = async id => {
    const folder = dir(id), state = await json(path.join(folder, 'state.json'));
    const raw = await readFile(path.join(folder, 'task.json'), 'utf8');
    if (hash(raw) !== state.taskHash) throw new Error('Immutable task changed. Create a new task rather than rewriting it.');
    return { folder, state, task: JSON.parse(raw) };
  };
  const update = async (job, fields) => { Object.assign(job.state, fields, { updatedAt: new Date().toISOString() }); await save(path.join(job.folder, 'state.json'), job.state); };
  const release = async id => {
    const owner = await json(lock);
    if (owner.id !== id) throw new Error('The worker lock belongs to another task.');
    await unlink(lock);
  };
  const inspect = async task => {
    if (git(task.workspace, 'rev-parse', 'HEAD') !== task.baseCommit) throw new Error('Worker HEAD changed. Do not commit or switch branches during a task.');
    if (git(task.workspace, 'branch', '--show-current') !== task.branch) throw new Error('Worker branch changed during the task.');
    const tracked = git(task.workspace, 'diff', '--name-only', '--no-renames', '-z', 'HEAD').split('\0').filter(Boolean);
    const untracked = git(task.workspace, 'ls-files', '--others', '--exclude-standard', '-z').split('\0').filter(Boolean);
    const files = [...new Set([...tracked, ...untracked])].sort();
    const outside = files.filter(file => !task.allowedPaths.some(allowed => allowed.endsWith('/') ? file.startsWith(allowed) : file === allowed));
    if (outside.length) throw new Error('Out-of-scope changes preserved for review: ' + outside.join(', '));
    const digest = createHash('sha256');
    digest.update(JSON.stringify({ head: task.baseCommit, branch: task.branch, index: git(task.workspace, 'diff', '--raw', '-z', 'HEAD') }));
    for (const file of files) {
      const absolute = path.join(task.workspace, file);
      try {
        const info = await lstat(absolute);
        if (info.isSymbolicLink()) throw new Error('Changed symlinks require coordinator review.');
        const resolved = await realpath(absolute);
        if (!resolved.startsWith(task.workspace + path.sep)) throw new Error('Changed path leaves the worktree.');
        const content = await readFile(absolute);
        digest.update(JSON.stringify({ file, type: 'file', mode: info.mode, length: content.length, sha256: hash(content) }));
      } catch (error) { if (error.code === 'ENOENT') digest.update(JSON.stringify({ file, type: 'deleted' })); else throw error; }
    }
    return { files, fingerprint: digest.digest('hex') };
  };
  async function claim(id, worker) {
    const config = await configuration();
    if (config.enabled !== true) throw new Error('Normal mode: bridge dispatch is off. Use mode bridge explicitly for delegated work.');
    if (config.model !== workerModel) throw new Error('This bridge requires Gemini 3.8 Flash High. No fallback is allowed.');
    await mkdir(local, { recursive: true });
    const handle = await open(lock, 'wx').catch(error => { if (error.code === 'EEXIST') throw new Error('A worker is already claimed. Use status; do not steal its lock.'); throw error; });
    await handle.writeFile(JSON.stringify({ id, worker, pid: process.pid, startedAt: new Date().toISOString() }));
    await handle.close();
    try {
      const job = await load(id);
      if (!['prepared', 'blocked'].includes(job.state.status) || job.state.attempts >= 2) throw new Error('Task is not dispatchable; maximum two attempts. Return it to the coordinator.');
      await inspect(job.task);
      await update(job, { status: 'running', worker, attempts: job.state.attempts + 1, blocker: null });
      return job;
    } catch (error) { await release(id); throw error; }
  }
  async function prompt(id) {
    const { task } = await load(id);
    const tool = path.join(root, '.agent-bridge', 'bridge.mjs').replaceAll('\\', '/');
    return [
      'You are the bounded Antigravity worker. Your workspace is exactly: ' + task.workspace,
      'Required worker model: Gemini 3.8 Flash High (' + workerModel + '). Do not substitute another model. Bridge mode must be on; independent normal work has no task-ticket requirement.',
      'Read applicable AGENTS.md/GEMINI.md, .agent-bridge/PROTOCOL.md and the named files. Do not read the whole repo or transcript.',
      'The coordinator owns task/state/review files. Do not change them directly. Do not commit, merge, publish, install dependencies or spawn agents unless the task explicitly authorizes it.',
      'Implement only the scope below. Stop and report a blocker if a scope change or unavailable permission is needed. Never invent passing evidence.',
      'In manual IDE mode, claim first using: node "' + tool + '" claim ' + task.id,
      'For a headless run the launcher has already claimed it; do not claim or submit again.',
      JSON.stringify(task, null, 2),
      'End with a factual report of at most 250 words: changed paths, acceptance evidence, commands/exit codes, limits. Do not mark the task accepted.',
      'Manual mode: save that report as .agent-bridge/local/' + task.id + '-report.md in YOUR worktree, then run node "' + tool + '" submit ' + task.id + ' <absolute-report-path>. Stop after submission.',
    ].join('\n\n');
  }
  async function finish(job, report) {
    await writeFile(path.join(job.folder, 'report.md'), report);
    const source = await inspect(job.task);
    await update(job, { status: 'ready_for_review', ...source });
  }
  return {
    async mode(value) {
      const config = await configuration();
      if (value !== undefined) {
        if (!['normal', 'bridge'].includes(value)) throw new Error('Use mode normal or mode bridge.');
        if (value === 'normal') {
          try { await readFile(lock); throw new Error('Finish, block or recover the active worker before switching bridge off.'); }
          catch (error) { if (error.code !== 'ENOENT') throw error; }
        }
        config.enabled = value === 'bridge';
        config.model = workerModel;
        await mkdir(local, { recursive: true });
        await save(configFile, config);
      }
      return { mode: config.enabled === true ? 'bridge' : 'normal', model: workerModel, modelPolicy: 'Required for bridge runs; ordinary IDE selection is separate.' };
    },
    async prepare(spec) {
      validateSpec(spec);
      const workspace = await realpath(path.resolve(root, spec.workspace || '.'));
      const toplevel = await realpath(git(workspace, 'rev-parse', '--show-toplevel'));
      if (!same(workspace, toplevel)) throw new Error('workspace must be a Git worktree root.');
      if (!same(git(root, 'rev-parse', '--path-format=absolute', '--git-common-dir'), git(workspace, 'rev-parse', '--path-format=absolute', '--git-common-dir'))) throw new Error('Worker must belong to this Git repository.');
      if (spec.mode === 'edit' && same(workspace, await realpath(root))) throw new Error('Editing needs a separate Git worktree; preserve the coordinator checkout.');
      if (git(workspace, 'status', '--porcelain=v1')) throw new Error('Worker worktree must start clean. Preserve existing changes first.');
      await mkdir(local, { recursive: true });
      const folder = dir(spec.id);
      await mkdir(folder); // Exclusive: an existing task can never be overwritten.
      const task = { ...spec, workspace, baseCommit: git(workspace, 'rev-parse', 'HEAD'), branch: git(workspace, 'branch', '--show-current') };
      if (!task.branch) throw new Error('Use a named worker branch.');
      const raw = JSON.stringify(task, null, 2) + '\n';
      await writeFile(path.join(folder, 'task.json'), raw);
      await save(path.join(folder, 'state.json'), { status: 'prepared', attempts: 0, taskHash: hash(raw), createdAt: new Date().toISOString() });
      await writeFile(path.join(folder, 'prompt.md'), await prompt(spec.id));
      return { id: spec.id, workspace, status: 'prepared' };
    },
    claim: id => claim(id, 'antigravity-ide'),
    prompt,
    async submit(id, reportFile) {
      const job = await load(id);
      if (job.state.status !== 'running' || job.state.worker !== 'antigravity-ide') throw new Error('Claim this task in manual mode first.');
      const resolved = await realpath(reportFile);
      if (!resolved.startsWith(job.task.workspace + path.sep) || !resolved.endsWith('.md')) throw new Error('Report must be a Markdown file in the worker worktree.');
      const report = await readFile(resolved, 'utf8');
      if (!report.trim() || report.length > 10000) throw new Error('Provide a nonempty, bounded report.');
      try { await finish(job, report); } catch (error) { await update(job, { status: 'blocked', blocker: error.message }); throw error; } finally { await release(id); }
    },
    async run(id, configOverride) {
      const config = configOverride || await configuration();
      if (config.enabled !== true) throw new Error('Normal mode: bridge dispatch is off. Use mode bridge explicitly.');
      if (config.model !== workerModel) throw new Error('This bridge requires Gemini 3.8 Flash High: ' + workerModel + '. No fallback is allowed.');
      if (config.subscriptionConfirmed !== true || config.overagesDisabledConfirmed !== true) throw new Error('Confirm personal subscription sign-in and disabled overages in local/config.json.');
      const timeoutSeconds = config.timeoutSeconds ?? 900;
      if (!Number.isInteger(timeoutSeconds) || timeoutSeconds < 10 || timeoutSeconds > 1800) throw new Error('Set a timeout from 10 to 1800 seconds.');
      const job = await claim(id, 'antigravity-cli');
      try {
        const args = ['-p', await prompt(id), '--model', config.model, '--output-format', 'json', '--print-timeout', timeoutSeconds + 's'];
        const result = await invoke(config.cli || 'agy', args, { cwd: job.task.workspace, timeoutSeconds });
        await save(path.join(job.folder, 'cli-result.json'), result);
        if (result.failure) throw new Error(result.failure);
        const envelope = JSON.parse(result.stdout);
        if (result.code !== 0 || envelope.status !== 'SUCCESS') throw new Error(envelope.error || 'CLI failed; inspect cli-result.json.');
        if (envelope.denied_actions?.length || /soft[- ]denied|permission (denied|required)|requires (approval|confirmation)/i.test(result.stderr)) throw new Error('CLI reported unavailable permissions; a successful exit is not completion.');
        if (typeof envelope.response !== 'string' || !envelope.response.trim()) throw new Error('Worker returned no report.');
        await finish(job, envelope.response);
      } catch (error) { await update(job, { status: 'blocked', blocker: error.message }); throw error; }
      finally { await release(id); }
      return { status: 'ready_for_review', report: path.join(job.folder, 'report.md') };
    },
    async verify(id) {
      const job = await load(id);
      if (!['ready_for_review', 'verified'].includes(job.state.status)) throw new Error('A worker report must be ready first.');
      const source = await inspect(job.task), results = [];
      for (const args of job.task.checks) {
        const result = spawnSync(process.execPath, args, { cwd: job.task.workspace, encoding: 'utf8', timeout: 120000, windowsHide: true, maxBuffer: 2 ** 20 });
        results.push({ args, code: result.status, error: result.error?.message, stdout: result.stdout, stderr: result.stderr });
      }
      await save(path.join(job.folder, 'checks.json'), results);
      const after = await inspect(job.task);
      if (source.fingerprint !== after.fingerprint) throw new Error('Checks changed source; review and verify again.');
      const passed = results.every(result => result.code === 0 && !result.error);
      await update(job, { status: passed ? 'verified' : 'ready_for_review', ...after, checksPassed: passed });
      if (!passed) throw new Error('Checks failed. Inspect checks.json and request a bounded fix.');
      return { status: 'verified', files: after.files };
    },
    async accept(id, reviewFile) {
      const job = await load(id), source = await inspect(job.task);
      if (job.state.status !== 'verified' || !job.state.checksPassed || source.fingerprint !== job.state.fingerprint) throw new Error('Current source must pass verification before acceptance.');
      const review = await readFile(reviewFile, 'utf8');
      if (review.trim().length < 30) throw new Error('Record the coordinator review, evidence and remaining limits.');
      await writeFile(path.join(job.folder, 'review.md'), review);
      await update(job, { status: 'accepted' });
    },
    async block(id, reason) {
      const job = await load(id);
      if (job.state.status !== 'running' || job.state.worker !== 'antigravity-ide') throw new Error('Only a claimed manual worker can report a blocker here.');
      await update(job, { status: 'blocked', blocker: reason || 'Worker requests coordinator help.' });
      await release(id);
    },
    async recover(id, reason) {
      // Explicit coordinator recovery, never an automatic lease or PID-based lock steal.
      if (!reason?.startsWith('worker-stopped:') || reason.length < 40) throw new Error('Stop the worker and inspect its processes/diff first; provide "worker-stopped: <what you checked>".');
      const job = await load(id), owner = await json(lock);
      if (owner.id !== id || job.state.status !== 'running') throw new Error('Recovery requires this task to own a running lock.');
      if (owner.worker === 'antigravity-cli') {
        let live = false;
        try { process.kill(owner.pid, 0); live = true; } catch (error) { if (error.code !== 'ESRCH') live = true; }
        if (live) throw new Error('The CLI launcher is still active. Stop its task before recovery.');
      }
      await update(job, { status: 'blocked', blocker: reason });
      await release(id);
    },
    async status() {
      await mkdir(local, { recursive: true });
      const entries = await readdir(local, { withFileTypes: true }), rows = [];
      for (const entry of entries.filter(entry => entry.isDirectory() && idPattern.test(entry.name))) {
        try { const { state, task } = await load(entry.name); rows.push({ id: task.id, title: task.title, status: state.status, attempts: state.attempts, blocker: state.blocker }); }
        catch (error) { rows.push({ id: entry.name, status: 'invalid', blocker: error.message }); }
      }
      let owner = null;
      try { owner = await json(lock); } catch (error) { if (error.code !== 'ENOENT') throw error; }
      return { mode: (await configuration()).enabled === true ? 'bridge' : 'normal', model: workerModel, tasks: rows, lock: owner };
    },
    async doctor() {
      const defaultExe = process.platform === 'win32' ? path.join(process.env.LOCALAPPDATA || '', 'agy', 'bin', 'agy.exe') : 'agy';
      const choices = ['agy', defaultExe];
      let detected;
      for (const cli of choices) {
        const result = spawnSync(cli, ['--version'], { encoding: 'utf8', windowsHide: true, timeout: 10000 });
        if (!result.error && result.status === 0) { detected = { executable: cli, version: result.stdout.trim() }; break; }
      }
      return { node: process.version, repository: git(root, 'rev-parse', '--show-toplevel'), branch: git(root, 'branch', '--show-current'), mode: (await configuration()).enabled === true ? 'bridge' : 'normal', requiredWorkerModel: workerModel, antigravityCli: detected || 'not found', authAndQuota: 'Not checked. No model request or credential read was made.', next: detected ? 'Sign in personally, disable overages and confirm the required High model in agy models.' : 'Manual IDE handoff is available; install the official agy CLI for automatic dispatch.' };
    },
  };
}

if (process.argv[1] && same(path.resolve(process.argv[1]), fileURLToPath(import.meta.url))) {
  const bridge = createBridge(fileURLToPath(new URL('../', import.meta.url)));
  const [command, id, extra] = process.argv.slice(2);
  try {
    let result;
    if (command === 'mode') result = await bridge.mode(id);
    else if (command === 'prepare') result = await bridge.prepare(await json(id));
    else if (command === 'prompt') result = await bridge.prompt(id);
    else if (['claim', 'run', 'verify'].includes(command)) result = await bridge[command](id);
    else if (['submit', 'accept', 'block', 'recover'].includes(command)) result = await bridge[command](id, extra);
    else if (['status', 'doctor'].includes(command)) result = await bridge[command]();
    else throw new Error('Commands: mode [normal|bridge] | doctor | prepare <spec.json> | status | prompt <id> | claim <id> | submit <id> <report.md> | block <id> <reason> | recover <id> <worker-stopped: reason> | run <id> | verify <id> | accept <id> <review.md>');
    console.log(typeof result === 'string' ? result : JSON.stringify(result ?? { status: 'ok' }, null, 2));
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}

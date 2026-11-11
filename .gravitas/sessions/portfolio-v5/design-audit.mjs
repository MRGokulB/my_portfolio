import { preview } from 'vite';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { writeFile } from 'node:fs/promises';
const stage = process.argv[2] || 'page';
const root = '.gravitas/sessions/portfolio-v5';
const files = [
  'src/styles/globals.css',
  'src/styles/tokens.css',
  'src/styles/base.css',
  'src/styles/work-v5.css',
  'src/styles/inner-v5.css',
  'src/components/Layout.jsx',
  'src/components/ContactBanner.jsx',
  'src/components/PageHeading.jsx',
  'src/components/ProjectCard.jsx',
  'src/pages/ProjectPage.jsx',
  ...[
    'Hero',
    'Projects',
    'Introduction',
    'AboutPreview',
    'Experience',
    'About',
    'Skills',
    'Education',
    'WorksDirectory',
    'Contact',
  ].map((n) => `src/components/sections/${n}.jsx`),
];
const server = await preview({
  build: { outDir: root + '/build' },
  preview: { host: '127.0.0.1', port: 4185, strictPort: true },
});
try {
  const routes =
    stage === 'hero' ? [''] : ['', '#/works', '#/about', '#/contact', '#/works/enclavia'];
  let result;
  try {
    result = await promisify(execFile)(
      process.execPath,
      [
        'D:/FreeLance/.agents/skills/hallmark/scripts/sloplint.mjs',
        ...files,
        '--genre',
        'editorial',
        '--stage',
        stage,
        '--render',
        ...routes.flatMap((r) => ['--url', `http://127.0.0.1:4185/my_portfolio/${r}`]),
      ],
      {
        timeout: 180000,
        maxBuffer: 2000000,
        env: {
          ...process.env,
          HALLMARK_PUPPETEER: 'C:/Users/Lenovo/AppData/Local/npm-cache/_npx/110f701c48e68d66',
        },
      }
    );
  } catch (error) {
    result = error;
    process.exitCode = 1;
  }
  const output = (result.stdout || '') + (result.stderr || '');
  await writeFile(root + `/hallmark-${stage}.log`, output);
  if (stage === 'page') {
    const summary = output.split('\n').find((line) => line.startsWith('sloplint:'));
    await writeFile(
      root + '/design-evidence.json',
      JSON.stringify(
        { stage, summary, verdict: process.exitCode ? 'FAIL' : 'PASS', output },
        null,
        2
      ) + '\n'
    );
  }
  console.log(output);
} finally {
  await new Promise((resolve) => server.httpServer.close(resolve));
}

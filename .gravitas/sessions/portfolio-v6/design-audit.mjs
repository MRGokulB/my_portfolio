import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { writeFile } from 'node:fs/promises';
const files = [
  'src/styles/signal.css',
  'src/styles/signal-about.css',
  'src/components/signal/SignalHome.jsx',
  'src/components/signal/PathSculpture.jsx',
  'src/pages/AboutPage.jsx',
  'src/pages/ProjectPage.jsx',
  'src/components/Layout.jsx',
];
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
      'page',
      '--render',
      ...['', '#/works', '#/about', '#/contact', '#/works/enclavia'].flatMap(
        (route) => ['--url', 'http://127.0.0.1:3032/my_portfolio/' + route],
      ),
    ],
    {
      timeout: 180000,
      maxBuffer: 3000000,
      env: {
        ...process.env,
        HALLMARK_PUPPETEER:
          'C:/Users/Lenovo/AppData/Local/npm-cache/_npx/110f701c48e68d66',
      },
    },
  );
} catch (error) {
  result = error;
  process.exitCode = 1;
}
const output = (result.stdout || '') + (result.stderr || '');
await writeFile('.gravitas/sessions/portfolio-v6/hallmark-page.log', output);
console.log(
  output
    .split('\n')
    .filter((line) => /sloplint:|FAIL|WARN|REFLEX/.test(line))
    .slice(-35)
    .join('\n'),
);

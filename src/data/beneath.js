import { portfolioData } from './portfolio';
import { records } from './projectRecords';

const asset = (path) => import.meta.env.BASE_URL + 'assets/' + path;
const step = (id, key) => records[id].steps.find(([k]) => k === key);
const enclaviaWork = portfolioData.experience.find((job) => job.id === 1).achievements;

export const layerNames = {
  interface: 'Interface',
  intelligence: 'Intelligence',
  infrastructure: 'Infrastructure',
};

// Each specimen pairs a real (or labelled) surface with a drawing of what sits
// beneath it. Point text comes only from projectRecords.js and portfolio.js.
export const specimens = {
  enclavia: {
    slug: 'enclavia',
    surface: {
      src: asset('enclavia-showcase.jpg'),
      width: 1440,
      height: 900,
      alt: 'Enclavia.ai platform page headed “The complete Intelligence OS”, with a system topology card and a Deploy Platform button.',
    },
    caption: 'Enclavia.ai, captured from the live site. Move the loupe or pick a mark to see what sits beneath; the drawing is reconstructed from my project notes.',
    rest: 'gateway',
    points: [
      {
        id: 'prerender',
        x: 0.3,
        y: 0.27,
        layer: 'interface',
        title: 'Prerendered pages',
        io: [step(1, 'render')[2], step(1, 'render')[3]],
        note: step(1, 'render')[4],
      },
      {
        id: 'gateway',
        x: 0.706,
        y: 0.379,
        layer: 'intelligence',
        title: 'LLM gateway',
        io: ['Model request', 'Structured output'],
        note: enclaviaWork[3],
      },
      {
        id: 'package',
        x: 0.303,
        y: 0.546,
        layer: 'infrastructure',
        title: 'Brotli Nginx image',
        io: [step(1, 'package')[2], step(1, 'package')[3]],
        note: step(1, 'package')[4],
      },
      {
        id: 'deploy',
        x: 0.866,
        y: 0.067,
        layer: 'infrastructure',
        title: 'Cloud Run delivery',
        io: [step(1, 'deploy')[2], step(1, 'deploy')[3]],
        note: step(1, 'deploy')[4],
      },
    ],
  },
  'javascript-universe': {
    slug: 'javascript-universe',
    surface: {
      src: asset('javascript-universe-hero.webp'),
      width: 1440,
      height: 900,
      alt: 'JavaScript Universe home: “Watch JavaScript execute beneath the syntax”, beside a Call Stack versus Heap Allocation module.',
    },
    caption: 'JavaScript Universe, captured from the live site. The drawing beneath is reconstructed from the project description.',
    rest: 'model',
    points: [
      {
        id: 'shell',
        x: 0.235,
        y: 0.46,
        layer: 'interface',
        title: 'Next.js 16 and TypeScript',
        io: ['Lesson route', 'Interactive module'],
        note: 'The platform is written in TypeScript on Next.js 16 and styled with Tailwind CSS.',
      },
      {
        id: 'model',
        x: 0.69,
        y: 0.5,
        layer: 'interface',
        title: 'V8 runtime model',
        io: ['Code beat', 'Stack and heap state'],
        note: 'It models V8 runtime internals: execution context stacks, heap memory allocations and closures.',
      },
      {
        id: 'scroll',
        x: 0.73,
        y: 0.64,
        layer: 'interface',
        title: 'Scroll storytelling',
        io: ['Scroll position', 'Animation beat'],
        note: 'GSAP ScrollTrigger turns scrolling into cinematic, step-by-step storytelling.',
      },
      {
        id: 'modules',
        x: 0.725,
        y: 0.76,
        layer: 'interface',
        title: 'Micro-frontends',
        io: ['Topic', 'Independent module'],
        note: 'The platform is built as micro-frontends; its topic modules run from memory to the event loop.',
      },
    ],
  },
  'dsa-universe': {
    slug: 'dsa-universe',
    surface: {
      src: asset('dsa-universe-hero.webp'),
      width: 1440,
      height: 900,
      alt: 'DSA Universe home: “Data structures mapped to physical memory”, above cards for arrays, lists, stacks, trees, graphs and dynamic programming.',
    },
    caption: 'DSA Universe, captured from the live site. The drawing beneath is reconstructed from the project description.',
    rest: 'arrays',
    points: [
      {
        id: 'repo',
        x: 0.23,
        y: 0.36,
        layer: 'interface',
        title: 'Micro-frontend monorepo',
        io: ['Data structure', 'Independent app'],
        note: 'A decoupled micro-frontend monorepo built with Next.js 16, TypeScript and Tailwind CSS.',
      },
      {
        id: 'arrays',
        x: 0.145,
        y: 0.66,
        layer: 'interface',
        title: 'Contiguous memory',
        io: ['Array index', 'Memory address'],
        note: 'Arrays are drawn as contiguous memory allocation, with pointer arithmetic made visible.',
      },
      {
        id: 'lists',
        x: 0.287,
        y: 0.66,
        layer: 'interface',
        title: 'Cycle detection',
        io: ['Linked nodes', 'Cycle found'],
        note: 'Linked structures follow their pointers, including cycle detection.',
      },
      {
        id: 'motion',
        x: 0.6,
        y: 0.66,
        layer: 'interface',
        title: 'Reactive animation',
        io: ['Algorithm step', 'Animated state'],
        note: 'Reactive GSAP animations step through each algorithm’s mechanics.',
      },
    ],
  },
  'proposal-engine': {
    slug: 'proposal-engine',
    surface: {
      src: asset('plates/registration-1168.webp'),
      srcSet: asset('plates/registration-640.webp') + ' 640w, ' + asset('plates/registration-1168.webp') + ' 1168w',
      width: 1168,
      height: 880,
      alt: 'Illustration: a paper sheet, an orange acrylic grid and a clear plate stacked above a machined metal base.',
    },
    caption: 'Editorial illustration of a private system. The drawing beneath follows the four recorded steps.',
    rest: 'queue',
    points: records[11].steps.map(([key, title, input, output, note], index) => ({
      id: key,
      ...[
        { x: 0.47, y: 0.24 },
        { x: 0.4, y: 0.45 },
        { x: 0.55, y: 0.63 },
        { x: 0.6, y: 0.79 },
      ][index],
      layer: index === 1 ? 'intelligence' : index === 0 ? 'interface' : 'infrastructure',
      title,
      io: [input, output],
      note,
    })),
  },
};

export const specimenFor = (slug) => specimens[slug];

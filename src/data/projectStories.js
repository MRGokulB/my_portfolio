// Explanatory sketches based on portfolio.js, not live system telemetry.
export const projectStories = [
  {
    id: 'enclavia',
    projectId: 1,
    name: 'Enclavia.ai',
    kind: 'Enterprise AI platform',
    color: 'cloud',
    layout: 'system',
    image: 'enclavia-showcase.jpg',
    premise: 'An interface is only the beginning.',
    description: 'Explore the web, AI, data, and deployment pieces behind an enterprise platform.',
    caption: 'Conceptual system map. Select a component to explore.',
    nodes: [
      {
        id: 'interface',
        title: 'Web interface',
        tech: 'React 19',
        icon: 'web',
        note: 'Prerendered pages',
        heading: 'Prerender the interface.',
        detail:
          'The project combines React interfaces with build-time prerendering for SEO and answer-engine discovery.',
      },
      {
        id: 'services',
        title: 'AI services',
        tech: 'Python / FastAPI',
        icon: 'api',
        note: 'Modular product suite',
        heading: 'Keep AI behind a clear API.',
        detail:
          'Python and FastAPI support the AI product suite. The service layer connects the interface and data in this overview.',
      },
      {
        id: 'retrieval',
        title: 'Vector storage',
        tech: 'PostgreSQL / pgvector',
        icon: 'data',
        note: 'Searchable context',
        heading: 'Give the system a data foundation.',
        detail:
          'PostgreSQL and pgvector form the data layer shown here, connecting structured records with vector search.',
      },
      {
        id: 'runtime',
        title: 'Cloud deployment',
        tech: 'Docker / Nginx / Cloud Run',
        icon: 'cloud',
        note: 'Containerized delivery',
        heading: 'Deploy the interface as a container.',
        detail:
          'Containerized Nginx serves Brotli-compressed assets on Cloud Run. Delivery is part of the engineering work, alongside the interface.',
      },
    ],
    edges: [
      ['interface', 'services'],
      ['services', 'retrieval'],
      ['interface', 'runtime'],
    ],
  },
  {
    id: 'proposal',
    projectId: 11,
    name: 'Proposal Capture',
    kind: 'Document automation',
    color: 'ai',
    layout: 'pipeline',
    image: 'proposal-compliance-engine.jpg',
    premise: 'From a document to a useful deliverable.',
    description:
      'Follow the workflow through interpretation, retrieval, queued work, and PDF compilation.',
    caption: 'Illustrative workflow. No documents are uploaded or processed here.',
    nodes: [
      {
        id: 'read',
        title: 'Interpret',
        tech: 'Solicitation documents',
        icon: 'document',
        note: 'Understand the request',
        heading: 'Start with the source material.',
        detail:
          'The project interprets solicitation requirements before building a proposal. This walkthrough describes the flow without using client documents.',
      },
      {
        id: 'search',
        title: 'Retrieve',
        tech: 'pgvector search',
        icon: 'search',
        note: 'Find relevant context',
        heading: 'Retrieve context by meaning.',
        detail:
          'Semantic search finds related material in the proposal workflow. pgvector is the retrieval component named in the project data.',
      },
      {
        id: 'queue',
        title: 'Orchestrate',
        tech: 'Durable job queues',
        icon: 'queue',
        note: 'Work beyond one request',
        heading: 'Let longer work finish reliably.',
        detail:
          'Asynchronous durable job queues coordinate background work instead of fitting the whole process into one request.',
      },
      {
        id: 'compile',
        title: 'Compile',
        tech: 'WeasyPrint PDF',
        icon: 'output',
        note: 'A deterministic output',
        heading: 'Finish with a repeatable document.',
        detail:
          'The pipeline ends with deterministic WeasyPrint PDF compilation. This is an explanation of the project, not a live proposal generator.',
      },
    ],
    edges: [
      ['read', 'search'],
      ['search', 'queue'],
      ['queue', 'compile'],
    ],
  },
  {
    id: 'javascript',
    projectId: 9,
    name: 'JavaScript Universe',
    kind: 'Interactive learning',
    color: 'web',
    layout: 'runtime',
    image: 'cinema/js-light-hub.webp',
    premise: 'Make an invisible runtime understandable.',
    description:
      'Step through a small closure example and watch the call stack and retained value change.',
    caption: 'Simplified teaching example, inspired by the project’s runtime visualizations.',
    nodes: [
      {
        id: 'source',
        title: 'Read the code',
        tech: 'A closure example',
        icon: 'code',
        note: 'A function returns a function',
        heading: 'Begin with something concrete.',
        detail:
          'The example creates a function that returns another function. The inner function reads name from its enclosing scope.',
      },
      {
        id: 'call',
        title: 'Call greet()',
        tech: 'Execution context',
        icon: 'stack',
        note: 'Push a frame',
        heading: 'A call creates an execution context.',
        detail:
          'Calling greet() adds its frame to this simplified call stack and creates the local name binding.',
      },
      {
        id: 'capture',
        title: 'Return the closure',
        tech: 'Lexical environment',
        icon: 'data',
        note: 'Keep access to name',
        heading: 'The frame returns. The reference survives.',
        detail:
          'greet() returns the inner function. sayHello keeps access to name through its lexical environment, even after the greet frame leaves the stack.',
      },
      {
        id: 'invoke',
        title: 'Call sayHello()',
        tech: 'Result: “Ada”',
        icon: 'output',
        note: 'Read the retained value',
        heading: 'See why the closure matters.',
        detail:
          'Calling sayHello() reads the retained name binding and returns “Ada”. Source code, calls, and retained scope become parts of one explanation.',
      },
    ],
    edges: [],
  },
];

export const closureSource = [
  'function greet() {',
  '  const name = "Ada";',
  '  return () => name;',
  '}',
  'const sayHello = greet();',
  'sayHello();',
];

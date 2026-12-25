// All the text on the site lives here, taken from the December 2026 resume.
// To replace the resume itself, overwrite public/Sadhuram_Agarwal_Resume.pdf.

export const links = {
  email: 'sadhuramyk7@gmail.com',
  phone: '+91-9874840130',
  github: 'https://github.com/sadhuram09',
  linkedin: 'https://www.linkedin.com/in/sadhuram-agarwal-175249279/',
  resume: '/Sadhuram_Agarwal_Resume.pdf',
  siteSource: 'https://github.com/sadhuram09/portfolio',
};

export const about = {
  statement: 'I build backend systems and AI agents, with limits that keep the AI under control.',
  text: 'I’m a final-year engineering student and an AI Software Engineer Intern at Autobrew. I work in Python and TypeScript on APIs, full-stack apps and cloud deployment.',
};

export const facts: [number, string, string][] = [
  [26, '', 'retry-safe steps in the deployment engine I rebuilt at Autobrew'],
  [89, '%', 'fewer tokens with the best of 7 AI context methods I tested'],
  [420, '+', 'automated tests across ATLAS and Twiggy Genie'],
  [250, '+', 'LeetCode problems solved, with the 100 Days Badge'],
];

export const tools = ['Python', 'TypeScript', 'FastAPI', 'Node.js', 'PostgreSQL', 'React', 'LangGraph', 'MCP', 'RAG', 'Docker', 'Hatchet', 'Railway', 'GitHub Actions', 'FAISS', 'ChromaDB', 'MongoDB'];

export const projects = [
  {
    id: 'atlas',
    title: 'ATLAS',
    summary: 'Five AI agents that turn a plain-English request into tested code.',
    points: [
      'Subtasks that don’t depend on each other run in parallel.',
      'AI-written code runs in a Docker sandbox with no network, read-only files and a memory limit.',
      'It switches to cheaper AI models at 70% and 90% of the budget.',
      '120+ automated tests run in GitHub Actions.',
    ],
    stack: 'Python, FastAPI, WebSockets, FAISS, Docker',
    live: 'https://atlas-hero-mu.vercel.app/#atlas',
    code: 'https://github.com/sadhuram09/atlas',
    note: '',
  },
  {
    id: 'twiggy',
    title: 'Twiggy Genie',
    summary: 'A food-ordering backend with an AI agent that can’t place an order by itself.',
    points: [
      'Login, search, cart, checkout and tracking on an 18-table PostgreSQL database.',
      'Diet, allergy, budget and approval rules are enforced in server code.',
      'Checkout prevents duplicate orders when requests arrive together.',
      '300+ unit, integration and attack-scenario tests.',
    ],
    stack: 'TypeScript, Node.js, PostgreSQL, MCP',
    live: 'https://twiggy-genie-knj8.onrender.com',
    code: 'https://github.com/sadhuram09/twiggy-genie',
    note: 'The demo sleeps when unused and can take a minute to open. Orders are simulated.',
  },
];

export const skills = [
  {
    title: 'Backend and data',
    text: 'APIs, checkout flows and databases that hold up when requests collide.',
    items: ['FastAPI', 'Flask', 'Node.js', 'Express', 'Hono', 'REST APIs', 'WebSockets', 'Pydantic', 'PostgreSQL', 'MongoDB', 'MySQL', 'SQLite'],
  },
  {
    title: 'AI agents',
    text: 'Agents that use tools, look things up and have their work checked.',
    items: ['LangGraph', 'LangChain', 'Multi-agent systems', 'RAG', 'MCP', 'LLM evaluation', 'FAISS', 'ChromaDB'],
  },
  {
    title: 'Cloud and DevOps',
    text: 'Deployments that can retry safely and wait for approval.',
    items: ['Docker', 'GitHub Actions', 'Railway', 'Render', 'Vercel', 'Hatchet', 'Git', 'Linux', 'Jenkins (lab work)', 'Ansible (lab work)'],
  },
  {
    title: 'Security and testing',
    text: 'Protection against misuse, with tests that try to break it.',
    items: ['JWT', 'Password hashing', 'Rate limiting', 'CSRF', 'Sandboxing', 'SSH honeypot', 'pytest', 'Vitest', 'End-to-end tests'],
  },
];

export const foundations = [
  ['Languages', 'Python, C++, JavaScript, TypeScript, SQL, Java (basic)'],
  ['Frontend', 'React, Vite, Tailwind CSS'],
  ['Fundamentals', 'Data structures and algorithms, OOP, DBMS, operating systems, computer networks'],
];

export const autobrew = [
  ['Deployment engine', 'Rebuilt in Python as two Hatchet workflows that set up services through Railway’s API. A person approves before any cloud resource is created.'],
  ['Release tools for AI assistants', 'MCP tools that let AI assistants deploy, approve and reject releases, with owner-only access and a list of allowed commands.'],
  ['Voice sales agent', 'An AI agent that discusses offers and negotiates deals by voice.'],
  ['Production web app', 'I own bug fixes, and I compared CI, sandbox and AI-memory tools for the leadership team.'],
];

export const achievements = [
  ['Winner', 'iVITon Ideathon 2025', 'National level'],
  ['Winner', 'Cheat Code 2.0', ''],
  ['Top 2', 'NEXGEN CONVERGENCE', 'Insight-X, IEEE CMRIT 2026'],
  ['Finalist', 'Code Detective 2026', ''],
  ['Cleared Round 1', 'NASA Space Expo Hackathon', ''],
];

export const questions = [
  ['What roles are you looking for?', 'Software development (SDE), backend, AI and cloud roles.'],
  ['How do you stop an AI agent from doing something wrong?', 'I put the rules in code, not in the AI’s instructions. In Twiggy Genie the server blocks any order the customer hasn’t approved. In ATLAS, AI-written code runs in a sandbox with no network.'],
  ['Can I try your projects?', 'Yes. ATLAS and Twiggy Genie both have a live demo and public source code.'],
  ['What did you test in the AI context benchmark?', 'I compared 7 ways of giving AI agents context over 140 test sessions at Autobrew. The best used 89% fewer tokens and cut cost per task by 81%, with no drop in answer quality.'],
];

export const education = [
  ['B.E. in Information Science & Engineering', 'CMR Institute of Technology, Bengaluru', '2023 – 2027', 'CGPA 8.82 / 10'],
  ['Class XII', 'Haryana Vidya Mandir, Kolkata', '2022', '76.2%'],
  ['Class X', 'St. Joan’s School, Kolkata', '2020', '90.2%'],
];

export const openSource = [
  ['Fix unknown settings being ignored', 'I reported a bug in the optimizer, then opened a fix with tests.', 'https://github.com/kubeflow/mcp-server/pull/850', '#850'],
  ['Document a missing setting', 'I added an environment variable the README had left out.', 'https://github.com/kubeflow/mcp-server/pull/844', '#844'],
];

export const moreProjects = [
  ['SocialSentinel', 'Final-year project. Sorts messages into six cyberbullying categories, with 85% accuracy on unseen data.', 'https://github.com/sadhuram09/social-sentinel', 'https://social-sentinel-omega.vercel.app'],
  ['Service Desk Analytics', 'SQL and Python analysis of 24,918 IT tickets, with a dashboard you can filter.', 'https://github.com/sadhuram09/service-desk-analytics', ''],
  ['DealMind AI', 'A sales assistant that remembers past calls. Built by a team of four at a hackathon.', 'https://github.com/sadhuram09/dealmind-ai', 'https://dealmind-ai.vercel.app/'],
];

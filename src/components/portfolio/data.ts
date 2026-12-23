export const EMAIL = 'premkannanmscds@gmail.com';
export const GITHUB = 'https://github.com/ChillandBuild';
export const LINKEDIN = 'https://www.linkedin.com/in/kannanprem';

export type Answer = {
  question: string;
  draft: string;
  passed: boolean;
  check: string;
  sent: string;
};

/** Scripted on purpose: the page says so, and no model is called. */
export const ANSWERS: Answer[] = [
  {
    question: 'Did Prem build Docket alone?',
    draft: 'Yes, Prem built Docket alone.',
    passed: false,
    check: 'Blocked. The project credits two people.',
    sent: 'No, two people built it. Prem made the planner, the judge and the guard, and 97 of the 160 commits.',
  },
  {
    question: 'How good is the speech model?',
    draft: 'It gets most words right.',
    passed: false,
    check: 'Blocked. Too vague, and it hides a limit.',
    sent: 'Word error rate 0.31 on 833 clips it had never heard. A team result, and approximate: the reference text was drafted by a machine.',
  },
  {
    question: 'What is Prem doing now?',
    draft: 'Prem is an AI Engineer Intern at Bloom Matrix, co-building Anril AI.',
    passed: true,
    check: 'Passed. Matches the resume.',
    sent: 'Sent as written.',
  },
  {
    question: 'Is Prem open to internships?',
    draft: 'Yes. Remote data science, ML and AI internships.',
    passed: true,
    check: 'Passed. Matches what Prem says.',
    sent: `Sent as written. Write to ${EMAIL}.`,
  },
];

export type ProjectLink = { label: string; href: string };

export type Project = {
  name: string;
  text: string;
  /** Prem's own share of the work. Left out when it has not been confirmed. */
  mine?: string;
  tools: string;
  links: ProjectLink[];
};

export const PROJECTS = {
  anril: {
    name: 'Anril AI',
    text: 'AI agents that remember each customer and reply to business messages. Built from scratch with Keerthi.',
    mine: 'Backend, prompts, evaluations, tests and deployment.',
    tools: 'Python, FastAPI, pytest. 2026, live.',
    links: [{ label: 'Live site', href: 'https://www.anrilaitech.com' }],
  },
  docket: {
    name: 'Docket',
    text: 'A treasury agent that puts every stablecoin trade on trial before it buys. A two-person ETHGlobal build.',
    mine: 'The planner, the judge, and the guard that can only tighten limits.',
    tools: 'Hedera, ENS. Dec 2026. Trades on testnet, reads live mainnet prices.',
    links: [
      { label: 'Demo', href: 'https://docket-ten-liart.vercel.app' },
      { label: 'Showcase', href: 'https://ethglobal.com/showcase/docket-iqdcc' },
      { label: 'Code', href: 'https://github.com/ChillandBuild/docket' },
    ],
  },
  asr: {
    name: 'Tanglish ASR',
    text: 'Speech to text for mixed Tamil and English. Team result on 833 unheard clips; references are machine drafts.',
    mine: 'The core data pipeline and the trainer.',
    tools: 'Whisper, LoRA, PyTorch. Dec 2026.',
    links: [{ label: 'Code', href: 'https://github.com/ChillandBuild/ASR' }],
  },
  fieldpass: {
    name: 'FieldPass',
    text: 'Attendance for student field trips. Faculty make the final call.',
    mine: 'First prototype, the rotating QR code, dashboard and app design.',
    tools: 'FastAPI, Kotlin, React. Oct 2026, prototype.',
    links: [{ label: 'Code', href: 'https://github.com/Yogeshwanth2005/FieldPass' }],
  },
  damage: {
    name: 'Damage AI',
    text: 'Send a photo. It says if the item is damaged, how badly, and why.',
    mine: 'All of it, at Techspire.',
    tools: 'FastAPI, React, SQLite, Llama 4 Scout. May 2026.',
    links: [{ label: 'Code', href: 'https://github.com/ChillandBuild/Damage-AI' }],
  },
  thermogram: {
    name: 'Thermogram tool',
    text: 'Lasso a region on a thermal image, accept or reject it, export.',
    tools: 'Python, Tkinter, OpenCV. Mar 2026.',
    links: [{ label: 'Code', href: 'https://github.com/ChillandBuild/Thermogram-annotation-tool' }],
  },
} satisfies Record<string, Project>;

export const MORE_PROJECTS: { name: string; text: string; href: string }[] = [
  { name: 'The Zha Foundry', text: 'The studio site this page lives on. Next.js.', href: '/' },
  { name: 'Bloom Matrix website', text: 'Company site, built with a teammate.', href: 'https://bloom-matrix.vercel.app' },
  { name: 'Uni-fied ERP', text: 'Contributor on a team ERP project at Techspire.', href: 'https://github.com/ChillandBuild/Uni-fied' },
  { name: 'Customer segmentation', text: 'Customer groups and churn prediction, on synthetic data.', href: 'https://github.com/ChillandBuild/Customer-Segementation-and-Retention' },
  { name: 'HireScope', text: 'Forecasts skill demand from about 80,000 Indian job posts.', href: 'https://github.com/ChillandBuild/HireScope' },
  { name: 'Heal', text: 'Voice symptom triage in Indian languages. A demo, not clinically tested.', href: 'https://github.com/ChillandBuild/Nalam-Voice-Assitant' },
  { name: 'Library management system', text: 'Loans, holds and fines. C++ and SQLite.', href: 'https://github.com/ChillandBuild/Library-Management-System' },
  { name: 'CareStack', text: 'Reads pill bottle photos and checks FDA labels for interactions. A demo.', href: 'https://github.com/ChillandBuild/CareStack' },
  { name: 'Strawberry classification', text: 'The code behind the strawberry paper.', href: 'https://github.com/ChillandBuild/Strawberry-Classification' },
  { name: 'Nalam Nutritionist', text: 'An early meal finder, built with Lovable.', href: 'https://github.com/ChillandBuild/Nalam-Nutritionist' },
];

export type Entry = { label: string; title: string; text?: string };

export const EXPERIENCE: Entry[] = [
  {
    label: 'May 2026 to now',
    title: 'AI Engineer Intern, Bloom Matrix',
    text: 'Co-built Anril AI. I score its replies with fixed checks and an LLM judge, and test what happens when the judge fails.',
  },
  {
    label: 'Apr to Jun 2026',
    title: 'AI Intern, Techspire Solutions',
    text: 'Built Damage AI and contributed to the Uni-fied ERP.',
  },
  {
    label: 'Aug 2025 to Mar 2026',
    title: 'Undergraduate Researcher, part-time, Amrita Vishwa Vidyapeetham',
  },
  {
    label: 'Jan 2025 to Apr 2026',
    title: 'Independent AI/ML developer, personal projects',
    text: 'Healthcare demos and computer vision, including Heal and CareStack.',
  },
  {
    label: '2023 to 2028',
    title: 'Integrated MSc Data Science, Amrita Vishwa Vidyapeetham, Coimbatore',
  },
  {
    label: 'Certificates',
    title: 'DataCamp, Google and Anthropic',
    text: 'DataCamp: Associate AI Engineer for Data Scientists, Machine Learning Engineer, Forward Deployed Engineer. Google Prompting Essentials. Anthropic: Claude Code 101.',
  },
];

export const PAPERS: Entry[] = [
  {
    label: 'IEM-ICDC 2026, Springer LNNS',
    title: 'A Lightweight Hierarchical Approach for Real-Time Strawberry Quality Assessment in Precision Agriculture',
    text: 'A Random Forest on colour and texture features. The paper reports 98.5% defect detection and 95% ripeness accuracy. With Keerthi V S, S. Pathmanaban.',
  },
  {
    label: 'Accepted and presented, publication pending',
    title: 'A Comparative Analysis of Propagation Models on Wi-Fi TCP Goodput in NS-3',
    text: 'How the choice of signal model changes simulated Wi-Fi speed. With C. Yogeshwanth, Keerthi V S, A. Visvesvaran, K. Karthika.',
  },
];

export const SKILLS: [string, string][] = [
  ['Languages', 'Python, SQL'],
  ['Backend', 'FastAPI, asyncio, PostgreSQL, MySQL'],
  ['AI and ML', 'LLM APIs, structured outputs, LLM evaluation, PyTorch, TensorFlow, scikit-learn, OpenCV'],
  ['Tools', 'pytest, Git, Streamlit, ns-3, Claude Code, Cursor'],
];

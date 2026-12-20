import type { Track } from './projects';

export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  githubSummary: string;
  positioning: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface TrackSummary {
  track: Track;
  focus: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  org: string;
  location?: string;
  summary: string;
}

export interface EarlyImpactItem {
  id: string;
  year: string;
  org: string;
  title: string;
  metric: string;
  description: string;
  stack: string[];
}

export interface SkillDomain {
  domain: string;
  skills: string[];
}

export const PROFILE: Profile = {
  name: 'Perren Wright',
  role: 'Software Engineer II',
  location: 'Houston, TX',
  email: 'perrenwright@outlook.com',
  linkedinUrl: 'https://linkedin.com/in/perrenwright',
  githubUrl: 'https://github.com/perrenwright',
  githubSummary: '10 public repos · 25 stars',
  positioning:
    'Building accessible React and TypeScript platforms, forward-deployed API integrations, product analytics telemetry, and applied AI/data workflows across enterprise and public-benefit environments.',
};

export const TRACK_SUMMARIES: TrackSummary[] = [
  {
    track: 'Frontend & Full-Stack',
    focus: 'React/TypeScript component systems, Ag-Grid workflows, and legacy Angular modernization.',
  },
  {
    track: 'FDE & Solutions',
    focus: 'External tenant REST API onboarding, ADR-driven cloud migrations, and CRM automation.',
  },
  {
    track: 'Product & Analytics',
    focus: 'Product analytics SDK telemetry, Tableau adoption dashboards, and accessible UI tooling.',
  },
  {
    track: 'AI & Data',
    focus: 'Modular agent workflows, Python time-series analysis, BERT/NLP benchmarking, and clustering.',
  },
];

export const VERIFIED_METRICS: MetricItem[] = [
  { value: '5+ yrs', label: 'Full-Time SWE' },
  { value: '100+', label: 'Entity Mappings Unified' },
  { value: '90%', label: 'Faster Test Data UI' },
  { value: '40+ hrs/mo', label: 'Saved via Automation' },
  { value: '40%', label: 'Fewer Security Matrix Errors' },
  { value: '60+', label: 'New-Hire Cohort Lead' },
  { value: '1 of 40', label: 'Google Tech Exchange' },
  { value: '3.50 GPA', label: 'Cum Laude' },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'jpmc-swe-2',
    period: 'Feb 2024 – Present',
    role: 'Software Engineer II',
    org: 'JPMorganChase',
    location: 'Houston, TX',
    summary:
      'React/TypeScript component systems, 100+ entity mappings platform workflows, external tenant REST API onboarding, ADR-driven legacy Angular to AWS EKS modernization plans, product analytics telemetry, and new-hire cohort lead (60+ engineers).',
  },
  {
    id: 'jpmc-swe-1',
    period: 'Jul 2021 – Jan 2024',
    role: 'Software Engineer I',
    org: 'JPMorganChase',
    location: 'Houston, TX',
    summary:
      'Enterprise notification UI patterns, Ag-Grid data workflows, Tableau adoption dashboards, Accessify (Global Hackathon, Jun 2022), and Force For Good nonprofit CRM automation (Mar–Dec 2022).',
  },
  {
    id: 'pvamu-bs-cs',
    period: 'May 2021',
    role: 'B.S. in Computer Science (Cum Laude, 3.50 GPA)',
    org: 'Prairie View A&M University',
    summary:
      'NSBE Business Diversity Technical Chair; Senior Design Capstone Team Lead (Student-Mentor Matching Platform); NLP/ML undergraduate researcher (BERT NER & Deep Neural Pursuit, 2019–2021).',
  },
  {
    id: 'nasa-develop',
    period: 'Sep–Nov 2020',
    role: 'Research Contributor',
    org: 'NASA DEVELOP / SSAI',
    summary:
      'Python Omnibus Q-Test evaluation on Earth observation time-series data for deforestation change detection in Madre de Dios, Peru.',
  },
  {
    id: 'google-tech-exchange',
    period: 'Jan–May 2020',
    role: 'Google Tech Exchange Scholar (1 of 40)',
    org: 'Google',
    summary:
      'Selected as 1 of 40 scholars nationwide to study applied Human-Computer Interaction (HCI), Product Management, and Software Development Studio alongside Google engineers.',
  },
  {
    id: 'jpmc-intern',
    period: '2019 & 2020',
    role: 'Software Engineer Intern',
    org: 'JPMorganChase',
    summary:
      'Built test data provisioning UI reducing setup time by 90% (2019); automated nonprofit workflows in React saving 40+ hrs/mo (2020).',
  },
  {
    id: 'aig-intern',
    period: 'Jun–Aug 2018',
    role: 'Technology Intern',
    org: 'AIG',
    summary:
      'Automated security matrix generation and validation with SQL and R, cutting errors and turnaround time by 40%.',
  },
];

export const EARLY_IMPACT_ITEMS: EarlyImpactItem[] = [
  {
    id: 'jpmc-test-data-ui',
    year: '2019',
    org: 'JPMorganChase SWE Intern',
    title: 'Test Data Provisioning UI',
    metric: '90%',
    description: 'Cut test data setup time by 90% with a dedicated provisioning interface.',
    stack: ['React', 'JavaScript (ES6+)', 'REST APIs'],
  },
  {
    id: 'nonprofit-react-automation',
    year: '2020',
    org: 'Nonprofit React Automation',
    title: 'Workflow Digitization',
    metric: '40+ hrs/mo',
    description: 'Automated nonprofit workflows in React, saving 40+ hrs/mo for staff operations.',
    stack: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3'],
  },
  {
    id: 'aig-security-matrix',
    year: '2018',
    org: 'AIG Technology Intern',
    title: 'SQL / R Security Matrix Automation',
    metric: '40%',
    description: 'Automated security matrix generation and validation, reducing errors and turnaround time by 40%.',
    stack: ['SQL', 'R'],
  },
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    domain: 'Frontend & UI Systems',
    skills: [
      'TypeScript',
      'JavaScript (ES6+)',
      'React',
      'Angular',
      'HTML5',
      'CSS3',
      'Ag-Grid',
      'Design Systems',
      'Accessibility (a11y)',
    ],
  },
  {
    domain: 'Cloud, APIs & Delivery',
    skills: [
      'REST APIs',
      'AWS (EKS)',
      'Docker',
      'Kubernetes',
      'CI/CD',
      'ADR Architecture',
      'Git',
      'Jira',
    ],
  },
  {
    domain: 'Product, Analytics & CRM',
    skills: [
      'Analytics SDK Integration',
      'Tableau',
      'Figma',
      'Salesforce',
      'FormAssembly',
      'ERD Modeling',
    ],
  },
  {
    domain: 'AI, Data & Research',
    skills: [
      'Python',
      'TensorFlow',
      'SQL',
      'R',
      'BERT / NLP Benchmarking',
      'Time-Series Change Detection',
      'Modular Agent Workflows',
    ],
  },
];

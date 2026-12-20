export type Track =
  | 'Frontend & Full-Stack'
  | 'FDE & Solutions'
  | 'Product & Analytics'
  | 'AI & Data';

export type TrackFilter = 'All' | Track;

export type ProjectKind =
  | 'Public Repo'
  | 'Public Workflow'
  | 'NDA-Safe Case Study'
  | 'Hackathon PoC'
  | 'Public Project'
  | 'Applied Research'
  | 'Academic Research'
  | 'Capstone Project';

export interface Project {
  id: string;
  title: string;
  year: string;
  org: string;
  kind: ProjectKind;
  isPublic: boolean;
  tracks: Track[];
  summary: string;
  context: string;
  approach: string;
  stack: string[];
  outcome: string;
  highlight: string;
  githubUrl?: string;
}

export const TRACK_FILTERS: TrackFilter[] = [
  'All',
  'Frontend & Full-Stack',
  'FDE & Solutions',
  'Product & Analytics',
  'AI & Data',
];

export const PROJECTS: Project[] = [
  {
    id: 'seshify',
    title: 'Seshify — Automated Marine Forecast Alert Pipeline',
    year: '2026',
    org: 'Personal Engineering',
    kind: 'Public Repo',
    isPublic: true,
    tracks: ['AI & Data', 'FDE & Solutions'],
    summary:
      'Automated monitoring pipeline tracking Upper Texas Gulf Coast swell, wind, and tide forecasts to replace repetitive manual forecast checks.',
    context:
      'Tracking surfable windows along the Upper Texas Gulf Coast requires checking multiple swell, wind, and tide inputs continuously, making manual forecast polling time-consuming and easy to miss.',
    approach:
      'Built an automated Python workflow integrating REST APIs and scheduled CI/CD execution to ingest marine forecast data, evaluate threshold criteria, and deliver actionable condition alerts.',
    stack: ['Python', 'REST APIs', 'CI/CD', 'Git'],
    outcome:
      'Upper Texas Gulf Coast swell, wind, and tide monitoring workflow replacing manual forecast polling.',
    highlight: 'Automated marine alert pipeline replacing manual polling',
    githubUrl: 'https://github.com/perrenwright/Seshify',
  },
  {
    id: 'multi-agent-pipelines',
    title: 'Multi-Agent AI Career & Workflow Automation Pipelines',
    year: '2026',
    org: 'Personal Engineering',
    kind: 'Public Workflow',
    isPublic: true,
    tracks: ['AI & Data', 'Product & Analytics'],
    summary:
      'Modular agent workflows pairing structured skill specifications and ATS rubric evaluation with strict zero-fabrication guardrails.',
    context:
      'Unstructured AI workflows frequently drift from verified facts or produce inconsistent deliverables when coordinating multi-step evaluation and content generation tasks.',
    approach:
      'Designed composable modular agent workflows governed by structured skill specs, explicit rubric scoring, and verification constraints that enforce strict source grounding.',
    stack: ['Python', 'Modular Agent Workflows', 'Git'],
    outcome:
      'Modular agent workflows, structured skill specs, ATS rubric evaluation, and zero-fabrication guardrails.',
    highlight: 'Structured agent workflows with zero-fabrication guardrails',
    githubUrl: 'https://github.com/perrenwright',
  },
  {
    id: 'notification-library',
    title: 'Enterprise Notification & Alert Component Library',
    year: '2021–Present',
    org: 'JPMorganChase',
    kind: 'NDA-Safe Case Study',
    isPublic: false,
    tracks: ['Frontend & Full-Stack', 'Product & Analytics'],
    summary:
      'Reusable React and TypeScript notification and alert component architecture standardizing feedback patterns across enterprise applications.',
    context:
      'Enterprise web applications needed consistent, accessible alert and notification UX without each product team duplicating state logic, styling, or accessibility semantics.',
    approach:
      'Architected reusable React/TypeScript notification components aligned with design system standards, Figma specifications, and Accessibility (a11y) guidelines so teams could adopt shared alert patterns cleanly.',
    stack: ['React', 'TypeScript', 'Design Systems', 'Accessibility (a11y)', 'Figma'],
    outcome:
      'Reusable React/TypeScript UI component architecture improving workflow consistency across enterprise apps.',
    highlight: 'Shared React/TypeScript UI system across enterprise apps',
  },
  {
    id: 'entity-mappings',
    title: '100+ Complex Entity Mappings Platform',
    year: '2021–Present',
    org: 'JPMorganChase',
    kind: 'NDA-Safe Case Study',
    isPublic: false,
    tracks: ['Frontend & Full-Stack', 'FDE & Solutions'],
    summary:
      'Single-source-of-truth React and Ag-Grid platform unifying 100+ complex entity mappings for analysts and business stakeholders.',
    context:
      'Analysts and business stakeholders managed complex entity relationships across fragmented workflows, creating friction during data review and operational updates.',
    approach:
      'Engineered an interactive React, TypeScript, and Ag-Grid workflow backed by REST APIs to consolidate entity mapping management into a unified, scannable interface.',
    stack: ['React', 'TypeScript', 'Ag-Grid', 'REST APIs', 'Design Systems'],
    outcome:
      'Single-source-of-truth React/Ag-Grid workflow unifying 100+ entity mappings for analysts and business stakeholders.',
    highlight: '100+ complex entity mappings unified in one workflow',
  },
  {
    id: 'tenant-onboarding',
    title: 'External Tenant Onboarding & REST API Integration',
    year: '2023–Present',
    org: 'JPMorganChase',
    kind: 'NDA-Safe Case Study',
    isPublic: false,
    tracks: ['FDE & Solutions'],
    summary:
      'Multi-party technical onboarding spanning repository setup, domain data modeling, and cross-environment REST API debugging.',
    context:
      'Integrating external tenants into shared enterprise services requires coordinating repository configuration, domain schemas, and environment-specific API contracts across multiple teams.',
    approach:
      'Led technical onboarding engagements covering repository setup, ERD-aligned domain data modeling, cross-environment REST API troubleshooting, and Jira-tracked delivery milestones.',
    stack: ['REST APIs', 'ERD Modeling', 'Git', 'Jira', 'CI/CD'],
    outcome:
      'Multi-party onboarding covering repo setup, domain data modeling, and cross-environment REST API debugging.',
    highlight: 'End-to-end external tenant REST API onboarding',
  },
  {
    id: 'adr-eks-modernization',
    title: 'ADR-Driven Modernization & Legacy Angular → AWS EKS',
    year: '2023–Present',
    org: 'JPMorganChase',
    kind: 'NDA-Safe Case Study',
    isPublic: false,
    tracks: ['Frontend & Full-Stack', 'FDE & Solutions'],
    summary:
      'Phased cloud modernization plans pairing Architecture Decision Records (ADRs), containerization, and CI/CD delivery for AWS EKS.',
    context:
      'Modernizing legacy Angular applications onto containerized Kubernetes infrastructure required clear architectural alignment and incremental risk reduction across engineering stakeholders.',
    approach:
      'Authored phased migration plans, Architecture Decision Records (ADRs), and system diagrams while aligning Docker, Kubernetes, and CI/CD pipelines for AWS (EKS) deployment.',
    stack: ['Angular', 'React', 'TypeScript', 'ADR Architecture', 'AWS (EKS)', 'Docker', 'Kubernetes', 'CI/CD'],
    outcome:
      'Phased migration plans, ADRs, system diagrams, Docker/K8s containerization, and CI/CD for AWS EKS.',
    highlight: 'ADR-led legacy Angular to AWS EKS migration roadmap',
  },
  {
    id: 'analytics-sdk-tableau',
    title: 'Product Analytics SDK & Tableau Adoption Dashboards',
    year: '2022–Present',
    org: 'JPMorganChase',
    kind: 'NDA-Safe Case Study',
    isPublic: false,
    tracks: ['Product & Analytics'],
    summary:
      'Product telemetry instrumentation and Tableau adoption dashboards turning application usage into roadmap-ready insights.',
    context:
      'Product and engineering leaders needed reliable feature-adoption visibility to evaluate workflow engagement and prioritize high-leverage roadmap investments.',
    approach:
      'Integrated Product Analytics SDK telemetry across React/TypeScript user flows and connected structured event reporting into Tableau adoption dashboards.',
    stack: ['Analytics SDK Integration', 'Tableau', 'TypeScript', 'React'],
    outcome:
      'Feature-adoption telemetry equipping leaders to prioritize roadmap initiatives.',
    highlight: 'Feature-adoption telemetry driving roadmap priorities',
  },
  {
    id: 'accessify',
    title: 'Accessify — Color-Vision Deficiency Simulator',
    year: 'Jun 2022',
    org: 'JPMorganChase Global Hackathon',
    kind: 'Hackathon PoC',
    isPublic: true,
    tracks: ['Frontend & Full-Stack', 'Product & Analytics'],
    summary:
      'Rapid React accessibility proof of concept enabling UI design teams to simulate color-vision deficiencies during interface review.',
    context:
      'Design and engineering teams often catch color-contrast and palette accessibility gaps late in delivery when color-vision simulation is not embedded into review workflows.',
    approach:
      'Built a React, HTML5, and CSS3 simulator prototype during the JPMorganChase Global Hackathon to help UI designers preview interfaces under color-vision deficiency conditions.',
    stack: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Accessibility (a11y)', 'Figma'],
    outcome:
      'Rapid React color accessibility PoC for UI design teams simulating visual deficiencies.',
    highlight: 'Global Hackathon PoC for color-vision accessibility',
    githubUrl: 'https://github.com/perrenwright',
  },
  {
    id: 'force-for-good',
    title: 'Force For Good — Nonprofit CRM & Catalog Automation',
    year: 'Mar–Dec 2022',
    org: 'Force For Good',
    kind: 'Public Project',
    isPublic: true,
    tracks: ['FDE & Solutions', 'Product & Analytics'],
    summary:
      'Nonprofit intake and CRM modernization migrating manual Google Forms workflows to FormAssembly and Salesforce backed by a structured ERD.',
    context:
      'A partner nonprofit relied on manual Google Forms intake and disconnected tracking, creating data-entry overhead and limiting CRM reporting.',
    approach:
      'Modeled a relational ERD for catalog and intake entities and implemented FormAssembly with the Salesforce Connector to automate structured record creation.',
    stack: ['Salesforce', 'FormAssembly', 'ERD Modeling'],
    outcome:
      'Migrated manual Google Forms intake to FormAssembly + Salesforce Connector backed by a structured ERD.',
    highlight: 'FormAssembly + Salesforce Connector backed by structured ERD',
    githubUrl: 'https://github.com/perrenwright',
  },
  {
    id: 'nasa-develop',
    title: 'NASA DEVELOP — Satellite Deforestation Change Detection',
    year: 'Sep–Nov 2020',
    org: 'NASA DEVELOP / SSAI',
    kind: 'Applied Research',
    isPublic: false,
    tracks: ['AI & Data'],
    summary:
      'Python Omnibus Q-Test evaluation on Earth observation time-series data supporting deforestation change detection in Madre de Dios, Peru.',
    context:
      'Monitoring rapid forest-cover loss in Madre de Dios, Peru requires statistical change-detection methods suited to multi-temporal satellite observation datasets.',
    approach:
      'Contributed Python-based Omnibus Q-Test analysis on Earth observation time-series data to evaluate deforestation change-detection performance.',
    stack: ['Python', 'Time-Series Change Detection'],
    outcome:
      'Python Omnibus Q-Test evaluation on Earth observation time-series data (Madre de Dios, Peru).',
    highlight: 'Omnibus Q-Test change detection in Madre de Dios, Peru',
  },
  {
    id: 'bert-dnp-research',
    title: 'NLP & ML Research — BERT NER & Deep Neural Pursuit',
    year: '2019–2021',
    org: 'Prairie View A&M University',
    kind: 'Academic Research',
    isPublic: false,
    tracks: ['AI & Data'],
    summary:
      'Undergraduate machine learning research benchmarking BERT against GloVe on CoNLL-2003 and evaluating Deep Neural Pursuit feature selection.',
    context:
      'Understanding representation tradeoffs in named entity recognition and high-dimensional feature selection requires reproducible empirical benchmarking across architectures.',
    approach:
      'Implemented Python and TensorFlow experiments benchmarking BERT vs. GloVe on CoNLL-2003 named entity recognition and evaluating Deep Neural Pursuit (DNP) feature selection.',
    stack: ['Python', 'TensorFlow', 'BERT / NLP Benchmarking'],
    outcome:
      'Benchmarked BERT vs. GloVe on CoNLL-2003; evaluated Deep Neural Pursuit (DNP) feature selection.',
    highlight: 'BERT vs. GloVe CoNLL-2003 & Deep Neural Pursuit study',
  },
  {
    id: 'student-mentor-matching',
    title: 'Student-Mentor Matching Platform',
    year: 'Aug 2020–May 2021',
    org: 'PVAMU Senior Design Capstone (Team Lead)',
    kind: 'Capstone Project',
    isPublic: false,
    tracks: ['Frontend & Full-Stack', 'AI & Data'],
    summary:
      'Full-stack web application pairing students and mentors through a Python k-modes clustering API.',
    context:
      'Manual student-mentor pairing across categorical attributes such as interests and academic goals was slow and difficult to scale consistently.',
    approach:
      'Led the senior design capstone team building a JavaScript, HTML5, and CSS3 web frontend connected to a Python REST API running k-modes clustering for mentor recommendations.',
    stack: ['Python', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'REST APIs'],
    outcome:
      'Full-stack Python/JS/HTML/CSS application pairing students and mentors via a k-modes clustering API.',
    highlight: 'Senior Capstone Team Lead · Python k-modes clustering API',
  },
];

export const defaultProfile = {
  fullName: 'Arunachalam P',
  headline: 'AI Full-Stack Developer & Associate Engineer',
  location: 'Mylapore, Chennai, Tamil Nadu, India',
  email: 'arunachalam2352000@gmail.com',
  phone: '+91 94458 05362',
  githubUrl: 'https://github.com/arun2352000',
  linkedinUrl: 'https://www.linkedin.com/in/arunachalam2352000',
  summary:
    'AI Full-Stack Developer and Associate Engineer specializing in responsive React web applications, multi-tenant SaaS architecture, and real-time agentic workflows. Experienced in building resilient RESTful APIs and WebSocket channels with Node.js/Express, integrating Google Antigravity and Agent Development Kits (ADK), and pairing full-stack delivery with automated Playwright and Postman quality checks.',
  bioParagraphs: [
    "I'm Arunachalam P, an AI Full-Stack Developer & Associate Engineer at Albert Invent in Chennai, where I build scalable enterprise SaaS features, multi-tenant routing protocols, and agentic developer workflows.",
    'Starting as a Quality Engineer Intern building automated Playwright E2E suites and Postman API regression checks, I transitioned into full-time full-stack engineering—combining resilient Node.js/Express backends, WebSocket real-time streaming, and Google Antigravity / ADK agentic systems with rock-solid automated quality gates.',
  ],
  taglines: [
    'AI Full-Stack Developer',
    'Agentic Workflow Engineer',
    'MERN & Multi-Tenant Architect',
    'Playwright & API Automation Specialist',
  ],
  avatarUrl: '/assets/avatar-image_2.png',
  resumeExternalUrl: 'https://drive.google.com/file/d/1e6eUtAtjTUFhzh8RuWSMbWrhRntQqlSC/view?usp=sharing',
  resumePreviewUrl: '/assets/Resume.png',
  education: [
    {
      degree: 'M.Sc. in Electronics and Communication System',
      institution: 'Sri Krishna Arts and Science College',
      years: '2020 – 2022',
    },
    {
      degree: 'B.Sc. in Electronics and Communication',
      institution: 'Agurchand Manmull Jain College',
      years: '2017 – 2020',
    },
  ],
  certifications: [
    'Engineer AI Agents with Agent Development Kit (ADK)',
    'Introduction to Claude Cowork',
    'Full Stack Developer Program — GUVI Geek Networks (2024)',
    'C & C++ Programming Certification — NIIT',
  ],
};

export const defaultSkills = [
  // AI & Agentic Systems
  {
    name: 'Google Antigravity SDK',
    category: 'ai',
    iconKey: 'antigravity',
    glowColor: '#8b5cf6',
    description: 'Building autonomous agentic workflows, IDE bridges, and local agent dispatch planes.',
    sortOrder: 1,
  },
  {
    name: 'AI Agents (ADK)',
    category: 'ai',
    iconKey: 'adk',
    glowColor: '#3b82f6',
    description: 'Engineering multi-step AI agents using Agent Development Kits and tool orchestration.',
    sortOrder: 2,
  },
  {
    name: 'Agentic Workflows & Prompt Streaming',
    category: 'ai',
    iconKey: 'sparkles',
    glowColor: '#ec4899',
    description: 'Tokenization, real-time prompt & diff streaming, and human-in-the-loop approval guardrails.',
    sortOrder: 3,
  },
  {
    name: 'Gemini',
    category: 'ai',
    iconKey: 'gemini',
    glowColor: '#4285f4',
    description: 'Leveraging Google multimodal models for codebase reasoning, research, and automation.',
    sortOrder: 4,
  },
  {
    name: 'Claude & Claude Cowork',
    category: 'ai',
    iconKey: 'claude',
    glowColor: '#d97706',
    description: 'Synthesizing technical solutions, agentic refactors, and structured code reviews.',
    sortOrder: 5,
  },
  {
    name: 'Cursor & GitHub Copilot',
    category: 'ai',
    iconKey: 'cursor',
    glowColor: '#00f2fe',
    description: 'AI-first code editing, contextual pair programming, and rapid test generation.',
    sortOrder: 6,
  },
  {
    name: 'ChatGPT',
    category: 'ai',
    iconKey: 'chatgpt',
    glowColor: '#10a37f',
    description: 'Prompt engineering, scripting, and AI-assisted edge-case discovery.',
    sortOrder: 7,
  },

  // Frontend
  {
    name: 'React.js',
    category: 'frontend',
    iconUrl: '/assets/reactlogo.png',
    glowColor: '#61dafb',
    description: 'Building modular component architectures, hooks, and enterprise SaaS UIs.',
    sortOrder: 8,
  },
  {
    name: 'React Router & Multi-Tenant Routing',
    category: 'frontend',
    iconKey: 'router',
    glowColor: '#ca4245',
    description: 'Scoped subpath management, route persistence, and isolated tenant navigation.',
    sortOrder: 9,
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'frontend',
    iconUrl: '/assets/jslogo.png',
    glowColor: '#e5c128',
    description: 'Async workflows, state management, and modern browser APIs.',
    sortOrder: 10,
  },
  {
    name: 'HTML5 & CSS3',
    category: 'frontend',
    iconUrl: '/assets/htmllogo.png',
    glowColor: '#e34f26',
    description: 'Semantic layouts, responsive Flexbox/Grid systems, and custom glassmorphism.',
    sortOrder: 11,
  },
  {
    name: 'Tailwind CSS & Bootstrap',
    category: 'frontend',
    iconUrl: '/assets/tailwind.png',
    glowColor: '#38bdf8',
    description: 'Rapid, responsive UI design systems and accessible component styling.',
    sortOrder: 12,
  },
  {
    name: 'Redux',
    category: 'frontend',
    iconUrl: '/assets/reduxLogo.png',
    glowColor: '#764abc',
    description: 'Predictable global state management across complex multi-module React apps.',
    sortOrder: 13,
  },

  // Backend & Real-Time
  {
    name: 'Node.js & Express.js',
    category: 'backend',
    iconUrl: '/assets/nodejslogo.png',
    glowColor: '#339933',
    description: 'Resilient RESTful APIs, middleware pipelines, and scalable backend services.',
    sortOrder: 14,
  },
  {
    name: 'WebSockets & Remote Debugging',
    category: 'backend',
    iconKey: 'websocket',
    glowColor: '#a855f7',
    description: 'Real-time bi-directional log streaming, live diff channels, and Remote Debugging Protocol.',
    sortOrder: 15,
  },
  {
    name: 'OAuth 2.0 & Auth Flows',
    category: 'backend',
    iconKey: 'shield',
    glowColor: '#14b8a6',
    description: 'Zero-trust session controls, JWT authentication, and secure API contracts.',
    sortOrder: 16,
  },

  // Databases & Languages
  {
    name: 'MongoDB',
    category: 'databases',
    iconUrl: '/assets/mongodblogo.png',
    glowColor: '#47a248',
    description: 'NoSQL schema modeling, aggregation pipelines, and indexed queries.',
    sortOrder: 17,
  },
  {
    name: 'MySQL',
    category: 'databases',
    iconKey: 'database',
    glowColor: '#00758f',
    description: 'Relational database design, joins, and structured transactional queries.',
    sortOrder: 18,
  },
  {
    name: 'Python, C & C++',
    category: 'databases',
    iconKey: 'code',
    glowColor: '#3776ab',
    description: 'AI/CV scripting in Python (OpenCV) and foundational systems programming in C/C++.',
    sortOrder: 19,
  },

  // Testing & Dev Tools
  {
    name: 'Playwright',
    category: 'tools',
    iconKey: 'playwright',
    glowColor: '#2ead33',
    description: 'Automated end-to-end browser test suites, cross-browser checks, and regression gates.',
    sortOrder: 20,
  },
  {
    name: 'Postman',
    category: 'tools',
    iconKey: 'postman',
    glowColor: '#ff6c37',
    description: 'Structured API collections, contract & payload assertions, and regression suites.',
    sortOrder: 21,
  },
  {
    name: 'Cloudflare Tunnels, Cloudinary & Nodemailer',
    category: 'tools',
    iconKey: 'cloud',
    glowColor: '#f38020',
    description: 'Encrypted zero-trust tunneling, media asset pipelines, and transactional email delivery.',
    sortOrder: 22,
  },
  {
    name: 'Git & GitHub',
    category: 'tools',
    iconUrl: '/assets/gitlogo.png',
    glowColor: '#f05032',
    description: 'Version control, CI/CD quality gates, and collaborative code reviews.',
    sortOrder: 23,
  },
];

export const defaultProjects = [
  {
    title: 'Remote Agentic IDE Bridge (Google Antigravity)',
    roleSubtitle: 'Lead Developer • Zero-Trust Mobile Dispatch & Live Agent Control Plane',
    shortDescription:
      'A zero-trust remote monitoring and dispatch bridge enabling mobile interaction with local Google Antigravity coding agents.',
    detailedDescription:
      'Built a zero-trust monitoring and dispatch bridge providing real-time observability into local AI coding agents via encrypted Cloudflare tunnels and WebSocket channels. Implemented live code diff inspection, execution log streaming, and human-in-the-loop approval checkpoints to catch faulty agent actions and dispatch feedback directly to active agent runs.',
    imageUrl: '',
    category: 'ai-systems',
    tags: ['Google Antigravity SDK', 'Node.js', 'Cloudflare Tunnel', 'WebSockets', 'Remote Debugging Protocol'],
    frontendLink: 'https://github.com/arun2352000',
    backendLink: '',
    deploymentLink: '',
    sortOrder: 1,
  },
  {
    title: 'Slotz — Multi-Tenant SaaS Booking Platform',
    roleSubtitle: 'Full Stack Developer • Multi-Tenant Scheduling & Workspace Architecture',
    shortDescription:
      'A multi-tenant SaaS scheduling engine featuring isolated tenant workspaces, scoped subpath routing, and self-service booking.',
    detailedDescription:
      'Architected a multi-tenant SaaS scheduling engine featuring strict tenant workspace isolation and client self-service booking flows. Engineered route persistence and scoped subpath management to eliminate context drops across nested customer routes, paired with secure shareable link generation and Postman-verified API endpoints.',
    imageUrl: '',
    category: 'featured',
    tags: ['React.js', 'React Router', 'Node.js', 'Express.js', 'Multi-Tenant Architecture', 'Postman'],
    frontendLink: 'https://github.com/arun2352000',
    backendLink: '',
    deploymentLink: '',
    sortOrder: 2,
  },
  {
    title: 'Multi-Level Hardware & Web Security System',
    roleSubtitle: 'Lead Developer • Real-Time Computer Vision & Dynamic OTP Engine',
    shortDescription:
      'A multi-tier security apparatus combining facial recognition, fingerprint verification, and non-GSM dynamic OTPs.',
    detailedDescription:
      'Constructed a multi-tier validation framework incorporating real-time facial recognition on video streams, hardware fingerprint verification, and non-GSM dynamic OTPs for resilient offline/online access control.',
    imageUrl: '',
    category: 'ai-systems',
    tags: ['Python', 'OpenCV', 'Embedded C', 'Biometrics', 'Dynamic OTP'],
    frontendLink: 'https://github.com/arun2352000',
    backendLink: '',
    deploymentLink: '',
    sortOrder: 3,
  },
  {
    title: 'Inventory Billing System',
    roleSubtitle: 'MERN Stack Developer • Business Invoice & Stock Management',
    shortDescription:
      'A scalable business invoice generator and inventory management system with printable PDF invoices.',
    detailedDescription:
      'Built for businesses to track inventory, auto-calculate tax invoices, manage user profiles, and record billing logs. Features an intuitive dashboard with financial metrics and real-time printable PDF invoice generation.',
    imageUrl: '/assets/inventry.png',
    category: 'mern',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap'],
    frontendLink: 'https://github.com/arun2352000/Front-end-Arunachalamwd55T-inventory-billing-app-frontend',
    backendLink: 'https://github.com/arun2352000/Back-end-Arunachalamwd55T-inventry-billing-app--backend',
    deploymentLink: 'https://inventrybillingappwd55fe.netlify.app/',
    sortOrder: 4,
  },
  {
    title: 'Premium E-Commerce Platform',
    roleSubtitle: 'MERN Stack Developer • Full-Stack Storefront',
    shortDescription:
      'A feature-rich shopping cart platform with Redux state management and persistent checkout sessions.',
    detailedDescription:
      'An e-commerce suite featuring product categories, cart management, user profiles, and responsive checkouts. Includes Redux Toolkit state management and RESTful backend persistence.',
    imageUrl: '',
    category: 'mern',
    tags: ['React.js', 'Redux Toolkit', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    frontendLink: 'https://github.com/arun2352000/ecommerce_AP',
    backendLink: 'https://github.com/arun2352000/AP-Ecommerce-Backend',
    deploymentLink: 'https://ap-ecommerce-23.netlify.app/',
    sortOrder: 5,
  },
];

export const defaultExperiences = [
  {
    title: 'Associate Engineer',
    subtitle: 'Albert Invent — Full-Stack Product Engineering & Agentic Workflows',
    dateRange: 'Feb 2026 – Present | Chennai, India',
    iconType: 'work',
    techStack: ['React.js', 'JavaScript (ES6+)', 'Node.js', 'REST APIs', 'Playwright', 'Postman', 'Agentic Workflows'],
    details: [
      'Engineer scalable, reusable front-end components and full-stack features using JavaScript and modern web frameworks across enterprise SaaS modules.',
      'Structure reliable client-side routing protocols, state management, and resilient RESTful API endpoints while validating contracts via Postman.',
      'Incorporate agentic workflows and AI developer toolkits to accelerate iterative feature delivery, code reviews, and system automation.',
      'Pair full-stack feature releases with Playwright end-to-end test checks and participate in architecture reviews and root-cause bug remediation.',
    ],
    sortOrder: 1,
  },
  {
    title: 'Quality Engineer — Intern',
    subtitle: 'Albert Invent — Automated End-to-End & API Testing',
    dateRange: 'May 2025 – Jan 2026 | Chennai, India',
    iconType: 'award',
    techStack: ['Playwright', 'Postman', 'JavaScript', 'REST APIs', 'Regression Testing'],
    details: [
      'Engineered automated end-to-end UI test suites in Playwright to validate critical user journeys, form behaviors, and cross-browser rendering across web modules, earning conversion to full-time Associate Engineer.',
      'Designed structured Postman collections and automated assertion scripts to verify REST API endpoints, status codes, authentication flows, and error-handling edge cases.',
      'Collaborated closely with frontend and backend developers on root-cause defect triage, edge-case reproduction, and pre-release stability verification.',
    ],
    sortOrder: 2,
  },
  {
    title: 'M.Sc. & B.Sc. in Electronics and Communication',
    subtitle: 'Sri Krishna Arts and Science College & Agurchand Manmull Jain College',
    dateRange: '2017 – 2022',
    iconType: 'education',
    techStack: ['Python', 'C', 'C++', 'Embedded Systems', 'Full Stack Program (GUVI 2024)'],
    details: [
      'Completed M.Sc. in Electronics and Communication System (2020–2022) and B.Sc. in Electronics and Communication (2017–2020).',
      'Earned certifications in Engineer AI Agents with Agent Development Kit (ADK), Introduction to Claude Cowork, Full Stack Developer Program (GUVI Geek Networks, 2024), and C & C++ (NIIT).',
    ],
    sortOrder: 3,
  },
];

export const defaultBlogPosts = [
  {
    title: 'Building a Zero-Trust Remote Agentic IDE Bridge with Google Antigravity & WebSockets',
    slug: 'remote-agentic-ide-bridge-google-antigravity',
    excerpt:
      'How I engineered a real-time mobile control plane to stream code diffs, inspect execution logs, and approve local AI coding agent actions securely over Cloudflare Tunnels.',
    coverImageUrl: '',
    content: `## Why Remote Observability Matters for Coding Agents

Modern AI coding agents can edit files, run terminal commands, and orchestrate multi-step workflows autonomously. However, stepping away from your desk shouldn't mean losing visibility or human-in-the-loop control.

### Architecture Overview

To solve this, I built a **Zero-Trust Remote Agentic IDE Bridge** connecting local Google Antigravity agent runs to a mobile-friendly control plane:

1. **Encrypted Transport**: Cloudflare Tunnels expose only the authenticated bridge endpoint without opening local firewall ports.
2. **Real-Time Streaming**: Node.js WebSocket channels stream live execution logs, tokenization/prompt updates, and code diffs with minimal latency.
3. **Human-in-the-Loop Guardrails**: Before destructive commands or file writes execute, the bridge pauses at an approval checkpoint so you can inspect the diff and approve or dispatch feedback right from your phone.

### Key Takeaway

Pairing **agentic workflows** with **deterministic observability and quality gates** turns autonomous AI from a black box into a reliable engineering partner.`,
    tags: ['Google Antigravity', 'AI Agents', 'WebSockets', 'Node.js', 'Cloudflare Tunnel'],
    status: 'published',
    publishedAt: '2026-11-28T10:00:00.000Z',
  },
];

// ─── Type Definitions ────────────────────────────────────────────

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  techStack: string[];
  impactMetrics: string[];
  description: string;
  githubUrl?: string;
  liveUrl?: string;
  videoDemoUrl?: string;
  featured: boolean;
  isPlaceholder?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  badge?: string;
  detailedOverview: string;
  deliverables: string[];
  skills: string[];
  outcomes?: string[];
  certificateProof?: {
    title: string;
    issuer: string;
    issueDate: string;
    credentialType?: string;
    credentialId?: string;
    imageUrl?: string;
  };
}

export interface HackathonEvent {
  id: string;
  name: string;
  date: string;
  achievement?: string;
  badgeColor: 'amber' | 'emerald' | 'indigo' | 'purple' | 'blue' | 'rose';
  location: string;
  description: string;
  projectShowcased?: string;
  teamName?: string;
  mediaSlots: {
    type: string;
    caption: string;
    imageUrl?: string;
  }[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  skills: string[];
  imageUrl?: string;
  pdfUrl?: string;
  issueDate?: string;
  credentialId?: string;
  verifyUrl?: string;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}

// ─── Personal Info ───────────────────────────────────────────────

export const personalInfo = {
  fullName: 'Sarthak Choudhari',
  tagline: 'Full-Stack Developer | AI & Machine Learning Enthusiast | Computer Science Engineering Student',
  statusPill: 'Actively Competing in Hackathons • Minor in Quantum Computing',
  bio: `I am currently in my third year pursuing a B.Tech in Computer Science and Engineering (Core CS + AI Engineering), alongside a minor in Quantum Computing at MIT Art, Design and Technology University, Pune. I specialize in building AI-driven solutions and full-stack web applications. I am a highly active hackathon participant with a strong focus on solving real-world problems through technology.`,
  email: 'sarthakc8493@gmail.com',
  linkedin: 'https://linkedin.com/in/sarthak-choudhari',
  github: 'https://github.com/SarthC',
  education: [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      specialization: 'Core CS + AI Engineering, Minor in Quantum Computing',
      institution: 'MIT Art, Design and Technology University, Pune',
      period: 'Aug 2024 – May 2028',
      cgpa: '8.52',
    },
    {
      degree: 'Higher Secondary Education',
      specialization: '',
      institution: 'Sir Parashurambhau College, Pune',
      period: 'Aug 2022 – May 2024',
      cgpa: '',
    },
  ],
};

// ─── Skills ──────────────────────────────────────────────────────

export const skillCategories: SkillCategory[] = [
  {
    name: 'Languages',
    icon: 'code-2',
    skills: ['Java', 'Python', 'C/C++', 'JavaScript', 'TypeScript', 'HTML/CSS', 'SQL'],
  },
  {
    name: 'AI / ML & Data Science',
    icon: 'brain',
    skills: ['PyTorch', 'TensorFlow', 'Scikit-Learn', 'OpenCV', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn', 'Genkit', 'Dialogflow', 'LLMs', 'NLP'],
  },
  {
    name: 'Full-Stack & Backend',
    icon: 'layers',
    skills: ['React', 'Node.js', 'Express', 'Flask', 'REST APIs', 'Tailwind CSS'],
  },
  {
    name: 'Databases & Cloud',
    icon: 'cloud',
    skills: ['MongoDB', 'MySQL', 'Firebase', 'Supabase', 'Vercel', 'Render', 'AWS', 'Azure', 'GCP'],
  },
  {
    name: 'Tools & Platforms',
    icon: 'wrench',
    skills: ['Git', 'GitHub', 'Supervity Platform', 'Clerk', 'Twilio', 'Cisco Packet Tracer'],
  },
];

// ─── Experience ──────────────────────────────────────────────────

export const experiences: ExperienceItem[] = [
  {
    id: 'cisco',
    role: 'Virtual Intern — AI, Networking & Cybersecurity Track',
    organization: 'Cisco-AICTE Virtual Internship Program',
    period: 'June 2026 – August 2026',
    location: 'Remote (Cisco Networking Academy)',
    badge: 'Virtual Internship',
    detailedOverview:
      'Completed the Cisco-AICTE Virtual Internship Program (Cisco Networking Academy) across AI, Networking & Cybersecurity. Engineered NetSage AI—an end-to-end AI-assisted network troubleshooting platform for Cisco Packet Tracer lab networks featuring a Human-in-the-Loop (HITL) review workflow, a deterministic Python IOS rule engine, and a React + Vite analytics dashboard.',
    deliverables: [
      'Capstone Project (NetSage AI): Built an end-to-end AI-assisted network troubleshooting platform for Cisco Packet Tracer lab networks using a Human-in-the-Loop (HITL) review workflow (Accept, Edit, or Reject AI diagnoses before execution), deployed on Vercel.',
      'Deterministic Rule Engine: Engineered a Python parser (rule_checker.py) validating Cisco IOS show command outputs across 8 deterministic rules (interface status, duplicate IPs, gateway consistency, VLAN/trunk mismatches, missing routes, DHCP helper/pool exhaustion, ACL traps, and NAT/PAT) to prevent LLM hallucinations.',
      'AI & Heuristic Diagnostics: Implemented a structured JSON diagnostic engine (ai_diagnoser.py) outputting root cause, OSI layer, evidence, next command, and fix steps, complete with pre-computed mock caching and a keyword-based heuristic fallback.',
      'Full-Stack Dashboard & Dataset: Created a 6-endpoint Python HTTP backend (server.py) and a React + Vite analytics dashboard (Chart.js visualizations, Swiss Modernism 2.0 grid UI) backed by 32 documented lab troubleshooting cases and a Responsible AI Log tracking 5 AI failure/correction cases (unsafe ACL rules, destructive VLAN commands, and OSI layer misclassifications).',
      'Certifications & Industry Exposure: Earned Cisco Networking Academy credentials in Introduction to Modern AI, Data Analytics Essentials, Apply AI: Analyze Customer Reviews, Networking Basics, Operating Systems Basics, and Getting Started with Cisco Packet Tracer, and attended the Cisco AICTE VIP 2026 industry session.',
    ],
    skills: ['Python', 'React', 'Vite', 'Chart.js', 'Cisco Packet Tracer', 'Cisco IOS', 'REST APIs'],
    outcomes: [
      'Built and deployed NetSage AI on Vercel with HITL safety review and 8 deterministic IOS validation rules.',
      'Documented 32 lab troubleshooting cases and 5 Responsible AI failure/correction logs.',
    ],
    certificateProof: {
      title: 'Cisco-AICTE Virtual Internship Program 2026 Certificate',
      issuer: 'Cisco Networking Academy & AICTE',
      issueDate: 'August 2026',
      credentialType: 'Virtual Internship Completion',
      credentialId: 'STU68629484f31db1751291012',
      imageUrl: '/assets/certificates/cisco-certificate.png',
    },
  },
  {
    id: 'pegasystems',
    role: 'Enterprise Low-Code & AI Automation Intern',
    organization: 'Pegasystems (Pega × SmartBridge × AICTE)',
    period: 'Aug 2026 – Sept 2026 (5 Weeks · 60 Hours)',
    location: 'Remote (National Program)',
    badge: 'National Internship',
    detailedOverview:
      'Completed a rigorous 60-hour, 5-week National Internship Program sponsored by Pegasystems Worldwide India Private Limited in collaboration with SmartBridge and NEAT Cell-AICTE (4th August 2026 to 3rd September 2026). Focused on enterprise low-code application design, generative AI, and agentic workflow engineering.',
    deliverables: [
      'Intensive Enterprise Training: Completed a 60-hour, 5-week virtual internship program sponsored by Pegasystems in collaboration with SmartBridge and AICTE, covering 7 instructor-led modules, 7 hands-on workshops, and 5 leadership masterclasses.',
      'Agentic AI & Blueprints: Designed and built 2 live AI agents and multiple Pega Blueprints using generative AI and agentic engineering principles to accelerate enterprise application design.',
      'Workflow & Data Architecture: Applied low-code case management, workflow automation, data foundation modeling, and role-family architecture to enterprise automation scenarios.',
      'Capstone Delivery: Built and submitted an end-to-end Capstone Project combining Pega low-code automation with AI capabilities, earning official certification via Skill Wallet.',
    ],
    skills: ['Pega Platform', 'Pega Blueprint', 'Generative AI', 'Agentic Workflows', 'Low-Code Case Management'],
    outcomes: [
      'Built 2 live AI agents, multiple Pega Blueprints, and an end-to-end Capstone Project.',
      'Earned official Skill Wallet certification (ID: PEGA-SW-NIP-2026-943).',
    ],
    certificateProof: {
      title: 'Certificate of Completion — National Internship Program',
      issuer: 'Pegasystems × SmartBridge × AICTE',
      issueDate: '23rd September 2026',
      credentialType: '60-Hour National Internship',
      credentialId: 'PEGA-SW-NIP-2026-943',
      imageUrl: '/assets/certificates/pegasystems-certificate.png',
    },
  },
  {
    id: 'yuvaintern',
    role: 'Virtual Data Science with Python Apprentice',
    organization: 'YuvaIntern & NSDC',
    period: 'July 2026 – August 2026',
    location: 'Remote',
    badge: 'Apprenticeship',
    detailedOverview:
      'Completed a structured 4-week virtual apprenticeship with YuvaIntern & NSDC focused on end-to-end Python data science workflows—from exploratory data analysis and statistical hypothesis testing to machine learning model blueprints and executive stakeholder reporting.',
    deliverables: [
      'Week 1 — EDA & Visualization Strategy: Evaluated multiple publicly available datasets for relevance and data quality; architected a full Python data-acquisition, cleaning, transformation, and EDA workflow with project timelines, analytical questions, and visualization wireframes/flowcharts.',
      'Week 2 — Statistical Analysis & Hypothesis Testing Framework: Formulated testable null and alternative hypotheses around real-world data scenarios; designed data-integrity checks and Python statistical validation pipelines (e.g., t-tests, chi-square tests) alongside quality-control and troubleshooting strategies.',
      'Week 3 — ML Model Development & Evaluation Plan: Designed an end-to-end machine learning blueprint covering missing-value imputation, normalization, and feature extraction/selection; conducted comparative algorithm analysis (strengths, trade-offs, and selection rationale) and defined cross-validation, confusion matrix, accuracy, and ROC-AUC evaluation plans.',
      'Week 4 — Executive Data Science Report & Recommendations: Consolidated EDA, statistical validation, and ML modeling into a stakeholder-ready report featuring an executive summary, embedded visualizations, non-technical strategic recommendations, and documented limitations/future improvements.',
    ],
    skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-Learn', 'Hypothesis Testing', 'EDA'],
    outcomes: [
      'Delivered a complete 4-week data science pipeline from raw dataset acquisition to executive recommendations.',
      'Awarded Official Certificate of Experience by YuvaIntern & NSDC on August 03, 2026.',
    ],
    certificateProof: {
      title: 'Official Certificate of Experience',
      issuer: 'YuvaIntern & NSDC',
      issueDate: 'August 03, 2026',
      credentialType: 'Apprenticeship Certificate',
      imageUrl: '/assets/certificates/yuvaintern-certificate.png',
    },
  },
  {
    id: 'inamigos',
    role: 'Web Development Intern (Remote)',
    organization: 'InAmigos Foundation',
    period: 'May 2, 2026 – May 16, 2026',
    location: 'Remote',
    badge: 'Technical Internship',
    detailedOverview:
      'Served as a remote Web Development Intern at InAmigos Foundation, auditing the NGO’s existing web platform, resolving UI/UX issues through manual QA testing, prototyping modernized donation and volunteer experiences in Figma/FigJam, and implementing the responsive InAmigos-Web site.',
    deliverables: [
      'Website Audit & QA Testing: Audited the NGO’s existing website and ran manual QA checks to identify and resolve UI/UX bugs across core navigation and donation flows.',
      'UI/UX Prototyping in Figma/FigJam: Designed modernized page prototypes featuring high-visibility hero CTAs, dynamic impact counters (5,000+ beneficiaries, 15 active causes, 200+ volunteers), gamified campaign cards with live funding progress bars (Project Jeev and Project Sewa), and frictionless inline volunteer sign-up forms.',
      'Modernized NGO Web Implementation: Built a responsive organizational website (InAmigos-Web on GitHub) focused on transparent volunteer storytelling and higher donor engagement.',
    ],
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Figma / FigJam', 'UI/UX Auditing', 'QA Testing'],
    outcomes: [
      'Redesigned donation & volunteer sign-up flows with live campaign progress bars and impact counters.',
      'Implemented and shipped the modernized responsive NGO site (InAmigos-Web).',
    ],
    certificateProof: {
      title: 'Certificate of Internship',
      issuer: 'InAmigos Foundation',
      issueDate: 'June 08, 2026',
      credentialType: 'Web Developer Internship',
      imageUrl: '/assets/certificates/inamigos-certificate.png',
    },
  },
];

// ─── Projects ────────────────────────────────────────────────────

export const projects: ProjectItem[] = [
  {
    id: 'docusense',
    title: 'DocuSense AI Agent',
    tagline: 'Autonomous Corporate Research, Compliance & Multi-Registry Verification Agent',
    category: 'AI/ML',
    techStack: [
      'Supervity Auto',
      'LLMs',
      'NLP',
      'Prompt Engineering',
      'Indian GST Portal',
      'Zauba Corp / MCA',
      'Web Search APIs',
      'Excel Sync',
      'PDF Generation',
      'Email Services',
    ],
    impactMetrics: [
      '95%+ data retrieval accuracy on complex financial and legal filings',
      '70% reduction in manual due diligence and corporate review cycles',
      'Autonomous multi-registry verification via Indian GST Portal & Zauba Corp / MCA',
      'Built for CodeQuest 2026 (Round 2) on Supervity Auto platform',
    ],
    description:
      'An autonomous corporate research and compliance agent built on Supervity Auto for CodeQuest 2026 (Round 2). Automates document parsing, registry cross-verification (GST, Zauba Corp), adverse media intelligence, and zero-click compliance report dispatch for B2B due diligence.',
    featured: true,
    videoDemoUrl: 'https://lnkd.in/p/gby7UJ7c',
  },
  {
    id: 'neverout',
    title: 'NeverOut',
    tagline: 'AI-Powered Multi-Tenant Kirana Inventory with Automated WhatsApp Restocking & Seasonal ML Forecasting',
    category: 'Full-Stack',
    techStack: [
      'React 19',
      'Python',
      'Flask',
      'MongoDB Atlas',
      'Scikit-Learn',
      'Twilio API',
      'Clerk Auth',
      'html5-qrcode',
      'WebGL (ogl)',
      'Pandas',
    ],
    impactMetrics: [
      'Zero-click WhatsApp restocking alerts dispatched via Twilio Messaging API',
      '15% procurement budget optimization using Scikit-Learn seasonal regression',
      'Hardware-free camera barcode scanner querying Open Food Facts REST API',
      'Multi-tenant workspace isolation secured by Clerk RSA JWT & MongoDB Atlas',
    ],
    description:
      'An AI-powered, multi-tenant inventory management platform tailored for local Kirana (mom-and-pop) stores, featuring automated zero-click WhatsApp restocking alerts, camera barcode scanning with Open Food Facts integration, and seasonal ML demand forecasting.',
    featured: true,
    githubUrl: 'https://github.com/SarthC/NeverOut',
    liveUrl: 'https://neverout-app.onrender.com/',
  },
  {
    id: 'netsage',
    title: 'NetSage AI',
    tagline: 'AI-assisted network troubleshooting for Cisco Packet Tracer',
    category: 'AI/ML',
    techStack: ['AI Integration', 'Cisco Packet Tracer', 'Vercel'],
    impactMetrics: ['Deployed on Vercel', 'Cisco Internship Project'],
    description: 'Built a highly specialized AI-assisted troubleshooting interface for Cisco Packet Tracer environments. Designed to streamline and automate network diagnostics.',
    featured: true,
  },
  {
    id: 'pofix',
    title: 'POFIX',
    tagline: 'AI Pothole Reporting, Municipal Repair Prioritization & Real-Time Driver Navigation',
    category: 'Computer Vision',
    techStack: [
      'React 18',
      'Vite',
      'TensorFlow.js',
      'MobileNet',
      'Leaflet.js',
      'Leaflet.heat',
      'Firebase Realtime DB',
      'Firebase Auth',
      'Web Speech API',
      'Geolocation API',
      'ExifReader',
      'PWA',
    ],
    impactMetrics: [
      'In-browser edge AI verification with TensorFlow.js & MobileNet blocking non-road spam',
      'Hands-free "Drive Safe" real-time voice alerts via Web Speech API announcing hazards within 200m',
      'Municipal repair prioritization engine weighted by severity, frequency, road type & aging',
      'Automated EXIF GPS metadata extraction & temporal validation enforcing freshness within 48 hours',
    ],
    description:
      'An AI-powered civic-tech and smart navigation platform that automates pothole reporting, prioritizes municipal road repairs, and delivers real-time voice alerts to drivers using edge computer vision and geospatial heatmaps.',
    featured: true,
    githubUrl: 'https://github.com/SarthC/Pothole-Dealers',
    liveUrl: 'https://po-fix.vercel.app/',
  },
  {
    id: 'groundzero',
    title: 'GroundZero',
    tagline: 'AI-Powered Geospatial Water Contamination Intelligence & Upstream Point-Source Tracing',
    category: 'Geospatial AI',
    techStack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Leaflet',
      'Turf.js',
      'Overpass API',
      'Python',
      'FastAPI',
      'Shapely',
      'Pandas',
      'OCR / LLM Pipeline',
      'MongoDB',
      'Supabase',
    ],
    impactMetrics: [
      'Upstream Point-Source Tracing ($A \\to C$ corridor spatial buffer analysis)',
      'Automated suspect industry identification via OpenStreetMap / Overpass API',
      'Multi-factor risk ranking (effluent category, proximity, tributary drains)',
      'AI lab report extraction converting PDF lab assays into live GIS map layers',
    ],
    description:
      'An AI-driven geospatial intelligence and decision-support dashboard that maps groundwater and river contamination, extracts water quality metrics from lab reports, and traces pollution spikes back to probable upstream industrial sources.',
    featured: true,
    isPlaceholder: false,
    githubUrl: 'https://github.com/SarthakChoudhari/GroundZero',
    liveUrl: 'https://groundzero-water.vercel.app',
  },
  {
    id: 'dukaanvoice',
    title: 'DukaanVoice',
    tagline: 'Voice-activated billing assistant',
    category: 'Voice AI',
    techStack: ['Web Speech API', 'React', 'Node.js'],
    impactMetrics: ['Winner — Open Source Track at HackStorm 2026'],
    description: 'Developed a functional voice-activated billing assistant. This project won the Open Source Track at HackStorm 2026.',
    featured: true,
  },
  {
    id: 'plant-ecommerce',
    title: 'Plant E-Commerce Platform',
    tagline: 'Fully responsive online retail platform for plants',
    category: 'Web Apps',
    techStack: ['HTML', 'CSS', 'JavaScript', 'React'],
    impactMetrics: ['Fully responsive design', 'Product catalog & cart'],
    description: 'Developed a fully responsive online retail platform for plants utilizing HTML, CSS, JavaScript, and React.',
    featured: false,
  },
  {
    id: 'astech',
    title: 'Astech Science Prototypes',
    tagline: 'Interactive hardware models and physics demos',
    category: 'Hardware/IoT',
    techStack: ['Electronics', 'Laser Optics', 'Scale Modeling'],
    impactMetrics: ['Laser sound wave visualization', 'LHC scale model'],
    description: 'Engineered complex interactive hardware models, specifically a laser sound wave visualization system and a Large Hadron Collider scale model.',
    featured: false,
  },
];

// ─── Hackathons & Events ─────────────────────────────────────────

export const hackathons: HackathonEvent[] = [
  {
    id: 'pune-hacks-2026',
    name: 'Pune Hacks 2026 (Nerds Room × PW IOI)',
    date: '29 Nov 2026',
    achievement: 'Selected Finalist — Offline Round',
    badgeColor: 'emerald',
    location: 'PW Vidyapeeth / PW IOI Campus, Hadapsar, Pune',
    description:
      'Cleared the online screening round to earn selection for the offline AI hackathon & buildathon organized by Nerds Room in collaboration with PW Institute of Innovation (PW IOI) at PW Vidyapeeth, Hadapsar. Built Vakya — MandiLens under the Agriculture Market theme, delivering a voice-first multilingual (EN / HI / MR) FPO market intelligence and collective selling platform.',
    projectShowcased: 'Vakya — MandiLens (Agriculture Market Theme)',
    mediaSlots: [
      {
        type: 'stage',
        caption: 'Pune Hacks event schedule & stage screen',
        imageUrl: '/assets/events/pune-hacks-stage.jpg',
      },
      {
        type: 'floor',
        caption: 'Offline hacking session at PW Vidyapeeth',
        imageUrl: '/assets/events/pune-hacks-floor.jpg',
      },
      {
        type: 'venue',
        caption: 'PW IOI Campus, Hadapsar venue',
        imageUrl: '/assets/events/pune-hacks-lounge.jpg',
      },
    ],
  },
  {
    id: 'hackstorm-2026',
    name: 'HackStorm 2026 (C³ × Hacktoberfest)',
    date: '13 Oct 2026',
    achievement: '1st Place Winner — Open Source Theme',
    badgeColor: 'amber',
    location: 'MIT ADT University, Pune',
    description:
      'Competed with Team Two Variables in an intensive 3-hour sprint hackathon organized by the Cloud Computing Club (C³) and Hacktoberfest at MIT ADT University, Pune. Built DukaanAI under the Open Source theme and won First Place (Best Open-Source AI Project).',
    projectShowcased: 'DukaanAI',
    teamName: 'Team Two Variables',
    mediaSlots: [
      {
        type: 'award',
        caption: 'Receiving 1st Place award on stage',
        imageUrl: '/assets/events/hackstorm-2026-award.jpg',
      },
      {
        type: 'demo',
        caption: 'Live judging demo of DukaanAI',
        imageUrl: '/assets/events/hackstorm-2026-demo.jpg',
      },
      {
        type: 'team',
        caption: 'Team Two Variables at HackStorm 2026',
        imageUrl: '/assets/events/hackstorm-2026-wall.jpg',
      },
      {
        type: 'group',
        caption: 'Winners with faculty & C³ organizers',
        imageUrl: '/assets/events/hackstorm-2026-group.jpg',
      },
      {
        type: 'swag',
        caption: 'Hacktoberfest ’26 & Arduino UNO Q prize kit',
        imageUrl: '/assets/events/hackstorm-2026-swag.jpg',
      },
      {
        type: 'certificate',
        caption: 'First Place Winner certificate',
        imageUrl: '/assets/events/hackstorm-2026-certificate.jpg',
      },
    ],
  },
  {
    id: 'flipkart-grid',
    name: 'Flipkart GRiD 8.0 — Prompt the Future',
    date: 'Sept 2026',
    achievement: 'National Semi-Finalist (Solo)',
    badgeColor: 'purple',
    location: 'Online',
    description:
      'Advanced solo to the National Semi-Finals of Flipkart’s flagship pan-India engineering challenge after clearing 3 sequential elimination rounds: Round 1 (Profile & Resume Screening), Round 2 (90-minute Proctored Online Coding Assessment), and Round 3 (Case Study Code / Technical Submission) among nationwide engineering applicants.',
    mediaSlots: [
      {
        type: 'certificate',
        caption: 'National Semi-Finalist Certificate (25 Sept 2026)',
        imageUrl: '/assets/events/flipkart-grid-8-certificate.png',
      },
    ],
  },
  {
    id: 'codequest-2026',
    name: 'CodeQuest 2026',
    date: '12 April 2026',
    achievement: 'Top 108 Finalist (of 2,400+)',
    badgeColor: 'emerald',
    location: 'Hyderabad, India',
    description:
      'Selected among the Top 108 National Finalists out of 2,400+ participants for the offline Grand Finale in Hyderabad on 12 April 2026. Qualified through three elimination rounds: Round 1 (Screening), Round 2 (built DocuSense AI Agent on the mandatory Supervity platform), and Round 3 (1-on-1 technical project interview & explanation), before building NeverOut live at the Hyderabad offline finals.',
    projectShowcased: 'DocuSense AI Agent (R2) & NeverOut (Finals)',
    mediaSlots: [
      {
        type: 'certificate',
        caption: 'CodeQuest 2026 Certificate of Excellence',
        imageUrl: '/assets/events/codequest-2026-certificate.jpg',
      },
      {
        type: 'floor',
        caption: 'Final Round Builder Pass & coding NeverOut',
        imageUrl: '/assets/events/codequest-2026-builder-pass.jpg',
      },
      {
        type: 'venue',
        caption: 'CodeQuest 2026 Final Round — Hyderabad',
        imageUrl: '/assets/events/codequest-2026-standee.jpg',
      },
      {
        type: 'stage',
        caption: 'Hyderabad Finale stage & session',
        imageUrl: '/assets/events/codequest-2026-stage.jpg',
      },
      {
        type: 'travel',
        caption: 'On-site at CodeQuest Hyderabad venue',
        imageUrl: '/assets/events/codequest-2026-venue.jpg',
      },
      {
        type: 'certificate',
        caption: 'CodeQuest 2026 Certificate of Excellence (Close-up)',
        imageUrl: '/assets/events/codequest-2026-certificate-closeup.jpg',
      },
      {
        type: 'group',
        caption: 'CodeQuest 2026 National Finalists group photo',
        imageUrl: '/assets/events/codequest-2026-finalists-group.jpg',
      },
      {
        type: 'venue',
        caption: 'CodeQuest 2026 outdoor networking & finale',
        imageUrl: '/assets/events/codequest-2026-outdoor-floor.jpg',
      },
    ],
  },
  {
    id: 'sih-2025',
    name: 'Smart India Hackathon 2025',
    date: '18–19 Sept 2025',
    achievement: 'Top 200 Teams — Internal Software Category',
    badgeColor: 'indigo',
    location: 'MIT ADT University, Pune',
    description:
      'Led Team Farmio as Team Lead to secure a Top 200 spot in the Internal Software Category at MIT ADT University (18–19 September 2025). Built Farmio, a farmer e-commerce platform where farmers can rent agricultural tools to other farmers, sell farm produce directly to restaurants, and earn FarmCoins redeemable for discounts.',
    projectShowcased: 'Farmio',
    teamName: 'Team Farmio (Team Lead)',
    mediaSlots: [
      {
        type: 'certificate',
        caption: 'Internal SIH 2025 Certificate of Participation',
        imageUrl: '/assets/events/sih-2025-certificate.png',
      },
      {
        type: 'team',
        caption: 'Team Farmio at MIT ADT University',
        imageUrl: '/assets/events/sih-2025-team-dome.jpg',
      },
      {
        type: 'team',
        caption: 'Team Farmio — Internal SIH 2025',
        imageUrl: '/assets/events/sih-2025-team-campus.jpg',
      },
    ],
  },
  {
    id: 'aiboomi-2026',
    name: 'AIBoomi Startup Weekend Hackathon',
    date: '31 Jan – 1 Feb 2026',
    badgeColor: 'rose',
    location: 'Mindtickle, Pune (SaaSBoomi)',
    description: 'Engineered the initial prototype of Pofix during an intensive 24-hour sprint at AIBoomi Startup Weekend Pune.',
    projectShowcased: 'Pofix',
    teamName: 'Pothole Dealers',
    mediaSlots: [
      {
        type: 'floor',
        caption: 'Coding Po-Fix at AIBoomi Startup Weekend',
        imageUrl: '/assets/events/aiboomi-2026-coding-pofix.jpg',
      },
      {
        type: 'team',
        caption: 'Team Pothole Dealers (#25) desk',
        imageUrl: '/assets/events/aiboomi-2026-pothole-dealers.jpg',
      },
      {
        type: 'stage',
        caption: 'Pitching to the jury panel',
        imageUrl: '/assets/events/aiboomi-2026-pitching.jpg',
      },
      {
        type: 'team',
        caption: '24-hour sprint collaboration',
        imageUrl: '/assets/events/aiboomi-2026-team-hacking.jpg',
      },
      {
        type: 'venue',
        caption: 'AIBoomi Startup Weekend Pune 2026',
        imageUrl: '/assets/events/aiboomi-2026-banner.jpg',
      },
      {
        type: 'mentorship',
        caption: 'Discussing the project with an AIBoomi mentor',
        imageUrl: '/assets/events/aiboomi-2026-mentor-session.jpg',
      },
      {
        type: 'venue',
        caption: 'Ecosystem partners at Mindtickle',
        imageUrl: '/assets/events/aiboomi-2026-partners.jpg',
      },
      {
        type: 'swag',
        caption: 'AIBoomi participant kit',
        imageUrl: '/assets/events/aiboomi-2026-notebook.jpg',
      },
      {
        type: 'floor',
        caption: 'Building at the AIBoomi workstation',
        imageUrl: '/assets/events/aiboomi-2026-hacking-desk.jpg',
      },
      {
        type: 'group',
        caption: 'AIBoomi Pune 2026 builders & mentors',
        imageUrl: '/assets/events/aiboomi-2026-group.jpg',
      },
    ],
  },
  {
    id: 'aws-builders-2026',
    name: 'AWS Future Builders Connect',
    date: 'Sept 2026',
    achievement: 'Attended Official Pune Summit',
    badgeColor: 'blue',
    location: 'Pune',
    description: 'Attended the official AWS Future Builders Connect event in Pune.',
    mediaSlots: [
      {
        type: 'event-pass',
        caption: 'AWS Builder Center event passport',
        imageUrl: '/assets/events/aws-builder-center-passport.jpg',
      },
      {
        type: 'stage',
        caption: 'AWS service trivia on the event stage',
        imageUrl: '/assets/events/aws-builder-center-quiz-stage.jpg',
      },
      {
        type: 'venue',
        caption: 'Learn, Build, Connect at the Pune event',
        imageUrl: '/assets/events/aws-builder-center-learn-build-connect.jpg',
      },
      {
        type: 'attendees',
        caption: 'Attendees at the Connect photo wall',
        imageUrl: '/assets/events/aws-builder-center-connect-photo.jpg',
      },
      {
        type: 'attendee',
        caption: 'At the AWS Builder Center Connect photo wall',
        imageUrl: '/assets/events/aws-builder-center-attendee-photo.jpg',
      },
      {
        type: 'stage',
        caption: 'AWS Builder Center event stage',
        imageUrl: '/assets/events/aws-builder-center-event-stage.jpg',
      },
      {
        type: 'event-pass',
        caption: 'Event passport and AWS Builder Center photo card',
        imageUrl: '/assets/events/aws-builder-center-passport-photo.jpg',
      },
      {
        type: 'stage',
        caption: 'AWS Builder Center on the main stage',
        imageUrl: '/assets/events/aws-builder-center-main-stage.jpg',
      },
      {
        type: 'venue',
        caption: 'Learn, Build, Connect event signage',
        imageUrl: '/assets/events/aws-builder-center-learn-build-connect-sign.jpg',
      },
    ],
  },
  {
    id: 'gdg-pune-2026',
    name: 'GDG Pune Build with AI Workshop',
    date: 'Sept 2026',
    achievement: 'Code for Communities Participant',
    badgeColor: 'blue',
    location: 'Coditas Office, Pune',
    description: 'Participated in the Code for Communities workshop at the Coditas office.',
    mediaSlots: [
      {
        type: 'session',
        caption: 'Workshop presentation (Wi-Fi details obscured)',
        imageUrl: '/assets/events/gdg-pune-2026-workshop-session.jpg',
      },
      {
        type: 'speaker',
        caption: 'Code for Communities speaker session',
        imageUrl: '/assets/events/gdg-pune-2026-speaker-session.jpg',
      },
      {
        type: 'venue',
        caption: 'Google Code for Communities workshop event slide',
        imageUrl: '/assets/events/gdg-pune-2026-event-slide.jpg',
      },
      {
        type: 'group',
        caption: 'Code for Communities participants and organizers',
        imageUrl: '/assets/events/gdg-pune-2026-workshop-group.png',
      },
    ],
  },
  {
    id: 'adobe-university-hackathon-2026',
    name: 'Adobe University Hackathon',
    date: '9 Aug 2026',
    achievement: 'Participant',
    badgeColor: 'rose',
    location: 'Online (Unstop — Adobe)',
    description:
      'Participated in the Adobe University Hackathon organised by Adobe via Unstop on 9th August 2026.',
    mediaSlots: [
      {
        type: 'certificate',
        caption: 'Adobe University Hackathon Certificate of Participation',
        imageUrl: '/assets/events/adobe-university-hackathon-2026.jpg',
      },
    ],
  },
  {
    id: 'insomnia-26',
    name: "Insomnia'26 (IIT Roorkee)",
    date: '2026',
    achievement: 'Participant',
    badgeColor: 'indigo',
    location: 'Online (Unstop — IIT Roorkee)',
    description:
      "Participated as Team Triquetras in Insomnia'26, organised by the Indian Institute of Technology (IIT), Roorkee.",
    teamName: 'Team Triquetras',
    mediaSlots: [
      {
        type: 'certificate',
        caption: "Insomnia'26 IIT Roorkee Certificate of Participation",
        imageUrl: '/assets/events/insomnia-26-iit-roorkee.jpg',
      },
    ],
  },
  {
    id: 'mit-adt-ai-grand-challenge-2026',
    name: 'MIT-ADT AI Grand Challenge 2026',
    date: '2026',
    achievement: 'Participant',
    badgeColor: 'blue',
    location: 'MIT ADT University, Pune',
    description:
      'Participated in the MIT-ADT AI Grand Challenge 2026 organised by MIT Art, Design & Technology University, Pune.',
    mediaSlots: [
      {
        type: 'certificate',
        caption: 'MIT-ADT AI Grand Challenge 2026 Certificate',
        imageUrl: '/assets/events/mit-adt-ai-grand-challenge-2026.jpg',
      },
    ],
  },
  {
    id: 'whycode-4u-hackathon',
    name: 'WhyCode.4u Hackathon',
    date: '2026',
    achievement: 'Participant',
    badgeColor: 'purple',
    location: 'Online (Unstop — Why Code)',
    description:
      'Participated in the WhyCode.4u Hackathon organised by Why Code via Unstop.',
    mediaSlots: [
      {
        type: 'certificate',
        caption: 'WhyCode.4u Hackathon Certificate of Participation',
        imageUrl: '/assets/events/whycode-4u-hackathon.jpg',
      },
    ],
  },
];

// ─── Certifications ──────────────────────────────────────────────

export const certifications: CertificateItem[] = [
  {
    id: 'aws-academy-cloud-foundations',
    title: 'AWS Academy Graduate - Cloud Foundations - Training Badge',
    issuer: 'AWS Academy',
    category: 'Cloud Computing',
    skills: ['AWS', 'Cloud Foundations', 'Cloud Computing'],
    imageUrl: '/assets/certificates/aws-academy-cloud-foundations.jpg',
    pdfUrl: '/assets/certificates/aws-academy-cloud-foundations.pdf',
    issueDate: 'Nov 18, 2026',
    credentialId: 'ROqyBlpd',
    verifyUrl: 'https://www.credly.com/go/ROqyBlpd',
  },
  {
    id: 'ibm-ml-python',
    title: 'Machine Learning with Python: Build Real-World ML Models',
    issuer: 'IBM',
    category: 'Machine Learning',
    skills: ['Python', 'Scikit-Learn', 'ML Algorithms'],
    imageUrl: '/assets/certificates/ibm-ml-python.png',
    issueDate: 'Feb 25, 2026',
    verifyUrl: 'https://coursera.org/verify/3H05WX0N56GA',
  },
  {
    id: 'ibm-oop-java',
    title: 'Object Oriented Programming in Java',
    issuer: 'IBM',
    category: 'Software Engineering',
    skills: ['Java', 'OOP', 'Software Design'],
    imageUrl: '/assets/certificates/ibm-oop-java.png',
    issueDate: 'Mar 6, 2026',
    verifyUrl: 'https://coursera.org/verify/E3UAE2R3KWKA',
  },
  {
    id: 'google-networking',
    title: 'The Bits and Bytes of Computer Networking',
    issuer: 'Google',
    category: 'Networking',
    skills: ['TCP/IP', 'DNS', 'Network Security'],
    imageUrl: '/assets/certificates/google-networking.png',
    issueDate: 'Mar 6, 2026',
    verifyUrl: 'https://coursera.org/verify/1YLU4D3AFIGI',
  },
  {
    id: 'cisco-networking-basics',
    title: 'Networking Basics',
    issuer: 'Cisco',
    category: 'Networking',
    skills: ['Network Fundamentals', 'Routing', 'Switching'],
    imageUrl: '/assets/certificates/cisco-networking-basics.jpg',
    pdfUrl: '/assets/certificates/cisco-networking-basics.pdf',
    issueDate: 'Apr 24, 2026',
    credentialId: '14b192d0-f9e5-4ff1-bfc0-68b19b2e1c04',
  },
  {
    id: 'cisco-operating-systems-basics',
    title: 'Operating Systems Basics',
    issuer: 'Cisco',
    category: 'Operating Systems',
    skills: ['Operating Systems', 'Linux', 'System Fundamentals'],
    imageUrl: '/assets/certificates/cisco-operating-systems-basics.jpg',
    pdfUrl: '/assets/certificates/cisco-operating-systems-basics.pdf',
    issueDate: 'Apr 23, 2026',
    credentialId: '4b8356f2-5cb8-442b-b32b-d8adf481efb1',
  },
  {
    id: 'cisco-introduction-to-modern-ai',
    title: 'Introduction to Modern AI',
    issuer: 'Cisco',
    category: 'Machine Learning',
    skills: ['AI Fundamentals', 'Machine Learning', 'Modern AI'],
    imageUrl: '/assets/certificates/cisco-introduction-to-modern-ai.jpg',
    pdfUrl: '/assets/certificates/cisco-introduction-to-modern-ai.pdf',
    issueDate: 'Jun 9, 2026',
    credentialId: 'b6e7da93-52a3-4044-b5f8-773ceee45ef2',
  },
  {
    id: 'cisco-data-analytics-essentials',
    title: 'Data Analytics Essentials',
    issuer: 'Cisco',
    category: 'Data Analytics',
    skills: ['Data Analytics', 'Data Interpretation', 'Analytics Fundamentals'],
    imageUrl: '/assets/certificates/cisco-data-analytics-essentials.jpg',
    pdfUrl: '/assets/certificates/cisco-data-analytics-essentials.pdf',
    issueDate: 'Jun 10, 2026',
    credentialId: '224d9a74-2aa7-4adf-9f10-07fc630c6bc4',
  },
  {
    id: 'cisco-apply-ai-analyze-customer-reviews',
    title: 'Apply AI: Analyze Customer Reviews',
    issuer: 'Cisco',
    category: 'Artificial Intelligence',
    skills: ['Applied AI', 'Customer Reviews', 'Sentiment Analysis'],
    imageUrl: '/assets/certificates/cisco-apply-ai-analyze-customer-reviews.jpg',
    pdfUrl: '/assets/certificates/cisco-apply-ai-analyze-customer-reviews.pdf',
    issueDate: 'Jun 9, 2026',
    credentialId: '27176631-62e2-4fbe-91a4-1fbfa997b4e2',
  },
  {
    id: 'jhu-webdev',
    title: 'HTML, CSS, and Javascript for Web Developers',
    issuer: 'Johns Hopkins University',
    category: 'Software Engineering',
    skills: ['HTML', 'CSS', 'JavaScript'],
    imageUrl: '/assets/certificates/jhu-webdev.png',
    issueDate: 'Mar 6, 2026',
    verifyUrl: 'https://coursera.org/verify/SF4SN8GH65K5',
  },
  {
    id: 'linguaskill-b2',
    title: 'Linguaskill General English Proficiency Certificate (B2 CEFR)',
    issuer: 'Cambridge / Linguaskill',
    category: 'Language & Soft Skills',
    skills: ['English Proficiency', 'B2 CEFR', 'Reading C1+'],
    imageUrl: '/assets/certificates/linguaskill-b2.png',
    issueDate: '29 April 2025',
    verifyUrl: 'https://results.linguaskill.com',
  },
];

// ─── Extracurriculars ────────────────────────────────────────────

export const athletics = [
  {
    title: 'Inter-Collegiate Cross Country Medalist',
    medals: [
      { year: '2024-25', type: 'Gold' as const },
      { year: '2025-26', type: 'Gold' as const },
      { year: '2026-27', type: 'Silver' as const },
    ],
  },
  {
    title: 'Active Training',
    activities: ['Long-distance running', 'Football', 'Boxing'],
  },
];

export const clubs = [
  {
    name: 'GeeksforGeeks MIT ADT Chapter',
    year: '2025 – 2026',
    role: 'Technical Team Member',
    highlights: [
      'Launched the official portal for 500+ students',
      'Organized AI Agent Workshop and DSA Bootcamp',
    ],
  },
  {
    name: 'QQuest Technical Club',
    year: '2026 – Present',
    role: 'Active Technical Member',
    highlights: ['Algorithmic problem-solving and coding contests'],
  },
  {
    name: 'Astech Science Club',
    year: '2024 – 2025',
    role: 'Engineering Lead',
    highlights: ['Engineered interactive physics prototypes', 'Led multidisciplinary demonstrations'],
  },
];

export const hobbies = [
  { name: 'Observational Astronomy', description: 'Deep-sky telescope observation and planetary tracking' },
  { name: 'Guitar', description: 'Acoustic guitar and music composition' },
  { name: 'Languages', description: 'Conversational German language practice' },
];

// ─── Nav Links ───────────────────────────────────────────────────

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Hackathons', href: '#hackathons' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Beyond Code', href: '#extracurriculars' },
  { label: 'Contact', href: '#contact' },
];

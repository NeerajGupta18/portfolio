// Everything on the site comes from this file. Edit here to update the portfolio.

export const profile = {
  name: "Neeraj Gupta",
  role: "Full-stack + Agentic AI Engineer",
  location: "Pune, India",
  email: "neeraajguptaa@gmail.com",
  github: "https://github.com/NeerajGupta18",
  linkedin: "https://www.linkedin.com/in/neerajgupta18",
  status: "Open to a 6-month internship · Jan – Jun 2027 · remote or Pune",
};

export type Link = { label: string; href: string };

export type Project = {
  id: string;
  name: string;
  tagline: string;
  year: string;
  kind: string;
  color: string;
  story: string;
  points: string[];
  stack: string[];
  stat?: { value: string; label: string };
  links: Link[];
  featured?: boolean;
};

const gh = (repo: string) => `https://github.com/NeerajGupta18/${repo}`;

export const products: Project[] = [
  {
    id: "nodkaro",
    name: "NodKaro",
    tagline: "Extra work, approved before it starts.",
    year: "Dec 2026",
    kind: "Construction SaaS",
    color: "#f5a524",
    story:
      "On Indian building sites, extra work is agreed on WhatsApp and argued about at billing. NodKaro turns a client's message into a priced change order and gets it approved on a private link before anyone picks up a tool.",
    points: [
      "AI drafts change orders from English or Hinglish; prices always come from the contractor's own rate list, never the model",
      "Client approves on a one-time link (hashed, 7-day expiry, token kept after # so it never hits server logs)",
      "Read-only MCP server so an AI assistant can ask what's pending",
      "Interactive WebGL construction site on the landing page, Android app with QR download",
    ],
    stack: ["TypeScript", "Next.js", "tRPC", "PostgreSQL", "Drizzle", "Better Auth", "MCP", "Docker", "GitHub Actions"],
    stat: { value: "₹", label: "every rupee approved in writing" },
    links: [
      { label: "Live app", href: "https://nodkaro.vercel.app" },
      { label: "Code", href: gh("nodkaro") },
    ],
    featured: true,
  },
  {
    id: "aurasync",
    name: "AuraSync",
    tagline: "Know how your message will land before you hit send.",
    year: "2026",
    kind: "AI product · IEEE paper",
    color: "#c084fc",
    story:
      "Writing tools fix your grammar but know nothing about the person reading. AuraSync reads your chat history with someone, builds a Cognitive Persona Card of them, and runs a Theory-of-Mind simulation on your draft.",
    points: [
      "Friction score 0–10, phrase-level alerts, the reply predicted in their voice, and a better rewrite",
      "Multilingual RAG pipeline (English, Hindi, Hinglish); chats processed in memory, personal data stripped before the LLM",
      "Accounts, per-user data isolation, export and delete on Neon Postgres",
      "Paper accepted at ICETCE-2026 (IEEE Delhi Section, technically sponsored)",
    ],
    stack: ["Python", "FastAPI", "RAG", "Groq LLM", "React", "TypeScript", "Three.js", "PostgreSQL", "Vercel"],
    stat: { value: "0–10", label: "friction score per draft" },
    links: [
      { label: "Live app", href: "https://aura-sync-sage.vercel.app" },
      { label: "Code", href: gh("AuraSync") },
    ],
    featured: true,
  },
  {
    id: "ceo-console",
    name: "CEO Console",
    tagline: "One goal in. A launched product out.",
    year: "Dec 2026",
    kind: "Multi-agent system",
    color: "#38bdf8",
    story:
      "What if a company's launch team were AI employees and you were the CEO? Type a product idea and eight agents work in parallel while you approve, reject with feedback, and publish.",
    points: [
      "8 AI employees (research, PM, web dev, brand, marketing, sales, support, content) plus a QA reviewer",
      "Reject any result with feedback and that agent redoes it; Publish commits the landing page to GitHub",
      "Runs on n8n + Langflow locally, or on its own built-in engine live; FLUX image generation on Cloudflare",
      "Public-demo safeguards: per-visitor limits, owner-only publish, timing-safe secrets",
    ],
    stack: ["Node.js", "Express", "Groq", "n8n", "Langflow", "Cloudflare Workers AI", "GitHub API", "Render"],
    stat: { value: "8+1", label: "AI employees + QA reviewer" },
    links: [
      { label: "Live app", href: "https://ceo-console.onrender.com" },
      { label: "Code", href: gh("ceo-console") },
    ],
    featured: true,
  },
  {
    id: "mapmind",
    name: "MapMind",
    tagline: "An agent that grades any city's map data.",
    year: "2026",
    kind: "Agentic AI",
    color: "#34d399",
    story:
      "Map data breaks quietly: a missing road name, a shop in the wrong place. Tap a city on a 3D globe and a LangGraph agent fetches live OpenStreetMap data, checks it and grades it A to F.",
    points: [
      "Real LangGraph state machine, every node streamed to the browser over Server-Sent Events",
      "Geometric and completeness checks on roads and points of interest, flagged on a Leaflet map",
      "LLM expert analysis on top of the rule checks",
      "Fair-use built in: 6-hour cache, per-visitor limits, mirror Overpass servers; one Docker container on Render",
    ],
    stack: ["LangGraph", "FastAPI", "SSE", "OpenStreetMap", "React", "TypeScript", "Three.js", "Docker"],
    stat: { value: "A–F", label: "map quality grade" },
    links: [
      { label: "Live app", href: "https://mapmind-mrin.onrender.com" },
      { label: "Code", href: gh("MapMind") },
    ],
    featured: true,
  },
];

export const agents: Project[] = [
  {
    id: "neurogrip",
    name: "NeuroGrip AI",
    tagline: "Teaching bionic hands to understand intent.",
    year: "2026",
    kind: "Explainable AI",
    color: "#fb7185",
    story:
      "A grip model that scores 95% on one person drops to 29.5% on a new one. Instead of a bigger model, I showed the gap comes from person-to-person differences and built a calibration step that recovers 84.8% from one recording per grasp.",
    points: [
      "Real two-channel EMG data, 6 grasps, exact per-feature explanations",
      "LangGraph safety gate refuses to move the hand when the signal can't be trusted",
    ],
    stack: ["Python", "NumPy", "FastAPI", "LangGraph", "React", "Docker"],
    stat: { value: "29.5 → 84.8%", label: "new-wearer accuracy after calibration" },
    links: [
      { label: "Live app", href: "https://neurogrip-ai.onrender.com" },
      { label: "Code", href: gh("NeuroGrip-ai") },
    ],
  },
  {
    id: "helios",
    name: "Helios Terminal",
    tagline: "Capstone · multi-agent sourcing and dependency risk.",
    year: "2026 – 27",
    kind: "Capstone · team of 4",
    color: "#fbbf24",
    story:
      "Our final-year capstone: a multi-agent platform that predicts sourcing outcomes and diagnoses dependency risk. I own the backend agents and API layer.",
    points: [
      "Built the Outcome-Prediction, Dependency-Diagnosis and Orchestrator agents",
      "Source store, decisions API and its tests; IEEE paper written with the team",
    ],
    stack: ["Python", "FastAPI", "Multi-agent", "LLMs"],
    links: [],
  },
  {
    id: "automotive",
    name: "Automotive Engineering AI",
    tagline: "RAG copilot for automotive software teams.",
    year: "2026",
    kind: "RAG platform",
    color: "#60a5fa",
    story:
      "One shared RAG core with citations, audit and human review, and a module per case study: AUTOSAR, safety (HARA), cybersecurity (TARA), UDS diagnostics, OTA security, ADAS validation and a car-owner app.",
    points: [
      "Hybrid BM25 + vector retrieval and off-topic refusal took accuracy from 46.8% to 79.7% on a 79-question eval",
      "Evaluation runs as a CI gate",
    ],
    stack: ["Python", "RAG", "BM25", "Vector search", "FastAPI", "CI"],
    stat: { value: "46.8 → 79.7%", label: "answer accuracy" },
    links: [{ label: "Code", href: gh("automotive-eng-ai-platform") }],
  },
  {
    id: "shelfvue",
    name: "ShelfVue AI",
    tagline: "Agentic copilot for retail inventory.",
    year: "2026",
    kind: "Full-stack + agent",
    color: "#2dd4bf",
    story:
      "Ask your inventory questions in plain English, get ESG scores per product and see products in 3D. A Node API talks to a separate Python LangGraph service, the way a polyglot team would split it.",
    points: ["JWT auth, product CRUD, ESG scoring pipeline, 3D product viewer"],
    stack: ["React", "Node.js", "Express", "MongoDB", "FastAPI", "LangGraph"],
    links: [{ label: "Code", href: gh("ShelfVue-AI") }],
  },
];

export const foundations: Project[] = [
  {
    id: "springmind",
    name: "SpringMind AI",
    tagline: "AI customer-support platform.",
    year: "2026",
    kind: "Team of 5",
    color: "#86efac",
    story: "Ticket classification, sentiment, SLA prioritisation, 2FA and PDF reports.",
    points: [],
    stack: ["Java", "Spring Boot", "React", "PostgreSQL"],
    links: [
      { label: "Live app", href: "https://springmind-ai.vercel.app" },
      { label: "Code", href: gh("Springmind-AI") },
    ],
  },
  {
    id: "applied-ml",
    name: "Applied AI & ML · Automotive",
    tagline: "10 end-to-end ML, DL and CV projects.",
    year: "2026",
    kind: "ML / DL / CV",
    color: "#a3e635",
    story: "Traffic-sign CNN (43 classes), pedestrian detection, LSTM sentiment, SHAP, genetic-algorithm driving agent, MLflow pipeline.",
    points: [],
    stack: ["PyTorch", "OpenCV", "scikit-learn", "Keras", "MLflow"],
    links: [{ label: "Code", href: gh("applied-ai-ml-assignments") }],
  },
  {
    id: "brain",
    name: "Brain Tumor Segmentation",
    tagline: "SwinUNETR + nnU-Net on BraTS 2023.",
    year: "2026",
    kind: "Medical imaging",
    color: "#f472b6",
    story: "3D MRI segmentation comparing a transformer model with the nnU-Net baseline.",
    points: [],
    stack: ["PyTorch", "SwinUNETR", "nnU-Net"],
    links: [],
  },
  {
    id: "social",
    name: "Social Media Analytics",
    tagline: "YouTube + Facebook EDA and K-Means.",
    year: "2026",
    kind: "Data science",
    color: "#fcd34d",
    story: "My Finlatics internship project: 1,000 YouTube channels and 7,000 Facebook posts, what drives engagement, clustered and shown with PCA.",
    points: [],
    stack: ["Pandas", "scikit-learn", "Seaborn"],
    links: [{ label: "Code", href: gh("social-media-analytics-ml") }],
  },
];

export const work = {
  company: "PlanetU Technovision",
  role: "Software Engineering Intern",
  when: "Sep 2026 – Dec 2026",
  where: "Pune · part-time",
  intro:
    "My first real users. I built PlanetU's Campus ERP end to end, then started on their sales CRM. Company code stays private, so here is what I built.",
  builds: [
    {
      name: "Campus ERP",
      what: "A multi-tenant ERP for schools, colleges and universities, from one codebase.",
      points: [
        "Node.js, Express, React and PostgreSQL with tenant isolation enforced by Row Level Security",
        "Admissions, fees with GST invoices and Razorpay, attendance, exams and report cards, library, hostel, payroll, placement",
        "AI assistants (fee follow-up, attendance watch, admissions helper) that only propose changes for a person to approve",
        "900+ automated tests, Android and iOS apps, deployed on Render",
        "Ready-made profiles for real Pune colleges, with English and Marathi screens",
      ],
      stat: { value: "900+", label: "tests" },
    },
    {
      name: "Sales CRM + website",
      what: "Lead pipeline for PlanetU's own sales team, plus the company website and client onboarding.",
      points: [
        "Explainable, rule-based lead scoring the sales team can actually read",
        "Main website and client onboarding flow feeding the ERP",
      ],
    },
  ],
};

export const research = [
  {
    title: "A Theory of Mind-Driven Framework for Personalized Multilingual Conversational Modelling",
    venue: "ICETCE-2026 · SKIT Jaipur · IEEE Delhi Section technically sponsored",
    status: "Accepted & presented",
    note: "The research behind AuraSync.",
  },
  {
    title: "Helios Terminal: multi-agent sourcing and dependency-risk platform",
    venue: "IEEE conference paper with my capstone team · MARC 2027",
    status: "Written",
    note: "I wrote the backend agents section.",
  },
  {
    title: "Justify-AI: explainable multilingual hate-speech detection",
    venue: "IEEE-format research paper",
    status: "In revision",
    note: "Classifies hate speech and explains why, across languages.",
  },
];

export const earlier = {
  company: "Finlatics",
  role: "Data Science Intern",
  when: "Jul 2025 – Aug 2025",
  where: "Remote",
  points: [
    "End-to-end ML pipeline on 8,000+ real social media records: ingestion, EDA, feature engineering, training and insights",
    "Built predictive models and K-Means engagement clusters; earned the Machine Learning and Data Science with Python certificates",
  ],
};

export const hackathons = [
  {
    name: "Smart India Hackathon 2025",
    round: "MIT-WPU internal round · team VedTech",
    project: "ASHA Connect",
    what: "Offline-first mobile health records for ASHA workers in low-internet villages: saves visits on the phone, syncs when the network returns, regional languages, OCR for old paper records.",
    stack: ["Flutter", "SQLite", "FastAPI", "JWT", "MinIO"],
  },
  {
    name: "Ignisia 24-Hour AI Hackathon 2026",
    round: "National-level, online round · team CogniChain",
    project: "ChainGuard AI",
    what: "Ethical supply-chain risk scoring for small and mid-size companies: a risk score for every supplier, with the reasons behind it, to catch forced-labour and ESG risks hidden in Tier-2 and Tier-3 suppliers.",
    stack: ["Python", "scikit-learn", "Random Forest", "Explainable AI", "Streamlit"],
  },
];

export const education = {
  school: "MIT World Peace University, Pune",
  degree: "B.Tech, Computer Science & Engineering (AI & Data Science)",
  when: "2023 – 2027",
  cgpa: "8.53",
};

export const certs = [
  "NPTEL · Natural Language Processing · Elite",
  "NPTEL · Big Data Computing · Elite + Silver",
  "Salesforce Trailhead · 5,000+ points",
  "Finlatics · Machine Learning · Data Science with Python (Aug 2025)",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "SQL", "C++"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Three.js / R3F", "Vite", "shadcn-style UI"] },
  { group: "Backend", items: ["Node.js", "Express", "tRPC", "FastAPI", "Spring Boot", "REST + SSE"] },
  { group: "Data", items: ["PostgreSQL", "Drizzle ORM", "Row Level Security", "MongoDB", "Neon", "Spark SQL"] },
  { group: "AI & agents", items: ["LangGraph", "RAG", "MCP", "Groq / LLM APIs", "n8n", "Langflow", "PyTorch", "scikit-learn"] },
  { group: "DevOps", items: ["Docker", "GitHub Actions", "Vercel", "Render", "Cloudflare", "Capacitor (Android)"] },
];

export const chapters = [
  { id: "hello", label: "Hello" },
  { id: "curious", label: "Curiosity" },
  { id: "foundations", label: "Foundations" },
  { id: "agents", label: "Agents" },
  { id: "planetu", label: "PlanetU" },
  { id: "research", label: "Research" },
  { id: "shipped", label: "Shipped" },
  { id: "stack", label: "Stack" },
  { id: "next", label: "Next" },
] as const;

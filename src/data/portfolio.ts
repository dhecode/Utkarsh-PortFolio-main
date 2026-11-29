export interface CaseStudy {
  id: string;
  index: string;
  category: string;
  title: string;
  summary: string;
  metricValue: string;
  metricLabel: string;
  secondaryMetric: string;
  stack: string[];
  github: string;
  live?: string;
  ownership: string;
  underTheHood: string[];
  caveat: string;
}

export interface ExperienceSpan {
  id: string;
  org: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  status: "active" | "completed";
  color: string;
  highlights: string[];
  stack: string[];
}

export const profile = {
  monogram: "U",
  name: "Utkarsh Srivastava",
  shortName: "Utkarsh",
  handle: "dhecode",
  roleLine: "FOUNDER @ VEYNOX & AI ENGINEER — PRODUCTION FULL-STACK & MOBILE",
  prevLine: "PREV. MOSAIC MARKETING · CODEZYNG · ATRV-ED",
  locationLabel: "INDIA · IST",
  coords: "12.97°N 77.59°E",
  availability: "Building AI products & open to high-impact roles",
  heroHeadlinePrefix: "I build AI products",
  heroHeadlineMid: "that ship fast",
  heroHeadlineEnd: "scale.",
  heroSub:
    "Founder-minded AI & Full-Stack Engineer. I take ideas from zero to production — multi-agent LLM pipelines, real-time financial apps, and 30,000+ user mobile platforms.",
  // Local copy of Utkarsh's LinkedIn/profile headshot from Downloads
  photo: "/profile_image.jpg",
  fallbackPhoto: "https://avatars.githubusercontent.com/u/86353517?v=4",
  email: "utkarsh.dhecode@gmail.com",
  github: "https://github.com/dhecode",
  linkedin: "https://www.linkedin.com/in/utkarsh-75bb32215/",
  instagram: "https://www.instagram.com/utka.rshhhhhh/",
  resume:
    "https://drive.google.com/file/d/1goXD2ue4JXMd6gsxeTcNtrr9I1rVbN8e/view?usp=drive_link",
};

export const tickerResults = [
  { label: "App users shipped @Codezyng", value: "30,000+" },
  { label: "API latency reduction @Mosaic", value: "−62%" },
  { label: "Frontend speed gain", value: "+45%" },
  { label: "Live stock tickers streamed", value: "200+" },
  { label: "Crash rate improvement", value: "−20%" },
  { label: "User retention lift", value: "+25%" },
  { label: "Reporting accuracy gain", value: "+30%" },
  { label: "Public GitHub repositories", value: "28" },
];

export const thesis =
  "Most prototypes die in a notebook. I care about the gap between a clever AI demo and a product real users pay for — fast APIs, resilient agent pipelines, clean interfaces, and shipping before the window closes.";

export const caseStudies: CaseStudy[] = [
  {
    id: "ai-bot-store",
    index: "01 / 06",
    category: "AI Agents · Marketplace",
    title: "AI Bot Store",
    summary:
      "Centralized marketplace platform for discovering, testing, and deploying intelligent AI automation bots with live execution previews.",
    metricValue: "1-click",
    metricLabel: "bot discovery & deployment workflow",
    secondaryMetric: "Modular agent registry + prompt templates",
    stack: ["JavaScript", "AI Agents", "Automation", "Full-Stack", "HTML/CSS"],
    github: "https://github.com/dhecode/ai-bot-store",
    ownership: "Solo founder & architect — product design, agent catalog, and deployment UX",
    underTheHood: [
      "Unified schema for describing bot capabilities, input parameters, and runtime triggers",
      "Interactive sandbox preview so users can test automation flows before deploying",
      "Built for rapid iteration across diverse LLM and scraper-based bots",
    ],
    caveat: "Designed as an extensible hub for personal and client automation agents rather than a closed SaaS.",
  },
  {
    id: "telegram-job-lead-bot",
    index: "02 / 06",
    category: "Automation · Real-Time Signals",
    title: "Telegram Job Lead Bot",
    summary:
      "Automated Telegram bot delivering real-time developer job leads, contract alerts, and high-signal hiring notifications.",
    metricValue: "24/7",
    metricLabel: "automated hiring signal ingestion",
    secondaryMetric: "Zero-noise keyword & role filtering",
    stack: ["Node.js", "Telegram API", "REST APIs", "Automation"],
    github: "https://github.com/dhecode/telegram-job-lead-bot",
    ownership: "End-to-end engineering — ingestion pipeline, deduping, and bot delivery",
    underTheHood: [
      "Polls and normalizes remote engineering and contract listings into structured alerts",
      "Deduplicates repeat postings and formats actionable apply links directly in Telegram",
      "Lightweight Node.js worker architecture built for continuous low-cost hosting",
    ],
    caveat: "Built to solve my own outbound lead-gen workflow before opening it up on GitHub.",
  },
  {
    id: "stock-market-predictor",
    index: "03 / 06",
    category: "ML · Quantitative Modeling",
    title: "Stock Market Predictor",
    summary:
      "Python machine learning pipeline modeling historical equity time series and volatility indicators to forecast price direction.",
    metricValue: "Python",
    metricLabel: "time-series feature & regression pipeline",
    secondaryMetric: "Pairs with 200+ ticker live app experience",
    stack: ["Python", "Scikit-learn", "Pandas", "Time Series"],
    github: "https://github.com/dhecode/stock-market-predictor",
    ownership: "Solo ML implementation — data prep, feature engineering, and evaluation",
    underTheHood: [
      "Extracts rolling window technical and volatility features from historical OHLCV data",
      "Trains and evaluates regression classifiers on out-of-sample market windows",
      "Complements production fintech work streaming 200+ live stock prices at Codezyng",
    ],
    caveat: "Historical backtests never guarantee future alpha — built as an exploratory ML engine, not financial advice.",
  },
  {
    id: "node-postgres-docker",
    index: "04 / 06",
    category: "Backend · Infrastructure",
    title: "Node + PostgreSQL + Docker",
    summary:
      "Production-grade backend REST API architecture featuring PostgreSQL persistence, containerized deployment, and health checks.",
    metricValue: "2×",
    metricLabel: "concurrent user readiness pattern",
    secondaryMetric: "Containerized with deterministic health probes",
    stack: ["Node.js", "Express", "PostgreSQL", "Docker", "REST"],
    github: "https://github.com/dhecode/node_postgressql_docker_demo",
    ownership: "Backend blueprint — schema design, pooling, and Docker Compose orchestration",
    underTheHood: [
      "Multi-container Docker setup isolating the Node/Express API and PostgreSQL instance",
      "Built-in health-check endpoints and connection pooling for zero-downtime restarts",
      "Clean controller/service separation for rapid microservice bootstrapping",
    ],
    caveat: "Reference architecture distilled from production APIs that cut latency by 62%.",
  },
  {
    id: "amazon-rjs",
    index: "05 / 06",
    category: "Full-Stack · E-Commerce",
    title: "Amazon Full-Stack Clone",
    summary:
      "Production-style e-commerce web application with real-time Redux cart state, Firebase auth, cloud functions, and Stripe checkout.",
    metricValue: "E2E",
    metricLabel: "auth, cart state & Stripe payment flow",
    secondaryMetric: "Serverless Firebase Functions + hosting",
    stack: ["React", "Redux", "Firebase", "Stripe JS", "Node.js"],
    github: "https://github.com/dhecode/Amazon-rjs",
    ownership: "Full-stack build — storefront UI, Redux store, and serverless payment intents",
    underTheHood: [
      "Real-time basket state and order history persisted per authenticated user in Firestore",
      "Stripe PaymentIntent creation handled securely via Firebase Cloud Functions",
      "Responsive product grid and checkout flow modeled for production UX",
    ],
    caveat: "Runs in Stripe test mode for safe portfolio demonstration.",
  },
  {
    id: "expense-tracker-ios",
    index: "06 / 06",
    category: "Native Mobile · iOS",
    title: "Expense Tracker (iOS)",
    summary:
      "Native iOS personal finance and expense analytics app engineered with Swift and UIKit for fast daily logging.",
    metricValue: "Native",
    metricLabel: "Swift + UIKit client architecture",
    secondaryMetric: "Built alongside 30K+ user iOS production apps",
    stack: ["Swift", "UIKit", "iOS", "Mobile Analytics"],
    github: "https://github.com/dhecode/Expense_Tracker",
    ownership: "Solo iOS engineer — UIKit views, state persistence, and category analytics",
    underTheHood: [
      "Custom UIKit components for instant expense entry and category breakdown",
      "Local persistence and clean MVC/MVVM separation for 60fps scrolling",
      "Part of a broader mobile portfolio including Football Scorecards & Milestone GPS",
    ],
    caveat: "Built natively in UIKit without heavy third-party UI dependencies.",
  },
];

export const moreBuilds = [
  {
    tag: "Microservice",
    name: "URL Shortener API",
    desc: "High-efficiency Node.js URL shortening microservice with dynamic slug generation and click analytics.",
    href: "https://github.com/dhecode/Url_shortner",
  },
  {
    tag: "iOS · Sports",
    name: "Football Scorecards",
    desc: "Interactive live football score tracker iOS application featuring fixtures, team stats, and UIKit.",
    href: "https://github.com/dhecode/Football-Scorecards",
  },
  {
    tag: "Frontend · Parallax",
    name: "HighKey Shoes",
    desc: "Responsive sneaker showcase using HTML, CSS, JavaScript, and jQuery parallax scroll choreography.",
    href: "https://magical-sundae-c7afc9.netlify.app/",
  },
  {
    tag: "Hackathon · IoT",
    name: "Sensor Management System",
    desc: "Collects live device sensor telemetry into Firebase and renders real-time web dashboards.",
    href: "https://github.com/dhecode/RedbusHackathonProject",
  },
  {
    tag: "Algorithms · Java",
    name: "DSA & Problem Solving",
    desc: "Optimized data structures and algorithmic implementations in Java with time/space analysis.",
    href: "https://github.com/dhecode/DSA",
  },
  {
    tag: "iOS · GPS",
    name: "Milestone Navigation App",
    desc: "iOS app mapping user location, tracking route metrics during navigation, and logging trips.",
    href: "https://github.com/dhecode",
  },
];

export const experienceSpans: ExperienceSpan[] = [
  {
    id: "veynox",
    org: "Veynox",
    role: "Founder & AI Engineer",
    period: "2025 – Present",
    duration: "active",
    location: "India · Remote",
    status: "active",
    color: "#3b82f6",
    highlights: [
      "Architecting AI-native automation, intelligent sales engines, and multi-agent LLM workflows for clients and high-growth products.",
      "Designing and shipping end-to-end full-stack platforms with Next.js, TypeScript, Python, Node.js, and PostgreSQL.",
      "Leading product strategy, rapid prototyping, and production reliability from zero to scale.",
    ],
    stack: ["Next.js", "Python", "TypeScript", "AI Agents", "LLMs", "Node.js", "PostgreSQL", "Docker"],
  },
  {
    id: "mosaic",
    org: "Mosaic Marketing",
    role: "Software Engineer / Data Analyst",
    period: "May 2024 – 2025",
    duration: "1y",
    location: "Remote · US",
    status: "completed",
    color: "#ff5c39",
    highlights: [
      "Developed full-stack client dashboards using Next.js, React, and Node.js — improving frontend responsiveness by 45% and user engagement by 30%.",
      "Engineered and optimized RESTful APIs with Node.js and MongoDB, cutting response times by 62% and doubling concurrent user capacity.",
      "Built real-time analytics dashboards on GoHighLevel integrating frontend, backend APIs, and MongoDB.",
      "Automated ETL data pipelines with Power BI and SQL, increasing reporting accuracy by 30%.",
      "Leveraged SEMrush SEO audits and CRM automation to drive organic growth and conversion.",
    ],
    stack: ["Next.js", "React", "Node.js", "MongoDB", "Power BI", "SQL", "Python"],
  },
  {
    id: "codezyng",
    org: "Codezyng",
    role: "Software Engineer",
    period: "Jan 2024 – Apr 2025",
    duration: "1y 4m",
    location: "Bengaluru / Remote",
    status: "completed",
    color: "#38bdf8",
    highlights: [
      "Built and shipped multiple production iOS & Flutter apps reaching 30,000+ users while cutting crash rates by 20%.",
      "Implemented secure auth, StoreKit subscriptions, real-time push notifications, and GPT-powered AI content features.",
      "Delivered full-stack web apps with React, Next.js, Flask, and Express — lifting backend performance by 37% and retention by 25%.",
      "Built a real-time stock market app streaming prices for 200+ stocks, driving a 35% increase in engagement.",
    ],
    stack: ["Swift", "SwiftUI", "Flutter", "GPT / AI", "Next.js", "Flask", "MongoDB", "Firebase"],
  },
  {
    id: "atrv",
    org: "Atrv-Ed",
    role: "Full Stack Developer",
    period: "June 2023",
    duration: "1 mo",
    location: "Remote",
    status: "completed",
    color: "#34d399",
    highlights: [
      "Collaborated in a 12-developer engineering team to enhance the CMS backend, achieving a 20% performance gain.",
      "Designed and shipped high-craft landing pages including an Apple Vision Pro web replication using GSAP and modern CSS.",
    ],
    stack: ["React", "Material UI", "GSAP", "JavaScript", "HTML/CSS"],
  },
  {
    id: "solar",
    org: "Solar Secure Solutions (MSME)",
    role: "Full Stack Developer Intern",
    period: "June 2022",
    duration: "1 mo",
    location: "India",
    status: "completed",
    color: "#a78bfa",
    highlights: [
      "Contributed to client e-commerce platform and User Authentication system using Node.js, MySQL, and PHP.",
      "Built responsive UIs with parallax overlays, GSAP animations, and Bootstrap.",
    ],
    stack: ["Node.js", "MySQL", "PHP", "JavaScript", "Bootstrap"],
  },
  {
    id: "nmam",
    org: "NMAM Institute of Technology",
    role: "B.E. Information Technology",
    period: "Jan 2020 – Jun 2024",
    duration: "4y",
    location: "Nitte, India",
    status: "completed",
    color: "#f59e0b",
    highlights: [
      "Graduated with Grade A in Information Science & Engineering.",
      "Focused on Data Structures & Algorithms, Distributed Systems, Databases, and Mobile/Web Engineering.",
    ],
    stack: ["Java", "DSA", "OS", "DBMS", "Software Engineering"],
  },
];

export const signals = [
  {
    idx: "01",
    badge: "Scale",
    title: "30,000+ Production Users",
    sub: "iOS & Flutter apps shipped at Codezyng with StoreKit, push, & GPT features",
  },
  {
    idx: "02",
    badge: "Performance",
    title: "62% Faster APIs",
    sub: "Node.js + MongoDB backend optimization doubling concurrent capacity at Mosaic",
  },
  {
    idx: "03",
    badge: "Fintech",
    title: "200+ Live Stock Tickers",
    sub: "Real-time market streaming mobile app driving +35% user engagement",
  },
  {
    idx: "04",
    badge: "Builder",
    title: "28+ Public Repositories",
    sub: "AI Bot Store, Telegram Job Lead Bot, Stock Predictor, URL Shortener & more",
  },
  {
    idx: "05",
    badge: "Hackathon",
    title: "Redbus Hackathon · IoT",
    sub: "Real-time Sensor Management System streaming device telemetry via Firebase",
  },
];

export const toolbox = [
  {
    num: "0 · 1",
    title: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "Swift", "SQL", "Dart", "Go"],
  },
  {
    num: "0 · 2",
    title: "AI & Agents",
    items: [
      "LLM Pipelines",
      "AI Agents",
      "OpenAI / GPT",
      "LangChain",
      "RAG Systems",
      "Prompt Engineering",
      "Time-Series ML",
    ],
  },
  {
    num: "0 · 3",
    title: "Full-Stack & Mobile",
    items: [
      "Next.js",
      "React",
      "Node.js",
      "Express / Flask",
      "SwiftUI / UIKit",
      "Flutter",
      "Redux",
    ],
  },
  {
    num: "0 · 4",
    title: "Data & Infra",
    items: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Firebase",
      "Docker",
      "Power BI & ETL",
      "Vercel & Git",
    ],
  },
];

// Local BM25 knowledge passages for the interactive "Ask utkarsh.agent" terminal
export interface KnowledgePassage {
  id: string;
  source: string;
  text: string;
}

export const agentPassages: KnowledgePassage[] = [
  {
    id: "p0",
    source: "exp:veynox",
    text: "Currently, Utkarsh is Founder & AI Engineer at Veynox (2025–Present), where he architects AI-native automation, intelligent sales engines, multi-agent LLM workflows, and full-stack Next.js/Python/Node.js systems.",
  },
  {
    id: "p1",
    source: "exp:mosaic",
    text: "Previously at Mosaic Marketing (May 2024–2025), Utkarsh built Next.js, React, and Node.js client dashboards improving frontend responsiveness by 45% and engagement by 30%. He optimized Node.js and MongoDB REST APIs, cutting response times by 62% and doubling concurrent user capacity, and automated Power BI + SQL ETL pipelines (+30% reporting accuracy).",
  },
  {
    id: "p2",
    source: "exp:codezyng",
    text: "At Codezyng (Jan 2024–Apr 2025), Utkarsh shipped production iOS and Flutter apps to 30,000+ users, cutting crash rates by 20%. He implemented StoreKit subscriptions, push notifications, GPT-powered AI content features, and a real-time stock market app streaming 200+ tickers (+35% engagement), plus React/Next.js/Flask web apps (+37% backend performance).",
  },
  {
    id: "p3",
    source: "proj:ai-bot-store",
    text: "AI Bot Store (github.com/dhecode/ai-bot-store) is Utkarsh's centralized marketplace platform for discovering, testing, and deploying intelligent AI automation bots with live preview workflows.",
  },
  {
    id: "p4",
    source: "proj:telegram-bot",
    text: "Telegram Job Lead Bot (github.com/dhecode/telegram-job-lead-bot) is an automated Node.js Telegram bot that ingests, deduplicates, and delivers real-time developer job leads and contract alerts.",
  },
  {
    id: "p5",
    source: "proj:ml-fintech",
    text: "Utkarsh built Stock Market Predictor in Python (github.com/dhecode/stock-market-predictor) using historical time-series and volatility modeling, complementing his production 200+ ticker live stock app at Codezyng.",
  },
  {
    id: "p6",
    source: "stack:core",
    text: "Utkarsh's core languages are Python, TypeScript, JavaScript, Java, Swift, SQL, Dart, and Go. He builds across Next.js, React, Node.js, Express, Flask, SwiftUI/UIKit, Flutter, Docker, PostgreSQL, MongoDB, Firebase, and LLM/AI agent pipelines.",
  },
  {
    id: "p7",
    source: "founder:mindset",
    text: "As a Founder & AI Engineer, Utkarsh focuses on shipping end-to-end products fast — combining AI agent automation, resilient backend APIs, and polished web/mobile UX rather than leaving prototypes in notebooks.",
  },
  {
    id: "p8",
    source: "edu:nmam",
    text: "Utkarsh graduated from NMAM Institute of Technology, Nitte (2020–2024) with a Bachelor of Engineering in Information Technology (Grade A), with strong grounding in Java DSA, databases, and software engineering.",
  },
];

export const agentPresets = [
  "What did he ship at Codezyng?",
  "How fast are his Mosaic APIs?",
  "What AI & agent projects has he built?",
  "What is his core tech stack?",
  "Why hire or co-found with Utkarsh?",
];

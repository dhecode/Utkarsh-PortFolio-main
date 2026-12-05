export interface CaseStudy {
  id: string;
  index: string;
  category: string;
  filterGroup: "AI & Agents" | "Full-Stack" | "Mobile";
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
  roleLine: "AI ENGINEER @ VEYNOX — PRODUCTION FULL-STACK & MOBILE",
  prevLine: "PREV. MOSAIC MARKETING · CODEZYNG · ATRV-ED",
  locationLabel: "INDIA · IST",
  coords: "12.97°N 77.59°E",
  availability: "Building AI products & open to high-impact roles",
  heroHeadlinePrefix: "I build AI products",
  heroHeadlineMid: "that ship fast",
  heroHeadlineEnd: "scale.",
  heroSub:
    "AI & Full-Stack Software Engineer. I take ideas from zero to production — multi-agent LLM pipelines, real-time financial apps, and 30,000+ user mobile platforms.",
  // Local copy of Utkarsh's LinkedIn/profile headshot from Downloads
  photo: "/profile_image.jpg",
  fallbackPhoto: "https://avatars.githubusercontent.com/u/86353517?v=4",
  email: "utkarshprince5816@gmail.com",
  github: "https://github.com/dhecode",
  linkedin: "https://www.linkedin.com/in/utkarsh-srivastava-75bb32215/",
  instagram: "https://www.instagram.com/utka.rshhhhhh/",
  resume: "/Utkarsh_Srivastava_Resume.pdf",
};

export const tickerResults = [
  { label: "App users shipped @Codezyng", value: "30,000+" },
  { label: "API latency reduction @Mosaic", value: "−62%" },
  { label: "Frontend speed gain", value: "+45%" },
  { label: "Live stock tickers streamed", value: "200+" },
  { label: "Crash rate improvement", value: "−20%" },
  { label: "User retention lift", value: "+25%" },
  { label: "Reporting accuracy gain", value: "+30%" },
  { label: "Public GitHub repositories", value: "30" },
];

export const thesis =
  "Most prototypes die in a notebook. I care about the gap between a clever AI demo and a product real users pay for — fast APIs, resilient agent pipelines, clean interfaces, and shipping before the window closes.";

export const caseStudies: CaseStudy[] = [
  {
    id: "agentforge-hitl",
    index: "01 / 06",
    category: "AI Agents · Control Plane",
    filterGroup: "AI & Agents",
    title: "AgentForge HITL",
    summary:
      "Full-Stack Human-in-the-Loop (HITL) AI Agent Control Plane with FastAPI, React, real-time SSE streaming, SQLite trace persistence, and automated evals.",
    metricValue: "HITL",
    metricLabel: "approval gates, SSE traces & automated evals",
    secondaryMetric: "Deterministic step replay + audit trail",
    stack: ["Python", "FastAPI", "React", "SSE", "SQLite", "AI Evals"],
    github: "https://github.com/dhecode/agentforge-hitl",
    ownership: "Solo engineer & architect — agent state machine, HITL approval UX, and eval suite",
    underTheHood: [
      "Pauses high-risk tool executions for human approval or parameter edits before resuming",
      "Streams token-by-token reasoning and tool calls over Server-Sent Events (SSE)",
      "Persists full execution traces in SQLite with automated regression evaluations",
    ],
    caveat: "Designed for safe production agent workflows where autonomous actions need human sign-off.",
  },
  {
    id: "ai-ops-control-plane",
    index: "02 / 06",
    category: "LLM Ops · Guardrails",
    filterGroup: "AI & Agents",
    title: "AI Ops Control Plane",
    summary:
      "Full-stack AI Ops Control Plane for LLM cost and latency observability, smart model routing, and prompt-injection / PII guardrails.",
    metricValue: "Guardrails",
    metricLabel: "PII/injection defense & smart model routing",
    secondaryMetric: "FastAPI gateway + Next.js telemetry UI",
    stack: ["Python", "FastAPI", "Next.js", "TypeScript", "LLM Routing", "Guardrails"],
    github: "https://github.com/dhecode/ai-ops-control-plane",
    ownership: "End-to-end architecture — gateway proxy, guardrail policies, and Next.js dashboard",
    underTheHood: [
      "Routes prompts dynamically across models based on task complexity, latency, and token budget",
      "Scans inbound/outbound payloads for prompt injection patterns and PII leakage before inference",
      "Tracks per-route spend, p95 latency, and token throughput in a real-time Next.js console",
    ],
    caveat: "Built as a unified control plane for teams running multi-provider LLM workloads in production.",
  },
  {
    id: "agentic-rag-eval",
    index: "03 / 06",
    category: "AI Systems · Hybrid RAG",
    filterGroup: "AI & Agents",
    title: "Agentic Hybrid RAG & Eval",
    summary:
      "Production multi-route hybrid RAG engine combining BM25 + dense vector RRF fusion, Redis caching, SSE streaming, and automated LLM evaluations.",
    metricValue: "BM25+RRF",
    metricLabel: "hybrid retrieval, Redis cache & RAG evals",
    secondaryMetric: "Multi-route query planner + citation grounding",
    stack: ["Python", "FastAPI", "Redis", "Hybrid RAG", "SSE", "LLM Evals"],
    github: "https://github.com/dhecode/agentic-rag-eval",
    ownership: "Solo AI systems engineer — retrieval pipeline, RRF ranking, and eval harness",
    underTheHood: [
      "Combines lexical BM25 and semantic vector search via Reciprocal Rank Fusion (RRF)",
      "Uses Redis caching and query routing to skip redundant retrieval and cut response latency",
      "Measures groundedness, context recall, and faithfulness via automated CI eval runs",
    ],
    caveat: "Engineered to eliminate naive RAG hallucinations with verifiable source citations.",
  },
  {
    id: "go-distributed-taskqueue",
    index: "04 / 06",
    category: "Distributed Systems · Go",
    filterGroup: "Full-Stack",
    title: "Go Distributed Task Queue",
    summary:
      "High-throughput Go distributed task queue and per-tenant token-bucket rate limiter with idempotency keys, exponential backoff, DLQ, and Prometheus metrics.",
    metricValue: "Go + DLQ",
    metricLabel: "token-bucket rate limiter & Prometheus metrics",
    secondaryMetric: "Idempotent retries + dead-letter recovery",
    stack: ["Go", "Distributed Systems", "Rate Limiter", "Prometheus", "Concurrency"],
    github: "https://github.com/dhecode/go-distributed-taskqueue",
    ownership: "Systems engineer — worker pool scheduler, rate-limiter middleware, and observability",
    underTheHood: [
      "Enforces per-tenant fairness using concurrent token-bucket rate limiting",
      "Guarantees exactly-once side effects via idempotency keys and exponential backoff retries",
      "Routes exhausted jobs to a Dead-Letter Queue (DLQ) and exports Prometheus counters",
    ],
    caveat: "Built in idiomatic Go with goroutines and zero heavy external broker lock-in.",
  },
  {
    id: "ai-bot-store",
    index: "05 / 06",
    category: "AI Agents · Marketplace",
    filterGroup: "Full-Stack",
    title: "BotForge (AI Bot Store)",
    summary:
      "Centralized marketplace platform for discovering, testing, and deploying intelligent AI automation bots with live execution previews.",
    metricValue: "Live App",
    metricLabel: "botforge-alpha.vercel.app · 1-click previews",
    secondaryMetric: "Modular agent registry + prompt templates",
    stack: ["JavaScript", "AI Agents", "Automation", "Vercel", "Full-Stack"],
    github: "https://github.com/dhecode/ai-bot-store",
    live: "https://botforge-alpha.vercel.app",
    ownership: "Solo engineer & architect — product design, agent catalog, and deployment UX",
    underTheHood: [
      "Unified schema for describing bot capabilities, input parameters, and runtime triggers",
      "Interactive sandbox preview so users can test automation flows before deploying",
      "Deployed live on Vercel for instant discovery across diverse LLM and scraper bots",
    ],
    caveat: "Designed as an extensible hub for personal and client automation agents rather than a closed SaaS.",
  },
  {
    id: "expense-tracker-ios",
    index: "06 / 06",
    category: "Native Mobile · iOS",
    filterGroup: "Mobile",
    title: "Expense Tracker (iOS)",
    summary:
      "Native iOS personal finance and expense analytics app engineered with Swift and UIKit for fast daily tracking.",
    metricValue: "Native",
    metricLabel: "Swift + UIKit client architecture",
    secondaryMetric: "Built alongside 30K+ user iOS production apps",
    stack: ["Swift", "UIKit", "iOS", "Mobile Analytics"],
    github: "https://github.com/dhecode/Expense_Tracker",
    ownership: "Solo iOS engineer — UIKit views, state persistence, and category analytics",
    underTheHood: [
      "Custom UIKit components for instant expense entry and category breakdown",
      "Local persistence and clean MVC/MVVM separation for 60fps scrolling",
      "Part of a broader mobile portfolio including Football Scorecards & 30K+ user production apps",
    ],
    caveat: "Built natively in UIKit without heavy third-party UI dependencies.",
  },
];

export const moreBuilds = [
  {
    tag: "MCP · Automation",
    name: "MCP PR Workflow Server",
    desc: "FastMCP custom workflow server automating PR agents, GitHub Actions webhooks, and Slack notifications.",
    href: "https://github.com/dhecode/mcp-pr-workflow-server",
  },
  {
    tag: "MCP · Hugging Face",
    name: "MCP Sentiment Server",
    desc: "Gradio MCP Sentiment Server & live browser AI demo built for Hugging Face Spaces.",
    href: "https://github.com/dhecode/mcp-sentiment-server",
  },
  {
    tag: "Automation · Node.js",
    name: "Telegram Job Lead AI Bot",
    desc: "Automated Node.js Telegram pipeline delivering real-time remote engineering job leads & contract alerts.",
    href: "https://github.com/dhecode/telegram-job-lead-bot",
  },
  {
    tag: "ML · Python",
    name: "Stock Market Predictor",
    desc: "Quantitative Python ML pipeline for equity time-series analysis and price trend forecasting.",
    href: "https://github.com/dhecode/stock-market-predictor",
  },
  {
    tag: "Backend · Docker",
    name: "Node + PostgreSQL + Docker",
    desc: "Containerized Express + PostgreSQL REST API blueprint with connection pooling and health checks.",
    href: "https://github.com/dhecode/node_postgressql_docker_demo",
  },
  {
    tag: "Full-Stack · Stripe",
    name: "Amazon Full-Stack Clone",
    desc: "E-commerce web app with Redux cart state, Firebase Auth, Cloud Functions, and Stripe checkout.",
    href: "https://github.com/dhecode/Amazon-rjs",
  },
  {
    tag: "iOS · Swift",
    name: "Football Scorecards",
    desc: "Interactive live football score tracker iOS application featuring fixtures, team stats, and UIKit.",
    href: "https://github.com/dhecode/Football-Scorecards",
  },
  {
    tag: "Microservice · Node.js",
    name: "URL Shortener API",
    desc: "High-efficiency Node.js URL shortening microservice with dynamic slug generation and click analytics.",
    href: "https://github.com/dhecode/Url_shortner",
  },
  {
    tag: "Frontend · Live",
    name: "HighKey Shoes",
    desc: "Responsive sneaker showcase using HTML, CSS, JavaScript, and jQuery parallax scroll choreography.",
    href: "https://magical-sundae-c7afc9.netlify.app/",
  },
];

export const experienceSpans: ExperienceSpan[] = [
  {
    id: "veynox",
    org: "Veynox",
    role: "AI Engineer",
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
    text: "Currently, Utkarsh is an AI Engineer at Veynox (2025–Present), where he architects AI-native automation, intelligent sales engines, multi-agent LLM workflows, and full-stack Next.js/Python/Node.js systems.",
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
    source: "proj:ai-systems",
    text: "Utkarsh's flagship AI systems include AgentForge HITL (FastAPI + React human-in-the-loop agent control plane with SSE & evals), AI Ops Control Plane (LLM cost/latency observability, smart model routing, and PII/prompt-injection guardrails), and Agentic Hybrid RAG (BM25 + vector RRF, Redis caching, SSE, and automated RAG evals).",
  },
  {
    id: "p4",
    source: "proj:go-mcp-bots",
    text: "On the backend & tooling side, Utkarsh built Go Distributed Task Queue (per-tenant token-bucket rate limiter, idempotency keys, DLQ, and Prometheus metrics), FastMCP workflow & sentiment servers, BotForge (live at botforge-alpha.vercel.app), and Telegram Job Lead AI Bot.",
  },
  {
    id: "p5",
    source: "proj:ml-fintech",
    text: "Utkarsh built Stock Market Predictor in Python (github.com/dhecode/stock-market-predictor) using historical time-series and volatility modeling, complementing his production 200+ ticker live stock app at Codezyng.",
  },
  {
    id: "p6",
    source: "stack:core",
    text: "Utkarsh's core languages are Python, TypeScript, JavaScript, Go, Java, Swift, SQL, and Dart. He builds across FastAPI, Next.js, React, Node.js, Express, Flask, SwiftUI/UIKit, Flutter, Docker, Redis, PostgreSQL, MongoDB, MCP servers, and LLM/AI agent pipelines.",
  },
  {
    id: "p7",
    source: "eng:mindset",
    text: "As an AI & Full-Stack Engineer, Utkarsh focuses on shipping end-to-end products fast — combining AI agent automation, resilient backend APIs, and polished web/mobile UX rather than leaving prototypes in notebooks.",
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

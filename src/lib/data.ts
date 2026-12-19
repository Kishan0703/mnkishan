import { SkillEntry, Project, Experience, OpenSourceContribution, AboutData } from "@/types/types";
import { Tech } from "@/lib/technology";

export const SKILL_DATA: SkillEntry[] = [
  {
    key: "aiLlms",
    title: "AI / LLMs",
    tech: [
      "PyTorch",
      "Transformers",
      "Hugging Face",
      "RAG",
      "PageIndex",
      "Gemini",
      "QLoRA",
    ],
    achievements: [
      "Built Unlearn-LLM, an approximate model-unlearning pipeline with reinforcement, anchor extraction, generic-label generation and an unlearning stage.",
      "Built Vectorless RAG with PageIndex-style tree retrieval, PDF indexing, retrieval traces, multi-model routing and a React/FastAPI interface.",
      "Turned Stockfish engine analysis into practical chess coaching reports using local storage, FastAPI and LLM-generated explanations.",
    ],
    photo: {
      src: "skills/CoreCS.svg",
      size: 160,
      rotation: -7,
      defaultX: 120,
      defaultY: 42,
      orientation: "portrait",
      caption: "AI / LLMs",
    },
  },
  {
    key: "machineLearning",
    title: "Machine Learning",
    tech: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "XGBoost",
      "LightGBM",
      "SHAP",
      "NetworkX",
    ],
    achievements: [
      "Built UPI Risk Sentinel with UPI-style transaction simulation, behavioral risk scoring, fraud network graphs, ring detection and investigation dashboards.",
      "Built Cardiac Risk AI with biomarker classification, cross-validation, SMOTE, model comparison, LightGBM/XGBoost experiments and SHAP explanations.",
      "Built DriverPulse for Bengaluru ward-level ride analytics, demand-gap analysis, reliability patterns, clustering, risk classification and SHAP-based interpretation.",
    ],
    photo: {
      src: "skills/Database.svg",
      size: 168,
      rotation: 5,
      defaultX: 365,
      defaultY: 24,
      orientation: "portrait",
      caption: "Machine Learning",
    },
  },
  {
    key: "backendApis",
    title: "Backend / APIs",
    tech: [
      "FastAPI",
      "Python",
      "Node.js",
      "Express",
      "REST APIs",
      "MongoDB",
      "SQLite",
    ],
    achievements: [
      "Built FastAPI services that connect PDF retrieval, fraud scoring, cardiac-risk prediction, chess analysis and ward-level analytics to usable interfaces.",
      "Built API mocking infrastructure that turns natural-language endpoint descriptions into schemas, synthetic JSON, CRUD simulation, validation and chaos-mode failures.",
      "Worked across MongoDB, SQLite, Dockerized services, webhook flows and model-serving APIs for deployment-ready project structure.",
    ],
    photo: {
      src: "skills/Backend.svg",
      size: 162,
      rotation: -3,
      defaultX: 610,
      defaultY: 58,
      orientation: "portrait",
      caption: "Backend / APIs",
    },
  },
  {
    key: "fullStack",
    title: "Full-Stack",
    tech: [
      "React",
      "TypeScript",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "FastAPI",
    ],
    achievements: [
      "Built complete AI/ML applications that connect React or Next.js interfaces with FastAPI/Node backends, model workflows and dashboards.",
      "Built product-focused web apps including Smart AI API Mocking Tool, Vectorless RAG and DriverPulse with TypeScript-first frontend workflows.",
      "Built Stellar payment products with wallet integration, GitHub-triggered bounty releases, Soroban/Rust contracts and proposal/approval payroll flows.",
    ],
    photo: {
      src: "skills/Frontend.svg",
      size: 158,
      rotation: 7,
      defaultX: 835,
      defaultY: 32,
      orientation: "portrait",
      caption: "Full-Stack",
    },
  },
];

// ----

export const projects: Project[] = [
  {
    id: 1,
    title: "SendNotes",
    tagline: "Notes platform running entirely on AWS",
    description:
      "Notes-sharing web platform that runs entirely on AWS — hosting, file storage and database included — built and operated end to end, and now used by 1,500+ people in production.",
    image: "/projects/placeholder.png",
    technologies: [Tech.AWS, Tech.NextJs, Tech.TypeScript, Tech.Tailwind],
    demo: "https://www.sendnotes.me/",
    achievements: [
      "Shipped sendnotes.me end to end — interface, APIs, storage and deployment — with the entire stack hosted on AWS instead of leaning on a managed app platform.",
      "Grew it to 1,500+ users and kept it running on real traffic, fixing what production actually broke instead of stopping at a demo.",
      "Own the operational side directly: hosting, file storage, database and the release flow that gets fixes live.",
    ],
  },
  {
    id: 2,
    title: "Voice Studio",
    tagline: "Workspace for inbound and outbound voice agents",
    description:
      "Strict-TypeScript Next.js workspace for operating inbound and outbound voice agents: Vobiz telephony with signed callbacks, a bidirectional WSS media bridge, Deepgram realtime transcription, Groq replies and Rumik speech, with live per-call traces and per-turn latency.",
    image: "/projects/placeholder.png",
    technologies: [Tech.NextJs, Tech.TypeScript, Tech.Node, Tech.RestAPI],
    github: "https://github.com/Kishan0703/voice_studio",
    achievements: [
      "Built a reconnecting server-sent event stream so every open dashboard updates live on agents, calls, metrics and pipeline records without polling.",
      "Wired the Vobiz telephony boundary with HMAC-SHA256 V2/V3 signed callbacks and idempotent call ingestion, so replayed callbacks never double-count a call.",
      "Measured per-turn STT, LLM, TTS and total latency from real provider calls, with a per-call trace of stream state, detected speech, endpoint reason, transcripts and failures.",
      "Encrypted saved Vobiz, Deepgram and Rumik credentials with AES-256-GCM so secrets are never returned by the API, and kept live outbound dialing locked until required callbacks and an explicit flag are set.",
    ],
  },
  {
    id: 3,
    title: "Unlearn-LLM",
    tagline: "Approximate LLM unlearning",
    description:
      "Implementation of an approximate LLM unlearning pipeline exploring targeted knowledge removal through reinforce, translate, relabel, and unlearn stages with GPU and CPU-friendly paths.",
    image: "/projects/placeholder.png",
    technologies: [Tech.Python, Tech.PyTorch, Tech.HuggingFace, Tech.Jupyter],
    github: "https://github.com/Kishan0703/unlearn-llm",
    achievements: [
      "Implemented the unlearning flow based on the Who's Harry Potter approach.",
      "Built reinforcement, anchor extraction, generic-label generation and unlearning stages.",
      "Supported GPU and CPU-friendly paths for experimentation.",
    ],
  },
  {
    id: 4,
    title: "ChessCoach",
    tagline: "Local-first desktop and web chess coach",
    description:
      "Local-first chess coaching app that runs as both a desktop app and a web app, importing Chess.com games into SQLite, analyzing positions with Stockfish, and using local or hosted LLMs to explain the strategic reasons behind key moments.",
    image: "/projects/placeholder.png",
    technologies: [
      Tech.Python,
      Tech.FastAPI,
      Tech.React,
      Tech.TypeScript,
      Tech.SQLite,
      Tech.HuggingFace,
    ],
    github: "https://github.com/Kishan0703/chess_analyser",
    achievements: [
      "Coordinated a FastAPI backend, React analysis UI and pywebview desktop shell.",
      "Ran a local Stockfish UCI process with deterministic chess feature extraction and background analysis jobs.",
      "Added local and hosted model-provider fallbacks for coaching explanations beyond raw engine lines.",
    ],
  },
  {
    id: 5,
    title: "UPI Risk Sentinel",
    tagline: "Fraud detection and risk intelligence",
    description:
      "Digital-payment fraud monitoring system with UPI-style transaction simulation, behavioral risk scoring, fraud network graphs, ring detection, suspicious-node analysis, heatmaps, alerts, and explainability.",
    image: "/projects/placeholder.png",
    technologies: [
      Tech.Python,
      Tech.FastAPI,
      Tech.Streamlit,
      Tech.Pandas,
      Tech.ScikitLearn,
    ],
    github: "https://github.com/Kishan0703/UPI-Risk-Sentinel",
    achievements: [
      "Built a fraud monitoring workflow that scores transactions and highlights risky payment behavior.",
      "Detected suspicious relationships with graph analysis, fraud-ring detection and suspicious-node analysis.",
      "Added investigation dashboards with heatmaps, alerts and explainability for risk review.",
    ],
  },
  {
    id: 6,
    title: "Aadhaar Demographics Analysis",
    tagline: "UIDAI enrollment analytics",
    description:
      "End-to-end analytics pipeline on Aadhaar enrollment data across Indian states, districts and pincodes, with Python ETL, statistical modeling, Streamlit exploration and a React dashboard.",
    image: "/projects/placeholder.png",
    technologies: [
      Tech.Python,
      Tech.Streamlit,
      Tech.React,
      Tech.TypeScript,
      Tech.Pandas,
      Tech.ScikitLearn,
      Tech.Plotly,
    ],
    github: "https://github.com/Kishan0703/aadhar-data-analysis",
    achievements: [
      "Built ETL for cleaning, feature engineering, state standardization, rolling averages and anomaly detection.",
      "Created Streamlit and React dashboards for trends, states, seasonality, districts, clusters and forecasting.",
      "Generated cleaned exports, publication-ready plots and a documented analysis report.",
    ],
  },
  {
    id: 7,
    title: "Vectorless RAG",
    tagline: "Tree-based document Q&A",
    description:
      "Document Q&A app that indexes uploaded PDFs with tree-structured retrieval instead of traditional vector search, then answers questions from retrieved document sections with query tracing.",
    image: "/projects/placeholder.png",
    technologies: [
      Tech.FastAPI,
      Tech.Python,
      Tech.React,
      Tech.TypeScript,
      Tech.Vite,
    ],
    github: "https://github.com/Kishan0703/vectorless-rag",
    achievements: [
      "Used PageIndex-style tree retrieval to reduce dependence on chunking and vector similarity.",
      "Built PDF indexing, retrieval traces, multi-model routing and a React/FastAPI interface.",
      "Connected document retrieval to grounded answer generation from retrieved sections.",
    ],
  },
  {
    id: 8,
    title: "Smart AI API Mocking Tool",
    tagline: "Natural-language API mock generator",
    description:
      "AI-powered API mocking platform that turns plain-English API descriptions into realistic schemas, synthetic JSON, live mock endpoints, CRUD simulation, validation, and chaos-mode failures.",
    image: "/projects/placeholder.png",
    technologies: [Tech.NextJs, Tech.TypeScript, Tech.Tailwind],
    github: "https://github.com/Kishan0703/Smart-AI-API-Mocking-Tool",
    achievements: [
      "Turned plain-language endpoint descriptions into structured API schemas.",
      "Generated synthetic JSON, live mock endpoints, CRUD behavior and validation flows.",
      "Added chaos-mode failures to help frontend teams test unstable API states.",
    ],
  },
  {
    id: 9,
    title: "Cardiac Risk AI",
    tagline: "Explainable cardiac risk prediction",
    description:
      "End-to-end ML system for classifying cardiac risk from biomarker measurements with cross-validation, SMOTE, model comparison, SHAP explanations, FastAPI, dashboarding, and API protections.",
    image: "/projects/placeholder.png",
    technologies: [
      Tech.Python,
      Tech.FastAPI,
      Tech.ScikitLearn,
      Tech.ChartJs,
      Tech.Docker,
    ],
    github: "https://github.com/Kishan0703/Heart_attack_prediction",
    achievements: [
      "Processed clinical inputs and predicted heart-attack risk with model evaluation.",
      "Compared ML models and added explainability through SHAP outputs.",
      "Wrapped prediction workflows with FastAPI, dashboarding and API protections.",
    ],
  },
  {
    id: 10,
    title: "DriverPulse",
    tagline: "Namma Yatri ward-level insights",
    description:
      "Analytics and ML system using Bengaluru ward-level ride data to identify operational patterns, reliability, demand gaps, revenue leakage, risk classification, clustering, and SHAP explanations.",
    image: "/projects/placeholder.png",
    technologies: [
      Tech.Python,
      Tech.Pandas,
      Tech.ScikitLearn,
      Tech.FastAPI,
      Tech.React,
      Tech.Vite,
    ],
    github: "https://github.com/Kishan0703/DriverPulse",
    achievements: [
      "Built feature engineering for ward-level ride data analysis.",
      "Added risk classification, clustering and explainability for operational patterns.",
      "Presented demand gaps, reliability issues and revenue leakage through a FastAPI/React interface.",
    ],
  },
  {
    id: 11,
    title: "Stellar Bounty Board",
    tagline: "Open-source bounty payments on Stellar",
    description:
      "Decentralized bounty platform for rewarding open-source contributions with USDC on Stellar Testnet, using GitHub webhooks to release payments when qualifying pull requests are merged.",
    image: "/projects/placeholder.png",
    technologies: [Tech.NextJs, Tech.Node, Tech.Rust, Tech.GitHub],
    github: "https://github.com/Kishan0703/stellar-GitHub-Bounty-Board",
    achievements: [
      "Connected GitHub webhook events to bounty payment release logic.",
      "Built Stellar Testnet payment flows for open-source contribution rewards.",
      "Integrated wallet-oriented approval and payout behavior.",
    ],
  },
];

export const experiences: Experience[] = [
  {
    company: "Fintrix",
    role: "Software Engineering Intern",
    logo: "/company/Fintrix.png",
    from: "2026",
    to: "Present",
    location: "Remote",
    description: [
      "Contributed to backend services and multi-step agentic workflows for Finny, an AI finance-learning assistant that integrates user portfolios, trade history, watchlists, and live market data to deliver context-aware responses.",
      "Developed and maintained API, database, and background-job components that connect financial data with LLM workflows, including context retrieval and conversation state management.",
      "Collaborated on testing, debugging, and improving service integrations to support reliable data flow across backend systems and AI-powered features.",
    ],
    technologies: [
      Tech.NextJs,
      Tech.Eve,
      Tech.PostgreSQL,
    ],
    demo: "https://fintrix.ltd/",
  },
  {
    company: "Earthling Aid Tech",
    role: "Software Engineering Intern",
    logo: "/company/Earthling_aid_tech.png",
    from: "Jul 2025",
    to: "Nov 2025",
    location: "Bengaluru, India",
    description: [
      "Built the student-side flow for PrintnFlow, the campus self-service printing kiosk: QR handoff, PDF upload, page-count pricing preview and UPI payment status polling, so a document goes from phone to printer in about a minute with no counter staff involved.",
      "Shipped exam-taking screens for Prepzer0, the AI examination and placement-testing platform — question navigation, autosave on answer change and submission handling — used in live sessions at SVIT and East Horizon School.",
      "Developed REST APIs in Node.js and Express backed by MongoDB and PostgreSQL for candidate records, exam scheduling and result reporting consumed by the admin dashboard.",
      "Turned static college module slides into interactive Twiddle Labs scenes students can drag, type into and test, and containerised the services with Docker so staging deploys stayed repeatable.",
    ],
    technologies: [
      Tech.React,
      Tech.NextJs,
      Tech.TypeScript,
      Tech.Node,
      Tech.PostgreSQL,
      Tech.MongoDB,
      Tech.Docker,
    ],
    demo: "https://earthlingaidtech.com/",
  },
];

export const openSourceContributions: OpenSourceContribution[] = [
  {
    title: "NixOS / nix-security-tracker",
    tagline: "GitHub PR",
    period: "2026",
    github: "https://github.com/NixOS/nix-security-tracker/pull/849",
    description: [
      "Diagnosed a race between suggestion listing and cache creation that crashed the list view with RelatedObjectDoesNotExist in the NixOS security tracker; filtered uncached suggestions out of the list and made the detail view return 404 instead of 500.",
      "Fixed notification ordering so users never receive links to pages that aren't ready: moved notification dispatch into cache creation and removed 1 redundant pgpubsub channel and its worker config; added Playwright tests covering both fixes.",
    ],
    technologies: [
      Tech.Python,
      Tech.Django,
      Tech.PostgreSQL,
      Tech.Playwright,
    ],
  },
  {
    title: "DSKit (ML library)",
    tagline: "GitHub PR",
    period: "2026",
    github: "https://github.com/Programmers-Paradise/DsKit/pull/11",
    description: [
      "Added data validation to a data-science toolkit: 3 utilities for schema checks, duplicate analysis and dataset profiling, so bad data is caught before modeling.",
      "Upgraded model validation to cross-validation reporting mean/std across 7 metrics (plus ROC-AUC and PR-AUC) and built an imbalance module (class weights, SMOTE, threshold tuning); shipped with 34 passing tests and 3 demos.",
    ],
    technologies: [
      Tech.Python,
      Tech.ScikitLearn,
      Tech.ImbalancedLearn,
      Tech.Pytest,
    ],
  },
  {
    title: "pico-sdl",
    tagline: "GitHub PR",
    period: "2026",
    github: "https://github.com/fsantanna/pico-sdl/pull/109",
    description: [
      "Added a --version flag to the pico-lua CLI: prints the version and exits with code 0 without initializing SDL or Lua.",
      "Iterated through 2 maintainer review rounds (hardcoded version, matched codebase shell style) and added a strict Makefile test that fails the build on wrong output; also added hex integer color support.",
    ],
    technologies: [Tech.Lua, Tech.Shell, Tech.Make],
  },
];

export const Socials = {
  LinkedIn: "https://www.linkedin.com/in/kishan-mn-898b67334",
  GitHub: "https://github.com/Kishan0703",
  Mail: "mailto:kishanmncontact@gmail.com",
};

export const aboutData: AboutData = {
  goal: "I like making things that work. Not just code that runs, but stuff people can actually use. Right now I'm into AI and ML, but that's just what I'm building with, not the whole story.",

  abilities: [
    {
      title: "Frontend",
      subtitle: "React.js & Next.js",
      level: 90,
    },
    {
      title: "AI / LLMs",
      subtitle: "RAG & Review Flows",
      level: 89,
    },
    {
      title: "Database",
      subtitle: "MongoDB & SQL",
      level: 82,
    },
    {
      title: "ML Systems",
      subtitle: "Scoring & Explainability",
      level: 85,
    },
    {
      title: "Data Systems",
      subtitle: "Analytics & Graphs",
      level: 86,
    },
    {
      title: "Problem Solving",
      subtitle: "DSA & Core CS",
      level: 95,
    },
  ],

  stats: {
    projects: 11,
    githubContributions: 0,
  },
};

export const profile = {
  name: "Mehul Sharma",
  role: "AI Engineer / Data Scientist",
  experienceYears: "2+",
  location: "Jaipur, Rajasthan, India",
  phone: "+91 8209724517",
  email: "mehulsharma1116@gmail.com",
  linkedIn: "https://www.linkedin.com/in/mehul-sharma-a60617253/",
  github: "https://github.com/Mehul1611",
  headline: "Shipping LLM agents, RAG systems, and production AI that moves real metrics.",
  summary:
    "AI Engineer with 2+ years building and shipping LLM-powered applications, agentic and multi-agent workflows, and RAG systems in production. Skilled in LangChain, LangGraph, Deep Agents SDK, MCP, GraphRAG, fine-tuning, and end-to-end AWS deployments.",
};

export const terminalLines = [
  { type: "cmd" as const, text: "cat /proc/engineer/profile" },
  {
    type: "out" as const,
    text: "NAME: MEHUL SHARMA\nROLE: AI Engineer / Data Scientist\nFOCUS: Agentic AI · RAG · Multi-Agent Systems\nBASE: Jaipur, IN · Remote",
  },
  { type: "cmd" as const, text: "cat profile.txt" },
  {
    type: "out" as const,
    text: "Building production LLM agents, GraphRAG pipelines, and multi-channel AI products.\nImpact highlights: HEOR validation months → hours, 2,600+ repos classified, 1,000+ counties automated.",
  },
];

export const experiences = [
  {
    id: "realt",
    company: "Realt Solutions",
    via: "via Starwalk Services",
    role: "Data Scientist",
    type: "FULL_TIME",
    period: "Jul 2026 → Present",
    location: "Remote — Las Vegas, NV",
    metrics: [
      { label: "REPOS", value: "2,600+" },
      { label: "HISTORY", value: "6+ yrs" },
      { label: "MCP_TOOLS", value: "22+" },
      { label: "EVALS", value: "1,700+" },
    ],
    projects: [
      {
        name: "GitRadar / AgentWatch",
        stack: ["Python", "GitHub APIs", "NLP", "Time-Series", "RAG", "PostgreSQL"],
        bullets: [
          "Built GitRadar’s daily commit-intelligence pipeline, classifying commits across 2,600+ public repos into human, AI-assisted, and bot categories for Tommbo’s engineering-leader ROI product.",
          "Engineered contributor/repo leaderboards and an NLP-classified PR taxonomy (feature / bugfix / CI / refactor) as the funnel into AgentWatch, plus a RAG Q&A interface over 6+ years of commit history.",
        ],
      },
      {
        name: "AI Corporate Travel Agent",
        stack: [
          "Python",
          "LangGraph",
          "Deep Agents SDK",
          "MCP",
          "FastAPI",
          "Next.js",
          "PostgreSQL",
          "Redis",
          "LangSmith",
          "Docker",
        ],
        bullets: [
          "Built a production multi-channel AI travel agent (chat, WhatsApp, Slack, Outlook, voice) on a Deep Agents + LangGraph runtime with a unified MCP gateway (~22 tools) across flight, hotel, and car GDS providers.",
          "Developed full-stack surfaces with carrier soft-ranking and a feedback flywheel; maintained a 1,700+ test eval harness (LLM-as-Judge, LangSmith tracing).",
        ],
      },
    ],
  },
  {
    id: "gkmit-ft",
    company: "GKMIT Pvt. Ltd.",
    via: "",
    role: "AI / Data Science Engineer",
    type: "FULL_TIME",
    period: "Apr 2025 → May 2026",
    location: "Udaipur, India",
    metrics: [
      { label: "VALID_TIME", value: "6–7h" },
      { label: "EXPERT_CUT", value: "80%" },
      { label: "CHECKS", value: "100+" },
      { label: "COUNTIES", value: "1,000+" },
    ],
    projects: [
      {
        name: "Model Validation Platform — HEOR",
        stack: ["Python", "LangChain", "LangGraph", "GraphRAG", "LLM Agents", "Vector DBs", "Langfuse"],
        bullets: [
          "Compressed expert-dependent HEOR Excel model validation from months to 6–7 hours via an LLM-powered multi-agent validator (MCP-enabled), cutting expert workload by 80%; showcased at ISPOR Europe 2025.",
          "Automated 100+ complex validation checks with a Reasoner–Executor multi-agent workflow, eliminating manual rule scripting.",
          "Increased coverage across ambiguous cells via image/graph extraction and multi-sheet summarisation.",
        ],
      },
      {
        name: "Email Automation Engine — Real Estate",
        stack: ["Python", "LangChain", "LangGraph", "RAG", "LoRA/PEFT", "FastAPI", "FAISS", "AWS", "Docker"],
        bullets: [
          "Reduced manual email-handling effort by 20% with an LLM + RAG response pipeline for real-estate queries, designed to be domain-agnostic.",
          "Improved response quality through LoRA/PEFT fine-tuning and LLM evaluation pipelines (LLM-as-Judge, BLEU, Confusion Matrix).",
          "Engineered a scalable AWS backend (S3, Lambda, RDS, Bedrock) with PostgreSQL, supporting production email classification via SVM and KMeans intent models.",
        ],
      },
      {
        name: "Web Data Engine — Public Records",
        stack: ["Python", "Playwright", "LangChain", "LLMs", "AWS", "Airflow"],
        bullets: [
          "Scaled automated public-records scraping to 1,000+ counties with an LLM-driven DOM analysis module that infers inconsistent website structures and outputs a standardised schema.",
        ],
      },
    ],
  },
  {
    id: "gkmit-intern",
    company: "GKMIT Pvt. Ltd.",
    via: "",
    role: "Data Science Intern",
    type: "INTERNSHIP",
    period: "Sep 2024 → Mar 2025",
    location: "Udaipur, India",
    metrics: [
      { label: "ENGAGE", value: "+15%" },
      { label: "EVAL_CUT", value: "20%" },
      { label: "CONVERT", value: "6 mo" },
    ],
    projects: [
      {
        name: "Predictive Engagement & Eval Pipelines",
        stack: ["Python", "Pandas", "NumPy", "Matplotlib"],
        bullets: [
          "Lifted user engagement 15% by training and deploying predictive models for customer-behaviour forecasting in a production pipeline.",
          "Cut manual evaluation effort by 20% through automated response-quality pipelines and reporting dashboards.",
          "Converted to full-time AI/Data Science Engineer within 6 months based on delivery and measured impact.",
        ],
      },
    ],
  },
];

export const projects = [
  {
    id: "diqe",
    name: "Data Intelligence & Query Engine",
    codename: "DIQE",
    status: "PROJECT",
    tags: ["GraphRAG", "FastAPI", "Next.js"],
    stack: ["Python", "FastAPI", "Next.js", "GraphRAG", "LLMs", "Docker", "Three.js", "Tailwind"],
    description:
      "End-to-end Microsoft GraphRAG pipeline that converts unstructured medical/tax PDFs into queryable knowledge graphs with contextually accurate LLM responses, async ingestion, and a real-time knowledge visualisation dashboard.",
    github: "https://github.com/Mehul1611/diqe-backend",
    live: "https://diqe-backend.vercel.app/",
  },
  {
    id: "book-affinity",
    name: "Book Affinity",
    codename: "RECOMMENDER",
    status: "PROJECT",
    tags: ["RAG", "FAISS", "TTS"],
    stack: ["Python", "LangChain", "LlamaIndex", "FastAPI", "AWS", "FAISS", "Llama", "Docker", "GTTS"],
    description:
      "Personality-based recommendation engine with sub-200 ms retrieval across 500+ books, 50+ concurrent users on AWS-backed FastAPI/Docker, plus TTS that turns summaries into on-demand podcasts.",
    github: "https://github.com/Mehul1611/Book-Affinity",
    live: "",
  },
  {
    id: "zomato",
    name: "Zomato Operational Analytics",
    codename: "OPS_ANALYTICS",
    status: "PROJECT",
    tags: ["R", "Power BI", "ML"],
    stack: ["R", "Power BI", "Random Forest"],
    description:
      "EDA on a 50k+ record dataset with Random Forest cost-prediction models and interactive Power BI dashboards — drove an 11% improvement in restaurant reputation metrics.",
    github: "https://github.com/Mehul1611/Zomato-Dashboard",
    live: "",
  },
];

export const skillGroups = [
  {
    id: "ai",
    title: "AI / ML & Agentic Systems",
    icon: "◈",
    skills: [
      { name: "LangChain / LangGraph", level: 95, years: "2yrs" },
      { name: "RAG / GraphRAG", level: 92, years: "2yrs" },
      { name: "Multi-Agent Systems", level: 90, years: "1.5yrs" },
      { name: "MCP / Deep Agents SDK", level: 88, years: "1yr" },
      { name: "LLM Fine-tuning (LoRA/PEFT)", level: 85, years: "1yr" },
      { name: "PyTorch / Transformers", level: 82, years: "2yrs" },
      { name: "scikit-learn / XGBoost-style ML", level: 88, years: "2yrs" },
      { name: "Vector DBs (FAISS)", level: 90, years: "2yrs" },
    ],
  },
  {
    id: "eng",
    title: "Backend, Cloud & Serving",
    icon: "⬡",
    skills: [
      { name: "Python", level: 95, years: "3yrs" },
      { name: "FastAPI / REST", level: 90, years: "2yrs" },
      { name: "SQL / PostgreSQL / Redis", level: 88, years: "2yrs" },
      { name: "AWS (SageMaker, Lambda, Bedrock)", level: 85, years: "2yrs" },
      { name: "Docker / Airflow", level: 80, years: "1.5yrs" },
      { name: "Next.js / Streamlit", level: 78, years: "1yr" },
      { name: "LangSmith / Langfuse / MLflow", level: 85, years: "1.5yrs" },
      { name: "Power BI / Analytics", level: 80, years: "2yrs" },
    ],
  },
];

export const education = {
  degree: "B.Tech — Data Science",
  school: "Swami Keshvanand Institute of Technology, Jaipur",
  period: "Graduated Jun 2025",
  gpa: "9.1 / 10.0",
};

export const achievements = [
  "Secured 10th position in RTU Merit List — Computer Science & Data Science",
  "Qualified GATE — All India Rank 5262",
  "Business Analytics with Excel — Johns Hopkins University via Coursera",
  "Soft Skills — NPTEL (ELITE certification, 63%)",
  "HackerRank Certified · Infosys Springboard Course Completions",
];

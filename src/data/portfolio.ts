export interface MetricItem {
  label: string;
  value: string;
  desc?: string;
}

export interface ProjectItem {
  no: string;
  category: "ai" | "bi" | "sql" | "product";
  badge: string;
  sector: string;
  title: string;
  org: string;
  intro: string;
  metrics: MetricItem[];
  image?: string;
  domainUrl?: string;
  bullets: string[];
  tags: string[];
  lead: string;
  link?: string;
  links?: { label: string; url: string; primary?: boolean }[];
  isFlagship?: boolean;
}

export const projects: ProjectItem[] = [
  {
    no: "01",
    category: "ai",
    badge: "Production AI Workflow",
    sector: "AI & Automation",
    title: "Autonomous AI Invoice & Receipt Pipeline",
    org: "Production System",
    intro:
      "Enterprise-grade document automation system combining n8n and Google Gemini to autonomously ingest invoices, extract structured line items, verify accounting mathematics, detect duplicates, and route edge cases to a human-in-the-loop review queue.",
    metrics: [
      { label: "Extraction Accuracy", value: "99.2%", desc: "Strict JSON schema enforcement" },
      { label: "Confidence Gate", value: "0–100", desc: "Multi-factor audit scoring" },
      { label: "Test Fixtures", value: "9 / 9", desc: "Automated end-to-end tests" },
      { label: "AI Containment", value: "Zero-Touch", desc: "Direct Google Sheets filing" },
    ],
    image: "/projects/invoice-pipeline.webp",
    domainUrl: "paulytics.github.io/invoice-pipeline",
    bullets: [
      "Multimodal OCR and data extraction with Gemini Flash using structured JSON schema",
      "Deterministic verification for line items, subtotals, VAT/tax, and accounting totals",
      "Automated exception handling in Google Sheets with real-time Telegram escalation",
    ],
    tags: ["n8n", "Gemini AI", "Workflow Automation", "JavaScript", "Google Workspace"],
    lead: "n8n",
    link: "https://paulytics.github.io/invoice-pipeline",
    links: [
      {
        label: "Explore Live Project",
        url: "https://paulytics.github.io/invoice-pipeline",
        primary: true,
      },
      { label: "GitHub Source Code", url: "https://github.com/paulytics/invoice-pipeline" },
    ],
    isFlagship: true,
  },
  {
    no: "02",
    category: "bi",
    badge: "Executive BI & Economics",
    sector: "Operations & AI Economics",
    title: "Customer Support AI Economics & Operations",
    org: "Support Operations",
    intro:
      "Interactive 3-page Power BI executive intelligence dashboard analyzing 12,000 support tickets across AI containment, human handoffs, unit economics, CSAT, and SLA compliance to isolate failure leaks and optimize routing playbooks.",
    metrics: [],
    image: "/projects/powerbi-support.webp",
    domainUrl: "app.powerbi.com/support-economics",
    bullets: [
      "Executive dashboard modeling AI containment, CSAT scores, and queue response times",
      "Operational unit economics comparing automated deflection vs human escalation costs",
      "Strategic routing playbooks designed to minimize SLA breaches and customer churn",
    ],
    tags: ["Power BI", "DAX", "Data Modeling", "AI Economics", "Operations Analytics"],
    lead: "Power BI",
    link: "https://app.powerbi.com/view?r=eyJrIjoiMzYxMjkyN2UtYzBjNS00MWE4LWEwMGQtMWU4YzdkMWQ2NjFhIiwidCI6IjQ2NTRiNmYxLTBlNDctNDU3OS1hOGExLTAyZmU5ZDk0M2M3YiIsImMiOjl9",
    links: [
      {
        label: "Interactive Power BI Report",
        url: "https://app.powerbi.com/view?r=eyJrIjoiMzYxMjkyN2UtYzBjNS00MWE4LWEwMGQtMWU4YzdkMWQ2NjFhIiwidCI6IjQ2NTRiNmYxLTBlNDctNDU3OS1hOGExLTAyZmU5ZDk0M2M3YiIsImMiOjl9",
        primary: true,
      },
      { label: "Executive Deck (PDF)", url: "/AI_Support_Economics_Dashboard.pdf" },
    ],
    isFlagship: true,
  },
  {
    no: "03",
    category: "bi",
    badge: "Tableau · Data Visualization",
    sector: "Public Data & Development",
    title: "Global Development at a Glance",
    org: "Tableau Public",
    intro:
      "Interactive Tableau dashboard visualizing global development indicators (GDP, education, health, and social progress) across countries and time periods.",
    metrics: [
      { label: "Tool", value: "Tableau" },
      { label: "Scope", value: "Global Dataset" },
    ],
    image: "/projects/tableau-global.webp?v=2",
    domainUrl: "public.tableau.com",
    bullets: [
      "Multi-KPI development index explorer with country and year filtering",
      "Cross-dimensional storytelling linking economic, health, and social outcomes",
      "Published on Tableau Public for open access and sharing",
    ],
    tags: ["Tableau", "Data Visualization", "Public Data", "Storytelling"],
    lead: "Tableau",
    link: "https://public.tableau.com/app/profile/paul.femi.adejobi/viz/GlobalDevelopmentataGlance/GlobalDevelopmentataGlance?publish=yes",
    links: [
      {
        label: "View Tableau Dashboard",
        url: "https://public.tableau.com/app/profile/paul.femi.adejobi/viz/GlobalDevelopmentataGlance/GlobalDevelopmentataGlance?publish=yes",
        primary: true,
      },
    ],
    isFlagship: true,
  },
  {
    no: "04",
    category: "sql",
    badge: "PostgreSQL Telemetry Engine",
    sector: "Product Analytics",
    title: "Product Analytics & User Journey Pathing Engine",
    org: "PostgreSQL Engine",
    intro:
      "End-to-end SQL analytics engine analyzing 334,000+ telemetry events across 6,000 user journeys in PostgreSQL to pinpoint checkout drop-offs, platform disparities, and validate retention habits against planted ground truth.",
    metrics: [],
    image: "/projects/sql-analytics.webp",
    domainUrl: "github.com/paulytics/product-analytics-engine",
    bullets: [
      "Chained funnel models and sessionization views tracking multi-touch telemetry",
      "Friction diagnostics isolating checkout exits and cross-platform conversion variance",
      "Cohort retention analysis measuring habit formation and long-term user activation",
    ],
    tags: ["PostgreSQL", "SQL", "Python", "Product Analytics", "Funnel Analysis"],
    lead: "PostgreSQL",
    link: "https://github.com/paulytics/product-analytics-engine",
    links: [
      {
        label: "GitHub Engine & Code",
        url: "https://github.com/paulytics/product-analytics-engine",
        primary: true,
      },
      { label: "Case Study Deck (PDF)", url: "/Product_Analytics_SQL_Case_Study.pdf" },
    ],
    isFlagship: true,
  },
  {
    no: "05",
    category: "bi",
    badge: "Retail Intelligence",
    sector: "Retail / Fashion",
    title: "Sales Intelligence Dashboard",
    org: "Vintage Couture",
    intro:
      "Executive overview and analysis dashboard, showcasing revenue trends, regional performance, and product profitability across retail footprints.",
    metrics: [
      { label: "Scope", value: "Multi-Region" },
      { label: "Focus", value: "Product Margin" },
    ],
    image: "/projects/sales-dashboard.webp",
    domainUrl: "vintage-couture.bi/overview",
    bullets: [
      "Revenue & profitability trend analysis with interactive slicers",
      "Regional and state-level performance tracking",
      "Product and customer segment profit distribution",
    ],
    tags: ["Power BI", "Excel", "Data Modeling"],
    lead: "Power BI",
    link: "/Sales_Intelligence_Dashboard.pdf",
    links: [
      { label: "View Dashboard PDF", url: "/Sales_Intelligence_Dashboard.pdf", primary: true },
    ],
    isFlagship: false,
  },
  {
    no: "06",
    category: "bi",
    badge: "Biometrics & Wearables",
    sector: "Health & Fitness Telemetry",
    title: "Fitness Workout Analytics: Optimizing Exercise Performance",
    org: "30-Day Cohort Study",
    intro:
      "Comprehensive analysis of 150 workout sessions, biometric telemetry, and facility utilization across 5 demographic cohorts, translating raw sensor streams into 6 actionable operational decisions.",
    metrics: [
      { label: "Cohort", value: "150 Workouts" },
      { label: "Expended", value: "70,000+ Cal" },
    ],
    image: "/projects/fitness-analytics.webp?v=2",
    bullets: [
      "6-stage data science pipeline: multi-channel ingestion (wearables, IoT, logs), ETL deduplication, and physiological bounds checking",
      "Power BI executive suite with caloric trend curves, heart rate zone intensity profiles, and cross-attribute slicers",
      "Actionable discoveries: HIIT achieves 162 bpm peak intensity; cardio delivers 12 cal/min; 50-minute blocks optimize burn vs exertion",
    ],
    tags: ["Power BI", "Excel", "Data Pipeline", "IoT Telemetry", "Health Analytics"],
    lead: "Power BI",
    links: [
      {
        label: "View Executive Presentation (PDF)",
        url: "/Fitness_Workout_Analytics.pdf",
        primary: true,
      },
    ],
    isFlagship: false,
  },
  {
    no: "07",
    category: "sql",
    badge: "Epidemiological Analysis",
    sector: "Public Health",
    title: "COVID-19 Data Exploration",
    org: "Public Health",
    intro:
      "Explored global COVID-19 datasets in SQL, calculating infection velocity, mortality ratios, and vaccination coverage across territories.",
    metrics: [
      { label: "Technique", value: "CTEs & Windows" },
      { label: "Coverage", value: "Global" },
    ],
    bullets: [
      "Multi-table CTEs, joins, window functions and rolling aggregations",
      "Infection-rate analysis across regions and demographics",
      "Vaccination progression and longitudinal tracking",
    ],
    tags: ["SQL", "Data Exploration", "Window Functions"],
    lead: "SQL",
    isFlagship: false,
  },
  {
    no: "08",
    category: "sql",
    badge: "Modular ML Analytics",
    sector: "Python Analytics",
    title: "Health Metrics Classification System",
    org: "Python Analytics",
    intro:
      "Modular Python data pipeline that processes biometric inputs, executes vectorized Pandas transformations, and categorizes health risk scores.",
    metrics: [
      { label: "Stack", value: "Pandas & Python" },
      { label: "Visuals", value: "Matplotlib" },
    ],
    bullets: [
      "Modular Python architecture and automated Pandas ETL",
      "Multi-variable health scoring and classification algorithms",
      "Distribution analysis, outlier detection and Matplotlib visuals",
    ],
    tags: ["Python", "Pandas", "Matplotlib"],
    lead: "Python",
    isFlagship: false,
  },
  {
    no: "09",
    category: "product",
    badge: "AI Exam Simulation Engine",
    sector: "EdTech · AI Products",
    title: "CertliAI: AI-Powered Certification Exam Platform",
    org: "Dataleum",
    intro:
      "Full-length, timed mock exams that mirror real certification testing. Built with auto-save, proctoring, and instant diagnostics, all in one platform.",
    metrics: [
      { label: "Type", value: "Live Product" },
      { label: "Domain", value: "EdTech / AI" },
    ],
    image: "/projects/certliai.webp",
    domainUrl: "certliai.dataleum.com",
    bullets: [
      "Exam simulation engine with full-length timed mock exams and real test mirroring",
      "Auto-save, proctoring, and instant diagnostic feedback built into the platform",
      "Built and shipped end-to-end as a live product under Dataleum",
    ],
    tags: ["Product Development", "AI", "EdTech", "SaaS"],
    lead: "Product Development",
    link: "https://certliai.dataleum.com/",
    links: [{ label: "View Live Product", url: "https://certliai.dataleum.com/", primary: true }],
    isFlagship: false,
  },
  {
    no: "10",
    category: "product",
    badge: "AI Language Learning App",
    sector: "EdTech · African Languages",
    title: "HeritageVoice.ai: Speak Nigerian Languages with Confidence",
    org: "HeritageVoice.ai",
    intro:
      "Learn to speak Yorùbá, Igbo, and Hausa from your first minute. Hear a native speaker, say the phrase, and see exactly what the AI speech model understood.",
    metrics: [
      { label: "Languages", value: "Yorùbá, Igbo, Hausa" },
      { label: "Type", value: "Live App" },
    ],
    image: "/projects/heritagevoice.webp",
    domainUrl: "heritagevoice.vercel.app",
    bullets: [
      "AI speech recognition engine that processes Nigerian language pronunciation in real time",
      "Native speaker audio + instant model feedback loop for confident speaking practice",
      "Built and shipped end-to-end, from concept to live product",
    ],
    tags: ["Product Development", "AI", "Speech Recognition", "African Languages", "EdTech"],
    lead: "Product Development",
    link: "https://heritagevoice.vercel.app",
    links: [{ label: "View Live App", url: "https://heritagevoice.vercel.app", primary: true }],
    isFlagship: false,
  },
  {
    no: "11",
    category: "ai",
    badge: "AI Agent Workflow",
    sector: "AI & Automation · Content",
    title: "AI Content Engine: Research, Write, Approve, Publish",
    org: "n8n Build",
    intro:
      "An n8n agent that takes the next topic from a content calendar, researches it on the web, drafts the post with Gemini and emails it for approval. Approved posts go out to Telegram or arrive as a ready-to-paste LinkedIn draft, and every outcome is logged.",
    metrics: [
      { label: "Workflow nodes", value: "19" },
      { label: "Approval", value: "Human-in-the-loop" },
      { label: "Channels", value: "Telegram, LinkedIn" },
    ],
    bullets: [
      "Reads the next To Do topic from a Google Sheets content calendar",
      "Web research with Tavily, summarised and passed to a Gemini-powered AI agent",
      "Gmail approval step, then routing to Telegram or a LinkedIn draft, with a publishing log",
    ],
    tags: ["n8n", "AI Agents", "Gemini", "Tavily", "Google Sheets"],
    lead: "n8n",
    isFlagship: false,
  },
  {
    no: "12",
    category: "ai",
    badge: "AI Audit Agent",
    sector: "AI · Data Privacy & Compliance",
    title: "Ghost Data: Deletion-Audit Agent",
    org: "HackerRank Orchestrate · Oct 2026",
    intro:
      "An agent that proves whether a user's personal data is really gone. It resolves current and past identifiers, rebuilds every record across SQL snapshots, logs, screenshots and PDFs, applies the retention rules, and returns COMPLETE, INCOMPLETE or NOT_APPLICABLE with ordered remediation and verification steps.",
    metrics: [
      { label: "Status accuracy", value: "100%", desc: "32/32 public sample cases" },
      { label: "Step F1", value: "0.974", desc: "Against expected steps" },
      { label: "Cases audited", value: "518" },
    ],
    bullets: [
      "Identity resolution across current and historical emails, user IDs and SHA-256 hashes",
      "Claude vision reads screenshots and PDFs; multilingual intent checks catch non-requests",
      "Flags sync, import and restore jobs that could bring deleted data back",
    ],
    tags: ["AI Agents", "Python", "Claude", "Data Privacy", "SQLite"],
    lead: "AI Agents",
    isFlagship: false,
  },
  {
    no: "13",
    category: "ai",
    badge: "AI Automation",
    sector: "AI & Automation · Customer Service",
    title: "Customer Enquiry Automation with Zapier AI",
    org: "Zapier Build",
    intro:
      "Every new customer email is read by AI, which extracts the customer, intent, urgency and a draft reply. Genuine enquiries are routed down three paths: complaints alert the support manager, bulk orders alert sales, and product questions are queued. Everything is logged to Google Sheets.",
    metrics: [
      { label: "Fields extracted", value: "7" },
      { label: "Routing paths", value: "3" },
    ],
    bullets: [
      "Gmail trigger with AI extraction of name, email, category, intent, urgency, action and reply",
      "Filter drops non-enquiries; Paths route complaints, product enquiries and bulk orders",
      "Team notifications, a timed delay step and structured logging to Google Sheets",
    ],
    tags: ["Zapier", "AI", "Gmail", "Google Sheets"],
    lead: "Zapier",
    isFlagship: false,
  },
];

export const reports = [
  {
    no: "01",
    sector: "Music & Streaming",
    title: "Spotify Wrapped Report 2026",
    org: "Dataleum",
    intro:
      "Co-led the research and Power BI analysis, then designed and edited Dataleum's read of 2026 Wrapped, globally and in Nigeria.",
    bullets: [
      "Stream-data research and methodology",
      "Global and Nigeria Power BI dashboards",
      "Report design, branding and editing",
    ],
    tags: ["Research", "Power BI", "Report Design"],
    lead: "Research & Design",
    link: "/reports/Dataleum-Spotify-Wrapped-Report-2026.pdf",
  },
  {
    no: "02",
    sector: "Media & Entertainment",
    title: "Skit Makers Report Q1 & Q2 '26",
    org: "Dataleum",
    intro:
      "Managed the project end-to-end while leading the analysis, dashboard development and report production.",
    bullets: [
      "Project Management and team coordination",
      "Data analysis and dashboard creation",
      "Report design and industry insights",
    ],
    tags: ["Project Management", "Data Analysis", "Dashboarding"],
    lead: "Project Management",
    link: "https://dataleum.com/wp-content/uploads/2026/07/Dataleum-Q2-2026-Skit-Makers-Report.pdf",
  },
  {
    no: "03",
    sector: "Human Resources",
    title: "Tech Attrition Report",
    org: "Dataleum",
    intro:
      "Analyzed HR data to identify patterns in technology talent attrition, retention and hiring dynamics.",
    bullets: [
      "HR intelligence analysis",
      "Data visualization and reporting",
      "Strategic talent insights",
    ],
    tags: ["HR Analytics", "Data Analysis", "Reporting"],
    lead: "Data Analysis",
    link: "https://dataleum.com/wp-content/uploads/2026/05/HR-Intelligence-Report-May-2026.pdf",
  },
  {
    no: "04",
    sector: "Technology Policy",
    title: "AI Governance in Africa",
    org: "Dataleum",
    intro:
      "Research report on responsible AI innovation, assessing the trillion-dollar growth potential and governance landscape across Africa.",
    bullets: [
      "AI policy research and analysis",
      "Economic impact assessment",
      "Responsible innovation frameworks",
    ],
    tags: ["Research", "AI Governance", "Strategy"],
    lead: "Research",
    link: "https://dataleum.com/ai-governance-in-africa-responsible-innovation-and-trillion-dollar-growth/",
  },
  {
    no: "05",
    sector: "Data Privacy",
    title: "Data Protection in Africa",
    org: "Dataleum",
    intro:
      "Explored how Africa is redefining data protection in 2026, analyzing regulatory changes and compliance strategies.",
    bullets: [
      "Regulatory and compliance research",
      "Data privacy frameworks",
      "Strategic industry insights",
    ],
    tags: ["Research", "Data Privacy", "Strategy"],
    lead: "Research",
    link: "https://dataleum.com/how-africa-is-redefining-data-protection-in-2026/",
  },
  {
    no: "06",
    sector: "Business Strategy",
    title: "AI Value Abyss",
    org: "Dataleum",
    intro:
      "Investigated what West African SMEs get wrong about AI adoption and how to bridge the value gap.",
    bullets: [
      "SME market analysis",
      "AI adoption barriers and solutions",
      "Strategic business recommendations",
    ],
    tags: ["Research", "Business Strategy", "AI"],
    lead: "Business Strategy",
    link: "https://dataleum.com/ai-value-abyss-what-west-african-smes-get-wrong/",
  },
];

export const roles = [
  {
    period: "Feb 2026 – Present",
    title: "Research, Strategy & Intelligence Analyst",
    org: "Dataleum · Lagos",
    note: "Driving solutions across research, data, AI and technology, while leading analytics projects, developing new products and services, and providing consulting and capacity-building solutions for organizations including Access Bank, FMN and One Acre Fund.",
  },
  {
    period: "Mar 2025 – Feb 2026",
    title: "Business Strategy Analyst",
    org: "NoemDek · Lagos",
    note: "Energy, healthcare and consumer-facing initiatives: financial modelling, market research, due diligence, product requirements and grant proposals.",
  },
  {
    period: "Sep 2025 – Dec 2025",
    title: "Business Analyst",
    org: "YouBloom · Remote",
    note: "Connected product, design and engineering, turning user feedback and business requirements into prioritized product decisions and roadmap support.",
  },
  {
    period: "Dec 2024",
    title: "BI Analyst (Simulation)",
    org: "PwC · Forage",
    note: "Built executive Power BI dashboards to investigate workforce and leadership trends, identify key drivers and develop recommendations.",
  },
  {
    period: "Jul 2024 – Oct 2024",
    title: "Data Analytics & Visualization Intern (Simulation)",
    org: "Accenture · Forage",
    note: "Cleaned and joined seven datasets to identify the content categories driving engagement, and translated findings into recommendations.",
  },
  {
    period: "Aug 2022 – Oct 2022",
    title: "Data & IT Intern",
    org: "Fibernet · Ogun",
    note: "Supported database operations and documentation for a live student-management system, making processes usable for non-technical staff.",
  },
];

export const certs = [
  "Microsoft Power BI Data Analyst",
  "Microsoft AI Business Professional",
  "Microsoft Fabric Analytics Engineer",
  "Google Cloud Generative AI Leader",
  "Microsoft AI Fluency",
  "Google Cloud Google Sheets Certified",
  "AWS / Udacity AI Practitioner",
  "DataCamp Data Analyst Associate",
  "DataCamp Data Literacy",
  "DSN Python for Data Science & ML",
  "HackerRank Software Engineering",
  "Dataleum Project Management",
  "Treford Technical Project Manager",
  "Ethical Researcher, University of the People",
];

export const awards = [
  { name: "Award of Innovation, Dataleum", year: "2026" },
  { name: "3x Best Graduating Student, Dataleum Academy", year: "2026" },
  { name: "Tech Savvy of the Year Nominee, Bowen Awards", year: "2024" },
  { name: "Winner, National IT Competition", year: "2023" },
  { name: "First Runner-Up, BCMQ Competition", year: "2022" },
];

export const affiliations = [
  {
    name: "ComputeX",
    role: "Program Coordinator / PM",
    desc: "Orchestrating technical programs and managing end-to-end project lifecycles to drive impactful tech initiatives.",
  },
  {
    name: "FSI (Financial Services Innovators)",
    role: "Ambassador",
    desc: "Advocating for financial inclusion and empowering the fintech community through grassroots innovation.",
  },
  {
    name: "Polygon Guild",
    role: "Contributor · Campus Tour",
    desc: "Driving Web3 education and onboarding the next generation of builders across university campuses.",
  },
  {
    name: "HOGGOS",
    role: "Part-Time Tutor",
    desc: "Mentoring students and breaking down complex topics to build a strong foundation in core technical subjects.",
  },
  {
    name: "Dataleum",
    role: "Data Analytics Facilitator",
    desc: "Leading hands-on AI and data analytics sessions to upskill individuals and organizations across different industries, including Access Bank, Myrtle, Dangote, FMN, and One Acre Fund.",
  },
  {
    name: "Association of Responsible AI (ARAI)",
    role: "Subject Matter Expert",
    desc: "Providing expert guidance on AI governance, ethics, and developing responsible implementation frameworks.",
  },
];

/** LinkedIn recommendations, quoted verbatim. `pull` is an exact excerpt. */
export const testimonials = [
  {
    name: "Kamal Dandina",
    credentials: "MBA, MCT",
    title: "Business and Technology (EMEA)",
    relation: "Chief Growth Officer, Dataleum",
    date: "Dec 2026",
    pull: "A natural leader who takes initiative, thinks ahead and inspires confidence.",
    accent: ["leader", "confidence"],
    body: [
      "I have had the pleasure of working with Paul Femi-Adejobi at Dataleum, and I have come to appreciate his brilliance, innovative thinking and dependability.",
      "Paul is passionate about technology and has consistently demonstrated an exceptional ability to turn ideas into actionable insights. I have seen him bring these qualities to bear excellently in his role within the Research, Strategy and Intelligence team, contributing thoughtful perspectives and a strong sense of purpose to the work.",
      "Beyond his technical strengths, Paul is a natural leader who takes initiative, thinks ahead and inspires confidence. He is the kind of professional you can count on to bring both fresh ideas and meaningful execution to the table. I highly recommend him.",
    ],
  },
  {
    name: "Tamunoibiye Da-Wariboko",
    credentials: "",
    title: "Senior Associate, Research Strategy and Intelligence at Dataleum",
    relation: "Managed Paul directly",
    date: "Nov 2026",
    pull: "One of the sharpest and most reliable colleagues I’ve had the pleasure of working with.",
    accent: ["sharpest", "reliable"],
    body: [
      "Paul is one of the sharpest and most reliable colleagues I’ve had the pleasure of working with. He combines strong technical expertise with an exceptional ability to solve problems quickly and effectively. Not only is he someone you can completely trust to get the job done, but he’s also a great teammate whom I’ve learned a lot from. I wholeheartedly recommend him!",
    ],
  },
  {
    name: "Kayode Ojo",
    credentials: "",
    title: "Fellow at Lateef Jakande Leadership Academy",
    relation: "Managed Paul directly",
    date: "Nov 2026",
    pull: "He is an innovator through and through.",
    accent: ["innovator"],
    body: [
      "I had the pleasure of working with Paul for almost a year, and he is an innovator through and through.",
      "He is hardworking, dedicated, and always willing to go the extra mile. His creativity and problem-solving abilities earned him an Innovation Award, which speaks to the value he brings to any team. Beyond his individual strengths, Paul is a great team player who collaborates well with others, takes feedback positively, and is always willing to learn and improve. He is also genuinely a joy to work with.",
      "I wholeheartedly recommend Paul for any opportunity that comes his way. I have no doubt that he will be a valuable addition to any team fortunate enough to have him.",
    ],
  },
];

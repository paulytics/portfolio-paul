export interface MetricItem {
  label: string;
  value: string;
  desc?: string;
}

export interface ProjectItem {
  no: string;
  category: "automation" | "ai" | "bi" | "sql" | "web";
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
    category: "automation",
    badge: "Production AI Workflow",
    sector: "AI & Automation",
    title: "Autonomous AI Invoice & Receipt Pipeline",
    org: "Production System",
    intro:
      "n8n and Gemini pipeline that reads invoices and receipts, checks the maths, catches duplicates and sends anything unclear for human review.",
    metrics: [],
    image: "/projects/invoice-pipeline.webp",
    domainUrl: "paulytics.github.io/invoice-pipeline",
    bullets: [
      "Gemini extracts line items into structured data",
      "Checks totals, VAT and duplicates automatically",
      "Files to Google Sheets and flags issues on Telegram",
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
      "Power BI dashboard on 12,000 support tickets: where AI resolves issues, where it hands off to people, and what each costs.",
    metrics: [],
    image: "/projects/powerbi-support.webp",
    domainUrl: "app.powerbi.com/support-economics",
    bullets: [
      "Tracks AI containment, CSAT and SLAs",
      "Compares the cost of AI and human resolution",
      "Routing recommendations to cut SLA breaches",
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
    intro: "Tableau dashboard comparing GDP, education and health across countries and years.",
    metrics: [
      { label: "Tool", value: "Tableau" },
      { label: "Scope", value: "Global Dataset" },
    ],
    image: "/projects/tableau-global.webp?v=2",
    domainUrl: "public.tableau.com",
    bullets: [
      "Filter by country and year",
      "Links economic, health and social outcomes",
      "Published on Tableau Public",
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
      "SQL analysis of 334,000 events from 6,000 users to find where checkout breaks and what keeps users coming back.",
    metrics: [],
    image: "/projects/sql-analytics.webp",
    domainUrl: "github.com/paulytics/product-analytics-engine",
    bullets: [
      "Purchase funnel and drop-off analysis",
      "Found a large Android checkout gap",
      "Retention drivers, checked against known truth",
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
    intro: "Power BI dashboard on revenue trends, regional performance and product profit.",
    metrics: [
      { label: "Scope", value: "Multi-Region" },
      { label: "Focus", value: "Product Margin" },
    ],
    image: "/projects/sales-dashboard.webp",
    domainUrl: "vintage-couture.bi/overview",
    bullets: [
      "Revenue and profit trends",
      "Regional and state performance",
      "Profit by product and customer segment",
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
    intro: "Analysis of 150 workouts across 5 groups, turned into 6 practical recommendations.",
    metrics: [
      { label: "Cohort", value: "150 Workouts" },
      { label: "Expended", value: "70,000+ Cal" },
    ],
    image: "/projects/fitness-analytics.webp?v=2",
    bullets: [
      "Cleaned wearable, IoT and log data",
      "Power BI views of calories and heart-rate zones",
      "HIIT peaks at 162 bpm; cardio burns 12 cal/min",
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
      "SQL exploration of global COVID-19 data: infection rates, death rates and vaccination coverage.",
    metrics: [
      { label: "Technique", value: "CTEs & Windows" },
      { label: "Coverage", value: "Global" },
    ],
    bullets: [
      "CTEs, joins and window functions",
      "Infection rates by region",
      "Vaccination progress over time",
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
    intro: "Python pipeline that processes health measurements and classifies risk.",
    metrics: [
      { label: "Stack", value: "Pandas & Python" },
      { label: "Visuals", value: "Matplotlib" },
    ],
    bullets: [
      "Pandas data cleaning",
      "Health risk scoring",
      "Outlier checks and Matplotlib charts",
    ],
    tags: ["Python", "Pandas", "Matplotlib"],
    lead: "Python",
    isFlagship: false,
  },
  {
    no: "09",
    category: "ai",
    badge: "AI Exam Simulation Engine",
    sector: "EdTech · AI Products",
    title: "CertliAI: AI-Powered Certification Exam Platform",
    org: "Dataleum",
    intro: "Timed mock certification exams with auto-save, proctoring and instant feedback.",
    metrics: [
      { label: "Type", value: "Live Product" },
      { label: "Domain", value: "EdTech / AI" },
    ],
    image: "/projects/certliai.webp",
    domainUrl: "certliai.dataleum.com",
    bullets: [
      "Full-length exams that mirror the real test",
      "Auto-save, proctoring and diagnostics",
      "Built and launched with Dataleum",
    ],
    tags: ["Product Development", "AI", "EdTech", "SaaS"],
    lead: "Product Development",
    link: "https://certliai.dataleum.com/",
    links: [{ label: "View Live Product", url: "https://certliai.dataleum.com/", primary: true }],
    isFlagship: false,
  },
  {
    no: "10",
    category: "ai",
    badge: "AI Language Learning App",
    sector: "EdTech · African Languages",
    title: "HeritageVoice.ai: Speak Nigerian Languages with Confidence",
    org: "HeritageVoice.ai",
    intro:
      "Learn to speak Yorùbá, Igbo and Hausa: hear a native speaker, say the phrase, and see what the AI heard.",
    metrics: [
      { label: "Languages", value: "Yorùbá, Igbo, Hausa" },
      { label: "Type", value: "Live App" },
    ],
    image: "/projects/heritagevoice.webp",
    domainUrl: "heritagevoice.vercel.app",
    bullets: [
      "AI speech recognition for Nigerian languages",
      "Native audio with instant feedback",
      "Built and launched end to end",
    ],
    tags: ["Product Development", "AI", "Speech Recognition", "African Languages", "EdTech"],
    lead: "Product Development",
    link: "https://heritagevoice.vercel.app",
    links: [{ label: "View Live App", url: "https://heritagevoice.vercel.app", primary: true }],
    isFlagship: false,
  },
  {
    no: "11",
    category: "automation",
    badge: "AI Agent Workflow",
    sector: "AI & Automation · Content",
    title: "AI Content Engine: Research, Write, Approve, Publish",
    org: "n8n Build",
    intro:
      "n8n agent that researches a topic, drafts the post with Gemini, gets your approval, then publishes it.",
    metrics: [
      { label: "Workflow nodes", value: "19" },
      { label: "Approval", value: "Human-in-the-loop" },
      { label: "Channels", value: "Telegram, LinkedIn" },
    ],
    bullets: [
      "Topics from a Google Sheets calendar",
      "Tavily research and a Gemini AI agent",
      "Email approval, then Telegram or LinkedIn",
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
      "AI agent that checks whether a user's data was really deleted and lists the steps to finish the job. 100% status accuracy on the sample cases.",
    metrics: [
      { label: "Status accuracy", value: "100%", desc: "32/32 public sample cases" },
      { label: "Step F1", value: "0.974", desc: "Against expected steps" },
      { label: "Cases audited", value: "518" },
    ],
    bullets: [
      "Tracks a user across emails, IDs and hashes",
      "Reads databases, logs, screenshots and PDFs",
      "Flags jobs that could restore deleted data",
    ],
    tags: ["AI Agents", "Python", "Claude", "Data Privacy", "SQLite"],
    lead: "AI Agents",
    isFlagship: false,
  },
  {
    no: "13",
    category: "automation",
    badge: "AI Automation",
    sector: "AI & Automation · Customer Service",
    title: "Customer Enquiry Automation with Zapier AI",
    org: "Zapier Build",
    intro:
      "Zapier flow where AI reads each customer email, sorts it into a complaint, product question or bulk order, alerts the right team and logs it.",
    metrics: [
      { label: "Fields extracted", value: "7" },
      { label: "Routing paths", value: "3" },
    ],
    bullets: [
      "AI extracts intent, urgency and a draft reply",
      "Three routing paths with team alerts",
      "Every enquiry logged to Google Sheets",
    ],
    tags: ["Zapier", "AI", "Gmail", "Google Sheets"],
    lead: "Zapier",
    isFlagship: false,
  },
  {
    no: "14",
    category: "web",
    badge: "Wedding Website",
    sector: "Web Development · Events",
    title: "Nkechi & Emmanuel: Wedding Website",
    org: "Client Project",
    intro:
      "A black-and-gold wedding site with a wax-seal envelope invite, RSVP, gifts, a shared photo book and a private dashboard the couple uses to send invites and track guests.",
    metrics: [],
    image: "/projects/wedding-site.webp",
    bullets: [
      "Personal invites sent by WhatsApp, SMS or email",
      "RSVP with seat limits, gift list and guest photo uploads",
      "Couple's dashboard for headcount, gifts and wishes",
    ],
    tags: ["Web Development", "JavaScript", "Google Apps Script", "Netlify"],
    lead: "Web Development",
    isFlagship: false,
  },
  {
    no: "15",
    category: "web",
    badge: "Nonprofit Website · In Progress",
    sector: "Web Development · Nonprofit",
    title: "Humanidad Care Foundation Website",
    org: "Humanidad Care Foundation",
    intro:
      "Website for a foundation expanding access to education, healthcare and community support, with donations, volunteer sign-ups, impact stories and an editor the team can update without code.",
    metrics: [],
    image: "/projects/humanidad-site.webp",
    bullets: [
      "Donate, volunteer and partner forms",
      "Impact figures, programmes and stories",
      "Content editor for non-technical staff",
    ],
    tags: ["Web Development", "Astro", "CMS", "Netlify"],
    lead: "Web Development",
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
  { name: "Winner, 10alytics Global Hackathon", year: "2026" },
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

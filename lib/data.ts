// ============================================================
// lib/data.ts — Single source of truth for all portfolio content
// ============================================================

export interface Project {
  title: string;
  context: string;
  date: string;
  description: string;
  problem: string;
  approach: string;
  result: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  spotlight?: boolean; // one dark-panel spotlight
}

export interface OtherBuild {
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
}

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  timestamp: string;
  bullets: string[];
}

export interface CertEntry {
  issuer: string;
  title: string;
  date: string;
}

export interface AchievementEntry {
  title: string;
  detail: string;
  date: string;
  type: "hackathon" | "recognition" | "award";
}

export interface SkillCategory {
  key: string;
  label: string;
  items: string[];
}

// ─── Personal ───────────────────────────────────────────────
export const personal = {
  name: "Aayush Punia",
  email: "aayushpunia12@gmail.com",
  linkedin: "linkedin.com/in/aayush-punia12",
  linkedinUrl: "https://linkedin.com/in/aayush-punia12",
  github: "github.com/aayushpunia",
  githubUrl: "https://github.com/aayushpunia",
  phone: "+91-9389996460",
  location: "Meerut, Uttar Pradesh",
  cvUrl: "/resume.pdf",
  heroEyebrow: "// currently building agentic systems",
  heroTagline:
    "Computer Science undergrad building agentic AI systems — RAG pipelines, LLM-grounded automation, and real-time ML — with growing depth in cloud/DevOps.",
  stats: [
    { value: "4+", label: "Projects" },
    { value: "8.5", label: "CGPA" },
    { value: "3+", label: "Certifications" },
    { value: "3+", label: "Hackathons" },
  ],
};

// ─── About ──────────────────────────────────────────────────
export const aboutText = `I'm a B.Tech CSE student at Lovely Professional University (CGPA 8.5/10, no arrears, graduating May 2027), specialising in Data Science with an open minor in Robotic Process Automation. My work centres on agentic AI — RAG pipelines with MCP grounding, most notably a hardware fault-localisation system built at the Infineon Technologies Hackathon that performs line-level diagnosis in C++ test code. I'm currently deepening cloud and DevOps skills (AWS, Docker, Kubernetes, CI/CD) alongside a non-ML full-stack build to round out my profile. Originally from Meerut, Uttar Pradesh.`;

// ─── Skills ─────────────────────────────────────────────────
export const skillCategories: SkillCategory[] = [
  {
    key: "languages",
    label: '"languages"',
    items: ["Python", "C++", "C"],
  },
  {
    key: "ml_ai",
    label: '"ml_ai"',
    items: [
      "LLM Integration",
      "RAG",
      "MCP",
      "Semantic Search",
      "BAAI Embeddings",
      "NLP",
      "Computer Vision",
      "CNN",
      "TensorFlow",
      "Scikit-learn",
      "OpenCV",
    ],
  },
  {
    key: "data_bi",
    label: '"data_bi"',
    items: [
      "Power BI",
      "DAX",
      "Power Query",
      "Tableau",
      "MySQL",
      "Pandas",
      "NumPy",
      "Statistical Analysis",
      "EDA",
    ],
  },
  {
    key: "cloud_devops",
    label: '"cloud_devops"',
    items: [
      "AWS EC2",
      "AWS S3",
      "AWS ECR",
      "AWS EKS",
      "AWS IAM",
      "CloudFormation",
      "Docker",
      "Kubernetes",
      "GitHub Actions CI/CD",
    ],
  },
  {
    key: "platforms",
    label: '"platforms"',
    items: [
      "Git / GitHub",
      "Google Cloud Platform",
      "UiPath",
      "Automation Anywhere",
      "GitHub Copilot",
      "Claude Code",
    ],
  },
];

// ─── Projects ───────────────────────────────────────────────
export const projects: Project[] = [
  {
    title: "Agentic Bug Hunter",
    context: "Hackathon — Agentic AI & LLM Track",
    date: "Mar 2026",
    description:
      "AI-powered bug detection for C++ hardware test code. Full RAG pipeline with MCP server, BAAI embeddings for semantic doc search, and LLaMA 3.3 70B for line-level fault localisation.",
    problem: "C++ hardware test code contained subtle, hard-to-trace bugs requiring domain-specific documentation search at line level.",
    approach:
      "Designed a complete RAG pipeline: document chunking → BAAI embedding generation → vector similarity search → context-window optimisation → LLaMA 3.3 70B inference via Groq API, orchestrated through an MCP server.",
    result:
      "Achieved line-level fault localisation. Ablation studies confirmed retrieval quality optimisation improved output quality more than scaling model parameters.",
    tags: ["Python", "LLaMA 3.3 70B", "RAG", "MCP", "BAAI Embeddings", "Groq API"],
    githubUrl: "https://github.com/aayushpunia",
    featured: true,
    spotlight: true,
  },
  {
    title: "Sign Language Translator",
    context: "Computer Vision Research",
    date: "Sep 2025",
    description:
      "Real-time ASL-to-English translation via CNN with 92%+ accuracy across 26 gesture classes on 5,000+ samples, sub-second webcam inference.",
    problem:
      "No lightweight, real-time ASL recognition system existed that could run on a standard webcam with high accuracy across the full 26-letter alphabet.",
    approach:
      "Trained a CNN on 5,000+ labelled hand-gesture samples using a modular OOP architecture. Applied 5-fold cross-validation and transfer learning techniques.",
    result:
      "92%+ accuracy across 26 classes, <3% cross-validation variance, sub-second inference latency on standard webcam hardware.",
    tags: ["Python", "TensorFlow", "OpenCV", "CNN", "Scikit-learn"],
    githubUrl: "https://github.com/aayushpunia",
    featured: true,
  },
  {
    title: "EmpathAI — Emotion Chatbot",
    context: "NLP Research",
    date: "May 2025",
    description:
      "Emotion classification chatbot with 85% accuracy across 5 emotion classes, sub-200ms inference, and 12% F1 improvement over baseline.",
    problem:
      "Generic chatbots lacked emotion-awareness, producing contextually inappropriate responses when users expressed distress or elation.",
    approach:
      "Built a structured NLP pipeline with feature engineering, evaluated multiple classifiers using precision, recall, and F1 metrics, and selected the model with strongest generalisation.",
    result:
      "85% classification accuracy, sub-200ms inference, 12% higher F1-score than baseline model across 5 emotion classes.",
    tags: ["Python", "NLP", "Scikit-learn", "Sentiment Analysis"],
    githubUrl: "https://github.com/aayushpunia",
    featured: true,
  },
  {
    title: "COVID-19 Vaccine Analytics",
    context: "Data Science",
    date: "Oct 2024",
    description:
      "Analysed 80,000+ vaccination records with EDA + time-series analysis, delivering interactive Power BI dashboards that cut stakeholder analysis time by 60%.",
    problem:
      "Stakeholder teams needed fast, reliable insights from 80,000+ raw vaccination records spanning multiple regions and time periods.",
    approach:
      "Cleaned and transformed data in Python (Pandas, NumPy), performed EDA and time-series analysis, loaded into MySQL, and built dynamic Power BI dashboards with regional drill-downs.",
    result:
      "60% reduction in analysis time for 3 stakeholder groups. Dashboards adopted as primary reporting tool.",
    tags: ["Python", "Pandas", "NumPy", "MySQL", "Power BI"],
    githubUrl: "https://github.com/aayushpunia",
    featured: true,
  },
];

export const otherBuilds: OtherBuild[] = [
  {
    title: "DeepResearcher",
    description:
      "Recursive research automation workflow — multi-step web research, summarisation, and Notion export, all orchestrated with n8n.",
    tags: ["n8n", "Groq", "Apify", "Notion"],
    githubUrl: "https://github.com/aayushpunia",
  },
  {
    title: "Gravity Shift",
    description:
      "Browser-based physics platformer with gravity-inversion mechanic, deployed to GitHub Pages via Nginx.",
    tags: ["JavaScript", "HTML Canvas", "Nginx", "GitHub Pages"],
    githubUrl: "https://github.com/aayushpunia",
  },
];

// ─── Experience ─────────────────────────────────────────────
export const experience: ExperienceEntry[] = [
  {
    role: "AI Research Engineer",
    company: "Hackathon — Agentic AI & LLM Track",
    period: "Mar 2026",
    timestamp: "2026-03",
    bullets: [
      "Engineered an agentic bug detection system for C++ hardware test code with line-level fault localisation",
      "Designed a complete RAG pipeline — document chunking, BAAI embedding generation, vector similarity search, and context-window optimisation",
      "Conducted ablation studies showing retrieval quality optimisation improved output quality more than increasing model parameters",
      "Implemented modular architecture enabling reproducible evaluation and easy swapping of embedding models or LLM backends",
    ],
  },
  {
    role: "Summer Training — DSA in C++",
    company: "Hitbullseye, Intensive Offline Program",
    period: "Jun – Jul 2025",
    timestamp: "2025-06",
    bullets: [
      "Completed intensive training on core data structures: arrays, linked lists, queues, trees, and graphs",
      "Implemented and optimised algorithmic solutions in C++ with focus on time/space complexity analysis",
    ],
  },
];

// ─── Certifications ─────────────────────────────────────────
export const certifications: CertEntry[] = [
  {
    issuer: "IIT Guwahati",
    title: "Data Science Certification",
    date: "Jan 2025 – Present",
  },
  {
    issuer: "UiPath",
    title: "Certified Professional — Automation Developer Associate",
    date: "Mar 2026",
  },
  {
    issuer: "Automation Anywhere",
    title: "Essentials Automation Certification",
    date: "Nov 2025",
  },
];

export const achievements: AchievementEntry[] = [
  {
    title: "Google Gemini Student Ambassador",
    detail: "Shortlisted",
    date: "2026",
    type: "recognition",
  },
  {
    title: "Centific Premier Hackathon 2.0",
    detail: "Core AI Model Engineering Track",
    date: "2026",
    type: "hackathon",
  },
  {
    title: "Hackathon — Agentic AI & LLM Track",
    detail: "Winner / Top Finalist",
    date: "Mar 2026",
    type: "hackathon",
  },
  {
    title: "Smart India Hackathon (SIH)",
    detail: "Selected at College Level",
    date: "Sep 2025",
    type: "hackathon",
  },
  {
    title: "Xto10X Hackathon Edition #3",
    detail: "Participant",
    date: "Jun 2025",
    type: "hackathon",
  },
  {
    title: "IGC-MUN",
    detail: "Honorable Mention",
    date: "Feb 2025",
    type: "award",
  },
];

// ─── Education ──────────────────────────────────────────────
export const education = {
  degree: "B.Tech — Computer Science & Engineering",
  school: "Lovely Professional University",
  location: "Jalandhar, Punjab",
  cgpa: "8.5 / 10",
  period: "Aug 2023 – May 2027",
  specialisation: "Data Science · Open Minor: Robotic Process Automation",
  coursework: [
    "Machine Learning",
    "Deep Learning",
    "NLP",
    "Computer Vision",
    "DSA",
  ],
};

export const cvData = {
  personalInfo: {
    name: personal.name,
  },
  about: {
    summary: aboutText,
  },
  education: [
    {
      degree: education.degree,
      institution: education.school,
      date: education.period,
      score: education.cgpa,
    }
  ],
  skills: skillCategories.map(cat => ({
    category: cat.key.replace("_", " ").toUpperCase(),
    items: cat.items
  })),
  projects: projects.map(p => ({
    title: p.title,
    description: p.description,
    tech: p.tags,
    metrics: [p.result],
    link: p.githubUrl,
  })),
  experience: experience.map(e => ({
    date: e.period,
    company: e.company,
    role: e.role,
    achievements: e.bullets,
  })),
  certifications: certifications,
  contact: {
    socials: [
      { platform: "GitHub", url: personal.githubUrl },
      { platform: "LinkedIn", url: personal.linkedinUrl },
    ]
  }
};


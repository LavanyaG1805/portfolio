// All portfolio content in one place — edit here, changes reflect everywhere
export const personal = {
  name: "Lavanya Gopinath",
  firstName: "Lavanya",
  lastName: "Gopinath",
  role: "Associate Data Engineer 1",
  company: "Adobe",
  tagline: "I build the data pipelines and AI systems that power enterprise products — invisible when they work, very visible when they don't.",
  email: "lavanyagopinath2004@gmail.com",
  phone: "+91 9080866937",
  linkedin: "https://www.linkedin.com/in/lavanya-gopinath-a9773b24b",
  github: "https://github.com/lavanya1805",
  resumeLink: "https://drive.google.com/file/d/11Zuym8U2tMCYlzE2xQkvQFjQjAns5KkY/view?usp=drivesdk",
  cvLink: "https://drive.google.com/file/d/19WhjvcJ0ec5nrNzAcnMyicGtmVtx-C3N/view",
};

export const about = {
  quote: "Invisible when they work, very visible when they don't — that's the craft of building reliable data systems.",
  paragraphs: [
    "I work within Adobe's Professional Services organization on the ACS Data Engineering team, building and maintaining data pipelines and custom rule-engine solutions for enterprise clients across banking, media, and pharma.",
    "My day-to-day spans AWS infrastructure, VISTA rule engines, and Adobe Campaign Classic — from migrating legacy Airflow pipelines to native AWS architectures, to debugging complex data exclusion logic via Azure Databricks.",
    "I recently completed an Advanced Certification in Agentic and Generative AI from the Indian Institute of Science, Bangalore, where I built Nexus — a multi-agent AI enablement platform. Outside work, I like to draw, play badminton, and explore new places.",
  ],
};

export const services = [
  {
    icon: "database",
    title: "Data Engineering",
    description: "Building and maintaining scalable data pipelines on AWS with Airflow orchestration and Databricks.",
  },
  {
    icon: "cloud",
    title: "Cloud Architecture",
    description: "Designing native AWS solutions using Lambda, EC2, CloudFormation, and Secrets Manager.",
  },
  {
    icon: "bot",
    title: "Agentic AI",
    description: "Developing multi-agent AI systems with RAG, LangGraph, federated learning, and LLMOps guardrails.",
  },
  {
    icon: "layers",
    title: "Rule Engineering",
    description: "Crafting custom VISTA rule-based solutions and Adobe Campaign Classic implementations.",
  },
];

export const skills = [
  { category: "Cloud & Data Engineering", items: ["AWS (Lambda, EC2, CloudFormation, Secrets Manager)", "Apache Airflow", "Azure Databricks", "SQL"] },
  { category: "Adobe Platforms", items: ["Adobe Campaign Classic", "VISTA Rule Engine", "Adobe Experience Manager (AEM)"] },
  { category: "Languages", items: ["Python", "Java", "SQL", "JavaScript", "HTML/CSS", "MATLAB"] },
  { category: "ML / AI", items: ["TensorFlow", "PyTorch", "scikit-learn", "Keras", "Agentic AI Systems", "RAG"] },
  { category: "DevOps & Tools", items: ["Git", "Jenkins", "GitHub", "Jupyter Notebook", "VS Code", "IntelliJ IDEA"] },
];

export const experience = [
  {
    role: "Associate Data Engineer 1",
    company: "Adobe",
    team: "ACS Data Engineering, Professional Services",
    period: "May 2025 — Present",
    bullets: [
      "Migrated a legacy Airflow-based orchestration pipeline to a native AWS architecture, improving reliability and reducing infrastructure overhead",
      "Designed and debugged custom VISTA rule-based solutions, including IP exclusion and legacy-to-range rule migration",
      "Root-caused pipeline and rule-engine issues using Azure Databricks queries",
      "Resolved CI/CD pipeline issues across Jenkins and Git, including secret-scanning blocks, branch protection conflicts, and backend environment setup",
      "Completed CJM Enablement on Adobe Campaign Classic through mock and capstone projects",
      "Built Nexus, a multi-agent AI enablement platform integrating adaptive assessment, federated learning, and LLMOps guardrails on a React/FastAPI/PostgreSQL stack",
    ],
  },
  {
    role: "Technical Consultant Intern",
    company: "Adobe",
    team: "Adobe Experience Manager (AEM)",
    period: "Jun 2024 — Aug 2024",
    bullets: [
      "Built an article blog page on Adobe Experience Manager (AEM) using HTL, Java, and Apache Sling/OSGi",
      "Validated the project with JUnit 5, achieving 100% test coverage",
    ],
  },
];

export const projects = [
  {
    title: "Nexus — Multi-Agent AI Enablement Platform",
    stack: ["React", "FastAPI", "PostgreSQL", "LangGraph", "Federated Learning"],
    description: "An internal multi-agent AI enablement platform built as a capstone initiative, covering adaptive assessment (IRT/BKT/CAT), federated learning, and LLMOps guardrails.",
    github: "#",
    year: "2026",
  },
  {
    title: "Emotion Cause Analysis in Multimodal Data",
    stack: ["all-MiniLM-L6-v2", "MFCC", "3DCNN", "Capsule Network"],
    description: "Engineered a multi-modal deep learning framework combining transformer-based text encoding, CNN-based audio/video feature extraction, and capsule networks for precise detection of emotions and their causes in conversational data.",
    period: "Jun 2025 — Dec 2025",
    year: "2025",
  },
  {
    title: "Cancer-Related lncRNA Classification",
    stack: ["Python", "XGBoost", "Random Forest", "SciPy"],
    description: "Evaluated cancer-associated lncRNA identification using XGBoost and Random Forest. XGBoost outperformed on all metrics including accuracy, precision, recall, and F1-score.",
    period: "Jul 2023 — Aug 2023",
    year: "2023",
  },
];

export const publications = [
  { title: "An Analysis of Large Language Models: Their Impact and Potential Applications", venue: "Q1 Journal — Impact Factor 3.3", date: "May 2024", link: "https://doi.org/10.1007/s10115-024-02120-8" },
  { title: "Emotion and Cause Detection in Dialogues Using Capsule Networks", venue: "INCOWOCO Conference — IEEE", date: "Feb 2025", link: "https://ieeexplore.ieee.org/document/10863616" },
  { title: "Enhancing Named Entity Recognition with a BERT-DQN Hybrid Model", venue: "ICCCNT Conference — IEEE", date: "Nov 2024", link: "https://ieeexplore.ieee.org/document/10724323" },
  { title: "Deep Learning for Enhanced Detection and Characterization of Pulmonary Nodules", venue: "CONIT Conference — IEEE", date: "Aug 2024", link: "https://ieeexplore.ieee.org/document/10626349" },
  { title: "Comparative Analysis of Defect Prediction in Software: SqueezeNet vs. DenseNet", venue: "ICoACT Conference", date: "2025", link: "https://doi.org/10.1109/ICoACT63339.2025.11004683" },
];

export const certifications = [
  "Advanced Certification in Agentic & Generative AI — IISc Bangalore",
  "AWS Certified Cloud Practitioner — Amazon Web Services",
  "Amazon ML Summer School — Amazon",
  "Python for Data Science — IIT Madras / NPTEL",
];

export const achievements = [
  "2nd place, Flash Hackathon, Tantrotsav 2024 — credit scoring model in Fintech",
  "1st place, DataCon: Science and Analysis Challenge — 12-month LinkedIn Premium award",
  "Volunteered at Adobe outreach events, engaging prospective talent through hands-on stalls",
];

export const education = [
  { degree: "B.Tech. in Computer Science and Engineering (Specialized in AI)", institution: "Amrita School of Engineering (ASE), Chennai", period: "Oct 2021 — Aug 2025", grade: "CGPA: 8.42" },
  { degree: "Advanced Certification in Agentic and Generative AI", institution: "Indian Institute of Science (IISc), Bangalore", period: "Jan 2026 — Jul 2026", grade: "A+" },
  { degree: "AISSCE (Class XII)", institution: "Maharishi International Residential School (MIRS), Kancheepuram", period: "Apr 2020 — Mar 2021", grade: "90%" },
];

// Accent color themes (steel-blue default matching warm aesthetic)
export const themes = [
  { name: "Steel", accent: "#5b87c7", accentSoft: "#73a3de", accentGlow: "#9dc0ea" },
  { name: "Indigo", accent: "#6366f1", accentSoft: "#818cf8", accentGlow: "#a5b4fc" },
  { name: "Teal", accent: "#0d9488", accentSoft: "#14b8a6", accentGlow: "#5eead4" },
  { name: "Amber", accent: "#d97706", accentSoft: "#f59e0b", accentGlow: "#fcd34d" },
];

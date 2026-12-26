export const email = "himanshu.shimpi.02@gmail.com";
export const github = "https://github.com/hrshimpi";
export const linkedin = "https://www.linkedin.com/in/himanshu-shimpi02/";

export type Project = {
  category: string;
  title: string;
  problem: string;
  bullets: string[];
  flow: string[];
  note?: string;
  stack: string[];
  repo: string;
  image?: { src: string; alt: string };
};

// Every claim below was checked against the linked repository.
export const projects: Project[] = [
  {
    category: "Research · AI infrastructure · AWS",
    title: "RL-Based IoT Platform for Smart Grid Control",
    problem: "A research prototype that streams simulated power-grid telemetry every second and returns reinforcement-learning control actions.",
    bullets: [
      "Python edge simulators publish signed sensor readings over MQTT to AWS IoT Core, secured with mutual TLS and HMAC-SHA256.",
      "Lambda verifies signatures, rejects replays, flags faults and voltage jumps, then calls a DQN agent on SageMaker; actions return through IoT Device Shadows.",
      "Enriched records land in S3 and faults raise SNS alerts; IoT, Lambda, networking, storage and monitoring are provisioned with Terraform.",
    ],
    flow: ["Edge simulators", "AWS IoT Core (MQTT/TLS)", "Lambda", "SageMaker (DQN)", "Device Shadows"],
    note: "Storage: S3 · Alerts: SNS · IaC: Terraform",
    stack: ["AWS IoT Core", "MQTT", "Lambda", "SageMaker", "S3", "SNS", "Terraform", "Python"],
    repo: "power-grid-iot-RL-pipeline",
  },
  {
    category: "AI product · Full-stack · RAG",
    title: "Orion: AI Data Analyst",
    problem: "Upload data and documents, ask questions in plain English, and get validated charts with cited sources.",
    bullets: [
      "Infers schema and column statistics first, then computes chart data server-side, retrying when the model proposes invalid columns or types.",
      "Grounds answers in uploaded documents with pgvector similarity search over Gemini embeddings, and cites the documents used.",
      "Async FastAPI backend and React/TypeScript frontend with Postgres, S3 storage and JWT auth; no in-memory server state.",
    ],
    flow: ["React + TypeScript", "FastAPI", "Schema + profiling", "Gemini on Vertex AI + pgvector", "Validated charts"],
    stack: ["React", "TypeScript", "FastAPI", "Python", "Gemini", "Vertex AI", "pgvector", "PostgreSQL", "S3"],
    repo: "Data-Analyzer",
    image: { src: "/images/orion.webp", alt: "Orion data analyst interface" },
  },
  {
    category: "Full-stack · Marketplace",
    title: "Find Me Home: Rental Marketplace",
    problem: "A rental platform where owners list properties and tenants search, review and message them.",
    bullets: [
      "Separate owner and tenant experiences with JWT authentication, guarded routes and per-listing messaging.",
      "Hardened Express API with Zod validation, rate limiting, Helmet, query sanitization and checked file uploads.",
      "Backend integration tests with Jest and Supertest, linted and run in GitHub Actions CI.",
    ],
    flow: ["Angular", "Node / Express API", "MongoDB"],
    stack: ["Angular", "TypeScript", "Node.js", "Express", "MongoDB", "JWT", "Jest", "GitHub Actions"],
    repo: "home-rental-system",
    image: { src: "/images/findmehome.webp", alt: "Find Me Home rental marketplace interface" },
  },
];

export const moreProjects = [
  {
    title: "Docify: Blockchain Document Storage",
    category: "Backend and web",
    problem: "Tamper-proof document verification using IPFS and blockchain records, with Go APIs and deterministic hashing.",
    stack: ["Go", "IPFS", "Blockchain", "JavaScript"],
    image: { src: "/images/docify.webp", alt: "Docify sign in screen" },
  },
  {
    title: "CloudWatcher",
    category: "Cloud cost monitoring",
    problem: "Tracks daily cloud spend per service, flags unexpected cost spikes and sends Slack alerts.",
    stack: ["FastAPI", "PostgreSQL", "React", "TypeScript", "Terraform", "GCP"],
    repo: "CloudWatcher",
  },
  {
    title: "3D-Pose Shoplifting Detection",
    category: "Team course project",
    problem: "Studies whether shoplifting behavior can be detected from human pose sequences, using MotionBERT and a BiGRU temporal model.",
    stack: ["Python", "MotionBERT", "BiGRU", "Computer Vision"],
    repo: "cctv-shoplifting-detection",
  },
];

export const experience = [
  {
    company: "Quantiphi",
    title: "Platform Engineer",
    dates: "Jul 2023 – Jul 2025",
    roles: ["Platform Engineer · Mar 2024 – Jul 2025", "Framework Engineer Intern · Jul 2023 – Feb 2024"],
    bullets: [
      "Automated GCP infrastructure with Terraform and Cloud Build CI/CD (with rollback) for an enterprise mainframe/Teradata-to-BigQuery data migration.",
      "Built data pipelines and orchestration with Airflow/Cloud Composer, Dataflow and BigQuery; hardened workloads with IAM/VPC design, Docker/GKE, and Trivy/Docker Bench image scanning.",
      "Shipped a GenAI RAG chatbot (React/TypeScript + Python, LangChain, AWS Bedrock, OpenSearch embeddings) with PDF/HTML ingestion, Azure AD auth, Jenkins CI/CD and Docker on AWS Fargate.",
    ],
    chips: ["GCP", "AWS", "Terraform", "Kubernetes", "Docker", "Airflow", "BigQuery", "LangChain", "Bedrock", "Python"],
  },
  {
    company: "Neurealm",
    title: "Software Engineer Intern",
    dates: "Dec 2022 – Jun 2023",
    roles: ["Software Engineer Intern"],
    bullets: [
      "Built a full-stack MEAN hiring platform (Angular, Node/Express, MongoDB) used for candidate and job workflows.",
      "Implemented OAuth2/JWT authentication with audit logging; containerized services with Docker.",
    ],
    chips: ["Angular", "Node.js", "Express", "MongoDB", "OAuth2", "JWT", "Docker"],
  },
];

// Status and dates as shown on Credly on 2026-12-26
export const certifications = [
  { name: "Google Cloud Professional Data Engineer", status: "Active", dates: "", url: "https://www.credly.com/badges/02be264e-690e-4c1e-b5fb-c46d556e2772" },
  { name: "Google Cloud Professional Cloud Developer", status: "Active", dates: "", url: "https://www.credly.com/badges/dc87a55d-6757-4cce-866c-cdbbaf0da7d6" },
  { name: "Google Cloud Professional Cloud Architect", status: "Expired", dates: "Aug 2024 – Sep 2026", url: "https://www.credly.com/badges/467603ae-ac25-494a-b45c-f9bce0687d71" },
  { name: "Google Cloud Associate Cloud Engineer", status: "Expired", dates: "Nov 2023 – Nov 2026", url: "https://www.credly.com/badges/a83311d5-6071-4a57-8eb7-8ab495231f7d" },
  { name: "HashiCorp Certified: Terraform Associate (003)", status: "Expired", dates: "", url: "https://www.credly.com/badges/bf95109e-7e07-48dc-a570-62b7bc5e6e8f" },
];

export const skills = [
  ["Production", "GCP, AWS, Terraform, Kubernetes, Docker, Airflow / Cloud Composer, BigQuery, Cloud Build, Jenkins, IAM / VPC, Python, SQL, LangChain, AWS Bedrock, OpenSearch, React, TypeScript"],
  ["Projects & Research", "AWS IoT Core, MQTT, SageMaker, FastAPI, pgvector, Vertex AI / Gemini, Angular, Node.js, Express, PostgreSQL, MongoDB"],
  ["Tools & Practices", "Git, GitHub Actions, Linux, REST APIs, Microservices, CI/CD, Infrastructure as Code, RAG / Vector Search, System Design"],
];

export const education = [
  { degree: "M.S. Computer Science", school: "University of Texas at Arlington", logo: "/images/UTA_logomark.png", dates: "2025 – 2027", detail: "Focus: AI/ML, Cloud & Big Data · GPA 3.78" },
  { degree: "B.Tech Information Technology", school: "MIT Academy of Engineering", logo: "/images/MITAOE.png", dates: "2019 – 2023", detail: "9.14/10" },
];

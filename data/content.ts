export const profile = {
  name: "Shivam Deshwal",
  role: "Senior Backend Engineer",
  location: "Noida, India",
  email: "shivam.deshwal36@gmail.com",
  github: "https://github.com/Deshwal36",
  linkedin: "https://www.linkedin.com/in/shivam-deshwal-ba9a6bb6/",
  resume: "/Shivam_Deshwal_Resume.pdf",
  description:
    "Shivam Deshwal is a Senior Backend Engineer building Java and Spring Boot services, Kafka event workflows, and reliable distributed systems.",
};

export const experience = [
  {
    company: "Walmart Global Tech",
    role: "Senior Software Engineer",
    period: "Dec 2025 – Jul 2026",
    description:
      "Enhanced Java services for warehouse execution, inventory movement and fulfillment. Investigated production incidents, integration issues and deployment failures across distributed services.",
  },
  {
    company: "Publicis Sapient",
    role: "Senior Associate Technology",
    period: "Nov 2023 – Dec 2025",
    description:
      "Built invoicing and credit-note services for a telecom platform modernization. Designed asynchronous scheduling and transaction archival workflows, and optimized database queries.",
  },
  {
    company: "Mtree Software",
    role: "Senior Software Engineer",
    period: "Feb 2022 – Aug 2023",
    description:
      "Built workforce scheduling services, improved customer onboarding through a proxy-user framework, and automated recurring operational work with Rundeck.",
  },
  {
    company: "Tata Consultancy Services",
    role: "Systems Engineer",
    period: "Dec 2018 – Feb 2022",
    description:
      "Developed Java and Spring services for trade processing and settlement, including business validation and enterprise integrations. Supported production incidents and releases.",
  },
];

export const education = {
  qualification: "B.Tech in Computer Science",
  institution: "JSS Academy of Technical Education",
  period: "2014–2018",
  location: "Noida, India",
};

export const expertise = [
  {
    title: "Java and backend engineering",
    tools: ["Java", "Spring Boot", "REST APIs"],
    description:
      "Built Java services for warehouse workflows, financial transactions and trade processing. Used explicit business validation and service boundaries to make responsibilities easier to understand.",
    study: "retail-supply-chain",
  },
  {
    title: "Distributed systems",
    tools: ["Microservices", "Consistency", "Resilience"],
    description:
      "Contributed to service decomposition and communication decisions on telecom modernization. Traced dependencies across REST and Kafka workflows in retail fulfillment.",
    study: "invoicing-and-credit-notes",
  },
  {
    title: "Event-driven architecture",
    tools: ["Kafka", "Asynchronous processing", "Batch jobs"],
    description:
      "Designed archival workflows that could run outside the transaction path, with a separate scheduling and recovery model.",
    study: "event-driven-archival",
  },
  {
    title: "Database engineering",
    tools: ["SQL", "Hash partitioning", "Redis"],
    description:
      "Used access patterns to guide partitioning and query optimization for a transaction workload, and implemented caching where it fit the read path.",
    study: "database-performance",
  },
  {
    title: "Cloud and platform engineering",
    tools: ["Kubernetes", "Docker", "Azure"],
    description:
      "Used Kubernetes and GitHub to build configuration-driven reporting that reconciled deployed versions across environments. Investigated deployment failures alongside platform and QA teams.",
  },
  {
    title: "Production reliability",
    tools: ["Dynatrace", "Metrics", "Tracing"],
    description:
      "Diagnosed production issues using request traces and metrics. Supported release stabilization with engineering, QA and platform teams.",
  },
  {
    title: "Technical ownership and collaboration",
    tools: ["Design decisions", "QA", "Release support"],
    description:
      "Contributed to service decomposition decisions and designed shared backend components. Worked with architects, product owners and QA through verification and production releases.",
  },
  {
    title: "AI-assisted engineering",
    tools: ["Codex", "Claude Code"],
    description:
      "Used AI assistance for code analysis, debugging, implementation planning and test generation in backend engineering work.",
  },
] as const;

export const projects = [
  {
    title: "Algocorn3r",
    description:
      "Algorithm implementations and competitive programming exercises in Java and C++.",
    href: "https://github.com/Deshwal36/Algocorn3r",
  },
  {
    title: "LeetCodeSolutions",
    description:
      "A public collection of Java solutions written while practicing data structures and algorithms.",
    href: "https://github.com/Deshwal36/LeetCodeSolutions",
  },
];

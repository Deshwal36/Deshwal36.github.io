export const professionalChapters = [
  {
    employer: "Walmart Global Tech",
    title: "Retail supply chain",
    contribution:
      "I enhanced Java services for warehouse execution, inventory movement and fulfillment. I traced integration failures across services and helped stabilize releases.",
    outcome:
      "Configuration-driven reporting made deployed versions easier to compare across environments.",
    technologies: ["Java", "Spring Boot", "REST", "Kafka", "Dynatrace"],
    diagram: "warehouse",
    studies: ["retail-supply-chain"],
  },
  {
    employer: "Publicis Sapient",
    title: "Financial transactions",
    contribution:
      "I built invoice and credit-note capabilities for telecom modernization, designed archival and scheduling workflows, and optimized database queries.",
    outcome:
      "The billing workflows supported invoice generation, adjustments and reconciliation during telecom modernization.",
    technologies: ["Java", "Kafka", "SQL", "Batch processing"],
    diagram: "finance",
    studies: [
      "invoicing-and-credit-notes",
      "event-driven-archival",
      "asynchronous-job-scheduling",
      "database-performance",
    ],
  },
  {
    employer: "Mtree Software",
    title: "Workforce management",
    contribution:
      "I built workforce scheduling services and a proxy-user framework for customer onboarding. I automated repeatable operational tasks with Rundeck.",
    outcome:
      "The proxy-user framework shortened customer onboarding and Rundeck automated recurring operational work.",
    technologies: ["Java", "Rundeck"],
    diagram: "workforce",
    studies: ["workforce-management"],
  },
  {
    employer: "Tata Consultancy Services",
    title: "Capital markets",
    contribution:
      "I developed Java and Spring services for trade processing and settlement, including business validation and enterprise integration. I also supported production incidents and releases.",
    outcome:
      "The services supported real-time trade processing and downstream settlement workflows.",
    technologies: ["Java", "Spring", "Enterprise integration"],
    diagram: "settlement",
    studies: [],
  },
] as const;

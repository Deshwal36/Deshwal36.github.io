export const caseStudySections = [
  ["problem", "Business problem"],
  ["challenge", "Technical challenges"],
  ["responsibility", "My responsibilities"],
  ["approach", "Architectural approach"],
  ["tradeoff", "Decisions and trade-offs"],
  ["reliability", "Reliability and scale"],
  ["impact", "Impact"],
  ["lesson", "Lessons learned"],
] as const;

type Section = (typeof caseStudySections)[number][0];

type CaseStudy = {
  slug: string;
  title: string;
  domain: string;
  summary: string;
  sections: Record<Section, string>;
  flow?: readonly string[];
};

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "retail-supply-chain",
    title: "Distributed systems for retail fulfillment",
    domain: "Retail supply chain",
    summary:
      "Backend services for warehouse execution, inventory movement and order fulfillment.",
    sections: {
      problem:
        "Warehouse operations depend on backend services that support inventory movement, order orchestration and outbound fulfillment.",
      challenge:
        "A change in one service can affect downstream integrations. Production symptoms can surface away from the original failure, especially when a workflow crosses API and event boundaries.",
      responsibility:
        "I enhanced Java and Spring Boot services, investigated production incidents and integration failures, and helped stabilize releases.",
      approach:
        "The work spanned distributed services communicating over REST and Kafka. I worked on the service behavior and integrations that supported warehouse and fulfillment workflows.",
      tradeoff:
        "A direct response suits interactions where the caller needs immediate feedback. An event lets downstream work proceed independently and calls for clear ownership of failures and delayed updates.",
      reliability:
        "I used production evidence to investigate root causes and deployment failures. Dynatrace was part of the observability toolset used in this environment.",
      impact:
        "The service enhancements supported warehouse execution, inventory movement and fulfillment. My production work also contributed to release stabilization.",
      lesson:
        "Trace the workflow across service boundaries before changing a single service. The dependency that fails and the place an operator sees the symptom can be different.",
    },
    flow: ["Warehouse activity", "Backend service", "Downstream fulfillment"],
  },
  {
    slug: "invoicing-and-credit-notes",
    title: "Invoicing and credit-note platform",
    domain: "Financial transactions",
    summary:
      "Billing services for invoice generation, credit notes and reconciliation.",
    sections: {
      problem:
        "Telecom billing modernization needed to generate invoices and record later credits while keeping the resulting financial records traceable and reconcilable.",
      challenge:
        "Invoices and adjustments need clear service ownership, traceable records and consistent financial state. Retried or repeated operations add risk where they can affect money.",
      responsibility:
        "I built invoice and credit-note capabilities and contributed to decisions around service decomposition and communication.",
      approach:
        "The platform used Java services and relational data. Invoice and credit-note workflows were implemented as explicit billing capabilities within the wider modernization.",
      tradeoff:
        "Service boundaries can make ownership clearer. They also add coordination where multiple steps affect the same financial outcome. Keep consistency requirements explicit at those boundaries.",
      reliability:
        "Billing reconciliation needs to account for both the invoice and later adjustments. The illustrative recovery example below shows how duplicate processing can affect that check.",
      impact:
        "The billing platform processed more than 100,000 financial transactions per month. My work covered invoice generation, credit-note handling and reconciliation.",
      lesson:
        "Treat reconciliation as part of the billing workflow. Decide how discrepancies will be detected while defining the records each workflow produces.",
    },
  },
  {
    slug: "event-driven-archival",
    title: "Event-driven transaction archival",
    domain: "Event-driven architecture",
    summary:
      "Archival work moved off the transaction processing path using events and background jobs.",
    sections: {
      problem:
        "The telecom transaction platform needed to archive eligible records while continuing to process live transactions.",
      challenge:
        "Once archival moved to the background, completing a transaction and completing its archival became separate milestones. That separation made delayed or repeated work an explicit consistency concern.",
      responsibility:
        "I designed the event-driven archival framework and the separation between transaction and archival workloads.",
      approach:
        "The framework combined Kafka, background scheduling and batch jobs. Events decoupled the transaction path from the work of archiving records.",
      tradeoff:
        "Asynchronous processing lets work proceed independently, while making progress and recovery separate concerns. Archival can tolerate delay where the transaction path cannot.",
      reliability:
        "The asynchronous handoff makes a delayed archive record an expected intermediate state. The recovery example below illustrates how to distinguish a durable result from work that still needs attention.",
      impact:
        "The framework separated archival workloads from transaction processing on a platform that supported more than 150,000 transactions a day. That figure describes the wider platform.",
      lesson:
        "Define what completed archival means and how an operator can tell the difference between waiting, failure and completion.",
    },
    flow: ["Transaction processing", "Event handoff", "Background archival"],
  },
  {
    slug: "asynchronous-job-scheduling",
    title: "Asynchronous job scheduling",
    domain: "Background processing",
    summary:
      "An asynchronous scheduler used batching and parallel execution to shorten archival jobs.",
    sections: {
      problem:
        "Archival jobs needed shorter completion times while staying in the background. A configurable scheduler could change batch size and parallel execution independently of the transaction path.",
      challenge:
        "Batch sizing and parallelism affect elapsed time, database load and how much work is tied to each execution attempt.",
      responsibility:
        "I designed the asynchronous scheduler and worked with Java concurrency primitives for parallel batch processing.",
      approach:
        "The scheduler organized archival work into batches and used parallel processing. The documented implementation used thread pools and CompletableFuture.",
      tradeoff:
        "Parallel execution can shorten elapsed time. Increasing concurrency also increases resource contention, so batch size and worker concurrency need to be considered together.",
      reliability:
        "A scheduled run can finish some batches before another fails. A recovery design needs to distinguish durable completion from work that can still be retried.",
      impact: "The configurable, parallel scheduler shortened archival runs.",
      lesson:
        "Measure job completion time and resource use together. More workers help only while the system has capacity for the added work.",
    },
  },
  {
    slug: "database-performance",
    title: "Database query performance",
    domain: "Database engineering",
    summary:
      "Hash-based partitioning improved query performance on a transaction platform.",
    sections: {
      problem:
        "The modernization work included improving performance for database queries used by the platform.",
      challenge:
        "Partitioning choices affect query access patterns, data distribution and the cost of operations that span partitions.",
      responsibility:
        "I owned database optimization work and implemented hash-based partitioning for the affected workload.",
      approach:
        "Hash-based partitioning distributes records by a key. Its benefit depends on the way application queries access those records.",
      tradeoff:
        "Hash partitioning can distribute key-based work across partitions. Range-based queries or queries without the partition key may still need to touch several partitions.",
      reliability:
        "Validate representative queries and check how data is distributed. Review workloads that cross partitions alongside the queries the change is intended to improve.",
      impact:
        "Hash-based partitioning improved performance for the affected query workload.",
      lesson:
        "Start with measured bottlenecks and let actual access patterns guide the partitioning strategy.",
    },
  },
  {
    slug: "workforce-management",
    title: "Workforce scheduling and automation",
    domain: "Workforce management",
    summary:
      "Scheduling services, customer onboarding and repeatable engineering operations.",
    sections: {
      problem:
        "A workforce management platform needed to support restaurant scheduling and reduce recurring work for the teams operating it.",
      challenge:
        "Scheduling services had to support routine staffing activity while onboarding and operational work remained manageable as adoption grew.",
      responsibility:
        "I built backend scheduling services and a proxy-user framework, and automated recurring operational tasks with Rundeck.",
      approach:
        "The work combined backend scheduling, reusable onboarding behavior and automation for repeatable engineering tasks.",
      tradeoff:
        "Approving and maintaining automation takes effort. Recurring, well-understood tasks offer a better starting point because their inputs and expected results can be defined.",
      reliability:
        "Operational workflows benefit from clear inputs and visible execution results. Scheduling changes and operations automation each need a way to investigate failures.",
      impact:
        "Scheduling services supported more than 1,000 restaurants and processed more than 10,000 weekly scheduling transactions. The onboarding work shortened customer onboarding. Rundeck automation was reported to save more than 40 engineering hours per month.",
      lesson:
        "Measure operational effort alongside product throughput. Recurring manual work can become a scaling constraint as the customer base grows.",
    },
  },
];

export function caseStudyPath(slug: string) {
  return `/work/${slug}/`;
}

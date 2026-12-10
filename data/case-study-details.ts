import type { SystemDiagramKind } from "./system-diagrams";

type CaseStudyDetails = {
  diagram: SystemDiagramKind;
  technologies: readonly string[];
  scope: string;
  evidence?: string;
  overview?: string;
  analysis?: {
    decisions: readonly (readonly [string, string, string])[];
    failure: string;
  };
};

export const studyDetails: Partial<Record<string, CaseStudyDetails>> = {
  "retail-supply-chain": {
    diagram: "warehouse",
    technologies: ["Java", "Spring Boot", "Kafka", "REST", "Dynatrace"],
    scope: "Warehouse execution and fulfillment",
  },
  "invoicing-and-credit-notes": {
    diagram: "finance",
    technologies: ["Java", "Relational data", "REST", "Reconciliation"],
    scope: "Telecom billing modernization",
    overview:
      "I designed and implemented invoice and credit-note capabilities during telecom modernization. The engineering challenge was to make each adjustment traceable while keeping billing records reconcilable across the platform.",
    evidence: "100,000+ monthly platform transactions",
    analysis: {
      decisions: [
        [
          "Invoice and credit-note responsibilities",
          "Make adjustments traceable to the original financial record.",
          "Separate service boundaries can add coordination when one business operation spans multiple records.",
        ],
        [
          "Single billing boundary",
          "A shared transaction boundary can simplify changes that affect both records.",
          "Invoice lifecycle and credit-note adjustments share a release and ownership boundary.",
        ],
        [
          "Record-level reconciliation",
          "Detect disagreement between billing records before treating a run as settled.",
          "Define which record is authoritative and how discrepancies are reviewed.",
        ],
      ],
      failure:
        "An adjustment can arrive twice, or a downstream record can be missing after a retry. One illustrative safeguard is to associate each business operation with a durable identifier and reconcile exceptions against the original invoice.",
    },
  },
  "event-driven-archival": {
    diagram: "archival",
    technologies: ["Java", "Kafka", "Batch processing", "Relational data"],
    scope: "Transaction lifecycle and archival",
    overview:
      "I designed an event-driven framework using Kafka, scheduled processing and batch jobs. It let archival proceed outside the live transaction workload while keeping consistency an explicit concern at the handoff.",
    evidence: "150,000+ daily transactions across the wider platform",
    analysis: {
      decisions: [
        [
          "Inline archival",
          "The request can observe the archival result immediately.",
          "Archive-store latency and availability now affect the transaction path.",
        ],
        [
          "Scheduled scan",
          "The worker can operate independently on a measured cadence.",
          "Polling adds database work and can increase the lag between eligibility and archival.",
        ],
        [
          "Event handoff and background batches",
          "Separate the transaction path and group archive writes.",
          "The handoff, consumer retries and delayed completion each need an observable recovery path.",
        ],
      ],
      failure:
        "An illustrative worker may commit its archive write just before it loses the chance to acknowledge the event. A repeat delivery should find the durable result and complete safely. Separate cleanup can wait for verified archival state.",
    },
  },
  "asynchronous-job-scheduling": {
    diagram: "scheduling",
    technologies: [
      "Java",
      "CompletableFuture",
      "Thread pools",
      "Batch processing",
    ],
    scope: "Configurable archival batches",
    overview:
      "I designed and implemented the scheduler for configurable archival batches and parallel execution. The work shortened background archival runs while keeping execution separate from live transaction processing.",
    analysis: {
      decisions: [
        [
          "Serial batch execution",
          "Simpler ordering and resource accounting.",
          "Long-running batches make overall completion dependent on serial elapsed time.",
        ],
        [
          "Bounded parallel batches",
          "Allow independent batches to overlap.",
          "Worker concurrency and batch size need to stay within database capacity.",
        ],
        [
          "Retry by batch",
          "Restrict repeat work to a smaller unit.",
          "Operators need a visible record of completed and failed work before retrying.",
        ],
      ],
      failure:
        "In a conceptual scheduler, one batch may fail after other batches have committed their work. Track completion for each batch, cap worker concurrency, and retry failed work through an idempotent operation.",
    },
  },
  "database-performance": {
    diagram: "database",
    technologies: ["SQL", "Hash partitioning", "Query tuning"],
    scope: "Transaction workload queries",
  },
  "workforce-management": {
    diagram: "workforce",
    technologies: ["Java", "Workforce scheduling", "Rundeck"],
    scope: "Scheduling, onboarding and operations",
  },
};

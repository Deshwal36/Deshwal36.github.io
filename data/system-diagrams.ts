type Diagram = {
  description: string;
  nodes: readonly (readonly [label: string, x: number, y: number])[];
  paths: readonly (readonly [geometry: string, async?: true])[];
};

export const systemDiagrams = {
  warehouse: {
    description:
      "A warehouse workflow with distinct inventory and order inputs converging on warehouse execution and fulfillment.",
    nodes: [
      ["Inventory", 14, 28],
      ["Order intake", 14, 119],
      ["Warehouse", 157, 74],
      ["Fulfillment", 296, 74],
    ],
    paths: [["M114 49 H132 V95 H157"], ["M114 140 H132 V95"], ["M257 95 H296"]],
  },
  finance: {
    description:
      "A billing request produces financial records. Reconciliation checks the records, while an event handoff allows archival to proceed separately.",
    nodes: [
      ["Billing request", 14, 31],
      ["Financial records", 157, 31],
      ["Reconciliation", 296, 31],
      ["Event handoff", 157, 126],
      ["Archive", 296, 126],
    ],
    paths: [
      ["M114 52 H157"],
      ["M257 52 H296"],
      ["M207 73 V126", true],
      ["M257 147 H296", true],
    ],
  },
  workforce: {
    description:
      "Onboarding and shift scheduling are separate workforce workflows. Recurring operations follow an independent automation lane.",
    nodes: [
      ["Onboarding", 14, 28],
      ["Workforce access", 157, 28],
      ["Shift schedules", 296, 28],
      ["Operations", 14, 123],
      ["Automation", 157, 123],
    ],
    paths: [
      ["M114 49 H157"],
      ["M257 49 H296"],
      ["M114 144 H157", true],
      ["M257 144 H346 V70", true],
    ],
  },
  settlement: {
    description:
      "Trade validation leads to settlement integration and downstream records. Rejected input returns for review.",
    nodes: [
      ["Trade intake", 14, 39],
      ["Validation", 157, 39],
      ["Settlement", 296, 39],
      ["Review", 157, 123],
      ["Records", 296, 123],
    ],
    paths: [
      ["M114 60 H157"],
      ["M257 60 H296"],
      ["M207 81 V123", true],
      ["M346 81 V123"],
    ],
  },
  archival: {
    description:
      "The transaction path commits to the source store. An asynchronous event reaches a worker, which verifies the archive write and records completion before separate cleanup.",
    nodes: [
      ["Transaction API", 14, 26],
      ["Source store", 157, 26],
      ["Cleanup", 296, 26],
      ["Event handoff", 14, 127],
      ["Archive worker", 157, 127],
      ["Archive store", 296, 127],
    ],
    paths: [
      ["M114 47 H157"],
      ["M207 68 V91 H64 V127", true],
      ["M114 148 H157", true],
      ["M257 148 H296", true],
      ["M346 127 V68", true],
    ],
  },
  scheduling: {
    description:
      "A scheduler hands batches to bounded parallel workers, which report completion and failed batch state separately.",
    nodes: [
      ["Scheduler", 14, 74],
      ["Batch queue", 157, 74],
      ["Worker A", 296, 25],
      ["Worker B", 296, 123],
    ],
    paths: [
      ["M114 95 H157"],
      ["M257 95 H276 V46 H296", true],
      ["M276 95 V144 H296", true],
    ],
  },
  database: {
    description:
      "A lookup with the partition key can select one partition. Work without the key may fan out.",
    nodes: [
      ["SQL lookup", 14, 74],
      ["Partition key", 157, 74],
      ["Partition A", 296, 25],
      ["Partition B", 296, 123],
    ],
    paths: [
      ["M114 95 H157"],
      ["M257 95 H276 V46 H296"],
      ["M276 95 V144 H296", true],
    ],
  },
} as const satisfies Record<string, Diagram>;

export type SystemDiagramKind = keyof typeof systemDiagrams;

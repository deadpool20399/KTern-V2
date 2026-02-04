import { entityTypeRegistry, getEntityColors } from './schema';

// =============================================================================
// PROJECT CONFIGURATION
// =============================================================================
export const projectInfo = {
  name: "S/4HANA Migration - Global Manufacturing Inc.",
  duration: "18 months",
  currentMonth: 6,
  teamSize: 25,
  modules: ["Finance (FI)", "Procurement (MM)", "Sales (SD)"],
  completionPercent: 33,
  startDate: "2024-01-15",
  targetDate: "2025-07-15",
};

// =============================================================================
// ENTITY INSTANCES - All entities stored in a unified structure
// =============================================================================
// Each entity has: id, type (from registry), module, status, attributes (dynamic based on type)
// =============================================================================

export const entities = [
  // -------------------------------------------------------------------------
  // INTERVIEWS
  // -------------------------------------------------------------------------
  {
    id: "INT-001",
    type: "interview",
    module: "FI",
    createdAt: "2024-01-20",
    updatedAt: "2024-01-20",
    attributes: {
      title: "CFO Interview",
      interviewee: "John Smith",
      role: "Chief Financial Officer",
      date: "2024-01-20",
      duration: 90,
      summary: "Discussed financial reporting requirements, multi-currency challenges, and real-time visibility needs.",
      keyInsights: ["multi-currency", "real-time reporting", "consolidation"],
    },
  },
  {
    id: "INT-002",
    type: "interview",
    module: "FI",
    createdAt: "2024-01-22",
    updatedAt: "2024-01-22",
    attributes: {
      title: "AP Manager Interview",
      interviewee: "Maria Garcia",
      role: "Accounts Payable Manager",
      date: "2024-01-22",
      duration: 60,
      summary: "Focused on invoice processing, 3-way matching, and vendor management pain points.",
      keyInsights: ["invoice automation", "3-way match", "vendor portal"],
    },
  },
  {
    id: "INT-003",
    type: "interview",
    module: "MM",
    createdAt: "2024-01-25",
    updatedAt: "2024-01-25",
    attributes: {
      title: "Procurement Head Interview",
      interviewee: "Robert Chen",
      role: "Head of Procurement",
      date: "2024-01-25",
      duration: 75,
      summary: "Discussed vendor onboarding, purchase requisition workflows, and approval processes.",
      keyInsights: ["vendor onboarding", "PR workflow", "approval matrix"],
    },
  },
  {
    id: "INT-004",
    type: "interview",
    module: "SD",
    createdAt: "2024-02-01",
    updatedAt: "2024-02-01",
    attributes: {
      title: "Sales Director Interview",
      interviewee: "Jennifer Lee",
      role: "Sales Director",
      date: "2024-02-01",
      duration: 90,
      summary: "We need flexibility in pricing. Current system requires manual overrides for every special case, which slows down our sales cycle significantly.",
      keyInsights: ["dynamic pricing", "pricing flexibility", "sales cycle"],
    },
  },
  {
    id: "INT-005",
    type: "interview",
    module: "ALL",
    createdAt: "2024-02-05",
    updatedAt: "2024-02-05",
    attributes: {
      title: "IT Director Interview",
      interviewee: "David Kim",
      role: "IT Director",
      date: "2024-02-05",
      duration: 120,
      summary: "Discussed integration architecture, system landscape, and technical constraints.",
      keyInsights: ["integration", "API strategy", "data migration"],
    },
  },
  {
    id: "INT-006",
    type: "interview",
    module: "FI",
    createdAt: "2024-05-28",
    updatedAt: "2024-05-28",
    attributes: {
      title: "Controller Interview",
      interviewee: "Susan Park",
      role: "Controller",
      date: "2024-05-28",
      duration: 60,
      summary: "Deep dive into month-end close process and intercompany transactions.",
      keyInsights: ["month-end close", "intercompany", "reconciliation"],
    },
  },
  {
    id: "INT-007",
    type: "interview",
    module: "MM",
    createdAt: "2024-05-30",
    updatedAt: "2024-05-30",
    attributes: {
      title: "Warehouse Manager Interview",
      interviewee: "Mike Johnson",
      role: "Warehouse Manager",
      date: "2024-05-30",
      duration: 60,
      summary: "Discussed inventory management, goods receipt processes, and quality inspection.",
      keyInsights: ["inventory", "goods receipt", "quality"],
    },
  },
  {
    id: "INT-008",
    type: "interview",
    module: "SD",
    createdAt: "2024-06-01",
    updatedAt: "2024-06-01",
    attributes: {
      title: "Order Processing Lead Interview",
      interviewee: "Lisa Wang",
      role: "Order Processing Lead",
      date: "2024-06-01",
      duration: 75,
      summary: "Detailed walkthrough of order-to-cash process and pain points.",
      keyInsights: ["order management", "ATP check", "delivery"],
    },
  },

  // -------------------------------------------------------------------------
  // GAPS
  // -------------------------------------------------------------------------
  {
    id: "GAP-001",
    type: "gap",
    module: "FI",
    status: "addressed",
    createdAt: "2024-02-15",
    updatedAt: "2024-03-10",
    attributes: {
      title: "Multi-currency consolidation gap",
      description: "Current system cannot handle real-time currency conversion for consolidation reporting. Manual adjustments required at month-end.",
      category: "functional",
      impact: "high",
      effort: "high",
    },
  },
  {
    id: "GAP-002",
    type: "gap",
    module: "FI",
    status: "addressed",
    createdAt: "2024-02-15",
    updatedAt: "2024-03-12",
    attributes: {
      title: "Real-time reporting gap",
      description: "Finance team lacks real-time visibility into P&L. Current reports are batch-generated overnight.",
      category: "functional",
      impact: "high",
      effort: "medium",
    },
  },
  {
    id: "GAP-003",
    type: "gap",
    module: "MM",
    status: "addressed",
    createdAt: "2024-02-18",
    updatedAt: "2024-03-15",
    attributes: {
      title: "Vendor onboarding automation gap",
      description: "Vendor onboarding is manual, taking 2-3 weeks. No self-service portal for vendors.",
      category: "process",
      impact: "medium",
      effort: "medium",
    },
  },
  {
    id: "GAP-004",
    type: "gap",
    module: "MM",
    status: "addressed",
    createdAt: "2024-02-18",
    updatedAt: "2024-03-15",
    attributes: {
      title: "Purchase requisition workflow gap",
      description: "PR approval workflow is rigid. Cannot handle dynamic approval routing based on cost center and amount.",
      category: "process",
      impact: "medium",
      effort: "medium",
    },
  },
  {
    id: "GAP-005",
    type: "gap",
    module: "SD",
    status: "addressed",
    createdAt: "2024-02-20",
    updatedAt: "2024-03-10",
    attributes: {
      title: "Pricing matrix complexity gap",
      description: "Current ECC pricing procedures cannot handle the required pricing logic complexity without extensive customization.",
      category: "functional",
      impact: "high",
      effort: "high",
    },
  },
  {
    id: "GAP-006",
    type: "gap",
    module: "SD",
    status: "analyzed",
    createdAt: "2024-02-20",
    updatedAt: "2024-03-18",
    attributes: {
      title: "Order promising logic gap",
      description: "ATP check doesn't consider production capacity and component availability in real-time.",
      category: "functional",
      impact: "high",
      effort: "high",
    },
  },
  {
    id: "GAP-007",
    type: "gap",
    module: "ALL",
    status: "analyzed",
    createdAt: "2024-02-22",
    updatedAt: "2024-03-20",
    attributes: {
      title: "Integration latency gap",
      description: "Current batch integrations cause 24-hour data lag. Business needs near real-time sync.",
      category: "technical",
      impact: "high",
      effort: "high",
    },
  },
  {
    id: "GAP-008",
    type: "gap",
    module: "FI",
    status: "identified",
    createdAt: "2024-05-28",
    updatedAt: "2024-05-28",
    attributes: {
      title: "Month-end close automation gap",
      description: "Month-end close takes 10 days due to manual reconciliation steps.",
      category: "process",
      impact: "medium",
      effort: "medium",
    },
  },

  // -------------------------------------------------------------------------
  // REQUIREMENTS
  // -------------------------------------------------------------------------
  {
    id: "REQ-038",
    type: "requirement",
    module: "FI",
    status: "approved",
    createdAt: "2024-03-10",
    updatedAt: "2024-03-25",
    attributes: {
      title: "Multi-currency GL posting",
      description: "The system shall support automatic currency conversion during GL posting using configurable exchange rate types.",
      type: "functional",
      priority: "high",
      owner: "Jennifer Lee",
      acceptanceCriteria: [
        { text: "Support for 50+ currencies", completed: true },
        { text: "Daily exchange rate updates from ECB", completed: true },
        { text: "Audit trail for rate changes", completed: true },
      ],
    },
  },
  {
    id: "REQ-039",
    type: "requirement",
    module: "FI",
    status: "in-review",
    createdAt: "2024-03-12",
    updatedAt: "2024-06-20",
    attributes: {
      title: "Real-time P&L dashboard",
      description: "The system shall provide a real-time P&L dashboard with drill-down capability by cost center, profit center, and legal entity.",
      type: "functional",
      priority: "high",
      owner: "Susan Park",
      acceptanceCriteria: [
        { text: "Real-time data refresh (< 5 min lag)", completed: false },
        { text: "Drill-down to transaction level", completed: false },
        { text: "Export to Excel functionality", completed: false },
      ],
    },
  },
  {
    id: "REQ-040",
    type: "requirement",
    module: "MM",
    status: "approved",
    createdAt: "2024-03-15",
    updatedAt: "2024-04-01",
    attributes: {
      title: "Vendor portal integration",
      description: "The system shall provide a self-service vendor portal for onboarding, document submission, and PO acknowledgment.",
      type: "functional",
      priority: "high",
      owner: "Robert Chen",
      acceptanceCriteria: [
        { text: "Vendor self-registration", completed: true },
        { text: "Document upload and verification", completed: true },
        { text: "PO visibility and acknowledgment", completed: false },
      ],
    },
  },
  {
    id: "REQ-041",
    type: "requirement",
    module: "MM",
    status: "in-development",
    createdAt: "2024-03-15",
    updatedAt: "2024-06-15",
    attributes: {
      title: "3-way match automation",
      description: "The system shall automatically perform 3-way matching between PO, goods receipt, and invoice with configurable tolerances.",
      type: "functional",
      priority: "high",
      owner: "Maria Garcia",
      acceptanceCriteria: [
        { text: "Automatic matching for 90% of invoices", completed: true },
        { text: "Configurable tolerance by vendor/material", completed: false },
        { text: "Exception workflow for mismatches", completed: false },
      ],
    },
  },
  {
    id: "REQ-042",
    type: "requirement",
    module: "SD",
    status: "in-development",
    createdAt: "2024-03-15",
    updatedAt: "2024-06-28",
    attributes: {
      title: "Dynamic pricing engine",
      description: "The system shall provide a dynamic pricing engine that calculates product prices based on multiple factors including customer tier, volume discounts, seasonal adjustments, and promotional rules.",
      type: "functional",
      priority: "critical",
      owner: "Sarah Chen",
      acceptanceCriteria: [
        { text: "Price calculation completes within 2 seconds", completed: true },
        { text: "Volume discount tiers configurable without code", completed: true },
        { text: "Pricing simulation available during quote creation", completed: false },
        { text: "Approval workflow triggers for margins below 15%", completed: false },
        { text: "Complete audit trail of price modifications", completed: true },
      ],
    },
  },
  {
    id: "REQ-043",
    type: "requirement",
    module: "SD",
    status: "approved",
    createdAt: "2024-03-18",
    updatedAt: "2024-06-28",
    attributes: {
      title: "ATP check enhancement",
      description: "The system shall perform real-time ATP checks considering inventory, production schedule, and component availability.",
      type: "functional",
      priority: "high",
      owner: "Lisa Wang",
      acceptanceCriteria: [
        { text: "Check completes in < 1 second", completed: false },
        { text: "Consider safety stock by plant", completed: false },
        { text: "Alternative plant suggestion", completed: false },
      ],
    },
  },
  {
    id: "REQ-044",
    type: "requirement",
    module: "FI",
    status: "draft",
    createdAt: "2024-05-30",
    updatedAt: "2024-06-01",
    attributes: {
      title: "Intercompany elimination",
      description: "The system shall automatically identify and eliminate intercompany transactions during consolidation.",
      type: "functional",
      priority: "medium",
      owner: "Susan Park",
      acceptanceCriteria: [
        { text: "Auto-identification of IC transactions", completed: false },
        { text: "Elimination entries generated automatically", completed: false },
      ],
    },
  },
  {
    id: "REQ-045",
    type: "requirement",
    module: "MM",
    status: "approved",
    createdAt: "2024-03-18",
    updatedAt: "2024-04-05",
    attributes: {
      title: "Purchase order workflow",
      description: "The system shall support dynamic PO approval workflow based on amount, cost center, and material group.",
      type: "functional",
      priority: "medium",
      owner: "Robert Chen",
      acceptanceCriteria: [
        { text: "Dynamic routing based on rules", completed: true },
        { text: "Email notifications at each step", completed: true },
        { text: "Mobile approval capability", completed: false },
      ],
    },
  },

  // -------------------------------------------------------------------------
  // CODE ARTIFACTS
  // -------------------------------------------------------------------------
  {
    id: "CODE-001",
    type: "code",
    module: "FI",
    status: "deployed",
    createdAt: "2024-04-15",
    updatedAt: "2024-05-20",
    attributes: {
      title: "Currency Conversion Module",
      technicalName: "ZCURRENCY_CONVERT",
      language: "ABAP",
      type: "function",
      linesOfCode: 850,
      repository: "https://github.com/company/sap-fi-custom/zcurrency",
    },
  },
  {
    id: "CODE-002",
    type: "code",
    module: "MM",
    status: "testing",
    createdAt: "2024-04-20",
    updatedAt: "2024-06-10",
    attributes: {
      title: "Vendor Portal Integration",
      technicalName: "ZMM_VENDOR_PORTAL",
      language: "ABAP",
      type: "interface",
      linesOfCode: 1200,
      repository: "https://github.com/company/sap-mm-custom/vendor-portal",
    },
  },
  {
    id: "CODE-003",
    type: "code",
    module: "SD",
    status: "in-development",
    createdAt: "2024-05-01",
    updatedAt: "2024-06-28",
    attributes: {
      title: "Dynamic Pricing Engine",
      technicalName: "ZSD_PRICING_ENGINE",
      language: "ABAP",
      type: "class",
      linesOfCode: 1250,
      repository: "https://github.com/company/sap-sd-custom/pricing",
    },
  },
  {
    id: "CODE-004",
    type: "code",
    module: "FI",
    status: "in-development",
    createdAt: "2024-05-10",
    updatedAt: "2024-06-25",
    attributes: {
      title: "Real-time Reporting Framework",
      technicalName: "ZFI_REALTIME_REPORT",
      language: "ABAP",
      type: "report",
      linesOfCode: 920,
      repository: "https://github.com/company/sap-fi-custom/realtime-report",
    },
  },
  {
    id: "CODE-005",
    type: "code",
    module: "MM",
    status: "code-review",
    createdAt: "2024-05-15",
    updatedAt: "2024-06-20",
    attributes: {
      title: "3-Way Match Automation",
      technicalName: "ZMM_3WAY_MATCH",
      language: "ABAP",
      type: "function",
      linesOfCode: 780,
      repository: "https://github.com/company/sap-mm-custom/3way-match",
    },
  },

  // -------------------------------------------------------------------------
  // TESTS
  // -------------------------------------------------------------------------
  {
    id: "TEST-001",
    type: "test",
    module: "FI",
    status: "passed",
    createdAt: "2024-05-25",
    updatedAt: "2024-06-01",
    attributes: {
      title: "Currency conversion unit tests",
      type: "unit",
      scenarios: 35,
      automationStatus: "automated",
    },
  },
  {
    id: "TEST-002",
    type: "test",
    module: "MM",
    status: "in-progress",
    createdAt: "2024-06-10",
    updatedAt: "2024-06-20",
    attributes: {
      title: "Vendor portal integration tests",
      type: "integration",
      scenarios: 28,
      automationStatus: "partial",
    },
  },
  {
    id: "TEST-003",
    type: "test",
    module: "SD",
    status: "draft",
    createdAt: "2024-06-15",
    updatedAt: "2024-06-25",
    attributes: {
      title: "Pricing engine UAT",
      type: "uat",
      scenarios: 24,
      automationStatus: "manual",
    },
  },
  {
    id: "TEST-004",
    type: "test",
    module: "MM",
    status: "passed",
    createdAt: "2024-06-18",
    updatedAt: "2024-06-22",
    attributes: {
      title: "3-way match regression tests",
      type: "regression",
      scenarios: 42,
      automationStatus: "automated",
    },
  },
  {
    id: "TEST-005",
    type: "test",
    module: "FI",
    status: "in-progress",
    createdAt: "2024-06-20",
    updatedAt: "2024-06-28",
    attributes: {
      title: "Real-time reporting load tests",
      type: "performance",
      scenarios: 15,
      automationStatus: "automated",
    },
  },

  // -------------------------------------------------------------------------
  // TRAINING
  // -------------------------------------------------------------------------
  {
    id: "TRAIN-001",
    type: "training",
    module: "FI",
    status: "in-review",
    createdAt: "2024-06-01",
    updatedAt: "2024-06-25",
    attributes: {
      title: "FI End User Training",
      type: "document",
      audience: ["FI end users", "accountants", "controllers"],
      pages: 45,
      language: "English",
    },
  },
  {
    id: "TRAIN-002",
    type: "training",
    module: "MM",
    status: "draft",
    createdAt: "2024-06-10",
    updatedAt: "2024-06-20",
    attributes: {
      title: "MM Process Guide",
      type: "document",
      audience: ["buyers", "procurement specialists"],
      pages: 62,
      language: "English",
    },
  },
  {
    id: "TRAIN-003",
    type: "training",
    module: "SD",
    status: "draft",
    createdAt: "2024-06-15",
    updatedAt: "2024-06-28",
    attributes: {
      title: "SD Configuration Manual",
      type: "document",
      audience: ["SD consultants", "pricing admins"],
      pages: 28,
      language: "English",
    },
  },

  // -------------------------------------------------------------------------
  // RISKS (New entity type!)
  // -------------------------------------------------------------------------
  {
    id: "RISK-001",
    type: "risk",
    module: "ALL",
    status: "mitigating",
    createdAt: "2024-02-20",
    updatedAt: "2024-06-15",
    attributes: {
      title: "Integration complexity risk",
      description: "The number of integrations (15+) may cause delays in testing phase.",
      category: "technical",
      probability: "high",
      impact: "high",
      mitigation: "Early integration testing starting in Sprint 8. Dedicated integration team assigned.",
      owner: "David Kim",
      dueDate: "2024-08-01",
    },
  },
  {
    id: "RISK-002",
    type: "risk",
    module: "SD",
    status: "monitoring",
    createdAt: "2024-03-15",
    updatedAt: "2024-06-20",
    attributes: {
      title: "Pricing engine performance risk",
      description: "Complex pricing rules may cause performance issues during peak order volume.",
      category: "technical",
      probability: "medium",
      impact: "high",
      mitigation: "Performance testing with production-like data volumes. Caching strategy implemented.",
      owner: "Michael Torres",
      dueDate: "2024-07-15",
    },
  },
  {
    id: "RISK-003",
    type: "risk",
    module: "ALL",
    status: "identified",
    createdAt: "2024-06-01",
    updatedAt: "2024-06-01",
    attributes: {
      title: "Key resource availability",
      description: "Two senior ABAP developers may be reassigned to another project in Q4.",
      category: "resource",
      probability: "medium",
      impact: "critical",
      mitigation: "Knowledge transfer sessions scheduled. Backup resources identified.",
      owner: "Sarah Chen",
      dueDate: "2024-09-01",
    },
  },

  // -------------------------------------------------------------------------
  // ISSUES (New entity type!)
  // -------------------------------------------------------------------------
  {
    id: "ISSUE-001",
    type: "issue",
    module: "MM",
    status: "in-progress",
    createdAt: "2024-06-10",
    updatedAt: "2024-06-25",
    attributes: {
      title: "Vendor portal authentication issue",
      description: "SSO integration with vendor portal failing intermittently.",
      severity: "major",
      category: "technical",
      owner: "David Kim",
      dueDate: "2024-07-05",
      resolution: null,
    },
  },
  {
    id: "ISSUE-002",
    type: "issue",
    module: "FI",
    status: "resolved",
    createdAt: "2024-05-20",
    updatedAt: "2024-06-10",
    attributes: {
      title: "Exchange rate feed delay",
      description: "ECB exchange rate feed sometimes delayed by 2 hours.",
      severity: "minor",
      category: "vendor",
      owner: "Jennifer Lee",
      dueDate: "2024-06-01",
      resolution: "Implemented fallback to secondary rate provider (Reuters).",
    },
  },

  // -------------------------------------------------------------------------
  // DECISIONS (New entity type!)
  // -------------------------------------------------------------------------
  {
    id: "DEC-001",
    type: "decision",
    module: "SD",
    status: "approved",
    createdAt: "2024-04-01",
    updatedAt: "2024-04-05",
    attributes: {
      title: "Build custom pricing engine",
      context: "Need to support complex pricing rules with volume discounts, customer tiers, and promotional pricing.",
      options: "1. Use standard SAP pricing procedures with heavy customization\n2. Build custom pricing engine\n3. Integrate third-party pricing solution (Vendavo)",
      decision: "Build custom pricing engine using ABAP OO with CDS views",
      rationale: "Standard SAP would require 80+ condition types. Third-party too expensive ($500K/year). Custom solution gives full control and better performance.",
      decidedBy: "Sarah Chen",
      decisionDate: "2024-04-01",
      reviewDate: "2024-10-01",
    },
  },
  {
    id: "DEC-002",
    type: "decision",
    module: "ALL",
    status: "approved",
    createdAt: "2024-02-15",
    updatedAt: "2024-02-20",
    attributes: {
      title: "Module scope finalization",
      context: "Need to define which SAP modules are in scope for Phase 1 of the migration.",
      options: "1. Full scope (FI, CO, MM, SD, PP, QM, PM)\n2. Core scope (FI, MM, SD only)\n3. Finance first (FI, CO only)",
      decision: "Core scope: FI, MM, SD for Phase 1. PP, QM, PM in Phase 2.",
      rationale: "Core scope balances business value with manageable risk. PP/QM/PM can follow in Phase 2 after stabilization.",
      decidedBy: "Steering Committee",
      decisionDate: "2024-02-15",
      reviewDate: null,
    },
  },

  // -------------------------------------------------------------------------
  // MILESTONES (New entity type!)
  // -------------------------------------------------------------------------
  {
    id: "MS-001",
    type: "milestone",
    module: "ALL",
    status: "achieved",
    createdAt: "2024-01-15",
    updatedAt: "2024-01-15",
    attributes: {
      title: "Project Kickoff",
      description: "Official project start with stakeholder alignment",
      plannedDate: "2024-01-15",
      actualDate: "2024-01-15",
      owner: "Sarah Chen",
      criteria: [
        { text: "Kickoff presentation delivered", completed: true },
        { text: "Project charter signed", completed: true },
        { text: "Team onboarded", completed: true },
      ],
    },
  },
  {
    id: "MS-002",
    type: "milestone",
    module: "ALL",
    status: "achieved",
    createdAt: "2024-03-15",
    updatedAt: "2024-03-15",
    attributes: {
      title: "Gap Analysis Complete",
      description: "All gaps identified and documented",
      plannedDate: "2024-03-15",
      actualDate: "2024-03-15",
      owner: "Lisa Wang",
      criteria: [
        { text: "All interviews completed", completed: true },
        { text: "Gaps documented in system", completed: true },
        { text: "Gap review meeting held", completed: true },
      ],
    },
  },
  {
    id: "MS-003",
    type: "milestone",
    module: "ALL",
    status: "planned",
    createdAt: "2024-06-01",
    updatedAt: "2024-06-01",
    attributes: {
      title: "Sprint 6 Demo",
      description: "Pricing engine demo to business stakeholders",
      plannedDate: "2024-06-30",
      actualDate: null,
      owner: "Michael Torres",
      criteria: [
        { text: "Pricing engine functional", completed: true },
        { text: "Demo environment ready", completed: true },
        { text: "Demo script prepared", completed: false },
      ],
    },
  },
];

// =============================================================================
// RELATIONSHIPS - Connections between entities
// =============================================================================
export const relationships = [
  // Interview → Gap (identifies)
  { id: "rel-001", from: "INT-001", to: "GAP-001", type: "identifies" },
  { id: "rel-002", from: "INT-001", to: "GAP-002", type: "identifies" },
  { id: "rel-003", from: "INT-002", to: "GAP-008", type: "identifies" },
  { id: "rel-004", from: "INT-003", to: "GAP-003", type: "identifies" },
  { id: "rel-005", from: "INT-003", to: "GAP-004", type: "identifies" },
  { id: "rel-006", from: "INT-004", to: "GAP-005", type: "identifies" },
  { id: "rel-007", from: "INT-004", to: "GAP-006", type: "identifies" },
  { id: "rel-008", from: "INT-005", to: "GAP-007", type: "identifies" },

  // Gap → Requirement (addresses)
  { id: "rel-009", from: "GAP-001", to: "REQ-038", type: "addresses" },
  { id: "rel-010", from: "GAP-002", to: "REQ-039", type: "addresses" },
  { id: "rel-011", from: "GAP-003", to: "REQ-040", type: "addresses" },
  { id: "rel-012", from: "GAP-004", to: "REQ-041", type: "addresses" },
  { id: "rel-013", from: "GAP-005", to: "REQ-042", type: "addresses" },
  { id: "rel-014", from: "GAP-006", to: "REQ-043", type: "addresses" },
  { id: "rel-015", from: "GAP-008", to: "REQ-044", type: "addresses" },
  { id: "rel-016", from: "GAP-004", to: "REQ-045", type: "addresses" },

  // Requirement → Code (implements)
  { id: "rel-017", from: "REQ-038", to: "CODE-001", type: "implements" },
  { id: "rel-018", from: "REQ-040", to: "CODE-002", type: "implements" },
  { id: "rel-019", from: "REQ-042", to: "CODE-003", type: "implements" },
  { id: "rel-020", from: "REQ-039", to: "CODE-004", type: "implements" },
  { id: "rel-021", from: "REQ-041", to: "CODE-005", type: "implements" },

  // Code → Test (tests)
  { id: "rel-022", from: "CODE-001", to: "TEST-001", type: "tests" },
  { id: "rel-023", from: "CODE-002", to: "TEST-002", type: "tests" },
  { id: "rel-024", from: "CODE-003", to: "TEST-003", type: "tests" },
  { id: "rel-025", from: "CODE-005", to: "TEST-004", type: "tests" },
  { id: "rel-026", from: "CODE-004", to: "TEST-005", type: "tests" },

  // Requirement → Training (documents)
  { id: "rel-027", from: "REQ-038", to: "TRAIN-001", type: "documents" },
  { id: "rel-028", from: "REQ-040", to: "TRAIN-002", type: "documents" },
  { id: "rel-029", from: "REQ-042", to: "TRAIN-003", type: "documents" },

  // Risk connections
  { id: "rel-030", from: "RISK-001", to: "REQ-040", type: "relatedTo" },
  { id: "rel-031", from: "RISK-002", to: "REQ-042", type: "relatedTo" },
  { id: "rel-032", from: "RISK-002", to: "CODE-003", type: "relatedTo" },

  // Issue connections
  { id: "rel-033", from: "ISSUE-001", to: "CODE-002", type: "relatedTo" },
  { id: "rel-034", from: "ISSUE-002", to: "CODE-001", type: "relatedTo" },

  // Decision connections
  { id: "rel-035", from: "DEC-001", to: "REQ-042", type: "relatedTo" },
  { id: "rel-036", from: "DEC-001", to: "GAP-005", type: "relatedTo" },
];

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get entity by ID
 */
export const getEntityById = (id) => entities.find(e => e.id === id);

/**
 * Get entities by type
 */
export const getEntitiesByType = (type) => entities.filter(e => e.type === type);

/**
 * Get entity count by type
 */
export const getEntityCountByType = () => {
  const counts = {};
  entities.forEach(e => {
    counts[e.type] = (counts[e.type] || 0) + 1;
  });
  return counts;
};

/**
 * Get related entities
 */
export const getRelatedEntities = (entityId) => {
  const related = [];
  relationships.forEach(rel => {
    if (rel.from === entityId) {
      const target = getEntityById(rel.to);
      if (target) related.push({ ...target, relationship: rel.type, direction: 'outgoing' });
    }
    if (rel.to === entityId) {
      const source = getEntityById(rel.from);
      if (source) related.push({ ...source, relationship: rel.type, direction: 'incoming' });
    }
  });
  return related;
};

// =============================================================================
// COMPUTED DATA (for backward compatibility with existing components)
// =============================================================================

// Statistics
export const stats = getEntityCountByType();

// Node colors (from schema)
export const nodeColors = getEntityColors();

// Graph nodes (for vis.js) - now generated from entities
export const graphNodes = entities.map(e => ({
  id: e.id,
  label: e.attributes.title || e.attributes.technicalName || e.id,
  type: e.type,
  module: e.module,
  status: e.status,
}));

// Graph edges (for vis.js) - now from relationships
export const graphEdges = relationships.map(r => ({
  from: r.from,
  to: r.to,
  label: r.type,
}));

// =============================================================================
// LEGACY DATA STRUCTURES (for backward compatibility)
// =============================================================================

export const projectHealth = {
  schedule: { value: 85, status: "on-track", label: "Schedule" },
  budget: { value: 92, status: "on-track", label: "Budget" },
  scope: { value: 78, status: "at-risk", label: "Scope" },
  quality: { value: 88, status: "on-track", label: "Quality" },
};

export const activityFeed = [
  {
    id: 1,
    type: "human",
    user: "Sarah Chen",
    avatar: "SC",
    action: "approved requirement",
    target: "REQ-043",
    targetLabel: "ATP check enhancement",
    timestamp: "2 hours ago",
    module: "SD",
  },
  {
    id: 2,
    type: "ai",
    agent: "Requirements Agent",
    action: "identified connection",
    details: "Linked GAP-005 to existing requirement REQ-042",
    timestamp: "3 hours ago",
    module: "SD",
  },
  {
    id: 3,
    type: "human",
    user: "Michael Torres",
    avatar: "MT",
    action: "uploaded interview",
    target: "INT-008",
    targetLabel: "Order Processing Lead Interview",
    timestamp: "5 hours ago",
    module: "SD",
  },
  {
    id: 4,
    type: "ai",
    agent: "Testing Agent",
    action: "generated test cases",
    details: "Created 12 test scenarios for ZSD_PRICING_ENGINE",
    timestamp: "6 hours ago",
    module: "SD",
  },
  {
    id: 5,
    type: "human",
    user: "Lisa Wang",
    avatar: "LW",
    action: "completed code review",
    target: "CODE-005",
    targetLabel: "ZMM_3WAY_MATCH",
    timestamp: "Yesterday",
    module: "MM",
  },
  {
    id: 6,
    type: "ai",
    agent: "Discovery Agent",
    action: "detected risk",
    details: "Integration latency may impact real-time reporting SLA",
    timestamp: "Yesterday",
    module: "ALL",
  },
];

export const aiInsights = [
  {
    id: 1,
    type: "risk",
    title: "Scope Creep Alert",
    description: "3 new requirements added this week without timeline adjustment. Consider scope review meeting.",
    severity: "high",
    actionable: true,
  },
  {
    id: 2,
    type: "optimization",
    title: "Testing Efficiency",
    description: "15 test cases overlap between FI and MM modules. Consolidation could save 2 days of testing.",
    severity: "medium",
    actionable: true,
  },
  {
    id: 3,
    type: "connection",
    title: "Missing Link Detected",
    description: "REQ-044 has no associated code artifact. Development may need to start soon to meet timeline.",
    severity: "medium",
    actionable: true,
  },
];

export const quickActions = [
  { id: 1, label: "Upload Interview", icon: "upload", color: "accent" },
  { id: 2, label: "Create Requirement", icon: "plus", color: "primary" },
  { id: 3, label: "Run Gap Analysis", icon: "search", color: "warning" },
  { id: 4, label: "Generate Report", icon: "file-text", color: "success" },
];

export const agents = [
  {
    id: "discovery",
    name: "Discovery Agent",
    role: "Interview Analysis & Gap Detection",
    status: "active",
    avatar: "DA",
    color: "#00B4F0",
    currentTask: "Analyzing INT-008 for implicit requirements",
    metrics: { processed: 15, gapsFound: 47, accuracy: 94 },
    recentSuggestions: [
      "Found 3 implicit requirements in Order Processing Lead interview",
      "Detected terminology inconsistency between FI and MM gap descriptions",
    ],
    pendingQuestions: [
      "Should I classify 'system performance' concerns as technical or functional gaps?",
    ],
  },
  {
    id: "requirements",
    name: "Requirements Agent",
    role: "Requirement Generation & Linking",
    status: "active",
    avatar: "RA",
    color: "#0070F2",
    currentTask: "Generating acceptance criteria for REQ-044",
    metrics: { generated: 123, linked: 89, coverage: 87 },
    recentSuggestions: [
      "REQ-042 and REQ-043 have overlapping scope - consider merging",
      "Missing non-functional requirements for pricing engine performance",
    ],
    pendingQuestions: [
      "REQ-045 references legacy system - should we create migration requirement?",
    ],
  },
  {
    id: "development",
    name: "Development Agent",
    role: "Code Generation & Technical Design",
    status: "idle",
    avatar: "DEV",
    color: "#8B5CF6",
    currentTask: "Waiting for approved requirements",
    metrics: { codeGenerated: 28, linesOfCode: 4520, techDebt: 12 },
    recentSuggestions: [
      "ZCURRENCY_CONVERT could use memoization for performance",
      "Consider using CDS views instead of ABAP reports for real-time dashboard",
    ],
    pendingQuestions: [],
  },
  {
    id: "testing",
    name: "Testing Agent",
    role: "Test Case Generation & Coverage Analysis",
    status: "active",
    avatar: "TA",
    color: "#10B981",
    currentTask: "Generating regression suite for Sprint 6",
    metrics: { testCases: 156, coverage: 78, automated: 65 },
    recentSuggestions: [
      "Edge case missing: negative currency amounts in conversion",
      "Integration test needed between pricing engine and ATP check",
    ],
    pendingQuestions: [
      "Should UAT scenarios include multi-browser testing?",
    ],
  },
  {
    id: "training",
    name: "Training Agent",
    role: "Documentation & Training Material Creation",
    status: "active",
    avatar: "TR",
    color: "#FBBF24",
    currentTask: "Updating FI End User Training with new GL features",
    metrics: { docsCreated: 8, pagesGenerated: 156, translations: 3 },
    recentSuggestions: [
      "Video walkthrough would improve adoption for pricing engine",
      "FAQ section needed for common currency conversion scenarios",
    ],
    pendingQuestions: [
      "Should training materials include troubleshooting guides?",
    ],
  },
];

// Artifact detail for REQ-042 (generated dynamically in real app)
export const artifactDetail = {
  id: "REQ-042",
  type: "requirement",
  title: "Dynamic Pricing Engine",
  status: "in-development",
  priority: "high",
  module: "SD",
  owner: "Sarah Chen",
  createdDate: "2024-03-15",
  lastModified: "2024-06-28",
  description: `The system shall provide a dynamic pricing engine that calculates product prices based on multiple factors including customer tier, volume discounts, seasonal adjustments, and promotional rules.

The pricing engine must support:
- Real-time price calculation during order entry
- Price simulation for quotes
- Approval workflow for prices outside standard margins
- Audit trail of all pricing decisions`,

  linkedSource: {
    id: "INT-004",
    type: "interview",
    title: "Sales Director Interview",
    excerpt: "We need flexibility in pricing. Current system requires manual overrides for every special case, which slows down our sales cycle significantly.",
  },

  linkedGap: {
    id: "GAP-005",
    type: "gap",
    title: "Pricing matrix complexity gap",
    description: "Current ECC pricing procedures cannot handle the required pricing logic complexity without extensive customization.",
  },

  implementation: {
    id: "CODE-003",
    type: "code",
    title: "ZSD_PRICING_ENGINE",
    language: "ABAP",
    linesOfCode: 1250,
    status: "in-progress",
    completionPercent: 65,
  },

  tests: [
    { id: "TEST-003", title: "Pricing engine UAT", status: "pending", scenarios: 24 },
    { id: "TEST-006", title: "Pricing calculation unit tests", status: "passed", scenarios: 45 },
    { id: "TEST-007", title: "Price approval workflow tests", status: "in-progress", scenarios: 12 },
  ],

  training: {
    id: "TRAIN-003",
    type: "training",
    title: "SD Configuration Manual",
    status: "draft",
    pages: 28,
  },

  acceptanceCriteria: [
    { id: 1, text: "Price calculation completes within 2 seconds for standard orders", completed: true },
    { id: 2, text: "Volume discount tiers are configurable without code changes", completed: true },
    { id: 3, text: "Pricing simulation available during quote creation", completed: false },
    { id: 4, text: "Approval workflow triggers for margins below 15%", completed: false },
    { id: 5, text: "Complete audit trail of price modifications", completed: true },
  ],

  discussion: [
    {
      id: 1,
      user: "Sarah Chen",
      avatar: "SC",
      timestamp: "2024-06-28 14:30",
      message: "Updated acceptance criteria based on steering committee feedback. Margin threshold changed from 10% to 15%.",
    },
    {
      id: 2,
      user: "Requirements Agent",
      avatar: "RA",
      isAI: true,
      timestamp: "2024-06-28 14:35",
      message: "Detected: This change impacts TEST-007 scenarios. Recommend updating test cases for new margin threshold.",
    },
    {
      id: 3,
      user: "Michael Torres",
      avatar: "MT",
      timestamp: "2024-06-27 09:15",
      message: "Implementation progress: Core pricing logic complete. Working on approval workflow integration now.",
    },
  ],

  aiSuggestions: [
    { type: "optimization", text: "Consider caching frequently used pricing rules to improve calculation speed" },
    { type: "risk", text: "No performance test defined for high-volume scenarios (>1000 line items)" },
    { type: "connection", text: "REQ-043 (ATP check) should be integrated with pricing for accurate delivery promises" },
  ],

  approvals: [
    { role: "Business Analyst", user: "Lisa Wang", status: "approved", date: "2024-03-20" },
    { role: "Solution Architect", user: "David Kim", status: "approved", date: "2024-03-22" },
    { role: "Project Manager", user: "Sarah Chen", status: "approved", date: "2024-03-25" },
    { role: "Steering Committee", user: null, status: "pending", date: null },
  ],
};

export const timelinePhases = [
  { id: 1, name: "Discovery", startMonth: 1, endMonth: 3, status: "completed" },
  { id: 2, name: "Design", startMonth: 3, endMonth: 5, status: "completed" },
  { id: 3, name: "Build", startMonth: 5, endMonth: 10, status: "in-progress" },
  { id: 4, name: "Test", startMonth: 10, endMonth: 14, status: "upcoming" },
  { id: 5, name: "Deploy", startMonth: 14, endMonth: 16, status: "upcoming" },
  { id: 6, name: "Hypercare", startMonth: 16, endMonth: 18, status: "upcoming" },
];

export const timelineEvents = [
  { id: 1, type: "milestone", title: "Project Kickoff", date: "2024-01-15", month: 1, description: "Official project start with stakeholder alignment", completed: true },
  { id: 2, type: "interview", title: "Executive Interviews Complete", date: "2024-02-01", month: 1.5, description: "Completed interviews with CFO, Sales Director, and Procurement Head", completed: true, artifacts: ["INT-001", "INT-003", "INT-004"] },
  { id: 3, type: "decision", title: "Module Scope Finalized", date: "2024-02-15", month: 2, description: "Steering committee approved FI, MM, SD as in-scope modules", completed: true },
  { id: 4, type: "milestone", title: "Gap Analysis Complete", date: "2024-03-15", month: 3, description: "Identified 47 gaps across all modules", completed: true, artifacts: ["GAP-001", "GAP-002", "GAP-003", "GAP-004", "GAP-005"] },
  { id: 5, type: "decision", title: "Build vs Buy Decision", date: "2024-04-01", month: 3.5, description: "Decided to build custom pricing engine instead of third-party solution", completed: true },
  { id: 6, type: "milestone", title: "Design Sign-off", date: "2024-05-01", month: 5, description: "Solution design approved by architecture review board", completed: true },
  { id: 7, type: "milestone", title: "Sprint 1 Complete", date: "2024-05-15", month: 5.5, description: "First development sprint delivered core FI functionality", completed: true },
  { id: 8, type: "interview", title: "End User Interviews", date: "2024-06-01", month: 6, description: "Conducted detailed process interviews with operational teams", completed: true, artifacts: ["INT-006", "INT-007", "INT-008"] },
  { id: 9, type: "milestone", title: "Sprint 6 Demo", date: "2024-06-30", month: 6.5, description: "Pricing engine demo to business stakeholders", completed: false },
  { id: 10, type: "milestone", title: "Integration Testing Start", date: "2024-10-01", month: 10, description: "Begin end-to-end integration testing", completed: false },
  { id: 11, type: "milestone", title: "UAT Start", date: "2024-12-01", month: 12, description: "User acceptance testing begins", completed: false },
  { id: 12, type: "milestone", title: "Go-Live", date: "2025-06-01", month: 16, description: "Production deployment", completed: false },
];

export const searchResults = [
  { id: "REQ-042", type: "requirement", title: "Dynamic Pricing Engine", excerpt: "The system shall provide a dynamic pricing engine that calculates product prices based on multiple factors...", module: "SD", relevance: 98, lastModified: "2024-06-28" },
  { id: "GAP-005", type: "gap", title: "Pricing matrix complexity gap", excerpt: "Current ECC pricing procedures cannot handle the required pricing logic complexity...", module: "SD", relevance: 95, lastModified: "2024-03-10" },
  { id: "CODE-003", type: "code", title: "ZSD_PRICING_ENGINE", excerpt: "ABAP implementation of the dynamic pricing calculation logic with support for volume discounts...", module: "SD", relevance: 92, lastModified: "2024-06-25" },
  { id: "INT-004", type: "interview", title: "Sales Director Interview", excerpt: "We need flexibility in pricing. Current system requires manual overrides for every special case...", module: "SD", relevance: 88, lastModified: "2024-02-01" },
  { id: "TEST-003", type: "test", title: "Pricing engine UAT", excerpt: "User acceptance test scenarios covering standard pricing, volume discounts, and promotional pricing...", module: "SD", relevance: 85, lastModified: "2024-06-20" },
  { id: "RISK-002", type: "risk", title: "Pricing engine performance risk", excerpt: "Complex pricing rules may cause performance issues during peak order volume...", module: "SD", relevance: 82, lastModified: "2024-06-20" },
  { id: "DEC-001", type: "decision", title: "Build custom pricing engine", excerpt: "Decided to build custom pricing engine using ABAP OO with CDS views instead of third-party...", module: "SD", relevance: 80, lastModified: "2024-04-05" },
];

export const exampleQueries = [
  "What are the pricing requirements?",
  "Show gaps related to finance",
  "Who mentioned integration concerns?",
  "What tests cover the vendor portal?",
  "Find all risks in the project",
  "Show me all decisions made",
];

export const teamMembers = [
  { id: 1, name: "Sarah Chen", role: "Project Manager", avatar: "SC", module: "ALL" },
  { id: 2, name: "Michael Torres", role: "Lead Developer", avatar: "MT", module: "SD" },
  { id: 3, name: "Lisa Wang", role: "Business Analyst", avatar: "LW", module: "MM" },
  { id: 4, name: "David Kim", role: "Solution Architect", avatar: "DK", module: "ALL" },
  { id: 5, name: "Jennifer Lee", role: "FI Consultant", avatar: "JL", module: "FI" },
];

// =============================================================================
// ENTITY TYPE REGISTRY - Configurable Entity Definitions
// =============================================================================
// This is the core schema that defines what entity types exist in the system.
// Users/admins can add new entity types here without changing any code.
// =============================================================================

export const entityTypeRegistry = {
  // -------------------------------------------------------------------------
  // STANDARD ENTITY TYPES (Built-in, cannot be deleted)
  // -------------------------------------------------------------------------
  interview: {
    id: "interview",
    name: "Interview",
    namePlural: "Interviews",
    description: "Stakeholder interviews and discovery sessions",
    icon: "mic",
    color: "#00B4F0", // Accent cyan
    category: "discovery",
    isStandard: true,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "interviewee", name: "Interviewee", type: "text", required: true },
      { id: "role", name: "Role", type: "text", required: false },
      { id: "date", name: "Date", type: "date", required: true },
      { id: "duration", name: "Duration (mins)", type: "number", required: false },
      { id: "transcript", name: "Transcript", type: "richtext", required: false },
      { id: "summary", name: "Summary", type: "richtext", required: false },
      { id: "keyInsights", name: "Key Insights", type: "tags", required: false },
    ],
    statusWorkflow: null, // No status workflow for interviews
    allowedRelationships: ["gap", "requirement", "risk", "issue"],
  },

  gap: {
    id: "gap",
    name: "Gap",
    namePlural: "Gaps",
    description: "Identified gaps between current and target state",
    icon: "alert-triangle",
    color: "#F0AB00", // Warning orange
    category: "analysis",
    isStandard: true,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "description", name: "Description", type: "richtext", required: true },
      { id: "category", name: "Category", type: "select", required: true,
        options: ["functional", "technical", "process", "data", "integration"] },
      { id: "impact", name: "Impact", type: "select", required: true,
        options: ["high", "medium", "low"] },
      { id: "effort", name: "Effort", type: "select", required: false,
        options: ["high", "medium", "low"] },
    ],
    statusWorkflow: ["identified", "analyzed", "addressed", "closed"],
    allowedRelationships: ["interview", "requirement", "risk"],
  },

  requirement: {
    id: "requirement",
    name: "Requirement",
    namePlural: "Requirements",
    description: "Functional and non-functional requirements",
    icon: "file-text",
    color: "#0070F2", // Primary blue
    category: "specification",
    isStandard: true,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "description", name: "Description", type: "richtext", required: true },
      { id: "type", name: "Type", type: "select", required: true,
        options: ["functional", "non-functional", "technical", "business"] },
      { id: "priority", name: "Priority", type: "select", required: true,
        options: ["critical", "high", "medium", "low"] },
      { id: "acceptanceCriteria", name: "Acceptance Criteria", type: "checklist", required: false },
      { id: "owner", name: "Owner", type: "user", required: false },
    ],
    statusWorkflow: ["draft", "in-review", "approved", "in-development", "completed", "rejected"],
    allowedRelationships: ["gap", "code", "test", "training", "risk", "issue"],
  },

  code: {
    id: "code",
    name: "Code Artifact",
    namePlural: "Code Artifacts",
    description: "Custom code, enhancements, and technical implementations",
    icon: "code",
    color: "#8B5CF6", // Purple
    category: "implementation",
    isStandard: true,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "technicalName", name: "Technical Name", type: "text", required: true },
      { id: "language", name: "Language", type: "select", required: true,
        options: ["ABAP", "JavaScript", "Python", "Java", "SQL", "Other"] },
      { id: "type", name: "Type", type: "select", required: true,
        options: ["report", "function", "class", "interface", "enhancement", "workflow", "form"] },
      { id: "linesOfCode", name: "Lines of Code", type: "number", required: false },
      { id: "repository", name: "Repository URL", type: "url", required: false },
    ],
    statusWorkflow: ["planned", "in-development", "code-review", "testing", "deployed"],
    allowedRelationships: ["requirement", "test"],
  },

  test: {
    id: "test",
    name: "Test",
    namePlural: "Tests",
    description: "Test cases, test scripts, and test results",
    icon: "check-square",
    color: "#10B981", // Success green
    category: "quality",
    isStandard: true,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "type", name: "Type", type: "select", required: true,
        options: ["unit", "integration", "e2e", "uat", "performance", "security", "regression"] },
      { id: "scenarios", name: "Scenarios Count", type: "number", required: false },
      { id: "automationStatus", name: "Automation", type: "select", required: false,
        options: ["manual", "automated", "partial"] },
      { id: "testData", name: "Test Data", type: "richtext", required: false },
    ],
    statusWorkflow: ["draft", "ready", "in-progress", "passed", "failed", "blocked"],
    allowedRelationships: ["requirement", "code", "issue"],
  },

  training: {
    id: "training",
    name: "Training",
    namePlural: "Training Materials",
    description: "Training documents, videos, and learning materials",
    icon: "graduation-cap",
    color: "#FBBF24", // Yellow
    category: "enablement",
    isStandard: true,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "type", name: "Type", type: "select", required: true,
        options: ["document", "video", "workshop", "e-learning", "quick-reference"] },
      { id: "audience", name: "Target Audience", type: "tags", required: true },
      { id: "pages", name: "Pages/Duration", type: "number", required: false },
      { id: "language", name: "Language", type: "select", required: false,
        options: ["English", "German", "Spanish", "French", "Chinese", "Other"] },
    ],
    statusWorkflow: ["draft", "in-review", "approved", "published"],
    allowedRelationships: ["requirement", "process"],
  },

  // -------------------------------------------------------------------------
  // USER-DEFINED ENTITY TYPES (Examples - can be added/modified by users)
  // -------------------------------------------------------------------------
  risk: {
    id: "risk",
    name: "Risk",
    namePlural: "Risks",
    description: "Project risks and mitigation strategies",
    icon: "alert-octagon",
    color: "#EF4444", // Red
    category: "governance",
    isStandard: false,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "description", name: "Description", type: "richtext", required: true },
      { id: "category", name: "Category", type: "select", required: true,
        options: ["technical", "resource", "schedule", "budget", "scope", "external"] },
      { id: "probability", name: "Probability", type: "select", required: true,
        options: ["high", "medium", "low"] },
      { id: "impact", name: "Impact", type: "select", required: true,
        options: ["critical", "high", "medium", "low"] },
      { id: "mitigation", name: "Mitigation Strategy", type: "richtext", required: false },
      { id: "owner", name: "Risk Owner", type: "user", required: true },
      { id: "dueDate", name: "Review Date", type: "date", required: false },
    ],
    statusWorkflow: ["identified", "assessing", "mitigating", "monitoring", "closed"],
    allowedRelationships: ["requirement", "gap", "issue", "decision"],
  },

  issue: {
    id: "issue",
    name: "Issue",
    namePlural: "Issues",
    description: "Problems and blockers requiring resolution",
    icon: "alert-circle",
    color: "#F97316", // Orange
    category: "governance",
    isStandard: false,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "description", name: "Description", type: "richtext", required: true },
      { id: "severity", name: "Severity", type: "select", required: true,
        options: ["critical", "major", "minor"] },
      { id: "category", name: "Category", type: "select", required: true,
        options: ["technical", "functional", "resource", "vendor", "process"] },
      { id: "owner", name: "Owner", type: "user", required: true },
      { id: "dueDate", name: "Target Resolution", type: "date", required: false },
      { id: "resolution", name: "Resolution", type: "richtext", required: false },
    ],
    statusWorkflow: ["open", "in-progress", "blocked", "resolved", "closed"],
    allowedRelationships: ["requirement", "code", "test", "risk", "decision"],
  },

  decision: {
    id: "decision",
    name: "Decision",
    namePlural: "Decisions",
    description: "Key project decisions and their rationale",
    icon: "git-branch",
    color: "#6366F1", // Indigo
    category: "governance",
    isStandard: false,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "context", name: "Context", type: "richtext", required: true },
      { id: "options", name: "Options Considered", type: "richtext", required: false },
      { id: "decision", name: "Decision", type: "richtext", required: true },
      { id: "rationale", name: "Rationale", type: "richtext", required: true },
      { id: "decidedBy", name: "Decided By", type: "user", required: true },
      { id: "decisionDate", name: "Decision Date", type: "date", required: true },
      { id: "reviewDate", name: "Review Date", type: "date", required: false },
    ],
    statusWorkflow: ["proposed", "under-review", "approved", "superseded"],
    allowedRelationships: ["requirement", "risk", "issue", "gap"],
  },

  milestone: {
    id: "milestone",
    name: "Milestone",
    namePlural: "Milestones",
    description: "Key project milestones and checkpoints",
    icon: "flag",
    color: "#14B8A6", // Teal
    category: "planning",
    isStandard: false,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "description", name: "Description", type: "richtext", required: false },
      { id: "plannedDate", name: "Planned Date", type: "date", required: true },
      { id: "actualDate", name: "Actual Date", type: "date", required: false },
      { id: "criteria", name: "Exit Criteria", type: "checklist", required: false },
      { id: "owner", name: "Owner", type: "user", required: true },
    ],
    statusWorkflow: ["planned", "at-risk", "achieved", "missed"],
    allowedRelationships: ["requirement", "phase"],
  },

  phase: {
    id: "phase",
    name: "Phase",
    namePlural: "Phases",
    description: "Project phases and stages",
    icon: "layers",
    color: "#0EA5E9", // Sky blue
    category: "planning",
    isStandard: false,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "description", name: "Description", type: "richtext", required: false },
      { id: "startDate", name: "Start Date", type: "date", required: true },
      { id: "endDate", name: "End Date", type: "date", required: true },
      { id: "deliverables", name: "Key Deliverables", type: "tags", required: false },
    ],
    statusWorkflow: ["planned", "in-progress", "completed"],
    allowedRelationships: ["milestone", "requirement"],
  },

  process: {
    id: "process",
    name: "Process",
    namePlural: "Processes",
    description: "Business processes being implemented",
    icon: "workflow",
    color: "#22C55E", // Green
    category: "business",
    isStandard: false,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "processId", name: "Process ID", type: "text", required: false },
      { id: "description", name: "Description", type: "richtext", required: true },
      { id: "level", name: "Level", type: "select", required: true,
        options: ["L0", "L1", "L2", "L3", "L4"] },
      { id: "owner", name: "Process Owner", type: "user", required: true },
      { id: "sapModule", name: "SAP Module", type: "select", required: false,
        options: ["FI", "CO", "MM", "SD", "PP", "QM", "PM", "HR", "PS", "WM", "Other"] },
    ],
    statusWorkflow: ["as-is", "to-be-design", "validated", "implemented"],
    allowedRelationships: ["requirement", "gap", "training", "system"],
  },

  system: {
    id: "system",
    name: "System",
    namePlural: "Systems",
    description: "IT systems and applications in scope",
    icon: "server",
    color: "#64748B", // Slate
    category: "technical",
    isStandard: false,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "type", name: "Type", type: "select", required: true,
        options: ["source", "target", "middleware", "reporting", "archive"] },
      { id: "vendor", name: "Vendor", type: "text", required: false },
      { id: "version", name: "Version", type: "text", required: false },
      { id: "owner", name: "System Owner", type: "user", required: false },
      { id: "decommissionDate", name: "Decommission Date", type: "date", required: false },
    ],
    statusWorkflow: ["active", "to-be-replaced", "decommissioned"],
    allowedRelationships: ["integration", "process", "dataObject"],
  },

  integration: {
    id: "integration",
    name: "Integration",
    namePlural: "Integrations",
    description: "System integrations and interfaces",
    icon: "plug",
    color: "#A855F7", // Purple
    category: "technical",
    isStandard: false,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "sourceSystem", name: "Source System", type: "reference", refType: "system", required: true },
      { id: "targetSystem", name: "Target System", type: "reference", refType: "system", required: true },
      { id: "type", name: "Type", type: "select", required: true,
        options: ["real-time", "batch", "event-driven", "file-based", "api"] },
      { id: "frequency", name: "Frequency", type: "select", required: false,
        options: ["real-time", "hourly", "daily", "weekly", "monthly", "on-demand"] },
      { id: "dataVolume", name: "Data Volume", type: "text", required: false },
    ],
    statusWorkflow: ["designed", "in-development", "testing", "live"],
    allowedRelationships: ["system", "requirement", "dataObject"],
  },

  dataObject: {
    id: "dataObject",
    name: "Data Object",
    namePlural: "Data Objects",
    description: "Key data entities being migrated or created",
    icon: "database",
    color: "#EC4899", // Pink
    category: "data",
    isStandard: false,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "sapObject", name: "SAP Object", type: "text", required: false },
      { id: "recordCount", name: "Record Count", type: "number", required: false },
      { id: "migrationApproach", name: "Migration Approach", type: "select", required: false,
        options: ["LSMW", "BAPI", "IDOC", "Direct", "Manual", "N/A"] },
      { id: "dataOwner", name: "Data Owner", type: "user", required: false },
    ],
    statusWorkflow: ["identified", "mapped", "cleansed", "migrated", "validated"],
    allowedRelationships: ["system", "integration", "process"],
  },

  changeRequest: {
    id: "changeRequest",
    name: "Change Request",
    namePlural: "Change Requests",
    description: "Scope changes and their approvals",
    icon: "git-pull-request",
    color: "#F59E0B", // Amber
    category: "governance",
    isStandard: false,
    attributes: [
      { id: "title", name: "Title", type: "text", required: true },
      { id: "description", name: "Description", type: "richtext", required: true },
      { id: "type", name: "Type", type: "select", required: true,
        options: ["scope", "schedule", "budget", "resource", "technical"] },
      { id: "impact", name: "Impact Assessment", type: "richtext", required: true },
      { id: "effortDays", name: "Effort (days)", type: "number", required: false },
      { id: "costImpact", name: "Cost Impact", type: "number", required: false },
      { id: "requestedBy", name: "Requested By", type: "user", required: true },
      { id: "requestDate", name: "Request Date", type: "date", required: true },
    ],
    statusWorkflow: ["submitted", "under-review", "approved", "rejected", "implemented"],
    allowedRelationships: ["requirement", "risk", "decision"],
  },
};

// =============================================================================
// RELATIONSHIP TYPE DEFINITIONS
// =============================================================================
export const relationshipTypes = {
  identifies: {
    id: "identifies",
    name: "identifies",
    description: "Source identifies/discovers target",
    validPairs: [
      { source: "interview", target: "gap" },
      { source: "interview", target: "requirement" },
      { source: "interview", target: "risk" },
    ],
  },
  addresses: {
    id: "addresses",
    name: "addresses",
    description: "Target addresses/resolves source",
    validPairs: [
      { source: "gap", target: "requirement" },
      { source: "issue", target: "decision" },
    ],
  },
  implements: {
    id: "implements",
    name: "implements",
    description: "Target implements source",
    validPairs: [
      { source: "requirement", target: "code" },
      { source: "process", target: "code" },
    ],
  },
  tests: {
    id: "tests",
    name: "tests",
    description: "Target tests/validates source",
    validPairs: [
      { source: "requirement", target: "test" },
      { source: "code", target: "test" },
    ],
  },
  documents: {
    id: "documents",
    name: "documents",
    description: "Target documents source",
    validPairs: [
      { source: "requirement", target: "training" },
      { source: "process", target: "training" },
    ],
  },
  mitigates: {
    id: "mitigates",
    name: "mitigates",
    description: "Target mitigates source risk",
    validPairs: [
      { source: "risk", target: "requirement" },
      { source: "risk", target: "decision" },
    ],
  },
  blocks: {
    id: "blocks",
    name: "blocks",
    description: "Source blocks target",
    validPairs: [
      { source: "issue", target: "requirement" },
      { source: "issue", target: "milestone" },
    ],
  },
  dependsOn: {
    id: "dependsOn",
    name: "depends on",
    description: "Source depends on target",
    validPairs: [
      { source: "requirement", target: "requirement" },
      { source: "milestone", target: "milestone" },
      { source: "phase", target: "phase" },
    ],
  },
  partOf: {
    id: "partOf",
    name: "part of",
    description: "Source is part of target",
    validPairs: [
      { source: "requirement", target: "phase" },
      { source: "milestone", target: "phase" },
    ],
  },
  relatedTo: {
    id: "relatedTo",
    name: "related to",
    description: "Generic relationship",
    validPairs: "any", // Can connect any entities
  },
};

// =============================================================================
// ENTITY CATEGORIES (for grouping in UI)
// =============================================================================
export const entityCategories = {
  discovery: { id: "discovery", name: "Discovery", icon: "search", order: 1 },
  analysis: { id: "analysis", name: "Analysis", icon: "microscope", order: 2 },
  specification: { id: "specification", name: "Specification", icon: "file-text", order: 3 },
  implementation: { id: "implementation", name: "Implementation", icon: "code", order: 4 },
  quality: { id: "quality", name: "Quality", icon: "check-circle", order: 5 },
  enablement: { id: "enablement", name: "Enablement", icon: "users", order: 6 },
  governance: { id: "governance", name: "Governance", icon: "shield", order: 7 },
  planning: { id: "planning", name: "Planning", icon: "calendar", order: 8 },
  business: { id: "business", name: "Business", icon: "briefcase", order: 9 },
  technical: { id: "technical", name: "Technical", icon: "server", order: 10 },
  data: { id: "data", name: "Data", icon: "database", order: 11 },
};

// =============================================================================
// ATTRIBUTE TYPES (supported field types)
// =============================================================================
export const attributeTypes = {
  text: { id: "text", name: "Text", component: "TextInput" },
  richtext: { id: "richtext", name: "Rich Text", component: "RichTextEditor" },
  number: { id: "number", name: "Number", component: "NumberInput" },
  date: { id: "date", name: "Date", component: "DatePicker" },
  select: { id: "select", name: "Select", component: "SelectInput" },
  multiselect: { id: "multiselect", name: "Multi-Select", component: "MultiSelectInput" },
  tags: { id: "tags", name: "Tags", component: "TagsInput" },
  checklist: { id: "checklist", name: "Checklist", component: "ChecklistInput" },
  user: { id: "user", name: "User", component: "UserPicker" },
  url: { id: "url", name: "URL", component: "UrlInput" },
  reference: { id: "reference", name: "Reference", component: "ReferencePicker" },
  file: { id: "file", name: "File", component: "FileUpload" },
  boolean: { id: "boolean", name: "Yes/No", component: "Toggle" },
};

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get all entity types as an array
 */
export const getAllEntityTypes = () => Object.values(entityTypeRegistry);

/**
 * Get entity types by category
 */
export const getEntityTypesByCategory = (categoryId) =>
  Object.values(entityTypeRegistry).filter(e => e.category === categoryId);

/**
 * Get standard entity types only
 */
export const getStandardEntityTypes = () =>
  Object.values(entityTypeRegistry).filter(e => e.isStandard);

/**
 * Get custom/user-defined entity types
 */
export const getCustomEntityTypes = () =>
  Object.values(entityTypeRegistry).filter(e => !e.isStandard);

/**
 * Check if a relationship is valid between two entity types
 */
export const isValidRelationship = (relationshipId, sourceType, targetType) => {
  const rel = relationshipTypes[relationshipId];
  if (!rel) return false;
  if (rel.validPairs === "any") return true;
  return rel.validPairs.some(p => p.source === sourceType && p.target === targetType);
};

/**
 * Get valid relationship types between two entity types
 */
export const getValidRelationships = (sourceType, targetType) => {
  return Object.values(relationshipTypes).filter(rel => {
    if (rel.validPairs === "any") return true;
    return rel.validPairs.some(p => p.source === sourceType && p.target === targetType);
  });
};

/**
 * Generate a color palette for visualization
 */
export const getEntityColors = () => {
  const colors = {};
  Object.values(entityTypeRegistry).forEach(entity => {
    colors[entity.id] = entity.color;
  });
  return colors;
};

# Konvyx Enhancement: Fully Configurable Artifact System

## Overview

Transform Konvyx from a system with hardcoded entity types to a **fully user-configurable artifact system** where users define their own artifact types, attributes, and relationships.

## Core Philosophy

> "No hardcoded artifact types. Users define what they need for THEIR project."

Every project is different:
- SAP Migration might need: Interview, Gap, Requirement, Code, Test, Training
- A startup might need: Feature, Bug, Sprint, Release, Customer Feedback
- A research project might need: Paper, Experiment, Dataset, Finding, Publication

Konvyx should adapt to ANY project structure.

---

## Data Model

### 1. Artifact Type (Template/Schema)

```javascript
{
  id: "uuid-xxx",
  name: "Risk",                    // Display name
  namePlural: "Risks",             // Plural form
  description: "Project risks...", // Help text
  icon: "alert-octagon",           // Lucide icon name
  color: "#EF4444",                // Hex color for graph/badges
  idPrefix: "RISK",                // Auto-generated IDs: RISK-001, RISK-002

  // Custom attributes/fields
  attributes: [
    {
      id: "title",
      name: "Title",
      type: "text",
      required: true,
      placeholder: "Enter risk title...",
    },
    {
      id: "probability",
      name: "Probability",
      type: "select",
      required: true,
      options: ["High", "Medium", "Low"],
    },
    {
      id: "impact",
      name: "Impact",
      type: "select",
      required: true,
      options: ["Critical", "High", "Medium", "Low"],
    },
    {
      id: "description",
      name: "Description",
      type: "richtext",
      required: false,
    },
    {
      id: "mitigation",
      name: "Mitigation Plan",
      type: "richtext",
      required: false,
    },
    {
      id: "owner",
      name: "Risk Owner",
      type: "user",
      required: true,
    },
    {
      id: "dueDate",
      name: "Review Date",
      type: "date",
      required: false,
    },
  ],

  // Optional status workflow
  hasStatusWorkflow: true,
  statusWorkflow: [
    { id: "identified", name: "Identified", color: "#6B7280" },
    { id: "assessing", name: "Assessing", color: "#F59E0B" },
    { id: "mitigating", name: "Mitigating", color: "#3B82F6" },
    { id: "monitoring", name: "Monitoring", color: "#10B981" },
    { id: "closed", name: "Closed", color: "#6B7280" },
  ],
  defaultStatus: "identified",

  // Settings
  allowFileAttachments: true,
  allowComments: true,
  showInSidebar: true,
  showInGraph: true,

  // Metadata
  createdAt: "2024-01-15T10:00:00Z",
  createdBy: "user-123",
  isSystemDefault: false,  // User can't delete system defaults
}
```

### 2. Artifact (Instance)

```javascript
{
  id: "RISK-001",
  typeId: "uuid-xxx",              // References artifact type

  // Dynamic attribute values (based on type's attributes)
  values: {
    title: "Integration complexity risk",
    probability: "High",
    impact: "High",
    description: "The number of integrations (15+) may cause delays...",
    mitigation: "Early integration testing starting in Sprint 8...",
    owner: "user-456",
    dueDate: "2024-08-01",
  },

  status: "mitigating",            // Current status (if type has workflow)

  // File attachments
  attachments: [
    {
      id: "file-001",
      name: "risk-assessment.pdf",
      type: "application/pdf",
      size: 245000,
      url: "/files/file-001",
      uploadedAt: "2024-06-15T14:30:00Z",
      uploadedBy: "user-123",
    },
  ],

  // Comments/Discussion
  comments: [
    {
      id: "comment-001",
      userId: "user-123",
      text: "Updated mitigation strategy based on steering committee feedback.",
      createdAt: "2024-06-20T10:00:00Z",
      isAI: false,
    },
  ],

  // Metadata
  createdAt: "2024-02-20T09:00:00Z",
  createdBy: "user-123",
  updatedAt: "2024-06-15T14:30:00Z",
  updatedBy: "user-456",
}
```

### 3. Relationship Type

```javascript
{
  id: "uuid-yyy",
  name: "mitigates",
  namePastTense: "mitigated by",    // For reverse display
  description: "Source artifact mitigates target",
  color: "#10B981",

  // Which types can this relationship connect?
  // null means "any type"
  allowedSourceTypes: ["risk"],
  allowedTargetTypes: null,         // Risk can mitigate anything

  createdAt: "2024-01-15T10:00:00Z",
  isSystemDefault: true,
}
```

### 4. Relationship (Instance)

```javascript
{
  id: "rel-001",
  typeId: "uuid-yyy",              // References relationship type
  sourceId: "RISK-001",            // From artifact
  targetId: "REQ-042",             // To artifact

  // Optional metadata
  notes: "Risk addressed by implementing caching in pricing engine",
  createdAt: "2024-06-15T10:00:00Z",
  createdBy: "user-123",
}
```

---

## Supported Attribute Types

| Type | Description | UI Component |
|------|-------------|--------------|
| `text` | Single line text | Text input |
| `richtext` | Multi-line with formatting | Rich text editor |
| `number` | Numeric value | Number input |
| `date` | Date picker | Date picker |
| `datetime` | Date + time | DateTime picker |
| `select` | Single choice from options | Dropdown |
| `multiselect` | Multiple choices | Multi-select |
| `checkbox` | Boolean yes/no | Checkbox |
| `user` | Team member reference | User picker |
| `url` | Web link | URL input |
| `email` | Email address | Email input |
| `tags` | Free-form tags | Tag input |
| `artifact` | Reference to another artifact | Artifact picker |
| `file` | File attachment | File upload |

---

## New Pages & Components

### Page 1: Artifact Types Management (`/settings/artifact-types`)

```
┌─────────────────────────────────────────────────────────────────────┐
│ ← Settings                                                          │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│ Artifact Types                              [+ Create New Type]     │
│                                                                      │
│ Define the types of artifacts you want to track in your project.    │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ 🎤 Interview                                        [Edit] [⋮]  │ │
│ │ Stakeholder interviews and discovery sessions                   │ │
│ │ 15 artifacts · 8 attributes · No status workflow               │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ ⚠️ Gap                                              [Edit] [⋮]  │ │
│ │ Identified gaps between current and target state                │ │
│ │ 47 artifacts · 5 attributes · 4-step workflow                  │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ 📋 Requirement                                      [Edit] [⋮]  │ │
│ │ Functional and non-functional requirements                      │ │
│ │ 123 artifacts · 7 attributes · 6-step workflow                 │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ 🚨 Risk                                             [Edit] [⋮]  │ │
│ │ Project risks and mitigation strategies                         │ │
│ │ 3 artifacts · 7 attributes · 5-step workflow                   │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ... more types ...                                                   │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Page 2: Artifact Type Editor (`/settings/artifact-types/new` or `/edit/:id`)

```
┌─────────────────────────────────────────────────────────────────────┐
│ ← Back to Artifact Types                                            │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│ Create New Artifact Type                                            │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ BASIC INFORMATION                                               │ │
│ │                                                                  │ │
│ │ Name *              Plural Name *                               │ │
│ │ ┌──────────────┐   ┌──────────────┐                            │ │
│ │ │ Risk         │   │ Risks        │                            │ │
│ │ └──────────────┘   └──────────────┘                            │ │
│ │                                                                  │ │
│ │ Description                                                      │ │
│ │ ┌────────────────────────────────────────────────────────────┐ │ │
│ │ │ Project risks and mitigation strategies                    │ │ │
│ │ └────────────────────────────────────────────────────────────┘ │ │
│ │                                                                  │ │
│ │ ID Prefix *        Icon              Color                      │ │
│ │ ┌──────────┐      ┌──────────┐      ┌──────────┐              │ │
│ │ │ RISK     │      │ 🚨 ▼     │      │ 🔴 ▼     │              │ │
│ │ └──────────┘      └──────────┘      └──────────┘              │ │
│ │ IDs will be: RISK-001, RISK-002, etc.                          │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ ATTRIBUTES                                    [+ Add Attribute] │ │
│ │                                                                  │ │
│ │ ═══ Title                                              [≡] [✕] │ │
│ │     Type: Text · Required                                       │ │
│ │                                                                  │ │
│ │ ═══ Description                                        [≡] [✕] │ │
│ │     Type: Rich Text · Optional                                  │ │
│ │                                                                  │ │
│ │ ═══ Probability                                        [≡] [✕] │ │
│ │     Type: Select · Required · Options: High, Medium, Low       │ │
│ │                                                                  │ │
│ │ ═══ Impact                                             [≡] [✕] │ │
│ │     Type: Select · Required · Options: Critical, High, Med, Low│ │
│ │                                                                  │ │
│ │ ═══ Mitigation Plan                                    [≡] [✕] │ │
│ │     Type: Rich Text · Optional                                  │ │
│ │                                                                  │ │
│ │ ═══ Owner                                              [≡] [✕] │ │
│ │     Type: User · Required                                       │ │
│ │                                                                  │ │
│ │ ═══ Review Date                                        [≡] [✕] │ │
│ │     Type: Date · Optional                                       │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ STATUS WORKFLOW                                                 │ │
│ │                                                                  │ │
│ │ [✓] Enable status workflow for this artifact type               │ │
│ │                                                                  │ │
│ │ ┌──────────┐   ┌──────────┐   ┌──────────┐   ┌──────────┐     │ │
│ │ │Identified│ → │Assessing │ → │Mitigating│ → │ Closed   │ [+] │ │
│ │ │  ⚪      │   │  🟡      │   │  🔵      │   │  ⚪      │     │ │
│ │ └──────────┘   └──────────┘   └──────────┘   └──────────┘     │ │
│ │                                                                  │ │
│ │ Default status: [Identified ▼]                                  │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ SETTINGS                                                        │ │
│ │                                                                  │ │
│ │ [✓] Allow file attachments                                      │ │
│ │ [✓] Allow comments/discussion                                   │ │
│ │ [✓] Show in sidebar navigation                                  │ │
│ │ [✓] Show in knowledge graph                                     │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│                                      [Cancel]  [Save Artifact Type] │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Page 3: Artifact List (`/artifacts/:typeId` e.g., `/artifacts/risks`)

```
┌─────────────────────────────────────────────────────────────────────┐
│ Risks                                            [+ Create Risk]    │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│ [All] [Identified] [Assessing] [Mitigating] [Closed]   🔍 Search   │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ RISK-001 · Integration complexity risk                          │ │
│ │ ┌────────┐ ┌────────┐ ┌──────────────────┐                     │ │
│ │ │High    │ │High    │ │ Mitigating       │     David Kim       │ │
│ │ │Prob.   │ │Impact  │ │ ●●●○             │     Updated 2d ago  │ │
│ │ └────────┘ └────────┘ └──────────────────┘                     │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ RISK-002 · Pricing engine performance risk                      │ │
│ │ ┌────────┐ ┌────────┐ ┌──────────────────┐                     │ │
│ │ │Medium  │ │High    │ │ Monitoring       │     Michael Torres  │ │
│ │ │Prob.   │ │Impact  │ │ ●●●●             │     Updated 1w ago  │ │
│ │ └────────┘ └────────┘ └──────────────────┘                     │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ RISK-003 · Key resource availability                            │ │
│ │ ┌────────┐ ┌────────┐ ┌──────────────────┐                     │ │
│ │ │Medium  │ │Critical│ │ Identified       │     Sarah Chen      │ │
│ │ │Prob.   │ │Impact  │ │ ●○○○             │     Updated 3w ago  │ │
│ │ └────────┘ └────────┘ └──────────────────┘                     │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### Page 4: Create/Edit Artifact (`/artifacts/:typeId/new` or `/artifacts/:id/edit`)

Dynamic form generated from artifact type's attributes:

```
┌─────────────────────────────────────────────────────────────────────┐
│ ← Back to Risks                                                     │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│ Create New Risk                                                     │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ Title *                                                         │ │
│ │ ┌─────────────────────────────────────────────────────────────┐ │ │
│ │ │ Data migration timeline risk                                │ │ │
│ │ └─────────────────────────────────────────────────────────────┘ │ │
│ │                                                                  │ │
│ │ Description                                                      │ │
│ │ ┌─────────────────────────────────────────────────────────────┐ │ │
│ │ │ [B] [I] [U] [Link] [List]                                   │ │ │
│ │ │                                                              │ │ │
│ │ │ Legacy data quality issues may extend the migration         │ │ │
│ │ │ timeline beyond planned 3 months...                         │ │ │
│ │ │                                                              │ │ │
│ │ └─────────────────────────────────────────────────────────────┘ │ │
│ │                                                                  │ │
│ │ Probability *                    Impact *                        │ │
│ │ ┌──────────────────┐            ┌──────────────────┐           │ │
│ │ │ High           ▼ │            │ High           ▼ │           │ │
│ │ └──────────────────┘            └──────────────────┘           │ │
│ │                                                                  │ │
│ │ Mitigation Plan                                                  │ │
│ │ ┌─────────────────────────────────────────────────────────────┐ │ │
│ │ │ 1. Conduct data profiling in Week 1                         │ │ │
│ │ │ 2. Identify critical data quality issues                    │ │ │
│ │ │ 3. Allocate buffer time in schedule                         │ │ │
│ │ └─────────────────────────────────────────────────────────────┘ │ │
│ │                                                                  │ │
│ │ Owner *                          Review Date                     │ │
│ │ ┌──────────────────┐            ┌──────────────────┐           │ │
│ │ │ Sarah Chen     ▼ │            │ 📅 Aug 15, 2024  │           │ │
│ │ └──────────────────┘            └──────────────────┘           │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ FILE ATTACHMENTS                              [+ Upload Files]  │ │
│ │                                                                  │ │
│ │ ┌────────────────────────────────────────────────────────────┐ │ │
│ │ │ 📄 risk-assessment-template.xlsx          245 KB    [✕]   │ │ │
│ │ │ 📄 data-quality-report.pdf                1.2 MB    [✕]   │ │ │
│ │ └────────────────────────────────────────────────────────────┘ │ │
│ │                                                                  │ │
│ │ Drag files here or click to upload                              │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─────────────────────────────────────────────────────────────────┐ │
│ │ LINKED ARTIFACTS                              [+ Add Link]      │ │
│ │                                                                  │ │
│ │ This risk mitigates:                                            │ │
│ │ ┌────────────────────────────────────────────────────────────┐ │ │
│ │ │ 📋 REQ-044 · Intercompany elimination            [✕]       │ │ │
│ │ │ 📋 REQ-045 · Purchase order workflow             [✕]       │ │ │
│ │ └────────────────────────────────────────────────────────────┘ │ │
│ │                                                                  │ │
│ │ Related to:                                                      │ │
│ │ ┌────────────────────────────────────────────────────────────┐ │ │
│ │ │ 🎤 INT-005 · IT Director Interview               [✕]       │ │ │
│ │ └────────────────────────────────────────────────────────────┘ │ │
│ └─────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│                                      [Cancel]  [Create Risk]        │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Updated Project Structure

```
src/
├── data/
│   ├── store.js              # State management (artifact types, artifacts, relationships)
│   └── defaultTypes.js       # Default artifact types for new projects
│
├── components/
│   ├── layout/               # Existing layout components
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx       # UPDATED: Dynamic based on artifact types
│   │   └── Layout.jsx
│   │
│   ├── artifact-types/       # NEW: Artifact Type management
│   │   ├── ArtifactTypeCard.jsx
│   │   ├── ArtifactTypeForm.jsx
│   │   ├── AttributeEditor.jsx
│   │   ├── StatusWorkflowEditor.jsx
│   │   ├── IconPicker.jsx
│   │   └── ColorPicker.jsx
│   │
│   ├── artifacts/            # NEW: Artifact components
│   │   ├── ArtifactCard.jsx
│   │   ├── ArtifactForm.jsx       # Dynamic form based on type
│   │   ├── ArtifactDetail.jsx     # UPDATED: Dynamic rendering
│   │   ├── FileUpload.jsx
│   │   ├── FileList.jsx
│   │   ├── CommentThread.jsx
│   │   └── RelationshipManager.jsx
│   │
│   ├── form-fields/          # NEW: Dynamic form field components
│   │   ├── TextField.jsx
│   │   ├── RichTextField.jsx
│   │   ├── SelectField.jsx
│   │   ├── MultiSelectField.jsx
│   │   ├── DateField.jsx
│   │   ├── UserField.jsx
│   │   ├── TagsField.jsx
│   │   ├── ArtifactField.jsx     # Reference to other artifact
│   │   └── index.js              # Field type registry
│   │
│   ├── dashboard/            # Existing (updated to be dynamic)
│   ├── graph/                # Existing (updated to be dynamic)
│   ├── search/               # Existing (updated to be dynamic)
│   └── timeline/             # Existing (updated to be dynamic)
│
├── pages/
│   ├── Dashboard.jsx         # UPDATED: Dynamic artifact type stats
│   ├── KnowledgeGraphPage.jsx # UPDATED: Dynamic node types
│   ├── Search.jsx            # UPDATED: Dynamic filters
│   ├── ArtifactDetail.jsx    # UPDATED: Dynamic rendering based on type
│   ├── Agents.jsx            # Existing
│   ├── Timeline.jsx          # UPDATED: Dynamic event types
│   │
│   ├── ArtifactTypesPage.jsx # NEW: List all artifact types
│   ├── ArtifactTypeEditor.jsx # NEW: Create/edit artifact type
│   ├── ArtifactListPage.jsx  # NEW: List artifacts of a type
│   └── ArtifactFormPage.jsx  # NEW: Create/edit artifact
│
├── hooks/
│   ├── useArtifactTypes.js   # NEW: Hook for artifact types
│   ├── useArtifacts.js       # NEW: Hook for artifacts
│   └── useRelationships.js   # NEW: Hook for relationships
│
└── utils/
    ├── idGenerator.js        # Generate artifact IDs
    └── formValidator.js      # Validate artifact form based on type
```

---

## Updated Navigation

### Sidebar (Dynamic)

```
┌──────────────────────────┐
│ 🧠 KONVYX               │
│                          │
│ ━━━━━━━━━━━━━━━━━━━━━━━ │
│ 📊 Dashboard             │
│ 🔗 Knowledge Graph       │
│ 🔍 Search                │
│ 🤖 AI Agents             │
│ 📅 Timeline              │
│                          │
│ ━━━ ARTIFACTS ━━━━━━━━━ │
│ 🎤 Interviews (15)       │  ← Dynamic based on
│ ⚠️ Gaps (47)             │    artifact types
│ 📋 Requirements (123)    │    user has created
│ 💻 Code (28)             │
│ ✅ Tests (156)           │
│ 📚 Training (8)          │
│ 🚨 Risks (3)             │
│ ❗ Issues (2)            │
│ 🔀 Decisions (2)         │
│                          │
│ ━━━━━━━━━━━━━━━━━━━━━━━ │
│ ⚙️ Settings              │
│   └─ Artifact Types      │  ← Configure types
│   └─ Relationships       │  ← Configure relationships
│                          │
└──────────────────────────┘
```

---

## Implementation Phases

### Phase 1: Core Data Model & State Management
1. Create state management (Context + useReducer or Zustand)
2. Define artifact type and artifact data structures
3. Create default artifact types (existing 6 types)
4. Migration helpers for existing data

### Phase 2: Artifact Type Management Pages
1. Artifact Types list page (`/settings/artifact-types`)
2. Artifact Type editor page (create/edit)
3. Attribute editor component
4. Status workflow editor component
5. Icon picker and color picker components

### Phase 3: Dynamic Artifact CRUD
1. Artifact list page (per type)
2. Dynamic artifact form (create/edit)
3. Dynamic form field components
4. File upload component
5. Relationship manager component

### Phase 4: Update Existing Features
1. Update Sidebar to be dynamic
2. Update Dashboard with dynamic stats
3. Update Knowledge Graph with dynamic node types
4. Update Search with dynamic filters
5. Update Artifact Detail page to render dynamically

### Phase 5: Polish & Advanced Features
1. Import/export artifact types (share templates)
2. Artifact type templates (SAP Migration, Agile, etc.)
3. Bulk artifact import (CSV/Excel)
4. Relationship type management page

---

## Benefits

1. **Flexibility**: Adapts to any project type
2. **No Code Changes**: Add new artifact types without developer
3. **Consistent UX**: All artifacts have same patterns (search, graph, etc.)
4. **Extensibility**: Easy to add new field types
5. **Templates**: Share artifact type configurations between projects
6. **AI-Ready**: AI agents can work with any artifact type

---

## Files to Create/Update

### New Files (~25)
```
src/data/store.js
src/data/defaultTypes.js

src/components/artifact-types/ArtifactTypeCard.jsx
src/components/artifact-types/ArtifactTypeForm.jsx
src/components/artifact-types/AttributeEditor.jsx
src/components/artifact-types/StatusWorkflowEditor.jsx
src/components/artifact-types/IconPicker.jsx
src/components/artifact-types/ColorPicker.jsx

src/components/artifacts/ArtifactCard.jsx
src/components/artifacts/ArtifactForm.jsx
src/components/artifacts/FileUpload.jsx
src/components/artifacts/FileList.jsx
src/components/artifacts/CommentThread.jsx
src/components/artifacts/RelationshipManager.jsx

src/components/form-fields/TextField.jsx
src/components/form-fields/RichTextField.jsx
src/components/form-fields/SelectField.jsx
src/components/form-fields/MultiSelectField.jsx
src/components/form-fields/DateField.jsx
src/components/form-fields/UserField.jsx
src/components/form-fields/TagsField.jsx
src/components/form-fields/ArtifactField.jsx
src/components/form-fields/index.js

src/pages/ArtifactTypesPage.jsx
src/pages/ArtifactTypeEditor.jsx
src/pages/ArtifactListPage.jsx
src/pages/ArtifactFormPage.jsx

src/hooks/useArtifactTypes.js
src/hooks/useArtifacts.js
src/hooks/useRelationships.js

src/utils/idGenerator.js
src/utils/formValidator.js
```

### Files to Update (~10)
```
src/App.jsx                    # Add new routes
src/components/layout/Sidebar.jsx  # Dynamic artifact types
src/pages/Dashboard.jsx        # Dynamic stats
src/pages/KnowledgeGraphPage.jsx # Dynamic node types
src/pages/Search.jsx           # Dynamic filters
src/pages/ArtifactDetail.jsx   # Dynamic rendering
src/components/graph/KnowledgeGraph.jsx
src/components/search/SearchResult.jsx
```

---

## Questions for You

1. **Relationship Types**: Should users also be able to create custom relationship types, or should we have a fixed set (identifies, implements, tests, etc.)?

2. **Artifact Type Templates**: Should we provide pre-built templates like "SAP Migration", "Agile Project", "Research Project" that users can import?

3. **Module/Category**: Do you want to keep the concept of "Module" (FI, MM, SD) as a system-level field, or should that also be a user-defined attribute?

4. **Multi-tenancy**: Is this single-project or should one Konvyx instance support multiple projects with different artifact type configurations?

Let me know your thoughts and I'll start implementing!

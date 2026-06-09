---
description: "Master task list for Iterate project implementation"
---

# Tasks: Iterate Master Plan

**Input**: Development Roadmap from `@MAIN.md`
**Prerequisites**: Node.js 18+, MongoDB 6.0+

## Phase 1: Core Foundation (Setup & Basic CRUD)

**Purpose**: Initialize the project, setup database connection, and build project management features.

- [x] T001 Initialize Next.js 15 project with TypeScript & Tailwind
- [x] T002 Install dependencies: `mongodb`, `zod`, `zustand`, `swr`, `lucide-react`, `shadcn/ui`
- [x] T003 Configure environment variables (`.env.local`) for MongoDB & Gemini API
- [x] T004 [P] Implement `lib/db/mongodb.ts` connection singleton
- [x] T005 [P] Create `types/project.ts` and `types/version.ts` definitions
- [x] T006 Implement API: `GET /api/projects` (List)
- [x] T007 Implement API: `POST /api/projects` (Create)
- [x] T008 Implement API: `GET /api/projects/:id` (Details)
- [x] T009 Implement API: `PATCH /api/projects/:id` (Update)
- [x] T010 Implement API: `DELETE /api/projects/:id` (Soft Delete)
- [x] T011 Build UI: `components/shared/Navbar.tsx` (Frosted glass)
- [x] T012 Build UI: `app/(dashboard)/projects/page.tsx` (Project List)
- [x] T013 Build UI: `components/projects/CreateProjectModal.tsx`

**Checkpoint**: User can create, view, and delete projects locally.

---

## Phase 2: Document Editor

**Purpose**: specific rich text editing environment with auto-save.

- [x] T014 Install and configure `@monaco-editor/react`
- [x] T015 Build `components/editor/MonacoEditor.tsx` wrapper
- [x] T016 Implement Auto-save logic (Debounce hook) in `app/(dashboard)/projects/[id]/page.tsx`
- [x] T017 Build `components/editor/StatisticsBar.tsx` (Word/Char count)
- [x] T018 Build `components/shared/SaveStatus.tsx` (Saving/Saved indicators)
- [x] T019 [P] Implement keyboard shortcuts (Ctrl+S)

**Checkpoint**: User can edit text with real-time saving and stats.

---

## Phase 3: AI Integration Foundation

**Purpose**: Connect to Gemini and implement the core Action-Modification loop.

- [x] T020 Install `@google/generative-ai` and `rate-limiter-flexible`
- [x] T021 Implement `lib/ai/gemini.ts` client configuration
- [x] T022 Define AI Roles/Prompts in `lib/ai/roles.ts` (Critic, Editor)
- [x] T023 Implement API: `POST /api/ai/generate` with Zod validation for structured output
- [x] T024 Build `components/ai/ActionSelector.tsx`
- [x] T025 Build `components/ai/ModificationCard.tsx`
- [x] T026 Build `components/editor/DiffViewer.tsx` (using `diff` package)
- [x] T027 Implement Client State: `useModificationStore` (Zustand)

**Checkpoint**: User can select an action and see AI-generated suggestions (JSON) in the UI.

---

## Phase 4: Review & Merge System

**Purpose**: The "Human-in-the-Loop" workflow—approving changes and merging them.

- [x] T028 Build `components/ai/BucketList.tsx` (Staging area)
- [x] T029 Implement Approval/Rejection logic in Zustand store
- [x] T030 Implement `lib/ai/orchestrator.ts` for the "Merger" role
- [x] T031 Implement API: `POST /api/ai/merge` (Apply changes + Create Version)
- [x] T032 Build `components/ai/ApplyChangesButton.tsx` with confirmation
- [x] T033 Handle Merge response: Update Editor content & clear Bucket

**Checkpoint**: User can approve suggestions and merge them into the document.

---

## Phase 5: Version Control System

**Purpose**: Safety net with checkpoints and restoration.

- [x] T034 Implement API: `GET /api/versions/:projectId`
- [x] T035 Implement API: `POST /api/versions` (Manual Checkpoint)
- [x] T036 Implement API: `POST /api/versions/:id/restore`
- [x] T037 Build `components/versions/VersionHistory.tsx` sidebar/modal
- [x] T038 Build `components/versions/VersionPreview.tsx` (Read-only view)
- [x] T039 Integrate Version Restore with Editor State

**Checkpoint**: Full version history with restore capability.

---

## Phase 6: Polish & Optimization

**Purpose**: Refinement for Version 1.0.0 release.

- [x] T040 Review Accessibility (Aria labels, focus states)
- [x] T041 Optimize Load Times (Lazy load Monaco)
- [x] T042 Error Handling Polish (Toast notifications for all API errors)
- [x] T043 Final Design Review (Spacing, Colors, Frosted Glass)
- [x] T044 Documentation (User Guide in README)

**Checkpoint**: Production-ready local application.

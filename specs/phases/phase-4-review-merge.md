# Phase 4 Specification: Review & Merge System

**Phase**: 4
**Goal**: Implement the Human-in-the-Loop workflow: Approve modifications, stage them, and merge into the document.
**Prerequisites**: Phase 3 complete.

## 1. Objectives
- Build the "Bucket List" (Staging Area).
- Implement Approve/Reject state logic.
- Implement the "Merger" AI role to apply changes intelligently.
- Update the document content safely.

## 2. Technical Implementation

### 2.1 State Management (Zustand)
- **Store**: `useModificationStore`
- **Actions**:
  - `approve(id)`: Move from `generated` to `approved`.
  - `reject(id)`: Remove from `generated`.
  - `clearBucket()`: Empty `approved`.

### 2.2 Bucket List UI (`components/ai/BucketList.tsx`)
- Display a summary of approved changes.
- "Apply X Changes" button (Disabled if empty).

### 2.3 Merger Logic (`api/ai/merge/`)
- **Role**: `Merger` (System Prompt).
- **Task**: Take Original Text + List of Approved Changes -> Return New Text.
- **Why AI?**: Simple string replacement fails if context changes or if changes overlap. AI smooths the integration.

### 2.4 Merge Workflow
1. User clicks "Apply".
2. Frontend sends: `originalContent`, `approvedModifications`.
3. Backend calls Gemini `Merger` role.
4. Backend receives `mergedContent`.
5. Backend creates a new **Version Checkpoint** (see Phase 5).
6. Backend updates Project `currentContent`.
7. Frontend updates Editor and clears buckets.

## 3. Tasks
- [x] T028 Build BucketList UI
- [x] T029 Implement Approval Logic
- [x] T030 Implement Merger Role (Orchestrator)
- [x] T031 Implement Merge API
- [x] T032 Build Apply Button
- [x] T033 Handle Merge Response

## 4. Verification Criteria
- [ ] Approved items move to the Bucket List.
- [ ] Clicking "Apply" successfully updates the editor text.
- [ ] The merged text reads naturally and incorporates the changes.

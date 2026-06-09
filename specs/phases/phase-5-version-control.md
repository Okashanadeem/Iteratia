# Phase 5 Specification: Version Control System

**Phase**: 5
**Goal**: Implement a robust checkpoint system to allow users to restore previous versions of their document.
**Prerequisites**: Phase 4 complete.

## 1. Objectives
- Create the `Version` data model and collection.
- Trigger checkpoints automatically on Merge.
- Allow manual checkpoints.
- Build UI to view history and restore versions.

## 2. Technical Implementation

### 2.1 Data Model
File: `types/version.ts`
```typescript
export interface Version {
  id: string;
  projectId: string;
  content: string;
  source: 'manual' | 'ai-merge' | 'restore';
  message?: string;
  createdAt: Date;
  // metadata...
}
```

### 2.2 API Routes (`app/api/versions/`)
- **POST `/`**: Create a checkpoint manually.
- **GET `/:projectId`**: List versions (newest first).
- **POST `/:id/restore`**:
  1. Fetch Version `X`.
  2. Create a *new* Version `Y` (Source: 'restore', Content: X.content).
  3. Update Project `currentContent`.
  4. Return success.

### 2.3 User Interface
- **History Sidebar/Modal**: List versions with timestamp, source, and message.
- **Preview Mode**: Read-only view of a version's content (Diff vs Current is optional but nice).
- **Restore Button**: "Restore this version".

## 3. Tasks
- [x] T034 Implement List Versions API
- [x] T035 Implement Create Checkpoint API
- [x] T036 Implement Restore API
- [x] T037 Build Version History UI
- [x] T038 Build Version Preview
- [x] T039 Connect Restore to Editor

## 4. Verification Criteria
- [ ] A new version is created automatically every time AI changes are applied.
- [ ] User can manually create a saved version.
- [ ] User can restore an old version, and the Editor updates immediately.

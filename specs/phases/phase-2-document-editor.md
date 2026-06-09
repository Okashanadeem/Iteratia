# Phase 2 Specification: Document Editor

**Phase**: 2
**Goal**: specific rich text editing environment using Monaco Editor with real-time auto-saving.
**Prerequisites**: Phase 1 complete.

## 1. Objectives
- Integrate `@monaco-editor/react`.
- Implement a distraction-free editor UI.
- Create a "debounced" auto-save mechanism.
- Display real-time document statistics.

## 2. Technical Implementation

### 2.1 Editor Component (`components/editor/MonacoEditor.tsx`)
- **Wrapper**: Wrap the Monaco instance to handle resizing and theme injection.
- **Config**:
  - `minimap: { enabled: false }` (Clean look)
  - `wordWrap: 'on'`
  - `lineNumbers: 'off'` (or configurable)
  - `fontFamily`: 'JetBrains Mono'

### 2.2 Auto-Save Logic
- **Hook**: `useDebounce` (custom hook) or `lodash.debounce`.
- **Flow**:
  1. User types -> State updates immediately.
  2. Wait 3 seconds (configurable) of inactivity.
  3. Trigger `PATCH /api/projects/:id` with new content.
  4. Update `SaveStatus` indicator.

### 2.3 Status Indicators (`components/shared/SaveStatus.tsx`)
- **States**:
  - `saved`: "Saved" (Green check or muted text)
  - `saving`: "Saving..." (Spinner)
  - `error`: "Error saving" (Red, retry option)

### 2.4 Statistics (`components/editor/StatisticsBar.tsx`)
- **Logic**: Simple regex split by whitespace for word count.
- **Placement**: Bottom bar or overlay.

## 3. Tasks
- [x] T014 Install `@monaco-editor/react`
- [x] T015 Build `MonacoEditor` component
- [x] T016 Implement Auto-save logic
- [x] T017 Build `StatisticsBar`
- [x] T018 Build `SaveStatus`
- [x] T019 Add Ctrl+S shortcut (Force save)

## 4. Verification Criteria
- [ ] Typing in the editor updates the word count instantly.
- [ ] Stop typing triggers a save request after 3 seconds.
- [ ] Reloading the page restores the exact content.
- [ ] Ctrl+S immediately triggers a save.

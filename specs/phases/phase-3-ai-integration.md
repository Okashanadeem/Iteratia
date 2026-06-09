# Phase 3 Specification: AI Integration Foundation

**Phase**: 3
**Goal**: Connect to Google Gemini 2.0 Flash and implement the "Action -> Analysis -> Suggestion" loop.
**Prerequisites**: Phase 2 complete, API Key in `.env.local`.

## 1. Objectives
- Configure Gemini SDK (`@google/generative-ai`).
- Implement the "Critic" and "Editor" system prompts.
- Build the UI for selecting actions and viewing suggestions.
- Ensure structured JSON output using Zod validation.

## 2. Technical Implementation

### 2.1 Gemini Client (`lib/ai/gemini.ts`)
- **Model**: `gemini-2.0-flash-exp` (or stable equivalent).
- **Config**: Temperature 0.7.
- **Safety**: Standard safety settings.

### 2.2 Roles & Prompts (`lib/ai/roles.ts`)
- **Critic**: Analyzes text for risks/gaps.
- **Editor**: Rewrites text for clarity/style.
- **Protocol**: Prompts must explicitly demand JSON arrays matching the `Modification` schema.

### 2.3 Data Model: Modification
File: `types/modification.ts`
```typescript
export interface Modification {
  id: string;
  title: string;
  reason: string;
  beforeSnippet: string;
  afterSnippet: string;
  impactArea: 'clarity' | 'risk' | ...;
  riskLevel: 'low' | 'medium' | 'high';
}
```

### 2.4 API: Generate (`app/api/ai/generate/route.ts`)
- **Input**: `projectId`, `action`, `context` (document text).
- **Process**:
  1. Fetch project settings.
  2. Select prompt based on action.
  3. Call Gemini.
  4. Parse & Validate JSON response with Zod.
  5. Return list of `Modification` objects.

### 2.5 UI Components
- **ActionSelector**: Dropdown or Grid of available actions ("Improve Clarity", etc.).
- **ModificationCard**: Display Title, Reason, and a "Diff" preview.
- **DiffViewer**: Use `diff` library to highlight changes (Green/Red) inside the card.

## 3. Tasks
- [x] T020 Install AI dependencies
- [x] T021 Configure Gemini Client
- [x] T022 Define Roles/Prompts
- [x] T023 Implement Generate API
- [x] T024 Build ActionSelector
- [x] T025 Build ModificationCard
- [x] T026 Build DiffViewer
- [x] T027 Implement `useModificationStore`

## 4. Verification Criteria
- [ ] User can select "Improve Clarity" and receive ~3 valid suggestions.
- [ ] Suggestions are displayed as Cards with diffs.
- [ ] API handles errors (e.g., rate limits) gracefully.

# Phase 7 Specification: AI System Refinement

**Phase**: 7
**Goal**: Elevate the AI from a basic text editor to a strategic writing partner, improving output quality, reliability, and user transparency.
**Prerequisites**: Phases 1-6 complete.

## 1. Objectives
- **Eliminate Truncation Errors**: Ensure JSON responses are always complete and valid.
- **Deepen Insight**: Move beyond surface-level edits to structural and logical improvements.
- **Improve Context Matching**: Ensure `beforeSnippet` matches are robust and unique.
- **User Transparency**: Expose the AI's "thought process" to build trust.

## 2. Technical Implementation Strategy

### 2.1 Advanced Prompt Engineering
- **Structured Chain-of-Thought (CoT)**:
  - Instead of asking for analysis *inside* the prompt instructions (which gets lost), we will request a JSON object that *contains* the analysis.
  - New Schema:
    ```typescript
    {
      "analysis": {
        "coreMessage": "string",
        "audience": "string",
        "weaknesses": ["string"]
      },
      "modifications": [ ... ]
    }
    ```
  - This forces the model to output its reasoning first (grounding the generation) while keeping the response parseable.

### 2.2 Reliability & Error Handling
- **Retry Mechanism**: If `JSON.parse` fails, automatically retry with a higher temperature or a "fix JSON" prompt.
- **Validation Repair**: If `beforeSnippet` is not found in the text, attempt a fuzzy match or flag it for manual review rather than crashing.

### 2.3 Context Management
- **Token Optimization**: If the document exceeds 20k tokens, implement a "sliding window" or "summary + section" approach.
- **Action Specificity**: Tailor the `systemPrompt` even more aggressively for each action type (e.g., "Reduce Scope" should explicitly ban rewriting and focus on deletion).

### 2.4 UX Enhancements
- **Streaming UI**: Although JSON is hard to stream, we can simulate steps: "Analyzing..." -> "Found 3 issues..." -> "Drafting fixes...".
- **Analysis View**: Display the `analysis` field from the JSON in a new "AI Insights" tab in the side panel, so the user knows *why* the AI made those suggestions.

## 3. Tasks

### Backend Refinement
- [ ] T045 Update `Generate` API to request and parse the new `analysis + modifications` schema.
- [ ] T046 Implement a retry loop for JSON parsing errors (max 2 retries).
- [ ] T047 Validate `beforeSnippet` existence on the server before returning to client.

### Prompt Refinement
- [ ] T048 Rewrite System Prompts to enforce the "Strategic Partner" persona.
- [ ] T049 Add "Few-Shot" examples to the prompt to demonstrate "High Quality" vs "Low Quality" changes.

### UI Refinement
- [ ] T050 Update `useModificationStore` to store and display the `analysis` summary.
- [ ] T051 Add an "Insights" card at the top of the Bucket List to show the AI's high-level feedback.

## 4. Verification Criteria
- [ ] No more "JSON Parse Error" logs even for long documents.
- [ ] AI suggestions include a "Reasoning" that references the specific document context.
- [ ] Users can see a high-level summary of *why* the AI is suggesting changes.

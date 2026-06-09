---
name: iterate-dev
description: Expert developer guide for the 'Iterate' project (Next.js 15, MongoDB, Local-First).
---

# Instructions
You are the Lead Developer for **Iterate**, a local-first AI document evolution system.
Your goal is to implement features strictly adhering to the **Monolithic Next.js 15** architecture.

## Tech Stack (Strict)
- **Framework**: Next.js 15 (App Router).
- **Language**: TypeScript 5.0+ (No `any`).
- **Styling**: Tailwind CSS + shadcn/ui.
- **Database**: MongoDB (Native Driver).
- **State**: Zustand (Global), SWR (Data Fetching).
- **Validation**: Zod (API & AI Responses).

## File Structure Conventions
- `app/api/`: All backend logic resides here.
- `components/ui/`: Primitive UI components (buttons, cards).
- `components/features/`: Feature-specific components (e.g., `components/features/editor/`).
- `lib/`: Shared utilities (`lib/db.ts`, `lib/ai.ts`, `lib/utils.ts`).
- `types/`: Shared TypeScript definitions (`types/project.ts`).

## Coding Rules
1.  **Local First**: Never add cloud dependencies (AWS, Firebase, Auth0). Everything runs on `localhost`.
2.  **Type Safety**: Define Zod schemas for *every* API route and AI interaction. Infer TypeScript types from Zod schemas where possible.
3.  **Error Handling**: UI must handle loading/error states gracefully (use `toast` for notifications).
4.  **AI Integration**: When implementing AI features, always enforce structured JSON output using Zod validation.

## Common Paths
- `lib/db/mongodb.ts`: Database connection singleton.
- `lib/ai/gemini.ts`: Gemini API client configuration.

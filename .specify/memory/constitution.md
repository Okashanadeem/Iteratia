# Iterate Project Constitution

## Core Principles

### I. Local-First & Data Sovereignty
All data must reside locally on the user's machine. The application must not depend on external cloud storage or authentication services (except for the stateless Gemini API).
- **Database**: Local MongoDB (localhost:27017).
- **Authentication**: None required; single-user local context.
- **State**: User owns their data completely; no telemetry or remote logging.

### II. Simplicity & Monolithic Architecture
The system is a monolithic Next.js application. Microservices are explicitly forbidden to minimize complexity for local deployment.
- **Framework**: Next.js 15 (App Router).
- **Language**: TypeScript 5.0+ (Strict mode).
- **API**: Internal Next.js API routes (`app/api/`).

### III. Human-in-the-Loop AI
AI is a tool for suggestion, not decision. Every AI modification must be:
- **Atomic**: Discrete and independently reviewable.
- **Explainable**: Accompanied by reasoning and impact assessment.
- **Reviewable**: Subject to explicit user approval (Approve/Reject) before merging.

### IV. Type Safety & Validation (NON-NEGOTIABLE)
Runtime and compile-time type safety are mandatory to prevent errors in a local environment.
- **Schema Validation**: Zod must be used for all API inputs, outputs, and AI responses.
- **Types**: No `any`; strict TypeScript interfaces for all data models (Project, Version, Modification).

### V. Component-Driven UI
The UI must be consistent, accessible, and responsive.
- **Library**: shadcn/ui (Radix UI + Tailwind CSS).
- **Styling**: Tailwind CSS utility classes.
- **Icons**: Lucide-react.
- **Theme**: Clean, distraction-free, professional aesthetic (Inter font).

## Technology Stack Constraints

- **Frontend**: Next.js 15, React 19, Zustand (State), SWR (Fetching).
- **Backend**: Next.js API Routes, MongoDB Driver (Native), Google Generative AI SDK.
- **Editor**: Monaco Editor.
- **Testing**: User Acceptance Testing (Manual Verification) as primary gate for Phase 1.

## Development Governance

1.  **Convention over Configuration**: Follow standard Next.js App Router directory structure (`app/`, `components/`, `lib/`).
2.  **Stateless AI**: The AI model (Gemini) must not retain user data. Context is passed per request.
3.  **Error Handling**: All AI interactions must handle timeouts, rate limits, and malformed JSON gracefully with user-facing feedback.
4.  **Version Control**: The internal versioning system (checkpoints) is critical. Every merge operation must create a restore point.

**Version**: 1.0.0 | **Ratified**: 2026-02-03
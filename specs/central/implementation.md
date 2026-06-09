# Iterate Development Guidelines

Auto-generated from central project plan. Last updated: 2026-02-03

## Active Technologies

- **Frontend**: Next.js 15 (App Router), React 19
- **Styling**: Tailwind CSS 3.4, shadcn/ui
- **State**: Zustand (Global), SWR (Server State)
- **Database**: MongoDB (Local) via standard `mongodb` driver
- **AI**: Google Gemini 2.0 Flash (`@google/generative-ai`)
- **Validation**: Zod (Strict schema validation for API & AI)
- **Editor**: Monaco Editor (`@monaco-editor/react`)

## Project Structure

```text
iterate/
├── app/
│   ├── api/               # Backend Logic (Next.js Route Handlers)
│   │   ├── projects/
│   │   ├── ai/
│   │   └── versions/
│   ├── (dashboard)/       # App UI Pages
│   └── layout.tsx         # Root Layout (Providers)
├── components/
│   ├── ai/               # AI-specific UI (Cards, Chat)
│   ├── editor/           # Editor & Diff Components
│   └── ui/               # Generic UI (Buttons, Inputs)
├── lib/
│   ├── ai/               # AI Client & Prompts
│   ├── db/               # DB Connection & CRUD
│   └── utils/            # Shared Helpers
└── specs/                # Project Specifications
```

## Commands

```bash
# Development
npm run dev          # Start local dev server (http://localhost:3000)
npm run lint         # Check for linting errors
npm run type-check   # Run TypeScript compiler check

# Database (Ensure MongoDB service is running)
mongosh              # Connect to local DB CLI

# Build
npm run build        # Build for production
npm start            # Start production server
```

## Code Style

### TypeScript
- **Strict Mode**: Enabled. No `any` allowed.
- **Interfaces**: Define all data models in `types/`.
- **Inference**: Use `z.infer<typeof Schema>` for Zod-derived types.

### React / Next.js
- **Server Components**: Default for data fetching.
- **Client Components**: Use `'use client'` only when state/interactivity is needed.
- **Hooks**: Custom hooks for complex logic (e.g., `useAutoSave`).

### AI Integration
- **Structured Output**: AI prompts MUST request JSON.
- **Validation**: AI responses MUST be parsed with Zod before use.
- **Statelessness**: Do not rely on AI memory; pass context with every request.

## Recent Changes

- **Init**: Project structure defined based on Monolithic Next.js architecture.
- **Specs**: Central specifications created in `specs/central/`.
- **Skills**: Gemini CLI skills (`iterate-dev`, `iterate-ui`, etc.) active.

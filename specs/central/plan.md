# Implementation Plan: Iterate (Central Spec)

**Branch**: `main` | **Date**: 2026-02-03 | **Spec**: [MAIN.md](../../MAIN.md)
**Input**: Comprehensive Project Documentation (`MAIN.md`)

## Summary

**Iterate** is a local-first, AI-powered document evolution platform. It enables users to refine documents through structured, atomic modifications suggested by AI (Gemini 2.0 Flash) and reviewed by humans. The system guarantees data sovereignty by storing all data locally in MongoDB and operating without external cloud dependencies (other than the stateless AI API).

## Technical Context

**Language/Version**: TypeScript 5.0+ (Strict Mode)
**Framework**: Next.js 15.0.0 (App Router)
**UI Library**: React 19.0.0, Tailwind CSS 3.4.0, shadcn/ui
**Database**: MongoDB 6.3.0 (Local instance: `mongodb://localhost:27017/iterate`)
**AI Provider**: Google Generative AI SDK (Gemini 2.0 Flash)
**State Management**: Zustand 4.4.0 + SWR 2.2.0
**Editor**: Monaco Editor 0.45.0
**Validation**: Zod 3.22.0 (End-to-end type safety)
**Target Platform**: Localhost (Windows/Mac/Linux), Single User
**Performance Goals**:
- Time to Interactive: < 3.5s
- AI Response: < 3s (P95)
- Auto-save Latency: < 100ms
**Constraints**:
- **Local-First**: No external auth, no cloud storage.
- **Monolithic**: Single Next.js app, no microservices.
- **Strict Types**: No `any`, full Zod validation.

## Constitution Check

- [x] **Local-First**: Data stored in local MongoDB.
- [x] **Simplicity**: Monolithic architecture confirmed.
- [x] **Type Safety**: TypeScript + Zod enforced.
- [x] **Human-in-the-Loop**: UI flow requires manual approval of atomic changes.

## Project Structure

### Documentation

```text
specs/central/
├── plan.md              # This file
├── tasks.md             # Master task list for all phases
└── implementation.md    # Development guidelines and active tech
```

### Source Code

```text
iterate/
├── app/                    # Next.js App Router
│   ├── (dashboard)/       # Layout routes (Projects, Settings)
│   ├── api/               # Internal API Routes (Projects, Versions, AI)
│   └── layout.tsx         # Root layout
├── components/
│   ├── editor/           # Monaco, DiffViewer
│   ├── ai/               # Chat, Modification Cards, BucketList
│   ├── ui/               # shadcn/ui primitives
│   └── shared/           # Navbar, Loaders
├── lib/
│   ├── ai/              # Gemini Client, Orchestrator
│   ├── db/              # MongoDB Connection, Models
│   └── utils/           # Formatting, Validation
├── types/               # Shared TS Interfaces (Project, Version, Modification)
└── public/              # Static assets
```

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| **Monaco Editor** | Need rich text diffing and code editing features. | `textarea` or simple contenteditable lacks diff/syntax capabilities. |
| **MongoDB** | Need flexible document storage for versioning JSON blobs. | `localStorage` is too limited; `SQLite` requires more complex setup for JSON-heavy data in Node. |

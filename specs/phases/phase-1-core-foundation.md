# Phase 1 Specification: Core Foundation

**Phase**: 1
**Goal**: Initialize the project structure, establish the database connection, and implement basic Project Management CRUD operations.
**Prerequisites**: Node.js 18+, MongoDB installed locally.

## 1. Objectives
- Set up Next.js 15 project with TypeScript, Tailwind, and shadcn/ui.
- Establish a robust local MongoDB connection singleton.
- Implement full CRUD API for `Projects`.
- Build the "Project List" and "Create Project" UI.

## 2. Technical Implementation

### 2.1 Project Infrastructure
- **Framework**: Next.js 15 (App Router).
- **Styling**: `globals.css` with Tailwind directives and CSS variables for theming (based on `iterate-ui` skill).
- **Dependencies**: `mongodb`, `zod`, `swr`, `zustand`, `lucide-react`, `clsx`, `tailwind-merge`.

### 2.2 Data Layer (`lib/db/`)
- **`mongodb.ts`**: Global singleton pattern to prevent multiple connections in dev mode.
- **Connection URI**: `mongodb://localhost:27017/iterate`.

### 2.3 Data Models (TypeScript Interfaces)
File: `types/project.ts`
```typescript
export interface Project {
  _id?: string;
  id: string; // nanoid
  title: string;
  description?: string;
  currentContent: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  // ... metadata fields
}
```

### 2.4 API Routes (`app/api/projects/`)
- **GET `/`**: Fetch all projects where `deletedAt` is null. Sort by `updatedAt` desc.
- **POST `/`**: Validate body (Zod), generate `nanoid`, insert into DB.
- **GET `/[id]`**: Fetch specific project by public `id`.
- **PATCH `/[id]`**: Update title, description, or content. Update `updatedAt`.
- **DELETE `/[id]`**: Soft delete (set `deletedAt` to `new Date()`).

### 2.5 User Interface
- **Layout**: `app/(dashboard)/layout.tsx` containing the `Navbar`.
- **Navbar**: Sticky top, frosted glass effect (`bg-white/80 backdrop-blur-md`).
- **Project List**: Grid layout of `ProjectCard` components.
- **Create Modal**: Simple dialog with Title (required) and Description inputs.

## 3. Tasks (from Central Tasks)
- [x] T001 Initialize Next.js 15 project
- [x] T002 Install dependencies
- [x] T003 Configure `.env.local`
- [x] T004 Implement `lib/db/mongodb.ts`
- [x] T005 Create `types/project.ts`
- [x] T006-T010 Implement Projects API (CRUD)
- [x] T011 Build Navbar
- [x] T012 Build Project List Page
- [x] T013 Build Create Project Modal

## 4. Verification Criteria
- [ ] Application starts without errors on `localhost:3000`.
- [ ] MongoDB connection is successful (log message).
- [ ] User can create a project and see it in the list immediately.
- [ ] User can delete a project and it disappears from the active list.

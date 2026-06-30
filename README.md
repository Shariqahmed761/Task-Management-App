# Taskly (Next.js 16 + TypeScript)

This is a port of the original TanStack Start app to **Next.js 16** (App Router) with **TypeScript**, React 19, and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Notes on the conversion

- TanStack Router routes (`src/routes/*`) → Next.js App Router (`src/app/*`):
  - `src/routes/__root.tsx` → `src/app/layout.tsx`
  - `src/routes/index.tsx` → `src/app/page.tsx`
  - Root error/not-found components → `src/app/error.tsx` and `src/app/not-found.tsx`
- `@tanstack/react-router`'s `Link` → `next/link`'s `Link`
- Removed TanStack Start server entry files (`server.ts`, `start.ts`, `router.tsx`, `main.tsx`) since Next.js handles routing/SSR itself.
- React Query was unused by the app logic, so it was dropped along with its provider wiring (the app only used local state + `localStorage`).
- Client-only logic (state, browser `Notification` API, theming) is marked with `"use client"` directives, as required by the App Router.
- Tailwind v4 theme tokens, the "3D" card/button utilities, and custom keyframes were carried over unchanged in `src/app/globals.css`.
- The shadcn/ui component library that shipped in the original zip was mostly unused dead code — only `Toaster` (sonner) is wired up, so the rest was not ported. Run `npx shadcn@latest add <component>` if you need more later.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- TypeScript
- Tailwind CSS v4
- sonner (toasts)
- lucide-react (icons)

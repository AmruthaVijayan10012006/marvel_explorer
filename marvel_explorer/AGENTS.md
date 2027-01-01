<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Marvel Explorer — Agent Guide

## Purpose
`marvel_explorer` is a Next.js App Router web app for browsing and exploring Marvel characters, stories, and universes.

## Stack
- **Framework:** Next.js `16.5.3` (App Router, Turbopack, `cacheComponents: true`)
- **UI:** React `19.3.1`, TypeScript (`strict: true`)
- **Styling:** Tailwind CSS `4.3.3` via `@tailwindcss/turbopack`
- **Fonts:** `Geist` and `Geist_Mono` via `next/font/google`
- **Linting:** ESLint `^10` with `eslint-config-next`

## Folders
- `app/` — routes, `layout.tsx`, `template.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`, `globals.css`
- `components/` — reusable UI components (`Header`, `NavLink`, `ThemeToggle`, `Toast`, `EmptyState`, `ErrorState`, `SaveButton`, `ConfirmDeleteModal`, `ValidatedField`, `RevealOnScroll`)
- `public/` — static assets (SVGs, images)
- `agent-tasks/` — repeatable guides for new pages, new components, and pre-commit review

## How to Run
- `npm run dev` — start local dev server (`http://localhost:3000`)
- `npm run build` — production build check
- `npm run lint` — ESLint check

## Style & UX Rules
- Use CSS variables and `@theme inline` tokens in `app/globals.css`; keep dark mode working via `.dark` / `data-theme="dark"`.
- Maintain visible `:focus-visible` outlines, hover/active/disabled states, and `prefers-reduced-motion: reduce` support.
- Minimum tap target size: `44px` (`h-11` / `min-h-11`).
- Use `next/image` with `sizes` and `alt` text; use `ExternalLink` (`rel="noopener noreferrer"`) for new-tab links.
- Prefer Server Components by default; add `"use client"` only when hooks or browser APIs are required.

## What Not to Touch
- Do not edit `next-env.d.ts` or commit `.next/` / `node_modules/`.
- Do not remove the `BEGIN:nextjs-agent-rules` or `BEGIN:nextjs-agent-upgrade` blocks in `AGENTS.md`.
- Do not delete `app/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx`, or `app/loading.tsx`.

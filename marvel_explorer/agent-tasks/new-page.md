# Task Guide: New Page

1. Create `app/<route>/page.tsx` as a Server Component by default.
2. Export `metadata` (`title`, `description`, `openGraph`) for SEO.
3. Use a single `<h1>` and keep heading levels sequential (`h1` → `h2` → `h3`).
4. Add responsive padding and spacing (`px-6 sm:px-16`, `max-w-3xl`) so it works cleanly at `360px`, `768px`, and `1280px`.
5. If the page loads data, add `app/<route>/loading.tsx` using `.skeleton` placeholders matching the final layout.
6. Add `app/<route>/error.tsx` reusing `<ErrorState onRetry={reset} />`.
7. Add `<BackLink href="/" />` for sub-pages and `<EmptyState />` for empty lists.
8. Add the route to `components/Header.tsx` using `<NavLink />` if it is a top-level destination.
9. Run `npm run lint` and verify keyboard focus order and dark mode.

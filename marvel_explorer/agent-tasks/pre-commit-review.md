# Task Guide: Pre-Commit Review

Before committing changes, verify:

- [ ] `npm run lint` passes with 0 errors and 0 warnings.
- [ ] `npm run build` succeeds (if routes, config, or types changed).
- [ ] No unused imports, dead code, or unused packages added to `package.json`.
- [ ] Layout checked at `360px`, `768px`, and `1280px` (no horizontal overflow or overlap).
- [ ] Light and dark modes both maintain readable contrast.
- [ ] Focus ring is visible when tabbing through interactive elements.
- [ ] All images have `alt` text and `sizes`.
- [ ] All external `target="_blank"` links include `rel="noopener noreferrer"`.
- [ ] New routes include `metadata`, `loading.tsx`, and `error.tsx`.
- [ ] `AGENTS.md` auto-generated Next.js blocks are intact.

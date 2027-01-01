# Task Guide: New Component

1. Place reusable components in `components/<ComponentName>.tsx`.
2. Keep it a Server Component unless it needs React hooks, event handlers, or browser APIs (then add `"use client"` at line 1).
3. Type all props explicitly with TypeScript interfaces; avoid `any`.
4. Ensure interactive elements have:
   - Visible `:focus-visible` ring (inherited from `app/globals.css`)
   - Minimum `44px` tap target (`min-h-11` / `h-11`)
   - Proper `aria-label` for icon-only buttons
5. Support both light and dark modes using Tailwind `dark:` variants or CSS variables.
6. Use `next/image` with `sizes` and `alt` text for images, and `ExternalLink` for new-tab links.
7. Respect `prefers-reduced-motion: reduce` for any custom animations.
8. Run `npm run lint` after creating or updating the component.

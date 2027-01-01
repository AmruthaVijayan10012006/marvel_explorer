import { NavLink } from "@/components/NavLink";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-black/[.08] bg-background/85 backdrop-blur-sm dark:border-white/[.12]">
      <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between gap-4 px-6 sm:px-8">
        <nav aria-label="Main navigation" className="flex items-center gap-6">
          <NavLink href="/" className="inline-flex min-h-11 items-center text-sm">
            Marvel Explorer
          </NavLink>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

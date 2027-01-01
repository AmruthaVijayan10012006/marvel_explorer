import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-24 font-sans dark:bg-black">
      <div className="flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border border-black/[.08] bg-white p-8 text-center dark:border-white/[.12] dark:bg-zinc-950">
        <span className="text-sm font-semibold tracking-widest text-zinc-500 dark:text-zinc-400">
          404
        </span>
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-black dark:text-zinc-50">
            Page not found
          </h1>
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            The page you are looking for doesn&apos;t exist or may have been moved.
          </p>
        </div>
        <Link
          href="/"
          className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-6 text-sm font-medium text-background hover:bg-[#383838] dark:hover:bg-[#ccc]"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}

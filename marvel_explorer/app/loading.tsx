export default function Loading() {
  return (
    <div
      className="flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black"
      role="status"
      aria-label="Loading content"
    >
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="skeleton h-5 w-[100px]" aria-hidden="true" />
        <div className="flex flex-col items-center gap-6 sm:items-start w-full">
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <div className="skeleton h-8 w-full" aria-hidden="true" />
            <div className="skeleton h-8 w-3/4" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-2.5 w-full max-w-md">
            <div className="skeleton h-5 w-full" aria-hidden="true" />
            <div className="skeleton h-5 w-5/6" aria-hidden="true" />
          </div>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row w-full sm:w-auto">
          <div
            className="skeleton h-12 w-full md:w-[158px] rounded-full"
            aria-hidden="true"
          />
          <div
            className="skeleton h-12 w-full md:w-[158px] rounded-full"
            aria-hidden="true"
          />
        </div>
      </main>
    </div>
  );
}

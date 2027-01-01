"use client";

import { ErrorState } from "@/components/ErrorState";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <ErrorState
          title="Oops — something went wrong"
          message="The app ran into an unexpected error. Please try reloading this view."
          onRetry={reset}
          showHomeLink={false}
        />
      </body>
    </html>
  );
}

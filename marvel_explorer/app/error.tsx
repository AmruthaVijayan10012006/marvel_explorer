"use client";

import { useEffect } from "react";
import { ErrorState } from "@/components/ErrorState";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <ErrorState
      title="We couldn't load this page"
      message="Something unexpected happened on our end. You can retry now, or head back home."
      onRetry={reset}
    />
  );
}

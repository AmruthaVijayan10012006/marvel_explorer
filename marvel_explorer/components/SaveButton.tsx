"use client";

import type { ButtonHTMLAttributes } from "react";

interface SaveButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isSaving?: boolean;
  savingLabel?: string;
}

export function SaveButton({
  isSaving = false,
  savingLabel = "Saving...",
  disabled,
  children = "Save",
  className = "",
  ...props
}: SaveButtonProps) {
  const isDisabled = Boolean(disabled || isSaving);

  return (
    <button
      type="submit"
      disabled={isDisabled}
      aria-busy={isSaving}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background hover:bg-[#383838] dark:hover:bg-[#ccc] ${className}`}
      {...props}
    >
      {isSaving && (
        <svg
          className="h-4 w-4 animate-spin motion-reduce:animate-none"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v3a5 5 0 00-5 5H4z"
          />
        </svg>
      )}
      <span>{isSaving ? savingLabel : children}</span>
    </button>
  );
}

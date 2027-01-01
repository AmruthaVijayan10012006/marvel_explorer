"use client";

import { useState } from "react";

interface ValidatedFieldProps {
  id: string;
  label: string;
  type?: "text" | "email" | "password" | "search" | "url";
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  placeholder?: string;
  error?: string;
}

export function ValidatedField({
  id,
  label,
  type = "text",
  value,
  onChange,
  required = false,
  placeholder,
  error,
}: ValidatedFieldProps) {
  const [touched, setTouched] = useState(false);

  const computedError =
    error ??
    (required && value.trim().length === 0
      ? `${label} is required.`
      : undefined);

  const showError = touched && Boolean(computedError);
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="text-sm font-medium text-black dark:text-zinc-100"
      >
        {label}
        {required && (
          <span className="ml-0.5 text-red-600 dark:text-red-400" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setTouched(true)}
        aria-invalid={showError}
        aria-describedby={showError ? errorId : undefined}
        className={`h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-black placeholder:text-zinc-400 dark:bg-zinc-950 dark:text-zinc-50 ${
          showError
            ? "border-red-500 dark:border-red-400"
            : "border-black/[.12] dark:border-white/[.16]"
        }`}
      />
      {showError && (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-medium text-red-600 dark:text-red-400"
        >
          {computedError}
        </p>
      )}
    </div>
  );
}

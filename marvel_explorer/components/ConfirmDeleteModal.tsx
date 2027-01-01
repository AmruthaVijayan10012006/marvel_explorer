"use client";

import { useEffect } from "react";

interface ConfirmDeleteModalProps {
  isOpen: boolean;
  itemName: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDeleteModal({
  isOpen,
  itemName,
  onConfirm,
  onCancel,
}: ConfirmDeleteModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
    >
      <div className="animate-enter flex w-full max-w-sm flex-col gap-5 rounded-2xl border border-black/[.08] bg-white p-6 shadow-xl dark:border-white/[.12] dark:bg-zinc-950">
        <div className="flex flex-col gap-2">
          <h2
            id="confirm-delete-title"
            className="text-lg font-semibold text-black dark:text-zinc-50"
          >
            Delete &ldquo;{itemName}&rdquo;?
          </h2>
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            This will remove <strong className="font-medium text-foreground">{itemName}</strong>. You can&apos;t undo this action after confirming.
          </p>
        </div>
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex h-10 items-center justify-center rounded-full border border-black/[.12] px-4 text-sm font-medium text-foreground hover:bg-black/[.04] dark:border-white/[.16] dark:hover:bg-[#1a1a1a]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex h-10 items-center justify-center rounded-full bg-red-600 px-4 text-sm font-medium text-white hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

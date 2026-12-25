import { SearchX } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  icon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  icon,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center text-center rounded-2xl border border-dashed border-neutral-300 dark:border-zinc-700 bg-neutral-50/70 dark:bg-zinc-900/50 px-6 py-14"
    >
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-neutral-500 dark:text-neutral-400">
        {icon ?? <SearchX className="h-5 w-5" />}
      </div>
      <h3 className="font-display text-xl font-bold text-black dark:text-white">
        {title}
      </h3>
      <p className="mt-2 max-w-md font-satoshi text-sm text-neutral-600 dark:text-neutral-400">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-black dark:bg-white px-5 py-2.5 font-satoshi text-xs font-medium text-white dark:text-black transition hover:opacity-85 cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

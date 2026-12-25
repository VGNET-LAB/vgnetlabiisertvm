import { cn } from "@/lib/utils";

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-md bg-neutral-200/80 dark:bg-zinc-800/80",
        className
      )}
    />
  );
}

export function PublicationCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="p-6 bg-white dark:bg-zinc-900 rounded-xl border border-neutral-200 dark:border-zinc-800 space-y-3 min-h-[116px]"
    >
      <div className="flex justify-between items-start gap-4">
        <div className="space-y-2 flex-1">
          <Skeleton className="h-5 w-4/5" />
          <Skeleton className="h-5 w-2/3" />
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-8 w-8 rounded-full" />
        </div>
      </div>
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}

export function TeamCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-white dark:bg-zinc-950 rounded-xl p-6 border border-neutral-200 dark:border-zinc-800 text-center space-y-4 min-h-[256px]"
    >
      <Skeleton className="w-28 h-28 mx-auto rounded-full" />
      <div className="space-y-2 flex flex-col items-center">
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-3 w-48 mt-2" />
        <Skeleton className="h-3 w-40" />
      </div>
    </div>
  );
}

export function ProjectCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="bg-white dark:bg-zinc-900 rounded-2xl border border-neutral-200 dark:border-zinc-800 overflow-hidden min-h-[320px] flex flex-col"
    >
      <Skeleton className="h-44 w-full rounded-none" />
      <div className="p-6 space-y-3 flex-1">
        <div className="flex items-center justify-between gap-2">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-4 w-12" />
        </div>
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    </div>
  );
}

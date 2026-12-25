import { PublicationCardSkeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 py-24 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="h-10 w-64 animate-pulse rounded-lg bg-neutral-200 dark:bg-zinc-800 mx-auto" />
        <div className="space-y-4 pt-8">
          <PublicationCardSkeleton />
          <PublicationCardSkeleton />
          <PublicationCardSkeleton />
        </div>
      </div>
    </div>
  );
}

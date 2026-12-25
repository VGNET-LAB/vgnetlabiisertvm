"use client";

import { motion } from "framer-motion";
import { Bookmark, ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { PublicationCardSkeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import type { PaginationMeta, PublicationRecord, PublicationType } from "@/lib/db";

const PAGE_SIZE = 10;

export default function Publications() {
  const [tab, setTab] = useState<PublicationType>("journals");
  const [searchInput, setSearchInput] = useState("");
  const debouncedQuery = useDebounce(searchInput, 300);
  const [page, setPage] = useState(1);
  const [savedOnly, setSavedOnly] = useState(false);

  const [papers, setPapers] = useState<PublicationRecord[]>([]);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: PAGE_SIZE,
    total: 0,
    totalPages: 1,
    hasNext: false,
    hasPrev: false,
  });
  const [counts, setCounts] = useState<Record<PublicationType | "all", number>>({
    all: 0,
    journals: 0,
    conferences: 0,
    patents: 0,
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [bookmarkError, setBookmarkError] = useState<string | null>(null);

  const requestKey = `${tab}:${page}:${debouncedQuery.trim()}:${savedOnly}:${refreshTick}`;
  const loading = loadedKey !== requestKey;

  // Load initial bookmarks once
  useEffect(() => {
    let active = true;
    fetch("/api/publications/bookmark")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.bookmarks)) {
          setBookmarkedIds(new Set(data.bookmarks));
        }
      })
      .catch(() => {
        // Non-blocking
      });
    return () => {
      active = false;
    };
  }, []);

  const loadPublications = useCallback(async (signal?: AbortSignal) => {
    const params = new URLSearchParams({
      type: tab,
      page: String(page),
      limit: String(PAGE_SIZE),
    });
    if (debouncedQuery.trim()) {
      params.set("q", debouncedQuery.trim());
    }
    if (savedOnly) {
      params.set("bookmarked", "true");
    }

    const res = await fetch(`/api/publications?${params.toString()}`, { signal });
    if (!res.ok) {
      throw new Error(`Request failed (${res.status})`);
    }
    return res.json();
  }, [tab, page, debouncedQuery, savedOnly]);

  useEffect(() => {
    const controller = new AbortController();
    loadPublications(controller.signal)
      .then((json) => {
        setError(null);
        setPapers(json.data ?? []);
        if (json.pagination) setPagination(json.pagination);
        if (json.counts) setCounts(json.counts);
        setLoadedKey(requestKey);
      })
      .catch((err) => {
        if (err?.name === "AbortError") return;
        setError("Unable to load publications right now. Please try again.");
        setLoadedKey(requestKey);
      });

    return () => controller.abort();
  }, [loadPublications, requestKey]);

  // Optimistic UI bookmark toggle with automatic rollback on failure
  const handleToggleBookmark = async (id: string) => {
    setBookmarkError(null);
    const wasBookmarked = bookmarkedIds.has(id);

    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (wasBookmarked) next.delete(id);
      else next.add(id);
      return next;
    });

    try {
      const res = await fetch("/api/publications/bookmark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      if (!res.ok) throw new Error("Failed to save bookmark");
      const data = await res.json();
      if (Array.isArray(data?.bookmarks)) {
        setBookmarkedIds(new Set(data.bookmarks));
      }
      if (savedOnly) {
        setRefreshTick((t) => t + 1);
      }
    } catch {
      // Rollback optimistic update
      setBookmarkedIds((prev) => {
        const reverted = new Set(prev);
        if (wasBookmarked) reverted.add(id);
        else reverted.delete(id);
        return reverted;
      });
      setBookmarkError("Could not update bookmark. Change reverted.");
    }
  };

  const resetFilters = () => {
    setSearchInput("");
    setSavedOnly(false);
    setPage(1);
  };

  return (
    <div className="flex flex-col min-h-screen pb-24 bg-white dark:bg-zinc-950">
      <section className="relative min-h-[28vh] sm:h-[36vh] flex items-center justify-center overflow-hidden bg-neutral-50 dark:bg-zinc-900 px-4">
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-display text-black dark:text-white"
          >
            Publications
          </motion.h1>
        </div>
      </section>

      <section className="py-12 sm:py-24 bg-white dark:bg-zinc-950">
        <div className="max-w-4xl mx-auto px-4 space-y-8 sm:space-y-10">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-black dark:text-white">
              Research Output
            </h2>
            <a
              href="https://scholar.google.com/citations?user=-OhGCOoAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-black dark:text-white font-satoshi font-medium hover:underline"
            >
              Google Scholar &rarr;
            </a>
          </div>

          {/* Search & Saved Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setPage(1);
                }}
                placeholder="Search papers, authors, or year..."
                aria-label="Search publications"
                className="w-full rounded-xl border border-neutral-200 dark:border-zinc-800 bg-neutral-50 dark:bg-zinc-900 pl-10 pr-10 py-2.5 text-sm font-satoshi text-black dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput("");
                    setPage(1);
                  }}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setSavedOnly((v) => !v);
                setPage(1);
              }}
              aria-pressed={savedOnly}
              className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-satoshi font-medium transition cursor-pointer shrink-0 ${
                savedOnly
                  ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                  : "border-neutral-200 dark:border-zinc-800 bg-neutral-50 dark:bg-zinc-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-zinc-800"
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" />
              Saved ({bookmarkedIds.size})
            </button>
          </div>

          {bookmarkError && (
            <p role="alert" className="text-xs font-satoshi text-red-600 dark:text-red-400">
              {bookmarkError}
            </p>
          )}

          {/* Category Tabs */}
          <div className="flex gap-6 overflow-x-auto border-b border-neutral-200 dark:border-zinc-800">
            {(
              [
                ["journals", "Journals"],
                ["conferences", "Conferences"],
                ["patents", "Patents"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setTab(id);
                  setPage(1);
                }}
                className={`pb-3 text-xs sm:text-sm font-semibold tracking-wide uppercase whitespace-nowrap cursor-pointer transition ${
                  tab === id
                    ? "border-b-2 border-black dark:border-white text-black dark:text-white"
                    : "text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                }`}
              >
                {label} ({counts[id]})
              </button>
            ))}
          </div>

          {/* Content Area with Skeleton Loaders, Error State & Empty State */}
          {loading ? (
            <div className="space-y-4" aria-busy="true" aria-label="Loading publications">
              {Array.from({ length: 5 }).map((_, idx) => (
                <PublicationCardSkeleton key={idx} />
              ))}
            </div>
          ) : error ? (
            <EmptyState
              title="Something went wrong"
              description={error}
              actionLabel="Retry"
              onAction={() => setRefreshTick((t) => t + 1)}
            />
          ) : papers.length === 0 ? (
            <EmptyState
              title={savedOnly ? "No saved publications yet" : "No matching publications"}
              description={
                savedOnly
                  ? "Bookmark any journal paper, conference paper, or patent to save it to your reading list."
                  : `No results found for "${debouncedQuery}". Try a different keyword or clear your filters.`
              }
              actionLabel="Reset Filters"
              onAction={resetFilters}
            />
          ) : (
            <div className="space-y-4">
              {papers.map((pub) => {
                const isSaved = bookmarkedIds.has(pub.id);
                return (
                  <div
                    key={pub.id}
                    className="pub-card p-5 sm:p-6 bg-white dark:bg-zinc-900 rounded-xl border border-neutral-200 dark:border-zinc-800 transition hover:border-neutral-300 dark:hover:border-zinc-700"
                  >
                    <div className="flex justify-between items-start gap-3 sm:gap-4 mb-2">
                      <h3 className="text-base sm:text-lg font-display font-bold text-black dark:text-white leading-snug">
                        {pub.title}
                      </h3>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="px-3 py-1 bg-neutral-100 dark:bg-zinc-800 text-neutral-800 dark:text-neutral-200 rounded-full text-xs font-semibold whitespace-nowrap">
                          {pub.date}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleToggleBookmark(pub.id)}
                          aria-label={isSaved ? "Remove bookmark" : "Bookmark publication"}
                          aria-pressed={isSaved}
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition cursor-pointer ${
                            isSaved
                              ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                              : "border-neutral-200 dark:border-zinc-700 text-neutral-500 hover:text-black dark:hover:text-white"
                          }`}
                        >
                          <Bookmark className="h-3.5 w-3.5" fill={isSaved ? "currentColor" : "none"} />
                        </button>
                      </div>
                    </div>
                    <p className="text-neutral-600 dark:text-neutral-400 font-satoshi text-sm">
                      {pub.authors}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination Controls */}
          {!loading && !error && pagination.totalPages > 1 && (
            <nav
              aria-label="Publications pagination"
              className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-neutral-200 dark:border-zinc-800"
            >
              <p className="text-xs font-satoshi text-neutral-500 dark:text-neutral-400">
                Page {pagination.page} of {pagination.totalPages} &middot; {pagination.total} total results
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!pagination.hasPrev}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 rounded-full border border-neutral-200 dark:border-zinc-800 px-4 py-2 text-xs font-satoshi font-medium text-black dark:text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-100 dark:hover:bg-zinc-900 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" /> Previous
                </button>
                <button
                  type="button"
                  disabled={!pagination.hasNext}
                  onClick={() => setPage((p) => p + 1)}
                  className="inline-flex items-center gap-1 rounded-full border border-neutral-200 dark:border-zinc-800 px-4 py-2 text-xs font-satoshi font-medium text-black dark:text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-100 dark:hover:bg-zinc-900 cursor-pointer"
                >
                  Next <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </nav>
          )}
        </div>
      </section>
    </div>
  );
}

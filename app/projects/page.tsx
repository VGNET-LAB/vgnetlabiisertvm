"use client";

import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { ProjectCardSkeleton } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";
import type { ProjectRecord } from "@/lib/db";

export default function Projects() {
  const [searchInput, setSearchInput] = useState("");
  const debouncedQuery = useDebounce(searchInput, 300);
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const requestKey = debouncedQuery.trim();
  const loading = loadedKey !== requestKey;

  useEffect(() => {
    let active = true;

    const params = new URLSearchParams({ limit: "24" });
    if (requestKey) {
      params.set("q", requestKey);
    }

    fetch(`/api/projects?${params.toString()}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed");
        return res.json();
      })
      .then((json) => {
        if (active) {
          setError(null);
          setProjects(json.data ?? []);
        }
      })
      .catch(() => {
        if (active) setError("Unable to load projects right now.");
      })
      .finally(() => {
        if (active) setLoadedKey(requestKey);
      });

    return () => {
      active = false;
    };
  }, [requestKey]);

  return (
    <div className="flex flex-col min-h-screen pb-24 bg-white dark:bg-zinc-950">
      <section className="relative min-h-[28vh] sm:h-[36vh] flex items-center justify-center overflow-hidden bg-neutral-50 dark:bg-zinc-900 px-4">
        <div className="relative z-10 text-center max-w-5xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-display text-black dark:text-white"
          >
            Our Projects
          </motion.h1>
        </div>
      </section>

      <section className="py-12 sm:py-24 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          {/* Debounced Project Search */}
          <div className="max-w-md">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search projects, funders, or tags..."
                aria-label="Search projects"
                className="w-full rounded-xl border border-neutral-200 dark:border-zinc-800 bg-neutral-50 dark:bg-zinc-900 pl-10 pr-10 py-2.5 text-sm font-satoshi text-black dark:text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => setSearchInput("")}
                  aria-label="Clear project search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, idx) => (
                <ProjectCardSkeleton key={idx} />
              ))}
            </div>
          ) : error ? (
            <EmptyState
              title="Unable to load projects"
              description={error}
              actionLabel="Clear Search"
              onAction={() => setSearchInput("")}
            />
          ) : projects.length === 0 ? (
            <EmptyState
              title="No matching projects"
              description={`No projects matched "${debouncedQuery}".`}
              actionLabel="Reset Search"
              onAction={() => setSearchInput("")}
            />
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-white dark:bg-zinc-900 rounded-2xl border border-neutral-200 dark:border-zinc-800 overflow-hidden flex flex-col"
                >
                  <div className="relative h-44 w-full bg-neutral-100 dark:bg-zinc-800 shrink-0">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      loading="lazy"
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="rounded-full bg-neutral-100 dark:bg-zinc-800 px-3 py-1 text-xs font-satoshi font-medium text-neutral-700 dark:text-neutral-300">
                          {project.funder}
                        </span>
                        <span className="text-xs font-satoshi text-neutral-500">
                          {project.year}
                        </span>
                      </div>
                      <h3 className="text-xl font-display font-bold text-black dark:text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-neutral-600 dark:text-neutral-400 font-satoshi text-sm leading-relaxed">
                        {project.desc}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-neutral-200 dark:border-zinc-800 px-2.5 py-0.5 text-[11px] font-satoshi text-neutral-600 dark:text-neutral-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

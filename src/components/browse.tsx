"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Loader2, Search, SlidersHorizontal, X } from "lucide-react";
import type { JobDTO, JobSort } from "@/lib/types";
import { JobCard } from "@/components/job-card";
import {
  countActiveFilters,
  EMPTY_FILTERS,
  Filters,
  type FilterState,
} from "@/components/filters";
import { cn } from "@/lib/cn";

const SORTS: { value: JobSort; label: string }[] = [
  { value: "relevance", label: "Featured first" },
  { value: "recent", label: "Most recent" },
  { value: "salary", label: "Highest pay" },
];

function buildQuery(q: string, f: FilterState, sort: JobSort): string {
  const p = new URLSearchParams();
  if (q.trim()) p.set("q", q.trim());
  if (f.functions.length) p.set("function", f.functions.join(","));
  if (f.levels.length) p.set("level", f.levels.join(","));
  if (f.arrangements.length) p.set("arrangement", f.arrangements.join(","));
  if (f.minSalary) p.set("minSalary", String(f.minSalary));
  if (sort !== "relevance") p.set("sort", sort);
  return p.toString();
}

export function Browse({
  initialJobs,
  initialTotal,
}: {
  initialJobs: JobDTO[];
  initialTotal: number;
}) {
  const [q, setQ] = useState("");
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [sort, setSort] = useState<JobSort>("relevance");
  const [jobs, setJobs] = useState(initialJobs);
  const [total, setTotal] = useState(initialTotal);
  const [loading, setLoading] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [animateCards, setAnimateCards] = useState(false);
  const firstRender = useRef(true);

  const queryString = buildQuery(q, filters, sort);
  const activeFilterCount = countActiveFilters(filters);
  const hasAnyCriteria = activeFilterCount > 0 || q.trim().length > 0;

  useEffect(() => {
    // First mount already has SSR data — don't refetch it.
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(`/api/jobs?${queryString}`, {
          signal: controller.signal,
        });
        const data = await res.json();
        setJobs(data.jobs);
        setTotal(data.total);
        setAnimateCards(true);
      } catch (err) {
        if ((err as Error).name !== "AbortError") console.error(err);
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [queryString]);

  const clearAll = () => {
    setFilters(EMPTY_FILTERS);
    setQ("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
      {/* Search + controls */}
      <div className="sticky top-16 z-30 -mx-4 mb-8 border-b border-line/60 bg-cream/85 px-4 py-4 backdrop-blur-md sm:-mx-6 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search roles, companies, or skills…"
              className="h-12 w-full rounded-full border border-line-strong bg-surface pl-11 pr-4 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-plum"
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as JobSort)}
                className="h-12 cursor-pointer appearance-none rounded-full border border-line-strong bg-surface pl-4 pr-9 text-sm font-medium text-ink outline-none transition-colors hover:border-plum/50 focus:border-plum"
                aria-label="Sort roles"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted">
                ▾
              </span>
            </label>
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="relative flex h-12 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-sm font-medium text-ink lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-plum px-1 text-xs font-semibold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[248px_1fr]">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-36">
            <Filters
              value={filters}
              onChange={setFilters}
              onClear={() => setFilters(EMPTY_FILTERS)}
            />
          </div>
        </aside>

        {/* Results */}
        <section>
          <div className="mb-5 flex items-center justify-between gap-3">
            <p className="text-sm text-muted">
              <span className="font-semibold text-ink">{total}</span>{" "}
              {total === 1 ? "role" : "roles"}
              {hasAnyCriteria && " match your search"}
            </p>
            {loading && (
              <span className="flex items-center gap-1.5 text-xs text-muted">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Updating
              </span>
            )}
          </div>

          {jobs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-line-strong bg-surface/60 px-6 py-16 text-center">
              <p className="font-serif text-xl text-ink">No roles just yet</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
                Try broadening your filters — great opportunities are added
                every week.
              </p>
              {hasAnyCriteria && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-5 rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-plum-dark"
                >
                  Clear all filters
                </button>
              )}
            </div>
          ) : (
            <motion.div
              className={cn(
                "grid gap-4 sm:grid-cols-2 transition-opacity",
                loading && "opacity-60",
              )}
            >
              <AnimatePresence mode="popLayout">
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} entrance={animateCards} />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </section>
      </div>

      {/* Mobile filter sheet */}
      <AnimatePresence>
        {sheetOpen && (
          <motion.div
            className="fixed inset-0 z-50 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
              onClick={() => setSheetOpen(false)}
            />
            <motion.div
              className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-surface p-6 pb-8"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="font-serif text-lg font-semibold text-ink">
                  Filters
                </span>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line text-muted"
                  aria-label="Close filters"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <Filters
                value={filters}
                onChange={setFilters}
                onClear={() => setFilters(EMPTY_FILTERS)}
              />
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="mt-8 w-full rounded-full bg-plum py-3 text-sm font-semibold text-white"
              >
                Show {total} {total === 1 ? "role" : "roles"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

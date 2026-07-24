import {
  JobFunction,
  JobLevel,
  WorkArrangement,
} from "@/generated/prisma/enums";
import type { JobFilters, JobSort } from "@/lib/types";

function parseEnumList<T extends string>(
  raw: string | null,
  valid: readonly string[],
): T[] | undefined {
  if (!raw) return undefined;
  const parts = raw
    .split(",")
    .map((s) => s.trim())
    .filter((v) => valid.includes(v));
  return parts.length ? (parts as T[]) : undefined;
}

/**
 * Turn URL search params into a validated JobFilters object. Invalid enum
 * values are dropped rather than throwing, so the API never 500s on bad input.
 * Shared by the /api/jobs route and the Browse page's URL state.
 */
export function parseJobFilters(sp: URLSearchParams): JobFilters {
  const q = sp.get("q")?.trim();
  const minSalaryRaw = sp.get("minSalary");
  const minSalary = minSalaryRaw ? Number(minSalaryRaw) : undefined;
  const sortRaw = sp.get("sort");
  const sort: JobSort | undefined =
    sortRaw === "recent" || sortRaw === "salary" || sortRaw === "relevance"
      ? sortRaw
      : undefined;

  return {
    q: q || undefined,
    functions: parseEnumList<JobFunction>(
      sp.get("function"),
      Object.values(JobFunction),
    ),
    levels: parseEnumList<JobLevel>(sp.get("level"), Object.values(JobLevel)),
    arrangements: parseEnumList<WorkArrangement>(
      sp.get("arrangement"),
      Object.values(WorkArrangement),
    ),
    minSalary:
      minSalary && !Number.isNaN(minSalary) && minSalary > 0
        ? minSalary
        : undefined,
    sort,
  };
}

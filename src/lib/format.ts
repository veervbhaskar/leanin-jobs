import {
  JobFunction,
  JobLevel,
  WorkArrangement,
} from "@/generated/prisma/enums";

// --- Display labels -------------------------------------------------------

export const FUNCTION_LABEL: Record<JobFunction, string> = {
  PRODUCT: "Product",
  ENGINEERING: "Engineering",
  DESIGN: "Design",
  DATA: "Data & AI",
  MARKETING: "Marketing",
  OPERATIONS: "Operations",
  SALES: "Sales",
  PEOPLE: "People",
  FINANCE: "Finance",
};

export const LEVEL_LABEL: Record<JobLevel, string> = {
  ENTRY: "Entry",
  MID: "Mid",
  SENIOR: "Senior",
  LEAD: "Lead / Staff",
  DIRECTOR: "Director",
  VP: "VP",
  EXECUTIVE: "Executive",
};

export const ARRANGEMENT_LABEL: Record<WorkArrangement, string> = {
  REMOTE: "Remote",
  HYBRID: "Hybrid",
  ONSITE: "On-site",
};

// Ordered option lists used to render filter controls.
export const FUNCTION_OPTIONS = (
  Object.keys(FUNCTION_LABEL) as JobFunction[]
).map((value) => ({ value, label: FUNCTION_LABEL[value] }));

export const LEVEL_OPTIONS = (Object.keys(LEVEL_LABEL) as JobLevel[]).map(
  (value) => ({ value, label: LEVEL_LABEL[value] }),
);

export const ARRANGEMENT_OPTIONS = (
  Object.keys(ARRANGEMENT_LABEL) as WorkArrangement[]
).map((value) => ({ value, label: ARRANGEMENT_LABEL[value] }));

// --- Value formatting -----------------------------------------------------

/** "$160k – $195k" style range for compact display. */
export function formatSalaryRange(
  min: number,
  max: number,
  currency = "USD",
): string {
  const symbol = currency === "USD" ? "$" : "";
  const k = (n: number) => `${symbol}${Math.round(n / 1000)}k`;
  return `${k(min)} – ${k(max)}`;
}

/** Human relative time, e.g. "Today", "2 days ago", "3 weeks ago". */
export function relativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  const days = Math.floor((Date.now() - then) / (1000 * 60 * 60 * 24));
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  const weeks = Math.floor(days / 7);
  if (weeks === 1) return "1 week ago";
  if (weeks < 5) return `${weeks} weeks ago`;
  const months = Math.floor(days / 30);
  return months <= 1 ? "1 month ago" : `${months} months ago`;
}

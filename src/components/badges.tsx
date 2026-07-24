import { Building, Building2, Globe, Sparkles } from "lucide-react";
import type { WorkArrangement } from "@/generated/prisma/enums";
import { ARRANGEMENT_LABEL } from "@/lib/format";
import { cn } from "@/lib/cn";

const ARRANGEMENT_ICON = {
  REMOTE: Globe,
  HYBRID: Building2,
  ONSITE: Building,
} as const;

export function ArrangementBadge({
  arrangement,
  className,
}: {
  arrangement: WorkArrangement;
  className?: string;
}) {
  const Icon = ARRANGEMENT_ICON[arrangement];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-sm text-body",
        className,
      )}
    >
      <Icon className="h-4 w-4 text-muted" />
      {ARRANGEMENT_LABEL[arrangement]}
    </span>
  );
}

export function Chip({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-sunken/50 px-2.5 py-1 text-xs font-medium text-body",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function FeaturedTag({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber/20 to-coral/20 px-2.5 py-1 text-xs font-semibold text-plum",
        className,
      )}
    >
      <Sparkles className="h-3.5 w-3.5" />
      Featured
    </span>
  );
}

/** Company avatar: a rounded tile tinted with the company's brand color. */
export function CompanyAvatar({
  emoji,
  color,
  size = "md",
  className,
}: {
  emoji: string;
  color: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "lg" ? "h-14 w-14 text-2xl" : size === "sm" ? "h-9 w-9 text-lg" : "h-11 w-11 text-xl";
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center rounded-xl ring-1 ring-black/5",
        dims,
        className,
      )}
      style={{ backgroundColor: `${color}1a` }}
      aria-hidden
    >
      {emoji}
    </span>
  );
}

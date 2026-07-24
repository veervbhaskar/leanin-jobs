"use client";

import type {
  JobFunction,
  JobLevel,
  WorkArrangement,
} from "@/generated/prisma/enums";
import {
  ARRANGEMENT_OPTIONS,
  FUNCTION_OPTIONS,
  LEVEL_OPTIONS,
} from "@/lib/format";
import { cn } from "@/lib/cn";

export type FilterState = {
  functions: JobFunction[];
  levels: JobLevel[];
  arrangements: WorkArrangement[];
  minSalary: number;
};

export const EMPTY_FILTERS: FilterState = {
  functions: [],
  levels: [],
  arrangements: [],
  minSalary: 0,
};

export const SALARY_OPTIONS = [
  { value: 0, label: "Any" },
  { value: 100000, label: "$100k+" },
  { value: 150000, label: "$150k+" },
  { value: 200000, label: "$200k+" },
  { value: 250000, label: "$250k+" },
];

export function countActiveFilters(f: FilterState): number {
  return (
    f.functions.length +
    f.levels.length +
    f.arrangements.length +
    (f.minSalary > 0 ? 1 : 0)
  );
}

function ToggleChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
        active
          ? "border-plum bg-plum text-white shadow-sm"
          : "border-line-strong bg-surface text-body hover:border-plum/50 hover:text-plum",
      )}
    >
      {children}
    </button>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-muted">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function toggle<T>(arr: T[], value: T): T[] {
  return arr.includes(value)
    ? arr.filter((v) => v !== value)
    : [...arr, value];
}

export function Filters({
  value,
  onChange,
  onClear,
}: {
  value: FilterState;
  onChange: (next: FilterState) => void;
  onClear: () => void;
}) {
  const active = countActiveFilters(value);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-lg font-semibold text-ink">Filters</h2>
        {active > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-sm font-medium text-plum hover:underline"
          >
            Clear ({active})
          </button>
        )}
      </div>

      <Section title="Function">
        {FUNCTION_OPTIONS.map((opt) => (
          <ToggleChip
            key={opt.value}
            active={value.functions.includes(opt.value)}
            onClick={() =>
              onChange({ ...value, functions: toggle(value.functions, opt.value) })
            }
          >
            {opt.label}
          </ToggleChip>
        ))}
      </Section>

      <Section title="Level">
        {LEVEL_OPTIONS.map((opt) => (
          <ToggleChip
            key={opt.value}
            active={value.levels.includes(opt.value)}
            onClick={() =>
              onChange({ ...value, levels: toggle(value.levels, opt.value) })
            }
          >
            {opt.label}
          </ToggleChip>
        ))}
      </Section>

      <Section title="Workplace">
        {ARRANGEMENT_OPTIONS.map((opt) => (
          <ToggleChip
            key={opt.value}
            active={value.arrangements.includes(opt.value)}
            onClick={() =>
              onChange({
                ...value,
                arrangements: toggle(value.arrangements, opt.value),
              })
            }
          >
            {opt.label}
          </ToggleChip>
        ))}
      </Section>

      <Section title="Minimum salary">
        {SALARY_OPTIONS.map((opt) => (
          <ToggleChip
            key={opt.value}
            active={value.minSalary === opt.value}
            onClick={() => onChange({ ...value, minSalary: opt.value })}
          >
            {opt.label}
          </ToggleChip>
        ))}
      </Section>
    </div>
  );
}

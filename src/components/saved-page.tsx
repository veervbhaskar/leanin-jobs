"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Bookmark, FileText } from "lucide-react";
import type { ApplicationDTO, JobDTO } from "@/lib/types";
import type { ApplicationStatus } from "@/generated/prisma/enums";
import { JobCard } from "@/components/job-card";
import { CompanyAvatar } from "@/components/badges";
import { useSaved } from "@/components/saved-provider";
import { relativeTime } from "@/lib/format";
import { cn } from "@/lib/cn";

type Tab = "saved" | "applications";

export function SavedPage({
  savedJobs,
  applications,
  initialTab,
}: {
  savedJobs: JobDTO[];
  applications: ApplicationDTO[];
  initialTab: Tab;
}) {
  const [tab, setTab] = useState<Tab>(initialTab);
  const { savedIds } = useSaved();

  // Reflect live un-saves without a refetch.
  const visibleSaved = savedJobs.filter((j) => savedIds.has(j.id));

  const tabs: { id: Tab; label: string; count: number; icon: typeof Bookmark }[] =
    [
      { id: "saved", label: "Saved", count: visibleSaved.length, icon: Bookmark },
      {
        id: "applications",
        label: "Applications",
        count: applications.length,
        icon: FileText,
      },
    ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="font-serif text-3xl font-semibold text-ink sm:text-4xl">
        Your job search
      </h1>
      <p className="mt-2 text-body">
        Everything you&apos;ve saved and applied to, in one place.
      </p>

      <div className="mt-8 inline-flex rounded-full border border-line bg-surface p-1">
        {tabs.map((t) => {
          const active = tab === t.id;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className="relative rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-5"
            >
              {active && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-full bg-plum"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span
                className={cn(
                  "relative z-10 flex items-center gap-2",
                  active ? "text-white" : "text-body hover:text-ink",
                )}
              >
                <Icon className="h-4 w-4" />
                {t.label}
                <span
                  className={cn(
                    "grid h-5 min-w-5 place-items-center rounded-full px-1 text-xs font-semibold",
                    active ? "bg-white/25 text-white" : "bg-sunken text-muted",
                  )}
                >
                  {t.count}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {tab === "saved" ? (
              visibleSaved.length ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <AnimatePresence mode="popLayout">
                    {visibleSaved.map((job) => (
                      <JobCard key={job.id} job={job} />
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <EmptyState
                  icon={<Bookmark className="h-6 w-6 text-plum" />}
                  title="No saved roles yet"
                  body="Tap the bookmark on any role to keep it here for later."
                />
              )
            ) : applications.length ? (
              <div className="space-y-3">
                {applications.map((app) => (
                  <ApplicationRow key={app.id} app={app} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={<FileText className="h-6 w-6 text-plum" />}
                title="No applications yet"
                body="When you apply to a role, it'll show up here so you can track it."
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const STATUS_LABEL: Record<ApplicationStatus, string> = {
  SUBMITTED: "Submitted",
  UNDER_REVIEW: "Under review",
  INTERVIEW: "Interview",
  CLOSED: "Closed",
};

const STATUS_STYLE: Record<ApplicationStatus, string> = {
  SUBMITTED: "bg-plum/10 text-plum",
  UNDER_REVIEW: "bg-amber/15 text-amber",
  INTERVIEW: "bg-forest/10 text-forest",
  CLOSED: "bg-sunken text-muted",
};

function ApplicationRow({ app }: { app: ApplicationDTO }) {
  return (
    <Link
      href={`/jobs/${app.job.slug}`}
      className="block rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-plum/40"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <CompanyAvatar
            emoji={app.job.company.logoEmoji}
            color={app.job.company.brandColor}
          />
          <div>
            <p className="font-medium text-ink">{app.job.title}</p>
            <p className="text-sm text-muted">
              {app.job.company.name} · {app.job.company.industry}
            </p>
          </div>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full px-3 py-1 text-xs font-semibold",
            STATUS_STYLE[app.status],
          )}
        >
          {STATUS_LABEL[app.status]}
        </span>
      </div>
      <p className="mt-3 line-clamp-2 border-l-2 border-line pl-3 text-sm italic text-body">
        &ldquo;{app.coverNote}&rdquo;
      </p>
      <p className="mt-2 text-xs text-muted">
        Applied {relativeTime(app.createdAt)} · as {app.fullName}
      </p>
    </Link>
  );
}

function EmptyState({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-line-strong bg-surface/60 px-6 py-16 text-center">
      <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-plum/10">
        {icon}
      </div>
      <p className="mt-4 font-serif text-xl text-ink">{title}</p>
      <p className="mx-auto mt-2 max-w-sm text-sm text-muted">{body}</p>
      <Link
        href="/"
        className="mt-5 inline-block rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-plum-dark"
      >
        Browse roles
      </Link>
    </div>
  );
}

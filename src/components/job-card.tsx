"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { motion } from "motion/react";
import type { JobDTO } from "@/lib/types";
import {
  ArrangementBadge,
  Chip,
  CompanyAvatar,
  FeaturedTag,
} from "@/components/badges";
import { SaveButton } from "@/components/save-button";
import { LEVEL_LABEL, formatSalaryRange, relativeTime } from "@/lib/format";

export function JobCard({
  job,
  entrance = false,
}: {
  job: JobDTO;
  /** Animate in on mount. Off for SSR/first paint so content is instantly
   *  visible without JS; on for results that arrive after filtering. */
  entrance?: boolean;
}) {
  return (
    <motion.article
      layout
      initial={entrance ? { opacity: 0, y: 12 } : false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col gap-4 overflow-hidden rounded-2xl border border-line bg-surface p-5 shadow-[0_1px_2px_rgba(42,30,42,0.04)] transition-[transform,border-color,box-shadow] hover:-translate-y-0.5 hover:border-plum/40 hover:shadow-[0_14px_34px_-14px_rgba(122,46,82,0.28)]"
    >
      {job.featured && (
        <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber via-coral to-berry" />
      )}

      {/* Stretched link makes the whole card clickable without nesting
          interactive elements inside an anchor. */}
      <Link
        href={`/jobs/${job.slug}`}
        aria-label={`View ${job.title} at ${job.company.name}`}
        className="absolute inset-0 z-0 rounded-2xl"
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <CompanyAvatar
            emoji={job.company.logoEmoji}
            color={job.company.brandColor}
          />
          <div>
            <p className="font-medium text-ink">{job.company.name}</p>
            <p className="text-xs text-muted">
              {job.company.industry} · {job.company.womenLeadershipPct}% women
              in leadership
            </p>
          </div>
        </div>
        <div className="relative z-10">
          <SaveButton jobId={job.id} />
        </div>
      </div>

      <div>
        <h3 className="font-serif text-lg font-semibold text-ink transition-colors group-hover:text-plum">
          {job.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-body/90">{job.summary}</p>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <Chip>{LEVEL_LABEL[job.level]}</Chip>
        <ArrangementBadge arrangement={job.arrangement} />
        <span className="inline-flex items-center gap-1.5 text-body">
          <MapPin className="h-4 w-4 text-muted" />
          {job.locationCity}
        </span>
        <span className="font-semibold text-plum">
          {formatSalaryRange(job.salaryMin, job.salaryMax, job.currency)}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-line/70 pt-3">
        <div className="flex flex-wrap gap-1.5">
          {job.tags.slice(0, 3).map((tag) => (
            <Chip key={tag} className="border-transparent bg-transparent px-0 text-muted">
              #{tag}
            </Chip>
          ))}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {job.featured && <FeaturedTag />}
          <span className="text-xs text-muted">{relativeTime(job.postedAt)}</span>
        </div>
      </div>
    </motion.article>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MapPin, Users } from "lucide-react";
import type { Metadata } from "next";
import { getAppliedJobIds, getJobBySlug } from "@/lib/jobs";
import { getSessionId } from "@/lib/session";
import {
  ArrangementBadge,
  Chip,
  CompanyAvatar,
  FeaturedTag,
} from "@/components/badges";
import { ApplyCard } from "@/components/apply-card";
import {
  FUNCTION_LABEL,
  LEVEL_LABEL,
  formatSalaryRange,
  relativeTime,
} from "@/lib/format";

export async function generateMetadata({
  params,
}: PageProps<"/jobs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) return { title: "Role not found — Lean In Jobs" };
  return {
    title: `${job.title} · ${job.company.name} — Lean In Jobs`,
    description: job.summary,
  };
}

function ListSection({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  if (!items.length) return null;
  return (
    <section>
      <h2 className="font-serif text-xl font-semibold text-ink">{title}</h2>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-body">
            <Check className="mt-0.5 h-4.5 w-4.5 shrink-0 text-plum" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default async function JobDetailPage({
  params,
}: PageProps<"/jobs/[slug]">) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) notFound();

  const sessionId = await getSessionId();
  const appliedIds = await getAppliedJobIds(sessionId);
  const alreadyApplied = appliedIds.includes(job.id);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-plum"
      >
        <ArrowLeft className="h-4 w-4" />
        All roles
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_330px]">
        <article className="min-w-0">
          <div className="flex items-center gap-4">
            <CompanyAvatar
              emoji={job.company.logoEmoji}
              color={job.company.brandColor}
              size="lg"
            />
            <div>
              <p className="font-medium text-ink">{job.company.name}</p>
              <p className="text-sm text-muted">
                {job.company.industry} · {job.company.hqLocation}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
              {job.title}
            </h1>
            {job.featured && <FeaturedTag />}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <Chip>{LEVEL_LABEL[job.level]}</Chip>
            <Chip>{FUNCTION_LABEL[job.function]}</Chip>
            <ArrangementBadge arrangement={job.arrangement} />
            <span className="inline-flex items-center gap-1.5 text-body">
              <MapPin className="h-4 w-4 text-muted" />
              {job.locationCity}
            </span>
            <span className="text-muted">Posted {relativeTime(job.postedAt)}</span>
          </div>

          <div className="mt-8 space-y-8">
            <p className="text-lg leading-relaxed text-body">{job.description}</p>
            <ListSection title="What you'll do" items={job.responsibilities} />
            <ListSection title="What we're looking for" items={job.qualifications} />
            <ListSection title="Benefits" items={job.benefits} />

            <section className="rounded-2xl border border-line bg-surface p-6">
              <div className="flex items-center gap-3">
                <CompanyAvatar
                  emoji={job.company.logoEmoji}
                  color={job.company.brandColor}
                />
                <div>
                  <p className="font-semibold text-ink">
                    About {job.company.name}
                  </p>
                  <p className="text-sm text-plum">{job.company.tagline}</p>
                </div>
              </div>
              <p className="mt-4 text-body">{job.company.about}</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4" />
                  {job.company.employeeCount} employees
                </span>
                <span>
                  <span className="font-semibold text-plum">
                    {job.company.womenLeadershipPct}%
                  </span>{" "}
                  women in leadership
                </span>
              </div>
            </section>
          </div>
        </article>

        <aside>
          <div className="lg:sticky lg:top-24">
            <ApplyCard job={job} alreadyApplied={alreadyApplied} />
          </div>
        </aside>
      </div>
    </div>
  );
}

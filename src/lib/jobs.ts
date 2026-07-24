import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import type {
  ApplicationDTO,
  CompanyDTO,
  JobDTO,
  JobFilters,
  JobSort,
} from "@/lib/types";

type JobWithCompany = Prisma.JobGetPayload<{ include: { company: true } }>;
type CompanyRow = JobWithCompany["company"];

function serializeCompany(c: CompanyRow): CompanyDTO {
  return {
    id: c.id,
    slug: c.slug,
    name: c.name,
    logoEmoji: c.logoEmoji,
    brandColor: c.brandColor,
    industry: c.industry,
    tagline: c.tagline,
    about: c.about,
    hqLocation: c.hqLocation,
    employeeCount: c.employeeCount,
    womenLeadershipPct: c.womenLeadershipPct,
    website: c.website,
  };
}

export function serializeJob(job: JobWithCompany): JobDTO {
  return {
    id: job.id,
    slug: job.slug,
    title: job.title,
    function: job.function,
    level: job.level,
    arrangement: job.arrangement,
    locationCity: job.locationCity,
    salaryMin: job.salaryMin,
    salaryMax: job.salaryMax,
    currency: job.currency,
    summary: job.summary,
    description: job.description,
    responsibilities: job.responsibilities,
    qualifications: job.qualifications,
    benefits: job.benefits,
    tags: job.tags,
    featured: job.featured,
    postedAt: job.postedAt.toISOString(),
    company: serializeCompany(job.company),
  };
}

function orderByForSort(
  sort?: JobSort,
): Prisma.JobOrderByWithRelationInput[] {
  switch (sort) {
    case "recent":
      return [{ postedAt: "desc" }];
    case "salary":
      return [{ salaryMax: "desc" }, { salaryMin: "desc" }];
    default:
      // "relevance": featured roles first, then most recent.
      return [{ featured: "desc" }, { postedAt: "desc" }];
  }
}

/** Build a Prisma filter from user-supplied criteria. Exported for reuse/tests. */
export function buildJobWhere(filters: JobFilters): Prisma.JobWhereInput {
  const and: Prisma.JobWhereInput[] = [];

  const q = filters.q?.trim();
  if (q) {
    and.push({
      OR: [
        { title: { contains: q, mode: "insensitive" } },
        { summary: { contains: q, mode: "insensitive" } },
        { description: { contains: q, mode: "insensitive" } },
        { company: { name: { contains: q, mode: "insensitive" } } },
        { company: { industry: { contains: q, mode: "insensitive" } } },
        { tags: { has: q } },
      ],
    });
  }
  if (filters.functions?.length) {
    and.push({ function: { in: filters.functions } });
  }
  if (filters.levels?.length) {
    and.push({ level: { in: filters.levels } });
  }
  if (filters.arrangements?.length) {
    and.push({ arrangement: { in: filters.arrangements } });
  }
  if (filters.minSalary && filters.minSalary > 0) {
    // A role qualifies if the top of its band meets the requested floor.
    and.push({ salaryMax: { gte: filters.minSalary } });
  }

  return and.length ? { AND: and } : {};
}

export async function getJobs(
  filters: JobFilters = {},
): Promise<{ jobs: JobDTO[]; total: number }> {
  const where = buildJobWhere(filters);
  const [jobs, total] = await Promise.all([
    prisma.job.findMany({
      where,
      orderBy: orderByForSort(filters.sort),
      include: { company: true },
    }),
    prisma.job.count({ where }),
  ]);
  return { jobs: jobs.map(serializeJob), total };
}

export async function getJobBySlug(slug: string): Promise<JobDTO | null> {
  const job = await prisma.job.findUnique({
    where: { slug },
    include: { company: true },
  });
  return job ? serializeJob(job) : null;
}

export async function getSavedJobIds(
  sessionId: string | null,
): Promise<string[]> {
  if (!sessionId) return [];
  const rows = await prisma.savedJob.findMany({
    where: { sessionId },
    select: { jobId: true },
  });
  return rows.map((r) => r.jobId);
}

export async function getSavedJobs(
  sessionId: string | null,
): Promise<JobDTO[]> {
  if (!sessionId) return [];
  const rows = await prisma.savedJob.findMany({
    where: { sessionId },
    orderBy: { createdAt: "desc" },
    include: { job: { include: { company: true } } },
  });
  return rows.map((r) => serializeJob(r.job));
}

export async function getAppliedJobIds(
  sessionId: string | null,
): Promise<string[]> {
  if (!sessionId) return [];
  const rows = await prisma.application.findMany({
    where: { sessionId },
    select: { jobId: true },
  });
  return rows.map((r) => r.jobId);
}

export async function getApplications(
  sessionId: string | null,
): Promise<ApplicationDTO[]> {
  if (!sessionId) return [];
  const rows = await prisma.application.findMany({
    where: { sessionId },
    orderBy: { createdAt: "desc" },
    include: { job: { include: { company: true } } },
  });
  return rows.map((a) => ({
    id: a.id,
    status: a.status,
    createdAt: a.createdAt.toISOString(),
    fullName: a.fullName,
    email: a.email,
    coverNote: a.coverNote,
    job: serializeJob(a.job),
  }));
}

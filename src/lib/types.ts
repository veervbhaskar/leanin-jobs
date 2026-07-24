import type {
  JobFunction,
  JobLevel,
  WorkArrangement,
  ApplicationStatus,
} from "@/generated/prisma/enums";

// Serializable shapes that cross the server -> client boundary (Dates become
// ISO strings). Both the REST API and server components return these, so the
// client renders one consistent shape.

export type CompanyDTO = {
  id: string;
  slug: string;
  name: string;
  logoEmoji: string;
  brandColor: string;
  industry: string;
  tagline: string;
  about: string;
  hqLocation: string;
  employeeCount: string;
  womenLeadershipPct: number;
  website: string;
};

export type JobDTO = {
  id: string;
  slug: string;
  title: string;
  function: JobFunction;
  level: JobLevel;
  arrangement: WorkArrangement;
  locationCity: string;
  salaryMin: number;
  salaryMax: number;
  currency: string;
  summary: string;
  description: string;
  responsibilities: string[];
  qualifications: string[];
  benefits: string[];
  tags: string[];
  featured: boolean;
  postedAt: string;
  company: CompanyDTO;
};

export type ApplicationDTO = {
  id: string;
  status: ApplicationStatus;
  createdAt: string;
  fullName: string;
  email: string;
  coverNote: string;
  job: JobDTO;
};

export type JobFilters = {
  q?: string;
  functions?: JobFunction[];
  levels?: JobLevel[];
  arrangements?: WorkArrangement[];
  minSalary?: number;
  sort?: JobSort;
};

export type JobSort = "relevance" | "recent" | "salary";

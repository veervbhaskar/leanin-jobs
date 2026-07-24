import { type NextRequest, NextResponse } from "next/server";
import { getJobs } from "@/lib/jobs";
import { parseJobFilters } from "@/lib/query";

// GET /api/jobs?q=&function=&level=&arrangement=&minSalary=&sort=
// Real server-side search + filtering. The Browse page hits this whenever the
// user changes a filter, and also renders the first page from getJobs() directly.
export async function GET(request: NextRequest) {
  const filters = parseJobFilters(request.nextUrl.searchParams);
  const { jobs, total } = await getJobs(filters);
  return NextResponse.json({ jobs, total });
}

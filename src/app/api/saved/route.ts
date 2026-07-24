import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSessionId } from "@/lib/session";

const bodySchema = z.object({ jobId: z.string().min(1) });

// GET /api/saved -> ids of the current visitor's saved jobs
export async function GET() {
  const sessionId = await getSessionId();
  if (!sessionId) return NextResponse.json({ jobIds: [] });
  const rows = await prisma.savedJob.findMany({
    where: { sessionId },
    select: { jobId: true },
  });
  return NextResponse.json({ jobIds: rows.map((r) => r.jobId) });
}

// POST /api/saved { jobId } -> save (idempotent)
export async function POST(request: NextRequest) {
  const sessionId = await getSessionId();
  if (!sessionId) {
    return NextResponse.json({ error: "No session" }, { status: 401 });
  }
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }

  const job = await prisma.job.findUnique({
    where: { id: parsed.data.jobId },
    select: { id: true },
  });
  if (!job) {
    return NextResponse.json({ error: "Job not found" }, { status: 404 });
  }

  await prisma.savedJob.upsert({
    where: { sessionId_jobId: { sessionId, jobId: job.id } },
    create: { sessionId, jobId: job.id },
    update: {},
  });
  return NextResponse.json({ saved: true });
}

// DELETE /api/saved { jobId } -> unsave
export async function DELETE(request: NextRequest) {
  const sessionId = await getSessionId();
  if (!sessionId) {
    return NextResponse.json({ error: "No session" }, { status: 401 });
  }
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }
  await prisma.savedJob.deleteMany({
    where: { sessionId, jobId: parsed.data.jobId },
  });
  return NextResponse.json({ saved: false });
}

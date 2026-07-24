import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getApplications } from "@/lib/jobs";
import { getSessionId } from "@/lib/session";

// Version-proof email check (avoids relying on a specific zod minor).
const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const applySchema = z.object({
  jobId: z.string().min(1),
  fullName: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().regex(emailRe, "Enter a valid email"),
  linkedinUrl: z.string().trim().max(300).optional(),
  resumeUrl: z.string().trim().max(300).optional(),
  coverNote: z
    .string()
    .trim()
    .min(20, "Tell us a little more (20+ characters)")
    .max(2000),
});

// GET /api/applications -> the current visitor's applications
export async function GET() {
  const sessionId = await getSessionId();
  const applications = await getApplications(sessionId);
  return NextResponse.json({ applications });
}

// POST /api/applications -> submit an application (persisted to Postgres)
export async function POST(request: NextRequest) {
  const sessionId = await getSessionId();
  if (!sessionId) {
    return NextResponse.json({ error: "No session" }, { status: 401 });
  }

  const parsed = applySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid application", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }
  const data = parsed.data;

  const job = await prisma.job.findUnique({
    where: { id: data.jobId },
    select: { id: true, title: true },
  });
  if (!job) {
    return NextResponse.json({ error: "Job not found" }, { status: 404 });
  }

  // One application per role per visitor.
  const existing = await prisma.application.findFirst({
    where: { sessionId, jobId: job.id },
    select: { id: true },
  });
  if (existing) {
    return NextResponse.json(
      { error: "You've already applied to this role." },
      { status: 409 },
    );
  }

  const application = await prisma.application.create({
    data: {
      sessionId,
      jobId: job.id,
      fullName: data.fullName,
      email: data.email,
      linkedinUrl: data.linkedinUrl || null,
      resumeUrl: data.resumeUrl || null,
      coverNote: data.coverNote,
    },
    select: { id: true, status: true, createdAt: true },
  });

  return NextResponse.json(
    {
      application: {
        id: application.id,
        status: application.status,
        createdAt: application.createdAt.toISOString(),
      },
    },
    { status: 201 },
  );
}

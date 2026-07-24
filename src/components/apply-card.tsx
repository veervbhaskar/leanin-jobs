"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Sparkles, X } from "lucide-react";
import type { JobDTO } from "@/lib/types";
import { SaveButton } from "@/components/save-button";
import { ArrangementBadge } from "@/components/badges";
import { formatSalaryRange } from "@/lib/format";
import { cn } from "@/lib/cn";

const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function ApplyCard({
  job,
  alreadyApplied,
}: {
  job: JobDTO;
  alreadyApplied: boolean;
}) {
  const [applied, setApplied] = useState(alreadyApplied);
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(42,30,42,0.04)]">
      <p className="font-serif text-2xl font-semibold text-plum">
        {formatSalaryRange(job.salaryMin, job.salaryMax, job.currency)}
      </p>
      <p className="mt-1 text-sm text-muted">Base salary range · {job.currency}</p>

      <div className="mt-4 flex items-center gap-4 border-y border-line/70 py-3 text-sm">
        <ArrangementBadge arrangement={job.arrangement} />
        <span className="text-muted">{job.locationCity}</span>
      </div>

      {applied ? (
        <div className="mt-5">
          <div className="flex items-center gap-2 rounded-xl bg-forest/10 px-4 py-3 text-sm font-medium text-forest">
            <CheckCircle2 className="h-5 w-5" />
            Application submitted
          </div>
          <Link
            href="/saved?tab=applications"
            className="mt-3 block text-center text-sm font-medium text-plum hover:underline"
          >
            View your applications →
          </Link>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-5 w-full rounded-full bg-plum py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-plum-dark"
        >
          Apply now
        </button>
      )}

      <div className="mt-3">
        <SaveButton jobId={job.id} variant="full" className="w-full" />
      </div>

      <p className="mt-4 text-center text-xs text-muted">
        Applying takes about two minutes.
      </p>

      <AnimatePresence>
        {open && (
          <ApplyDialog
            job={job}
            onClose={() => setOpen(false)}
            onApplied={() => setApplied(true)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

type Fields = {
  fullName: string;
  email: string;
  linkedinUrl: string;
  resumeUrl: string;
  coverNote: string;
};

const EMPTY: Fields = {
  fullName: "",
  email: "",
  linkedinUrl: "",
  resumeUrl: "",
  coverNote: "",
};

function ApplyDialog({
  job,
  onClose,
  onApplied,
}: {
  job: JobDTO;
  onClose: () => void;
  onApplied: () => void;
}) {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const set = (key: keyof Fields, value: string) => {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.fullName.trim()) next.fullName = "Please add your name";
    if (!emailRe.test(fields.email.trim()))
      next.email = "Enter a valid email";
    if (fields.coverNote.trim().length < 20)
      next.coverNote = "A sentence or two (20+ characters)";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobId: job.id, ...fields }),
      });
      if (res.status === 201) {
        setSuccess(true);
        onApplied();
      } else if (res.status === 409) {
        setSuccess(true);
        onApplied();
      } else {
        const data = await res.json().catch(() => null);
        setServerError(data?.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setServerError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div
        className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`Apply to ${job.title}`}
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-surface p-6 sm:rounded-3xl sm:p-8"
        initial={{ y: 40, scale: 0.98, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 30 }}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:text-ink"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        {success ? (
          <div className="py-6 text-center">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-forest/10"
            >
              <CheckCircle2 className="h-9 w-9 text-forest" />
            </motion.div>
            <h2 className="mt-5 font-serif text-2xl font-semibold text-ink">
              You&apos;re in the running
            </h2>
            <p className="mx-auto mt-2 max-w-xs text-sm text-body">
              Your application for <strong>{job.title}</strong> at{" "}
              {job.company.name} has been submitted.
            </p>
            <div className="mt-6 flex flex-col gap-2">
              <Link
                href="/saved?tab=applications"
                className="rounded-full bg-plum py-3 text-sm font-semibold text-white transition-colors hover:bg-plum-dark"
              >
                View your applications
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full py-3 text-sm font-medium text-muted hover:text-ink"
              >
                Keep browsing
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-plum">
              <Sparkles className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Quick apply
              </span>
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
              Apply to {job.title}
            </h2>
            <p className="mt-1 text-sm text-muted">
              at {job.company.name}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <Field
                label="Full name"
                value={fields.fullName}
                onChange={(v) => set("fullName", v)}
                error={errors.fullName}
                placeholder="Ada Lovelace"
                autoFocus
              />
              <Field
                label="Email"
                type="email"
                value={fields.email}
                onChange={(v) => set("email", v)}
                error={errors.email}
                placeholder="you@email.com"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="LinkedIn"
                  optional
                  value={fields.linkedinUrl}
                  onChange={(v) => set("linkedinUrl", v)}
                  placeholder="linkedin.com/in/…"
                />
                <Field
                  label="Résumé link"
                  optional
                  value={fields.resumeUrl}
                  onChange={(v) => set("resumeUrl", v)}
                  placeholder="Link to résumé"
                />
              </div>
              <div>
                <FieldLabel label="Why this role?" />
                <textarea
                  value={fields.coverNote}
                  onChange={(e) => set("coverNote", e.target.value)}
                  rows={4}
                  placeholder="Share what draws you to this role and team…"
                  className={cn(
                    "w-full resize-none rounded-xl border bg-surface px-3.5 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-plum",
                    errors.coverNote ? "border-coral" : "border-line-strong",
                  )}
                />
                {errors.coverNote && (
                  <p className="mt-1 text-xs text-coral">{errors.coverNote}</p>
                )}
              </div>

              {serverError && (
                <p className="rounded-lg bg-coral/10 px-3 py-2 text-sm text-coral">
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full bg-plum py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-plum-dark disabled:opacity-60"
              >
                {submitting ? "Submitting…" : "Submit application"}
              </button>
              <p className="text-center text-xs text-muted">
                This is a prototype — applications are stored to demonstrate the
                flow, not sent to a real employer.
              </p>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  );
}

function FieldLabel({
  label,
  optional,
}: {
  label: string;
  optional?: boolean;
}) {
  return (
    <label className="mb-1.5 block text-sm font-medium text-ink">
      {label}
      {optional && <span className="ml-1 text-xs text-muted">(optional)</span>}
    </label>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  optional,
  autoFocus,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  optional?: boolean;
  autoFocus?: boolean;
}) {
  return (
    <div>
      <FieldLabel label={label} optional={optional} />
      <input
        type={type}
        value={value}
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          "h-11 w-full rounded-xl border bg-surface px-3.5 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-plum",
          error ? "border-coral" : "border-line-strong",
        )}
      />
      {error && <p className="mt-1 text-xs text-coral">{error}</p>}
    </div>
  );
}

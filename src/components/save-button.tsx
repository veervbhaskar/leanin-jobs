"use client";

import { Bookmark } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useSaved } from "@/components/saved-provider";
import { cn } from "@/lib/cn";

export function SaveButton({
  jobId,
  variant = "icon",
  className,
}: {
  jobId: string;
  variant?: "icon" | "full";
  className?: string;
}) {
  const { isSaved, toggleSave } = useSaved();
  const saved = isSaved(jobId);
  const [burst, setBurst] = useState(0);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!saved) setBurst((n) => n + 1);
    void toggleSave(jobId);
  };

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={saved}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors",
          saved
            ? "border-plum bg-plum/10 text-plum"
            : "border-line-strong text-ink hover:border-plum hover:text-plum",
          className,
        )}
      >
        <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
        {saved ? "Saved" : "Save role"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={saved}
      aria-label={saved ? "Remove from saved" : "Save job"}
      className={cn(
        "relative grid h-10 w-10 place-items-center rounded-full border bg-surface/80 backdrop-blur transition-colors",
        saved
          ? "border-plum text-plum"
          : "border-line text-muted hover:border-plum hover:text-plum",
        className,
      )}
    >
      <motion.span
        key={saved ? "on" : "off"}
        initial={{ scale: 0.6 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 18 }}
      >
        <Bookmark className="h-[18px] w-[18px]" fill={saved ? "currentColor" : "none"} />
      </motion.span>
      <AnimatePresence>
        {burst > 0 && saved && (
          <motion.span
            key={burst}
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-plum"
            initial={{ scale: 1, opacity: 0.7 }}
            animate={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        )}
      </AnimatePresence>
    </button>
  );
}

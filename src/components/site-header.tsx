"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { useSaved } from "@/components/saved-provider";

const NAV = [
  { href: "/", label: "Browse" },
  { href: "/saved", label: "Saved" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count } = useSaved();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/75 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-plum to-berry text-sm font-bold text-white shadow-sm transition-transform group-hover:-rotate-6">
            Li
          </span>
          <span className="font-serif text-xl font-semibold tracking-tight text-ink">
            Lean In <span className="text-plum">Jobs</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {NAV.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-plum"
                    : "text-body hover:text-ink hover:bg-sunken/60",
                )}
              >
                {item.href === "/saved" && (
                  <Bookmark
                    className="h-4 w-4"
                    fill={count > 0 ? "currentColor" : "none"}
                  />
                )}
                {item.label}
                {item.href === "/saved" && count > 0 && (
                  <span className="ml-0.5 grid min-w-5 place-items-center rounded-full bg-plum px-1.5 text-xs font-semibold text-white">
                    {count}
                  </span>
                )}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-plum/10"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

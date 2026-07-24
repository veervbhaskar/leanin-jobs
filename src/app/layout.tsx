import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SavedProvider } from "@/components/saved-provider";
import { getSessionId } from "@/lib/session";
import { getSavedJobIds } from "@/lib/jobs";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lean In Jobs — Roles at companies advancing women",
  description:
    "A curated job board for the Lean In community. Find roles at companies investing in women's leadership — with pay, level, and remote details up front.",
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const sessionId = await getSessionId();
  const savedIds = await getSavedJobIds(sessionId);

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="page-aura flex min-h-full flex-col bg-cream text-body">
        <SavedProvider initialSavedIds={savedIds}>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-line/70 py-10">
            <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 sm:px-6">
              <p className="font-serif text-lg font-semibold text-ink">
                Lean In <span className="text-plum">Jobs</span>
              </p>
              <p className="max-w-md text-sm text-muted">
                A prototype built for the Lean In Connect community. Companies
                and roles shown are fictional sample data.
              </p>
            </div>
          </footer>
        </SavedProvider>
      </body>
    </html>
  );
}

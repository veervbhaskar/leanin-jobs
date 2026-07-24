import { getJobs } from "@/lib/jobs";
import { Browse } from "@/components/browse";

export default async function HomePage() {
  const { jobs, total } = await getJobs();

  // Derive a few honest, data-driven highlights for the hero.
  const companyPct = new Map(
    jobs.map((j) => [j.company.id, j.company.womenLeadershipPct]),
  );
  const companyCount = companyPct.size;
  const avgWomenLeadership = companyCount
    ? Math.round(
        [...companyPct.values()].reduce((a, b) => a + b, 0) / companyCount,
      )
    : 0;

  const highlights = [
    { value: `${total}`, label: "open roles" },
    { value: `${companyCount}`, label: "companies hiring" },
    { value: `${avgWomenLeadership}%`, label: "avg. women in leadership" },
  ];

  return (
    <>
      <section className="mx-auto max-w-6xl px-4 pb-4 pt-14 sm:px-6 sm:pt-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-plum">
          Lean In Connect · Job Board
        </p>
        <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
          Your next role, with companies that{" "}
          <span className="text-plum">back women.</span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-body sm:text-lg">
          Only 93 women are promoted to manager for every 100 men. Browse roles
          at companies genuinely investing in women&apos;s leadership — with pay,
          level, and remote details up front.
        </p>

        <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4">
          {highlights.map((h) => (
            <div key={h.label} className="flex items-baseline gap-2">
              <dt className="font-serif text-2xl font-semibold text-plum">
                {h.value}
              </dt>
              <dd className="text-sm text-muted">{h.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Browse initialJobs={jobs} initialTotal={total} />
    </>
  );
}

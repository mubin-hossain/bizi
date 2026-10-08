import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { businesses } from "@/content/businesses";
import { getAllRoadmaps } from "@/content/roadmaps";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Your dashboard — Bizi",
};

export default async function DashboardPage() {
  const supabase = await createClient();

  // Only logged-in users may see this page
  const { data: claimsData } = await supabase.auth.getClaims();
  if (!claimsData?.claims) {
    redirect("/login");
  }

  // Thanks to the security rule, this returns only YOUR rows
  const { data } = await supabase
    .from("task_progress")
    .select("business_slug, task_id");
  const rows = data ?? [];

  const started = getAllRoadmaps()
    .map((roadmap) => {
      const doneIds = rows
        .filter((row) => row.business_slug === roadmap.businessSlug)
        .map((row) => row.task_id as string);

      const allTasks = roadmap.stages.flatMap((stage) =>
        stage.tasks.map((task) => ({ task, stageTitle: stage.title })),
      );
      const doneCount = allTasks.filter((item) =>
        doneIds.includes(item.task.id),
      ).length;
      const next = allTasks.find((item) => !doneIds.includes(item.task.id));
      const business = businesses.find(
        (item) => item.slug === roadmap.businessSlug,
      );

      return {
        slug: roadmap.businessSlug,
        name: business?.name ?? roadmap.businessSlug,
        total: allTasks.length,
        doneCount,
        next,
      };
    })
    .filter((item) => item.doneCount > 0);

  return (
    <main id="main" className="mx-auto max-w-4xl px-6 py-12 sm:py-20">
      <header className="animate-fade-up">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Your <span className="text-brand-400">dashboard</span>
        </h1>
        <p className="mt-3 text-lg text-muted">
          Pick up where you left off.
        </p>
      </header>

      {started.length > 0 ? (
        <div className="mt-10 space-y-5">
          {started.map((item) => {
            const percent = Math.round((item.doneCount / item.total) * 100);

            return (
              <section
                key={item.slug}
                aria-label={item.name}
                className="rounded-2xl border border-line bg-surface p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-2xl font-semibold">{item.name}</h2>
                  <p className="text-sm text-muted">
                    {item.doneCount} of {item.total} tasks done · {percent}%
                  </p>
                </div>

                <div
                  role="progressbar"
                  aria-label={`${item.name} progress`}
                  aria-valuemin={0}
                  aria-valuemax={item.total}
                  aria-valuenow={item.doneCount}
                  className="mt-4 h-2 overflow-hidden rounded-full bg-canvas"
                >
                  <div
                    className="h-full rounded-full bg-brand-400 transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>

                {item.next ? (
                  <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                      <dt className="text-sm text-muted">Current stage</dt>
                      <dd className="mt-1 font-semibold">
                        {item.next.stageTitle}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-sm text-muted">Next task</dt>
                      <dd className="mt-1 font-semibold">
                        {item.next.task.title}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <p className="mt-6 font-semibold text-brand-400">
                    You have completed every task in this roadmap.
                  </p>
                )}

                <Link
                  href={`/roadmap/${item.slug}`}
                  className="mt-6 inline-block rounded-full bg-brand-400 px-7 py-3 font-semibold text-canvas transition duration-200 hover:-translate-y-0.5 hover:bg-brand-300 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
                >
                  {item.next ? "Continue roadmap" : "View roadmap"}
                </Link>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-line p-10 text-center">
          <h2 className="text-xl font-semibold">
            You haven&apos;t started a roadmap yet
          </h2>
          <p className="mt-2 text-muted">
            Choose a business, open its roadmap and mark your first task as
            done. It will appear here.
          </p>
          <Link
            href="/businesses"
            className="mt-6 inline-block rounded-full bg-brand-400 px-7 py-3 font-semibold text-canvas transition duration-200 hover:-translate-y-0.5 hover:bg-brand-300 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
          >
            Explore businesses
          </Link>
        </div>
      )}
    </main>
  );
}
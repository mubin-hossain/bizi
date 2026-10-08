import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import RoadmapView from "@/components/RoadmapView";
import { businesses } from "@/content/businesses";
import { getRoadmap } from "@/content/roadmaps";
import { createClient } from "@/lib/supabase/server";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return businesses.map((business) => ({ slug: business.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const business = businesses.find((item) => item.slug === slug);
  return {
    title: business
      ? `${business.name} roadmap — Bizi`
      : "Roadmap not found — Bizi",
  };
}

export default async function RoadmapPage({ params }: Props) {
  const { slug } = await params;
  const business = businesses.find((item) => item.slug === slug);

  if (!business) {
    notFound();
  }

  const roadmap = getRoadmap(slug);

  // This business exists but its roadmap has not been written yet
  if (!roadmap) {
    return (
      <main id="main" className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        <Link
          href={`/business/${business.slug}`}
          className="inline-block rounded-md text-sm font-medium text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
        >
          ← Back to {business.name}
        </Link>
        <div className="mt-8 rounded-2xl border border-dashed border-line p-10 text-center">
          <h1 className="text-2xl font-semibold">Roadmap coming soon</h1>
          <p className="mt-3 text-muted">
            We are still writing the step-by-step roadmap for {business.name}.
          </p>
        </div>
      </main>
    );
  }

  // Find out who is logged in and which tasks they have completed
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const isLoggedIn = Boolean(claimsData?.claims);

  let completedIds: string[] = [];
  if (isLoggedIn) {
    const { data } = await supabase
      .from("task_progress")
      .select("task_id")
      .eq("business_slug", slug);
    completedIds = (data ?? []).map((row) => row.task_id as string);
  }

  const totalTasks = roadmap.stages.reduce(
    (sum, stage) => sum + stage.tasks.length,
    0,
  );

  return (
    <main id="main" className="mx-auto max-w-4xl px-6 py-12 sm:py-20">
      <Link
        href={`/business/${business.slug}`}
        className="inline-block rounded-md text-sm font-medium text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
      >
        ← Back to {business.name}
      </Link>

      <header className="animate-fade-up mt-8 text-center">
        <p className="text-sm font-medium text-brand-400">Roadmap</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          {business.name}
        </h1>
        <p className="mt-4 text-lg text-muted">
          {roadmap.stages.length} stages · {totalTasks} tasks. Select a task to
          see how to do it.
        </p>
      </header>

      <div className="mt-12">
        <RoadmapView
          roadmap={roadmap}
          isLoggedIn={isLoggedIn}
          initialCompleted={completedIds}
        />
      </div>
    </main>
  );
}
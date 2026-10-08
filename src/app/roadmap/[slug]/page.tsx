import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { businesses } from "@/content/businesses";
import { getRoadmap } from "@/content/roadmaps";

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

  // Lets a task say "do this first" using the title instead of an id
  const taskTitles: Record<string, string> = {};
  roadmap.stages.forEach((stage) => {
    stage.tasks.forEach((task) => {
      taskTitles[task.id] = task.title;
    });
  });

  const totalTasks = roadmap.stages.reduce(
    (sum, stage) => sum + stage.tasks.length,
    0,
  );

  return (
    <main id="main" className="mx-auto max-w-3xl px-6 py-12 sm:py-20">
      <Link
        href={`/business/${business.slug}`}
        className="inline-block rounded-md text-sm font-medium text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
      >
        ← Back to {business.name}
      </Link>

      <header className="animate-fade-up mt-8">
        <p className="text-sm font-medium text-brand-400">Roadmap</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          {business.name}
        </h1>
        <p className="mt-4 text-lg text-muted">
          {roadmap.stages.length} stages · {totalTasks} tasks
        </p>
      </header>

      <div className="mt-14 space-y-16">
        {roadmap.stages.map((stage, stageIndex) => (
          <section key={stage.id} aria-labelledby={`stage-${stage.id}`}>
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-400 font-bold text-canvas"
              >
                {stageIndex + 1}
              </span>
              <div>
                <h2 id={`stage-${stage.id}`} className="text-2xl font-semibold">
                  {stage.title}
                </h2>
                <p className="mt-1 text-muted">{stage.summary}</p>
              </div>
            </div>

            <div className="mt-6 space-y-3 sm:pl-13">
              {stage.tasks.map((task) => (
                <details
                  key={task.id}
                  className="group rounded-2xl border border-line bg-surface open:bg-surface-hover"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 [&::-webkit-details-marker]:hidden">
                    <div>
                      <h3 className="font-semibold">{task.title}</h3>
                      <p className="mt-1 text-sm text-muted">
                        {task.estimatedTime} · {task.difficulty}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-muted transition group-open:rotate-90"
                    >
                      ›
                    </span>
                  </summary>

                  <div className="space-y-6 border-t border-line p-5">
                    <p>
                      <span className="font-semibold text-brand-400">
                        Goal:{" "}
                      </span>
                      {task.objective}
                    </p>
                    <p className="text-muted">{task.description}</p>

                    {task.prerequisites && task.prerequisites.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold">Do these first</h4>
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                          {task.prerequisites.map((id) => (
                            <li key={id}>{taskTitles[id] ?? id}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div>
                      <h4 className="text-sm font-semibold">What to do</h4>
                      <ol className="mt-2 list-decimal space-y-2 pl-5 text-muted">
                        {task.instructions.map((step, index) => (
                          <li key={index}>{step}</li>
                        ))}
                      </ol>
                    </div>

                    {task.tools && task.tools.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold">Tools</h4>
                        <ul className="mt-2 flex flex-wrap gap-2">
                          {task.tools.map((tool) => (
                            <li
                              key={tool}
                              className="rounded-full border border-line px-3 py-1 text-sm text-muted"
                            >
                              {tool}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div>
                      <h4 className="text-sm font-semibold">Expected result</h4>
                      <p className="mt-2 text-muted">{task.expectedOutput}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold">
                        Common mistakes
                      </h4>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                        {task.commonMistakes.map((mistake) => (
                          <li key={mistake}>{mistake}</li>
                        ))}
                      </ul>
                    </div>

                    {task.tips && task.tips.length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold">Tips</h4>
                        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
                          {task.tips.map((tip) => (
                            <li key={tip}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
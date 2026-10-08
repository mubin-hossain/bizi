import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { businesses } from "@/content/businesses";
import { categoryLabels } from "@/content/categories";
import { getRoadmap } from "@/content/roadmaps";

type Props = {
  params: Promise<{ slug: string }>;
};

// Tells Next.js which business pages exist, so it can prepare them in advance
export function generateStaticParams() {
  return businesses.map((business) => ({ slug: business.slug }));
}

// Sets the browser tab title for each business
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const business = businesses.find((item) => item.slug === slug);
  return {
    title: business ? `${business.name} — Bizi` : "Business not found — Bizi",
  };
}

function formatTaka(amount: number) {
  return "৳" + amount.toLocaleString("en-US");
}

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function yesNo(value: boolean) {
  return value ? "Yes" : "No";
}

export default async function BusinessPage({ params }: Props) {
  const { slug } = await params;
  const business = businesses.find((item) => item.slug === slug);

  if (!business) {
    notFound();
  }

  // Split the name so the last word can be colored lime
  const nameWords = business.name.split(" ");
  const lastWord = nameWords.pop();
  const firstWords = nameWords.join(" ");

  const roadmap = getRoadmap(business.slug);

  const facts = [
    { label: "Starting capital", value: formatTaka(business.startingCapital) },
    {
      label: "Recommended capital",
      value: formatTaka(business.recommendedCapital),
    },
    { label: "Difficulty", value: capitalize(business.difficulty) },
    { label: "Time to start", value: business.timeToStart },
    { label: "Time to first customer", value: business.timeToFirstCustomer },
    { label: "Scalability", value: capitalize(business.scalability) },
    { label: "Risk level", value: capitalize(business.riskLevel) },
  ];

  const goodToKnow = [
    { label: "Home-based", value: yesNo(business.homeBased) },
    { label: "Can be done online", value: yesNo(business.online) },
    {
      label: "Physical location required",
      value: yesNo(business.physicalLocationRequired),
    },
    { label: "Student friendly", value: yesNo(business.studentFriendly) },
    { label: "Full-time possible", value: yesNo(business.fullTimePossible) },
  ];

  return (
    <main id="main" className="mx-auto max-w-4xl px-6 py-12 sm:py-20">
      <Link
        href="/businesses"
        className="inline-block rounded-md text-sm font-medium text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
      >
        ← All businesses
      </Link>

      <header className="animate-fade-up mt-8">
        <p className="text-sm font-medium text-brand-400">
          {categoryLabels[business.category]}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
          {firstWords ? `${firstWords} ` : ""}
          <span className="text-brand-400">{lastWord}</span>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          {business.description}
        </p>
      </header>

      <section aria-labelledby="facts-heading" className="mt-12">
        <h2 id="facts-heading" className="text-xl font-semibold">
          At a glance
        </h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="mt-1 text-lg font-semibold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="know-heading" className="mt-12">
        <h2 id="know-heading" className="text-xl font-semibold">
          Good to know
        </h2>
        <dl className="mt-4 divide-y divide-line rounded-2xl border border-line bg-surface">
          {goodToKnow.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between px-5 py-3"
            >
              <dt className="text-muted">{item.label}</dt>
              <dd className="font-semibold">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="mt-12 grid gap-10 sm:grid-cols-2">
        <section aria-labelledby="skills-heading">
          <h2 id="skills-heading" className="text-xl font-semibold">
            Skills you&apos;ll use
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {business.requiredSkills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm"
              >
                {skill}
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="resources-heading">
          <h2 id="resources-heading" className="text-xl font-semibold">
            What helps to have
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {business.recommendedResources.map((resource) => (
              <li
                key={resource}
                className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm"
              >
                {resource}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="revenue-heading" className="mt-12">
        <h2 id="revenue-heading" className="text-xl font-semibold">
          How you earn
        </h2>
        <p className="mt-3 text-muted">{business.revenueModel}</p>
      </section>

      {roadmap ? (
        <section className="mt-16 rounded-2xl border border-line bg-surface p-8 text-center">
          <h2 className="text-xl font-semibold">Step-by-step roadmap</h2>
          <p className="mt-2 text-muted">
            {roadmap.stages.length} stages to take you from idea to your first
            customer.
          </p>
          <Link
            href={`/roadmap/${business.slug}`}
            className="mt-6 inline-block rounded-full bg-brand-400 px-7 py-3 font-semibold text-canvas transition duration-200 hover:-translate-y-0.5 hover:bg-brand-300 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
          >
            View roadmap
          </Link>
        </section>
      ) : (
        <section className="mt-16 rounded-2xl border border-dashed border-line p-8 text-center">
          <h2 className="text-xl font-semibold">Step-by-step roadmap</h2>
          <p className="mt-2 text-muted">
            The roadmap for this business is coming soon.
          </p>
        </section>
      )}
    </main>
  );
}
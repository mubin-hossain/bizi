import Link from "next/link";
import BusinessCard from "@/components/BusinessCard";
import { businesses } from "@/content/businesses";

export default function Home() {
  return (
    <main id="main" className="mx-auto max-w-5xl px-6 pb-24">
      <section className="py-20 sm:py-28">
        <p className="animate-fade-up inline-block rounded-full border border-line bg-surface px-4 py-1 text-sm font-medium text-muted">
          Build what fits you
        </p>

        <h1
          className="animate-fade-up mt-6 max-w-3xl text-5xl font-bold tracking-tight sm:text-7xl"
          style={{ animationDelay: "100ms" }}
        >
          What can you <span className="text-brand-400">build?</span>
        </h1>

        <p
          className="animate-fade-up mt-6 max-w-2xl text-lg text-muted"
          style={{ animationDelay: "200ms" }}
        >
          Tell us your budget, skills, time and resources. Bizi will show you
          businesses that fit your situation.
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row"
          style={{ animationDelay: "300ms" }}
        >
          <Link
            href="/businesses"
            className="rounded-full bg-brand-400 px-7 py-3 text-center font-semibold text-canvas transition duration-200 hover:-translate-y-0.5 hover:bg-brand-300 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
          >
            Find My Business
          </Link>
          <Link
            href="/businesses"
            className="rounded-full border border-line bg-surface px-7 py-3 text-center font-semibold transition duration-200 hover:-translate-y-0.5 hover:border-brand-400/50 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
          >
            Explore Roadmaps
          </Link>
        </div>
      </section>

      <section aria-labelledby="popular-heading">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="popular-heading" className="text-2xl font-semibold">
            Popular businesses
          </h2>
          <Link
            href="/businesses"
            className="rounded-md text-sm font-medium text-muted transition hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
          >
            View all →
          </Link>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {businesses.map((business) => (
            <BusinessCard key={business.slug} business={business} />
          ))}
        </div>
      </section>
    </main>
  );
}
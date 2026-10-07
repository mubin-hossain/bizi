import type { Metadata } from "next";
import BusinessCard from "@/components/BusinessCard";
import { businesses } from "@/content/businesses";

export const metadata: Metadata = {
  title: "Explore businesses — Bizi",
};

export default function BusinessesPage() {
  return (
    <main id="main" className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
      <h1 className="animate-fade-up text-4xl font-bold tracking-tight sm:text-5xl">
        Explore businesses
      </h1>
      <p
        className="animate-fade-up mt-4 max-w-2xl text-lg text-muted"
        style={{ animationDelay: "100ms" }}
      >
        Pick a business to see what it takes to start, how much it costs and
        how long it takes to get your first customer.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {businesses.map((business) => (
          <BusinessCard key={business.slug} business={business} />
        ))}
      </div>
    </main>
  );
}
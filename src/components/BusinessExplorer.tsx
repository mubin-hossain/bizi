"use client";

import { useState } from "react";
import BusinessCard from "@/components/BusinessCard";
import { categoryLabels, categoryOrder } from "@/content/categories";
import type { Business, Category } from "@/content/types";

export default function BusinessExplorer({
  businesses,
}: {
  businesses: Business[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = businesses.filter((business) => {
    const matchesCategory =
      category === "all" || business.category === category;

    const searchText = [
      business.name,
      business.description,
      ...business.requiredSkills,
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery =
      normalizedQuery === "" || searchText.includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });

  function tabClass(active: boolean) {
    const base =
      "rounded-full px-3.5 py-1.5 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400";
    return active
      ? `${base} bg-brand-400 text-canvas`
      : `${base} border border-line bg-surface text-muted hover:text-ink`;
  }

  return (
    <div>
      <label htmlFor="business-search" className="sr-only">
        Search businesses
      </label>
      <input
        id="business-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search businesses, e.g. bakery or design"
        className="w-full max-w-2xl rounded-xl border border-line bg-surface px-4 py-2.5 text-base transition placeholder:text-muted focus-visible:border-muted focus-visible:ring-4 focus-visible:ring-white/10 focus-visible:outline-none"
      />

      <div
        role="group"
        aria-label="Filter by category"
        className="mt-4 flex flex-wrap gap-2"
      >
        <button
          type="button"
          aria-pressed={category === "all"}
          onClick={() => setCategory("all")}
          className={tabClass(category === "all")}
        >
          All
        </button>
        {categoryOrder.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={tabClass(category === item)}
          >
            {categoryLabels[item]}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="mt-8 text-sm text-muted">
        {filtered.length} {filtered.length === 1 ? "business" : "businesses"}{" "}
        found
      </p>

      {filtered.length > 0 ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((business) => (
            <BusinessCard key={business.slug} business={business} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-line p-10 text-center">
          <p className="font-semibold">No businesses match your search.</p>
          <p className="mt-2 text-muted">
            Try a different word, or show everything again.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
            className="mt-6 rounded-full bg-brand-400 px-6 py-2 text-sm font-semibold text-canvas transition hover:bg-brand-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
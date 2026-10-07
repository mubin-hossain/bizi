import Link from "next/link";
import type { Business } from "@/content/types";

const categoryLabels: Record<Business["category"], string> = {
  digital: "Digital",
  clothing: "Clothing",
  food: "Food",
  education: "Education",
  agriculture: "Agriculture",
  bangladesh: "Bangladesh-specific",
};

function formatTaka(amount: number) {
  return "৳" + amount.toLocaleString("en-US");
}

export default function BusinessCard({ business }: { business: Business }) {
  return (
    <Link
      href={`/business/${business.slug}`}
      className="flex flex-col rounded-2xl border border-line bg-surface p-6 transition duration-200 hover:-translate-y-1 hover:border-brand-400/50 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
    >
      <span className="text-sm font-medium text-brand-400">
        {categoryLabels[business.category]}
      </span>
      <h3 className="mt-2 text-xl font-semibold">{business.name}</h3>
      <p className="mt-3 flex-1 text-muted">{business.description}</p>

      <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-line pt-4 text-sm">
        <div>
          <dt className="text-muted">Start from</dt>
          <dd className="font-semibold">
            {formatTaka(business.startingCapital)}
          </dd>
        </div>
        <div>
          <dt className="text-muted">First customer</dt>
          <dd className="font-semibold">{business.timeToFirstCustomer}</dd>
        </div>
        <div>
          <dt className="text-muted">Difficulty</dt>
          <dd className="font-semibold capitalize">{business.difficulty}</dd>
        </div>
      </dl>
    </Link>
  );
}
import Link from "next/link";
import type { Business } from "@/content/types";

export default function BusinessCard({ business }: { business: Business }) {
  return (
    <Link
      href={`/business/${business.slug}`}
      className="flex h-16 items-center rounded-lg border border-line bg-surface px-5 text-base transition duration-200 hover:border-brand-400/50 hover:bg-surface-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400"
    >
      {business.name}
    </Link>
  );
}
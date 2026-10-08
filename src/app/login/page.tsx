import type { Metadata } from "next";
import AuthForm from "@/components/AuthForm";

export const metadata: Metadata = {
  title: "Log in — Bizi",
};

export default function LoginPage() {
  return (
    <main id="main" className="mx-auto max-w-md px-6 py-16 sm:py-24">
      <h1 className="animate-fade-up text-3xl font-bold tracking-tight sm:text-4xl">
        Welcome <span className="text-brand-400">back</span>
      </h1>
      <p className="mt-3 text-muted">Log in to continue your roadmap.</p>
      <div className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
        <AuthForm mode="login" />
      </div>
    </main>
  );
}
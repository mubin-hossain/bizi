export default function Home() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden">
      {/* Animated background shapes (decoration only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="animate-float absolute -top-32 -left-32 h-112 w-md rounded-full bg-brand-500/30 blur-3xl" />
        <div className="animate-float-slow absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-sky-300/40 blur-3xl" />
      </div>

      <main className="mx-auto max-w-3xl px-6 py-24 sm:py-32">
        <p className="animate-fade-up inline-block rounded-full border border-line bg-white/70 px-4 py-1 text-sm font-medium text-muted backdrop-blur">
          Build what fits you
        </p>

        <h1
          className="animate-fade-up mt-6 text-5xl font-bold tracking-tight sm:text-7xl"
          style={{ animationDelay: "100ms" }}
        >
          What can you build?
        </h1>

        <p
          className="animate-fade-up mt-6 text-lg text-muted"
          style={{ animationDelay: "200ms" }}
        >
          Tell us your budget, skills, time and resources. Bizi will show you
          businesses that fit your situation.
        </p>

        <div
          className="animate-fade-up mt-10 flex flex-col gap-3 sm:flex-row"
          style={{ animationDelay: "300ms" }}
        >
          <button className="rounded-full bg-ink px-7 py-3 font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-brand-600 hover:shadow-lg active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
            Find My Business
          </button>
          <button className="rounded-full border border-line bg-white/70 px-7 py-3 font-semibold backdrop-blur transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-lg active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600">
            Explore Roadmaps
          </button>
        </div>
      </main>
    </div>
  );
}
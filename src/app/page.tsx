export default function Home() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-bold sm:text-6xl">What can you build?</h1>
      <p className="mt-6 text-lg text-gray-600">
        Tell us your budget, skills, time and resources. Bizi will show you
        businesses that fit your situation.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button className="rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700">
          Find My Business
        </button>
        <button className="rounded-lg border border-gray-300 px-6 py-3 font-semibold hover:bg-gray-100">
          Explore Roadmaps
        </button>
      </div>
    </main>
  );
}
import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="relative grid min-h-[100svh] place-items-center px-4 text-center">
      <div className="grid-lines" />
      <div className="relative">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="display mt-6 text-[clamp(3rem,12vw,9rem)]">
          Page <span className="block text-outline">not found</span>
        </h1>
        <Link
          href="/"
          className="mt-10 inline-flex rounded-full bg-accent px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.1em] text-ink transition-colors hover:bg-white"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}

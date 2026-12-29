import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | CSE Guru" },
  description: "The page you requested could not be found. Return to CSE Guru to explore computer science lessons.",
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[50vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-300">404</p>
      <h1 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Page not found</h1>
      <p className="mt-3 max-w-xl text-slate-300">
        That page may have moved or no longer exists. Head back to CSE Guru to find computer
        science lessons and playlists.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
      >
        Go to homepage
      </Link>
    </section>
  );
}

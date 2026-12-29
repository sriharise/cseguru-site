// File: app/trainings/page.tsx
import { Suspense } from "react";
import { createPageMetadata } from "@/lib/seo";
import TrainingsPageClient from "./TrainingsPageClient";

export const metadata = createPageMetadata({
  title: "Computer Science Courses & Playlists",
  description:
    "Explore CSE Guru's video courses and study playlists on data structures and algorithms, operating systems, theory of computation, and GATE CS.",
  path: "/trainings",
});

export default function TrainingsPage() {
  return (
    <Suspense
      fallback={
        <p role="status" className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-slate-400">
          Loading playlists...
        </p>
      }
    >
      <TrainingsPageClient />
    </Suspense>
  );
}
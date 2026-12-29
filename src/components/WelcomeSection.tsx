import React from "react";
import Link from "next/link";
import { BadgeCheck, CircleDollarSign, ListVideo, Medal, Search, Star } from "lucide-react";

const benefits = [
  { icon: Star, label: "100K+ Learners" },
  { icon: ListVideo, label: "Exam-Ready Playlists" },
  { icon: CircleDollarSign, label: "100% Free on YouTube" },
  { icon: BadgeCheck, label: "GATE & University Syllabus" },
];

const WelcomeSection: React.FC = () => (
  <>
    <section className="relative isolate overflow-hidden border-b border-slate-800 bg-[radial-gradient(ellipse_at_top,rgba(66,82,125,0.3),transparent_65%)]">
      <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:py-16">
        <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-slate-900/80 px-4 py-1.5 text-xs font-semibold text-slate-200 shadow-lg shadow-cyan-950/20">
          <Medal aria-hidden="true" className="h-3.5 w-3.5 text-amber-400" />
          #1 Computer Science Learning Hub
        </div>
        <h1 className="bg-gradient-to-r from-fuchsia-500 via-violet-400 to-sky-400 bg-clip-text text-4xl font-bold leading-tight tracking-tight text-transparent sm:text-5xl md:text-[52px]">
          Learn Computer Science &amp; Ace GATE CS
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
          Clear, exam-focused lessons on data structures and algorithms, operating systems, compiler design, and C programming for students and GATE CS aspirants.
        </p>

        <form action="/trainings" method="get" className="mx-auto mt-6 flex h-11 max-w-lg items-center gap-3 rounded-lg border border-slate-700 bg-slate-800/80 px-3 text-left text-slate-400 shadow-inner">
          <Search aria-hidden="true" className="h-4 w-4 shrink-0" />
          <input
            aria-label="Search learning topics"
            name="search"
            type="search"
            placeholder="Search Dijkstra’s, Knapsack, Circular Queue, OS, GATE PYQs..."
            className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-400"
          />
        </form>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            href="/trainings"
            className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-950/20 transition hover:bg-amber-300"
          >
            Start Learning
          </Link>
          <Link
            href="/trainings"
            className="rounded-lg border border-slate-600 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
          >
            Browse All Courses
          </Link>
        </div>
      </div>
    </section>

    <div className="border-b border-slate-800 bg-slate-900/60">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-4 py-3 text-xs text-slate-300">
        {benefits.map(({ icon: Icon, label }) => (
          <span key={label} className="inline-flex items-center gap-2 whitespace-nowrap">
            <Icon aria-hidden="true" className="h-3.5 w-3.5 text-amber-400" />
            {label}
          </span>
        ))}
      </div>
    </div>
  </>
);

export default WelcomeSection;

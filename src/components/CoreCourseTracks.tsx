import Link from "next/link";
import { Binary, BookOpenText, Braces, Code2, Cpu, Sigma } from "lucide-react";

const tracks = [
  {
    title: "Design & Analysis of Algorithms",
    description: "Greedy, DP, Knapsack, Dijkstra’s",
    badge: "Most Popular",
    icon: Binary,
    accent: "text-fuchsia-300 bg-fuchsia-500/15",
    bar: "bg-fuchsia-500",
    width: "w-3/4",
  },
  {
    title: "Compiler Design",
    description: "Phases, Parsing, Code Gen",
    badge: "Full Playlist",
    icon: BookOpenText,
    accent: "text-violet-300 bg-violet-500/15",
    bar: "bg-violet-500",
    width: "w-1/3",
  },
  {
    title: "Operating Systems",
    description: "Processes, Scheduling, Memory, Deadlocks",
    badge: "Core G3",
    icon: Cpu,
    accent: "text-sky-300 bg-sky-500/15",
    bar: "bg-violet-500",
    width: "w-2/5",
  },
  {
    title: "C Programming & Data Structures",
    description: "Logic, Arrays, Queues, Trees",
    badge: "Beginner Friendly",
    icon: Code2,
    accent: "text-blue-300 bg-blue-500/15",
    bar: "bg-violet-500",
    width: "w-4/5",
  },
  {
    title: "GATE CSE & NET CSE",
    description: "Solved PYQs, High-Weightage Topics",
    badge: "Exam Prep",
    icon: Braces,
    accent: "text-amber-300 bg-amber-500/15",
    bar: "bg-violet-500",
    width: "w-1/2",
  },
  {
    title: "Quantitative Aptitude",
    description: "RS Aggarwal, Step-by-Step",
    badge: "Placement Prep",
    icon: Sigma,
    accent: "text-amber-300 bg-amber-500/15",
    bar: "bg-violet-500",
    width: "w-1/4",
  },
];

export default function CoreCourseTracks() {
  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 sm:pt-10">
      <h2 className="mb-4 text-xl font-bold tracking-tight text-white sm:text-2xl">Core Course Tracks</h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {tracks.map(({ title, description, badge, icon: Icon, accent, bar, width }) => (
          <Link
            key={title}
            href="/trainings"
            className="group rounded-xl border border-slate-700/80 bg-gradient-to-br from-slate-800/95 to-slate-900/95 p-4 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:border-slate-500 hover:shadow-xl"
            aria-label={`Explore ${title} playlists`}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className={`grid h-8 w-8 place-items-center rounded-lg ${accent}`}>
                <Icon aria-hidden="true" className="h-4 w-4" />
              </span>
              <span className="rounded-full bg-slate-700/80 px-2 py-1 text-xs font-semibold text-slate-300">
                {badge}
              </span>
            </div>
            <h3 className="text-base font-bold leading-snug text-slate-100">{title}</h3>
            <p className="mt-1 text-sm text-slate-400">{description}</p>
            <div className="mt-3 h-1 rounded-full bg-slate-700">
              <div className={`h-full rounded-full ${bar} ${width} transition-all group-hover:w-full`} />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

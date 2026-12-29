import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";
import {
  BookOpenCheck,
  Brain,
  Lightbulb,
  Play,
  Sparkles,
  UsersRound,
} from "lucide-react";

export const metadata = createPageMetadata({
  title: "About Us",
  description:
    "Learn about CSE Guru's approach to clear, practical computer science education for students, teachers, GATE aspirants, and curious learners.",
  path: "/about",
  image: "/aboutus.png",
  imageAlt: "About CSE Guru",
});

const approach = [
  {
    icon: Brain,
    title: "Understand the why",
    description:
      "Build understanding step by step, so important ideas make sense beyond memorizing an answer.",
  },
  {
    icon: Lightbulb,
    title: "Learn with examples",
    description:
      "Connect concepts to worked examples and problem-solving walkthroughs you can follow along with.",
  },
  {
    icon: BookOpenCheck,
    title: "Revise at your pace",
    description:
      "Use complete playlists for focused study and short videos when you need a quick refresher.",
  },
];

const learners = [
  "Students building their computer science foundations",
  "GATE and university exam learners revising core subjects",
  "Teachers looking for useful classroom references",
  "Curious learners who want to understand how computing works",
];

export default function AboutPage() {
  return (
    <div className="pb-12">
      <section className="relative isolate overflow-hidden border-b border-slate-800 bg-[radial-gradient(ellipse_at_top,rgba(93,56,151,0.28),transparent_65%)]">
        <div className="mx-auto max-w-5xl px-4 py-16 text-center sm:py-20">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-slate-900/80 px-4 py-1.5 text-xs font-semibold text-slate-200">
            <Sparkles aria-hidden="true" className="h-4 w-4 text-amber-400" />
            Built for curious minds
          </div>
          <h1 className="bg-gradient-to-r from-fuchsia-400 via-violet-300 to-sky-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
            Computer science, made clear.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            CSE Guru helps make challenging computer science topics easier to explore—with
            thoughtful explanations, practical examples, and learning you can revisit anytime.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/trainings"
              className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
            >
              Explore courses
            </Link>
            <Link
              href="/shorts"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              <Play aria-hidden="true" className="h-4 w-4" />
              Discover Shorts
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-4 pt-10 md:grid-cols-[1.4fr_1fr] md:pt-14">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-300">Why CSE Guru</p>
          <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            Make hard concepts feel approachable.
          </h2>
          <div className="mt-4 space-y-4 text-sm leading-7 text-slate-300 sm:text-base">
            <p>
              Computer science is full of powerful ideas, but they can feel difficult when the
              explanation skips a step. CSE Guru is built around making those steps visible and
              helping learners connect the theory to the way problems are solved.
            </p>
            <p>
              Our goal is to support lasting understanding—not just a quick answer. Learn a topic
              in a full playlist, revisit a worked example, or use a short lesson to refresh your
              memory before moving on.
            </p>
          </div>
        </div>
        <aside className="rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/10 via-slate-900 to-slate-900 p-6 sm:p-8">
          <div className="grid h-11 w-11 place-items-center rounded-xl bg-violet-400/15 text-violet-300">
            <UsersRound aria-hidden="true" className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-white">Learning is for everyone</h2>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Whether you are beginning with the basics, preparing for an exam, teaching a class, or
            simply curious about technology, you can learn at your own pace and return whenever
            you need.
          </p>
          <ul className="mt-5 space-y-3">
            {learners.map((learner) => (
              <li key={learner} className="flex gap-2.5 text-sm leading-5 text-slate-200">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                {learner}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-10 sm:pt-14">
        <div className="mb-5 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-300">Our approach</p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Learn it. See it. Use it.
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {approach.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-800/80 to-slate-900 p-5"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-sky-400/10 text-sky-300">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-5 px-4 pt-10 sm:pt-14 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white">What you can explore</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            From foundational topics to exam-focused walkthroughs, explore the subjects and
            formats that fit your next learning goal.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {["Algorithms & DSA", "Operating Systems", "Compiler Design", "GATE CSE", "Quick revision"].map(
              (topic) => (
                <span
                  key={topic}
                  className="rounded-full border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-200"
                >
                  {topic}
                </span>
              )
            )}
          </div>
        </article>
        <article className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-white">A little about our beginning</h2>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            CSE Guru began as a passion project by a teacher–technologist couple. What started as
            a YouTube channel grew into a learning hub shaped by the questions and interests of
            its learners.
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            We continue to create resources to make computer science clearer, more practical, and
            easier to revisit.
          </p>
        </article>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-10 sm:pt-14">
        <div className="rounded-2xl border border-amber-300/20 bg-gradient-to-r from-amber-400/10 via-violet-500/10 to-sky-500/10 px-6 py-8 text-center sm:px-10">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to learn something new?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
            Pick a topic, follow your curiosity, and learn one clear idea at a time.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/trainings"
              className="rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
            >
              Browse playlists
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-slate-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800/70"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3, Lightbulb, Play, RotateCcw, Sparkles } from "lucide-react";
import { getChannelVideos, getShorts } from "@/lib/channel-videos";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Computer Science Shorts",
  description:
    "Watch quick computer science lessons from CSE Guru, with short explanations, examples, and revision bites for students and GATE CS learners.",
  path: "/shorts",
});

function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

const benefits = [
  {
    icon: Lightbulb,
    title: "Refresh one idea",
    description: "Revisit a concept or example when you need a quick reminder.",
  },
  {
    icon: Clock3,
    title: "Fit learning into your day",
    description: "Use a short break between classes or study sessions to learn something useful.",
  },
  {
    icon: RotateCcw,
    title: "Make revision active",
    description: "Pause, recall what you know, then watch the explanation and check your thinking.",
  },
];

export default async function ShortsPage() {
  const shorts = getShorts(await getChannelVideos("date"), 12);

  return (
    <div className="pb-12">
      <section className="relative isolate overflow-hidden border-b border-slate-800 bg-[radial-gradient(ellipse_at_top,rgba(14,116,144,0.24),transparent_65%)]">
        <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:py-16">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-slate-900/80 px-4 py-1.5 text-xs font-semibold text-slate-200">
            <Sparkles aria-hidden="true" className="h-4 w-4 text-amber-400" />
            Quick ideas for curious minds
          </div>
          <h1 className="bg-gradient-to-r from-sky-300 via-violet-300 to-fuchsia-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
            Small lessons. Big ah-ha moments.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Meet CSE Guru Shorts: bite-sized computer science explanations and quick revision
            moments you can fit into a busy student day.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href="https://www.youtube.com/@cseguru/shorts"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
            >
              <Play aria-hidden="true" className="h-4 w-4 fill-current" />
              Watch all Shorts
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <Link
              href="/trainings"
              className="rounded-lg border border-slate-600 bg-slate-900/70 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-slate-400 hover:bg-slate-800"
            >
              Explore full playlists
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-9 sm:pt-12">
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-300">A smarter study break</p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Why learn with Shorts?</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-xl border border-slate-800 bg-gradient-to-br from-slate-800/80 to-slate-900 p-5"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-amber-400/10 text-amber-300">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
            </article>
          ))}
        </div>
        <p className="mt-4 text-xs leading-5 text-slate-500">
          Shorts are great for a quick refresh. Use the full playlists when you want a deeper,
          step-by-step lesson.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-10 sm:pt-14">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-300">Fresh from CSE Guru</p>
            <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">Latest quick lessons</h2>
          </div>
          <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-300">
            {shorts.length} videos
          </span>
        </div>

        {shorts.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 px-5 py-10 text-center">
            <p className="text-base font-semibold text-white">New quick lessons are on the way.</p>
            <p className="mt-2 text-sm text-slate-400">
              Visit the CSE Guru YouTube Shorts page to browse the latest videos.
            </p>
            <a
              href="https://www.youtube.com/@cseguru/shorts"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
            >
              Visit YouTube Shorts
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shorts.map((video) => (
              <a
                key={video.id.videoId}
                href={`https://www.youtube.com/shorts/${video.id.videoId}`}
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden rounded-2xl border border-slate-700/80 bg-gradient-to-br from-slate-800 to-slate-900 shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:border-sky-400/60 hover:shadow-sky-950/20"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-slate-950">
                  <Image
                    src={video.snippet.thumbnails.medium.url}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/5 to-slate-950/15" />
                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-slate-950/70 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                    Quick lesson
                  </span>
                  <span className="absolute bottom-3 right-3 rounded bg-black/80 px-2 py-1 text-xs font-semibold text-white">
                    {formatDuration(video.durationSeconds)}
                  </span>
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-amber-400 text-slate-950 shadow-xl transition group-hover:scale-110 group-hover:bg-amber-300">
                      <Play aria-hidden="true" className="ml-0.5 h-5 w-5 fill-current" />
                    </span>
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="line-clamp-2 min-h-12 text-base font-bold leading-6 text-white">
                    {video.snippet.title}
                  </h3>
                  {video.snippet.description && (
                    <p className="mt-2 line-clamp-3 text-sm leading-5 text-slate-400">
                      {video.snippet.description}
                    </p>
                  )}
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-300 transition group-hover:text-sky-200">
                    Watch Short
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

import Image from "next/image";
import { Play } from "lucide-react";
import { getChannelVideos, getShorts } from "@/lib/channel-videos";

function formatDuration(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export default async function ExamRevision() {
  const shorts = getShorts(await getChannelVideos(), 4);

  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 sm:pt-10">
      <h2 className="mb-4 text-xl font-bold tracking-tight text-white sm:text-2xl">
        Shorts for Quick Revision
      </h2>
      {shorts.length === 0 ? (
        <p className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-8 text-center text-sm text-slate-400">
          No Shorts available at the moment. Please check back later.
        </p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {shorts.map((video) => (
            <a
              key={video.id.videoId}
              href={`https://www.youtube.com/shorts/${video.id.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-28 items-center gap-3 overflow-hidden rounded-xl border border-slate-700/80 bg-gradient-to-br from-slate-800 to-slate-900 p-2.5 transition hover:border-slate-500"
            >
              <div className="relative h-20 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-950">
                <Image
                  src={video.snippet.thumbnails.medium.url}
                  alt=""
                  fill
                  sizes="56px"
                  className="object-cover opacity-75 transition group-hover:scale-105 group-hover:opacity-100"
                />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-950/70 text-white">
                    <Play aria-hidden="true" className="ml-0.5 h-3 w-3 fill-current" />
                  </span>
                </span>
                <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 text-xs font-semibold text-white">
                  {formatDuration(video.durationSeconds)}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-slate-400">CSE Guru Shorts</p>
                <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug text-slate-100">
                  {video.snippet.title}
                </h3>
                <span className="mt-2 inline-block rounded-full bg-slate-700/80 px-2 py-1 text-xs font-medium text-slate-300 transition group-hover:bg-amber-400 group-hover:text-slate-950">
                  Watch Short
                </span>
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

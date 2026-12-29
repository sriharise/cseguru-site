import Image from "next/image";
import Link from "next/link";
import { ListVideo, Play } from "lucide-react";
import type { YouTubePlaylist } from "@/types/youtube";

interface PlaylistCardProps {
  playlist: YouTubePlaylist;
}

export default function PlaylistCard({ playlist }: PlaylistCardProps) {
  const thumbnail = playlist.videos[0]?.snippet?.thumbnails?.medium?.url || "/logo.png";

  return (
    <article className="group overflow-hidden rounded-xl border border-slate-700/80 bg-gradient-to-br from-slate-800 to-slate-900 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:border-slate-500 hover:shadow-xl">
      <Link
        href={`/trainings/${playlist.id}`}
        className="relative block aspect-video overflow-hidden bg-slate-950"
        aria-label={`Open ${playlist.title} playlist`}
      >
        <Image
          src={thumbnail}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/30" />
        <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded bg-slate-950/80 px-2 py-1 text-[11px] font-semibold text-white">
          <ListVideo aria-hidden="true" className="h-3 w-3" />
          {playlist.videos.length} videos
        </span>
        <span className="absolute bottom-2 right-2 grid h-8 w-8 place-items-center rounded-full bg-amber-400 text-slate-950 shadow-lg transition group-hover:scale-110 group-hover:bg-amber-300">
          <Play aria-hidden="true" className="ml-0.5 h-4 w-4 fill-current" />
        </span>
      </Link>

      <div className="p-3">
        <h3 className="line-clamp-2 min-h-9 text-sm font-semibold leading-relaxed text-slate-100">
          {playlist.title}
        </h3>
        <p className="mt-1 text-[11px] text-slate-400">
          {playlist.videos.length} videos · By CSE Guru
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <Link
            href={`/trainings/${playlist.id}`}
            className="text-[11px] font-semibold text-slate-200 transition hover:text-amber-300"
          >
            View Playlist
          </Link>
          <a
            href={`https://www.youtube.com/playlist?list=${playlist.id}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold text-slate-950 transition hover:bg-amber-300"
          >
            YouTube
          </a>
        </div>
      </div>
    </article>
  );
}

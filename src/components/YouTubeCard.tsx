// File: app/components/YouTubeCard.tsx
"use client";
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import type { YouTubeVideo } from "@/types/youtube";

interface VideoCardProps {
  video?: YouTubeVideo;
}

function getWatchHours(duration: string | undefined): string {
  if (!duration) return "";
  const match = duration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return "";
  const hours = parseInt(match[1] || "0");
  const minutes = parseInt(match[2] || "0");
  const seconds = parseInt(match[3] || "0");
  const totalMinutes = hours * 60 + minutes + seconds / 60;
  return `${totalMinutes.toFixed(1)} mins`;
}

export default function YouTubeCard({ video }: VideoCardProps) {
  if (!video || !video.snippet) {
    console.warn("Skipping invalid video:", video);
    return null;
  }

  const title = video.snippet.title || "Untitled Video";
  const thumbnailUrl = video.snippet.thumbnails?.medium?.url || "/logo.png";
  const watchDuration = getWatchHours(video.contentDetails?.duration);

  const videoId = video.contentDetails?.videoId || "";
  if (!videoId) {
    console.warn("Invalid or missing videoId for:", video);
    return null;
  }

const videoUrl = `https://www.youtube.com/watch?v=${videoId}`;

  return (
    <div className="mb-2.5 mt-3 flex h-full flex-col gap-4 rounded-lg border border-slate-700/80 bg-gradient-to-br from-slate-800 to-slate-900 p-4 text-slate-100 shadow-lg shadow-black/10">
      <h3 className="text-center text-sm font-semibold text-slate-100">
        {title}
      </h3>

      <div className="relative group">
        <a
          href={videoUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            src={thumbnailUrl}
            alt={title}
            width={480}
            height={270}
            className="rounded-md w-full"
          />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full bg-white p-1 group-hover:scale-110 group-hover:opacity-100 transition duration-300">
            <PlayCircle className="w-10 h-10 text-amber-400 opacity-90" />
          </div>
        </a>
        {watchDuration && (
          <div className="rounded bg-slate-950/60 px-2 py-1 pt-2 text-center text-sm text-amber-300">
            {watchDuration}
          </div>
        )}
      </div>
    </div>
  );
}

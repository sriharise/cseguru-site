// src/components/CourseCards.tsx
import React from 'react';
import Image from 'next/image';
import { Play, PlayCircle } from 'lucide-react';
import { getChannelVideos, getFullVideos } from '@/lib/channel-videos';

const CourseCards = async () => {
  const videos = getFullVideos(await getChannelVideos(), 3);

  return (
    <section className="mx-auto max-w-6xl px-4 pt-8 sm:pt-10">
      <h2 className="mb-4 text-xl font-bold tracking-tight text-white sm:text-2xl">Featured YouTube Videos</h2>
      {videos.length === 0 ? (
        <p className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-8 text-center text-sm text-slate-400">
          No videos available at the moment. Please check back later.
        </p>
      ) : (
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, index) => {
          const videoUrl = `https://www.youtube.com/watch?v=${video.id.videoId}`;

          return (
            <article
              key={video.id.videoId}
              className="overflow-hidden rounded-xl border border-slate-700/80 bg-gradient-to-br from-slate-800 to-slate-900 shadow-lg shadow-black/10"
            >
              <a
                  href={videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block aspect-video overflow-hidden bg-slate-950"
                  aria-label={`Play ${video.snippet.title}`}
                >
                  <Image
                    src={video.snippet.thumbnails.medium.url}
                    alt={`CSE Guru – ${video.snippet.title}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-300 group-hover:scale-105"
                    loading={index === 0 ? "eager" : "lazy"}
                  />
                  <span className="absolute inset-0 grid place-items-center bg-black/10 transition group-hover:bg-black/30">
                    <PlayCircle className="h-12 w-12 text-white drop-shadow-lg transition group-hover:scale-110 group-hover:text-amber-300" />
                  </span>
                  <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-semibold text-white">
                    <Play aria-hidden="true" className="mr-1 inline h-2.5 w-2.5 fill-current" />
                    Watch video
                  </span>
              </a>
              <div className="flex min-h-28 flex-col p-3">
                <h3 className="line-clamp-2 text-base font-bold leading-relaxed text-slate-100">
                  {video.snippet.title}
                </h3>
                <p className="mt-1 line-clamp-1 text-xs text-slate-400">
                  {video.snippet.description}
                </p>
                <a
                  href={videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 self-start rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-950 transition hover:bg-amber-300"
                >
                  Watch on YouTube
                </a>
              </div>
            </article>
          );
        })}
      </div>
      )}
    </section>
  );
};

export default CourseCards;

"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import PlaylistCard from "./PlaylistCard";
import type { YouTubePlaylist } from "@/types/youtube";
import {
  getPlaylistCategory,
  matchesPlaylistSearch,
  playlistCategories,
  youtubePlaylistsUrl,
  type PlaylistCategoryId,
} from "@/lib/playlist-categories";

type CategoryFilter = "all" | PlaylistCategoryId;

async function fetchPlaylists(signal: AbortSignal): Promise<YouTubePlaylist[]> {
  const response = await fetch("/api/playlists", { signal });
  if (!response.ok) {
    throw new Error(`Could not load playlists (${response.status})`);
  }

  const data: { playlists?: YouTubePlaylist[] } = await response.json();
  return data.playlists || [];
}

function isPlaylistCategoryId(value: string | null): value is PlaylistCategoryId {
  return playlistCategories.some((category) => category.id === value);
}

function getLatestVideoDate(playlist: YouTubePlaylist): number {
  return playlist.videos.reduce((latest, video) => {
    const publishedAt = video.snippet?.publishedAt;
    if (!publishedAt) return latest;

    const timestamp = Date.parse(publishedAt);
    return Number.isNaN(timestamp) ? latest : Math.max(latest, timestamp);
  }, 0);
}

export default function TrainingsPageClient() {
  const pageSize = 4;
  const router = useRouter();
  const searchParams = useSearchParams();
  const [playlists, setPlaylists] = useState<YouTubePlaylist[]>([]);
  const categoryParam = searchParams.get("category");
  const activeCategory: CategoryFilter = isPlaylistCategoryId(categoryParam)
    ? categoryParam
    : "all";
  const [searchTerm, setSearchTerm] = useState(() => searchParams.get("search") ?? "");
  const [pagination, setPagination] = useState({ key: "", visibleCount: pageSize });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetchPlaylists(controller.signal)
      .then(setPlaylists)
      .catch((fetchError: unknown) => {
        if (controller.signal.aborted) return;
        console.error("Failed to load training playlists:", fetchError);
        setError("We couldn’t load the playlists. Please try again.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const sections = useMemo(() => {
    const filteredPlaylists = playlists
      .filter((playlist) => {
        const matchesCategory =
          activeCategory === "all" || getPlaylistCategory(playlist.title) === activeCategory;
        return matchesCategory && matchesPlaylistSearch(playlist, searchTerm);
      })
      .sort((first, second) => getLatestVideoDate(second) - getLatestVideoDate(first));

    if (activeCategory !== "all") {
      const category = playlistCategories.find(({ id }) => id === activeCategory);
      return category && filteredPlaylists.length > 0
        ? [{ id: category.id, title: category.title, playlists: filteredPlaylists }]
        : [];
    }

    return [
      ...playlistCategories.map((category) => ({
        id: category.id,
        title: category.title,
        playlists: filteredPlaylists.filter(
          (playlist) => getPlaylistCategory(playlist.title) === category.id
        ),
      })),
      {
        id: "other",
        title: "More Playlists",
        playlists: filteredPlaylists.filter((playlist) => !getPlaylistCategory(playlist.title)),
      },
    ].filter((section) => section.playlists.length > 0);
  }, [activeCategory, playlists, searchTerm]);
  const paginationKey = `${activeCategory}:${searchTerm.trim().toLowerCase()}`;
  const visibleCount =
    pagination.key === paginationKey ? pagination.visibleCount : pageSize;
  const hasNextPage = sections.some((section) => section.playlists.length > visibleCount);

  function selectCategory(category: CategoryFilter) {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }

    if (searchTerm.trim()) {
      params.set("search", searchTerm.trim());
    } else {
      params.delete("search");
    }

    const query = params.toString();
    router.push(query ? `/trainings?${query}` : "/trainings");
  }

  return (
    <section className="mx-auto min-h-[65vh] max-w-6xl px-4 pb-12 pt-8 sm:pt-10">
      <header className="mb-7 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Computer Science Courses &amp; Video Playlists
        </h1>
        <p className="mx-auto mt-2 max-w-3xl text-sm leading-6 text-slate-400 sm:text-base">
          Browse video courses, complete lecture series, and GATE CS study playlists covering
          essential computer science topics.
        </p>
        <form action="/trainings" method="get" className="mx-auto mt-5 flex h-10 max-w-md items-center gap-2 rounded-full border border-slate-700 bg-slate-900 px-4 text-slate-400 focus-within:border-sky-400">
          <Search aria-hidden="true" className="h-4 w-4 shrink-0" />
          <input
            name="search"
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search playlists and videos..."
            aria-label="Search playlists and videos"
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
          />
          {activeCategory !== "all" && (
            <input type="hidden" name="category" value={activeCategory} />
          )}
        </form>
      </header>

      <div className="mb-8 flex flex-wrap justify-center gap-2" aria-label="Filter playlists by category">
        <button
          type="button"
          aria-pressed={activeCategory === "all"}
          onClick={() => selectCategory("all")}
          className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
            activeCategory === "all"
              ? "border-white bg-white text-slate-950"
              : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500 hover:text-white"
          }`}
        >
          All
        </button>
        {playlistCategories.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={activeCategory === id}
            onClick={() => selectCategory(id)}
            className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
              activeCategory === id
                ? "border-white bg-white text-slate-950"
                : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500 hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <p role="status" className="py-12 text-center text-sm text-slate-400">
          Loading playlists...
        </p>
      ) : error ? (
        <p role="alert" className="py-12 text-center text-sm text-red-300">
          {error}
        </p>
      ) : sections.length === 0 ? (
        <p className="rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-10 text-center text-sm text-slate-400">
          No playlists match this search. Try another topic or category.
        </p>
      ) : (
        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.id} aria-labelledby={`category-${section.id}`}>
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 id={`category-${section.id}`} className="text-base font-semibold text-white sm:text-lg">
                  {section.title}
                </h2>
                <a
                  href={youtubePlaylistsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 text-[13px] font-medium text-sky-400 transition hover:text-sky-300"
                >
                  View All
                </a>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {section.playlists.slice(0, visibleCount).map((playlist) => (
                  <PlaylistCard key={playlist.id} playlist={playlist} />
                ))}
              </div>
            </section>
          ))}
          {hasNextPage && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() =>
                  setPagination({
                    key: paginationKey,
                    visibleCount: visibleCount + pageSize,
                  })
                }
                className="inline-flex items-center gap-2 rounded-full border border-slate-600 bg-slate-800 px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-amber-400 hover:text-amber-300"
              >
                Next recent playlists
                <ChevronDown aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

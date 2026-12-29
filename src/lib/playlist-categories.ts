import type { YouTubePlaylist } from "@/types/youtube";

export const playlistCategories = [
  { id: "gate", label: "GATE CSE", title: "GATE CSE Playlists" },
  { id: "core", label: "Computer Science Core", title: "Core Computer Science Playlists" },
  {
    id: "programming",
    label: "Programming & Data Structures",
    title: "Programming & Data Structures Playlists",
  },
  { id: "algorithms", label: "Algorithms", title: "Algorithms Playlists" },
] as const;

export type PlaylistCategoryId = (typeof playlistCategories)[number]["id"];

const categoryKeywords: Record<PlaylistCategoryId, string[]> = {
  gate: ["gate", "net cse", "pyq", "aptitude", "placement"],
  core: [
    "operating system",
    "compiler",
    "database",
    "dbms",
    "computer network",
    "theory of computation",
    "toc",
    "digital logic",
    "architecture",
    "automata",
  ],
  programming: [
    "programming",
    "data structure",
    "sparse matrix",
    "array",
    "stack",
    "queue",
    "tree",
    "hash",
    "linked list",
    "traversal",
  ],
  algorithms: [
    "algorithm",
    "dijkstra",
    "greedy",
    "knapsack",
    "sorting",
    "search",
    "shortest path",
    "travelling salesman",
    "traveling salesman",
    "dynamic programming",
  ],
};

export function getPlaylistCategory(title: string): PlaylistCategoryId | null {
  const normalizedTitle = title.toLowerCase();
  const match = playlistCategories.find(({ id }) =>
    categoryKeywords[id].some((keyword) => normalizedTitle.includes(keyword))
  );
  return match?.id ?? null;
}

export function matchesPlaylistSearch(playlist: YouTubePlaylist, searchTerm: string): boolean {
  const query = searchTerm.trim().toLowerCase();
  if (!query) return true;

  return (
    playlist.title.toLowerCase().includes(query) ||
    playlist.videos.some((video) =>
      `${video.snippet?.title ?? ""} ${video.snippet?.description ?? ""}`
        .toLowerCase()
        .includes(query)
    )
  );
}

export const youtubePlaylistsUrl = "https://www.youtube.com/@cseguru/playlists";

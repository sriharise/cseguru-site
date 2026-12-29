export interface YouTubePlaylistSnippet {
  title?: string;
  description?: string;
  thumbnails?: {
    high?: { url?: string };
    medium?: { url?: string };
  };
}

interface YouTubePlaylistResponse {
  items?: Array<{ snippet?: YouTubePlaylistSnippet }>;
}

export async function getYouTubePlaylistSnippet(
  playlistId: string
): Promise<YouTubePlaylistSnippet | null> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) return null;

  const url = new URL("https://www.googleapis.com/youtube/v3/playlists");
  url.searchParams.set("part", "snippet");
  url.searchParams.set("id", playlistId);
  url.searchParams.set("key", apiKey);

  let response: Response;
  try {
    response = await fetch(url, { next: { revalidate: 86400 } });
  } catch (error) {
    console.error("Unable to fetch YouTube playlist metadata.", error);
    return null;
  }

  if (!response.ok) {
    console.warn(`YouTube playlist metadata request failed with status ${response.status}.`);
    return null;
  }

  const data: YouTubePlaylistResponse = await response.json();
  return data.items?.[0]?.snippet ?? null;
}

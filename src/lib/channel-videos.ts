interface YouTubeSearchResponse {
  items?: Array<{
    id?: {
      videoId?: string;
    };
    snippet?: {
      title?: string;
      description?: string;
      thumbnails?: {
        medium?: {
          url?: string;
        };
      };
    };
  }>;
}

interface YouTubeVideoDetailsResponse {
  items?: Array<{
    id?: string;
    contentDetails?: {
      duration?: string;
    };
  }>;
}

export interface ChannelVideo {
  id: {
    videoId: string;
  };
  snippet: {
    title: string;
    description: string;
    thumbnails: {
      medium: {
        url: string;
      };
    };
  };
  durationSeconds: number;
}

const SHORTS_MAX_DURATION_SECONDS = 3 * 60;

function getDurationInSeconds(duration: string): number {
  const match = duration.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!match) return 0;

  const [, hours = "0", minutes = "0", seconds = "0"] = match;
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
}

export async function getChannelVideos(order?: "date"): Promise<ChannelVideo[]> {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const channelId = process.env.YOUTUBE_CHANNEL_ID;
  if (!apiKey || !channelId) return [];

  try {
    const searchUrl = new URL("https://www.googleapis.com/youtube/v3/search");
    const searchParams = new URLSearchParams({
      key: apiKey,
      channelId,
      part: "snippet",
      type: "video",
      maxResults: "50",
    });
    if (order) searchParams.set("order", order);
    searchUrl.search = searchParams.toString();

    const searchResponse = await fetch(searchUrl, { next: { revalidate: 86400 } });
    if (!searchResponse.ok) {
      throw new Error(`YouTube search failed with status ${searchResponse.status}`);
    }

    const searchData: YouTubeSearchResponse = await searchResponse.json();
    const searchItems = (searchData.items || []).filter(
      (item): item is NonNullable<typeof item> & {
        id: { videoId: string };
        snippet: NonNullable<typeof item.snippet> & {
          title: string;
          description: string;
          thumbnails: { medium: { url: string } };
        };
      } =>
        Boolean(
          item.id?.videoId &&
            item.snippet?.title &&
            item.snippet.thumbnails?.medium?.url
        )
    );

    if (searchItems.length === 0) return [];

    const videoIds = searchItems.map((item) => item.id.videoId);
    const detailsUrl = new URL("https://www.googleapis.com/youtube/v3/videos");
    detailsUrl.search = new URLSearchParams({
      key: apiKey,
      id: videoIds.join(","),
      part: "contentDetails",
    }).toString();

    const detailsResponse = await fetch(detailsUrl, { next: { revalidate: 86400 } });
    if (!detailsResponse.ok) {
      throw new Error(`YouTube video details failed with status ${detailsResponse.status}`);
    }

    const detailsData: YouTubeVideoDetailsResponse = await detailsResponse.json();
    const durations = new Map(
      (detailsData.items || [])
        .filter((item): item is typeof item & { id: string; contentDetails: { duration: string } } =>
          Boolean(item.id && item.contentDetails?.duration)
        )
        .map((item) => [item.id, getDurationInSeconds(item.contentDetails.duration)])
    );

    return searchItems.flatMap((item) => {
      const videoId = item.id.videoId;
      const durationSeconds = durations.get(videoId);
      if (durationSeconds === undefined) return [];

      return [{
        id: { videoId },
        snippet: {
          title: item.snippet.title,
          description: item.snippet.description,
          thumbnails: { medium: { url: item.snippet.thumbnails.medium.url } },
        },
        durationSeconds,
      }];
    });
  } catch (error) {
    console.error("Failed to fetch channel videos from YouTube:", error);
    return [];
  }
}

export function getFullVideos(videos: ChannelVideo[], limit: number): ChannelVideo[] {
  return videos
    .filter((video) => video.durationSeconds > SHORTS_MAX_DURATION_SECONDS)
    .slice(0, limit);
}

export function getShorts(videos: ChannelVideo[], limit: number): ChannelVideo[] {
  return videos
    .filter((video) => video.durationSeconds <= SHORTS_MAX_DURATION_SECONDS)
    .slice(0, limit);
}

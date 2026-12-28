export interface YouTubeVideo {
  id?: string | { videoId?: string };
  snippet?: {
    title?: string;
    description?: string;
    thumbnails?: {
      medium?: {
        url?: string;
      };
    };
  };
  contentDetails?: {
    duration?: string;
    videoId?: string;
  };
}

export interface YouTubePlaylist {
  id: string;
  title: string;
  videos: YouTubeVideo[];
}

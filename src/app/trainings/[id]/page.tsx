import type { Metadata } from "next";
import PlaylistVideosClient from "./PlaylistVideosClient";
import { getYouTubePlaylistSnippet } from "@/lib/youtube-playlist";

export const dynamic = "force-dynamic"; // Optional: for fresh fetch every time

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;
  const snippet = await getYouTubePlaylistSnippet(id);
  const title = snippet?.title || "Computer Science Training Playlist";
  const description =
    snippet?.description?.replace(/\s+/g, " ").trim().slice(0, 160) ||
    `Watch computer science training videos from the CSE Guru playlist: ${title}.`;
  const path = `/trainings/${encodeURIComponent(id)}`;
  const image = snippet?.thumbnails?.high?.url || snippet?.thumbnails?.medium?.url || "/CSEGuruLogo.png";
  const socialTitle = `${title} | CSE Guru`;

  return {
    title: { absolute: socialTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: "CSE Guru",
      type: "website",
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image],
    },
  };
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const snippet = await getYouTubePlaylistSnippet(id);

  return (
    <PlaylistVideosClient
      playlistId={id}
      playlistTitle={snippet?.title || "Computer Science Training Playlist"}
    />
  );
}

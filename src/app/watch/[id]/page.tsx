import { notFound } from "next/navigation";
import {
  getMovieDetails,
  getMovieVideos,
  getTVDetails,
  getTVVideos,
  getTrailerKey,
  getBackdropUrl,
} from "@/lib/tmdb";
import VideoPlayer from "@/components/VideoPlayer";

interface WatchPageProps {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ type?: string }>;
}

export async function generateMetadata({ params, searchParams }: WatchPageProps) {
  const { id } = await params;
  const { type } = await searchParams;
  const contentId = parseInt(id, 10);
  if (isNaN(contentId)) return { title: "Not Found - aglimpse" };

  try {
    if (type === "tv") {
      const show = await getTVDetails(contentId);
      return {
        title: `Watch ${show.name} - aglimpse`,
        description: show.overview,
      };
    } else {
      const movie = await getMovieDetails(contentId);
      return {
        title: `Watch ${movie.title} - aglimpse`,
        description: movie.overview,
      };
    }
  } catch {
    return { title: "Not Found - aglimpse" };
  }
}

export default async function WatchPage({ params, searchParams }: WatchPageProps) {
  const { id } = await params;
  const { type } = await searchParams;
  const contentId = parseInt(id, 10);
  if (isNaN(contentId)) notFound();

  const isTV = type === "tv";
  let contentTitle: string;
  let backdropPath: string | null;
  let videos;

  try {
    if (isTV) {
      const [show, tvVideos] = await Promise.all([
        getTVDetails(contentId),
        getTVVideos(contentId),
      ]);
      contentTitle = show.name;
      backdropPath = show.backdrop_path;
      videos = tvVideos;
    } else {
      const [movie, movieVideos] = await Promise.all([
        getMovieDetails(contentId),
        getMovieVideos(contentId),
      ]);
      contentTitle = movie.title;
      backdropPath = movie.backdrop_path;
      videos = movieVideos;
    }
  } catch {
    notFound();
  }

  const youtubeKey = getTrailerKey(videos.results);
  const backdropUrl = getBackdropUrl(backdropPath, "original");

  return (
    <main className="w-full h-screen bg-black">
      <VideoPlayer
        movieTitle={contentTitle}
        backdropUrl={backdropUrl}
        youtubeKey={youtubeKey}
      />
    </main>
  );
}

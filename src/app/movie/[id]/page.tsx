import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContentCard from "@/components/ContentCard";
import {
  getMovieDetails,
  getMovieCredits,
  getMovieRecommendations,
  getMovieReleaseDates,
  getBackdropUrl,
  getImageUrl,
  formatRuntime,
  extractCertification,
} from "@/lib/tmdb";

interface MoviePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: MoviePageProps) {
  const { id } = await params;
  const movieId = parseInt(id, 10);
  if (isNaN(movieId)) return { title: "Movie Not Found" };

  try {
    const movie = await getMovieDetails(movieId);
    return {
      title: `${movie.title} - aglimpse`,
      description: movie.overview,
    };
  } catch {
    return { title: "Movie Not Found" };
  }
}

export default async function MoviePage({ params }: MoviePageProps) {
  const { id } = await params;
  const movieId = parseInt(id, 10);
  if (isNaN(movieId)) notFound();

  let movie, credits, recommendations, releaseDates;

  try {
    [movie, credits, recommendations, releaseDates] = await Promise.all([
      getMovieDetails(movieId),
      getMovieCredits(movieId),
      getMovieRecommendations(movieId),
      getMovieReleaseDates(movieId),
    ]);
  } catch {
    notFound();
  }

  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "";
  const certification = extractCertification(releaseDates);
  const genreString = movie.genres?.map((g) => g.name).join(", ");
  const topCast = credits.cast.slice(0, 6);
  const similarMovies = recommendations.results.slice(0, 8);

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Section with Backdrop */}
      <section className="relative w-full h-[65vh] min-h-[450px]">
        {movie.backdrop_path && (
          <Image
            src={getBackdropUrl(movie.backdrop_path, "original")}
            alt={movie.title}
            fill
            className="object-cover object-top"
            priority
            quality={90}
          />
        )}
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-transparent to-transparent" />

        {/* Content over hero */}
        <div className="absolute bottom-0 left-0 right-0 px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 pb-12">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 max-w-3xl">
            {movie.title}
          </h1>

          {/* Meta info row */}
          <div className="flex items-center gap-2 text-gray-300 text-sm md:text-base mb-5 flex-wrap">
            <span>{year}</span>
            <span className="text-gray-500">&bull;</span>
            <span className="flex items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
              {formatRuntime(movie.runtime)}
            </span>
            <span className="text-gray-500">&bull;</span>
            <span className="flex items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                />
              </svg>
              {certification}
            </span>
            <span className="text-gray-500">&bull;</span>
            <span className="flex items-center gap-1">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.375 19.5h17.25m-17.25 0a1.125 1.125 0 0 1-1.125-1.125M3.375 19.5h1.5C5.496 19.5 6 18.996 6 18.375m-3.75 0V5.625m0 12.75v-1.5c0-.621.504-1.125 1.125-1.125m18.375 2.625V5.625m0 12.75c0 .621-.504 1.125-1.125 1.125m1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125m0 3.75h-1.5A1.125 1.125 0 0 1 18 18.375M20.625 4.5H3.375m17.25 0c.621 0 1.125.504 1.125 1.125M20.625 4.5h-1.5C18.504 4.5 18 5.004 18 5.625m3.75 0v1.5c0 .621-.504 1.125-1.125 1.125M3.375 4.5c-.621 0-1.125.504-1.125 1.125M3.375 4.5h1.5C5.496 4.5 6 5.004 6 5.625m-3.75 0v1.5c0 .621.504 1.125 1.125 1.125m0 0h1.5m-1.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125m1.5-3.75C5.496 8.25 6 7.746 6 7.125v-1.5M4.875 8.25C5.496 8.25 6 8.754 6 9.375v1.5m0-5.25v5.25m0-5.25C6 5.004 6.504 4.5 7.125 4.5h9.75c.621 0 1.125.504 1.125 1.125m1.125 2.625h1.5m-1.5 0A1.125 1.125 0 0 1 18 7.125v-1.5m1.125 2.625c-.621 0-1.125.504-1.125 1.125v1.5m2.625-2.625c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125M18 5.625v5.25M7.125 12h9.75m-9.75 0A1.125 1.125 0 0 1 6 10.875M7.125 12C6.504 12 6 12.504 6 13.125m0-2.25C6 11.496 5.496 12 4.875 12M18 10.875c0 .621-.504 1.125-1.125 1.125M18 10.875c0 .621.504 1.125 1.125 1.125m-2.25 0c.621 0 1.125.504 1.125 1.125m-12 5.25v-5.25m0 5.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125m-12 0v-1.5c0-.621-.504-1.125-1.125-1.125M18 18.375v-5.25m0 5.25v-1.5c0-.621.504-1.125 1.125-1.125M18 13.125v1.5c0 .621.504 1.125 1.125 1.125M18 13.125c0-.621.504-1.125 1.125-1.125M6 13.125v1.5c0 .621-.504 1.125-1.125 1.125M6 13.125C6 12.504 5.496 12 4.875 12m-1.5 0h1.5m-1.5 0c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125M19.125 12h1.5m0 0c.621 0 1.125.504 1.125 1.125v1.5c0 .621-.504 1.125-1.125 1.125m-17.25 0h1.5m14.25 0h1.5"
                />
              </svg>
              {genreString}
            </span>
          </div>

          {/* Overview */}
          <p className="text-gray-300 text-sm md:text-base max-w-2xl leading-relaxed mb-8">
            {movie.overview}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <Link
              href={`/watch/${movieId}`}
              className="flex items-center gap-3 bg-white text-black font-bold px-8 py-3.5 rounded-lg text-sm md:text-base hover:bg-gray-200 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path
                  fillRule="evenodd"
                  d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
                  clipRule="evenodd"
                />
              </svg>
              Watch Now
            </Link>
            <button className="flex items-center gap-3 bg-transparent border-2 border-white/70 text-white font-bold px-8 py-3.5 rounded-lg text-sm md:text-base hover:border-white hover:bg-white/10 transition-colors">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
              Add to List
            </button>
          </div>
        </div>
      </section>

      {/* Collection Info */}
      {movie.belongs_to_collection && (
        <section className="px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 py-6">
          <div className="flex items-center gap-4 bg-gray-900/50 rounded-lg p-4">
            {movie.belongs_to_collection.poster_path && (
              <div className="relative shrink-0 w-16 aspect-2/3 rounded overflow-hidden">
                <Image
                  src={getImageUrl(movie.belongs_to_collection.poster_path, "w200")}
                  alt={movie.belongs_to_collection.name}
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
            )}
            <div>
              <p className="text-gray-400 text-xs">Part of</p>
              <p className="text-white text-sm font-semibold">
                {movie.belongs_to_collection.name}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Top Cast Section */}
      {topCast.length > 0 && (
        <section className="px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 py-10">
          <h2 className="text-white text-xl md:text-2xl font-bold mb-6">
            Top Cast
          </h2>
          <div className="flex gap-6 md:gap-8 overflow-x-auto scrollbar-hide pb-4">
            {topCast.map((actor) => (
              <div
                key={actor.id}
                className="flex-shrink-0 flex flex-col items-center text-center w-[100px] md:w-[120px]"
              >
                {/* Profile picture */}
                <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden mb-3 bg-gray-800">
                  {actor.profile_path ? (
                    <Image
                      src={getImageUrl(actor.profile_path, "w200")}
                      alt={actor.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={1.5}
                        stroke="currentColor"
                        className="w-8 h-8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                        />
                      </svg>
                    </div>
                  )}
                </div>
                {/* Actor name */}
                <p className="text-white text-xs md:text-sm font-semibold leading-tight">
                  {actor.name}
                </p>
                {/* Character name */}
                <p className="text-gray-400 text-[10px] md:text-xs mt-0.5 leading-tight">
                  {actor.character}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* More Like This Section */}
      {similarMovies.length > 0 && (
        <section className="px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 py-10">
          <h2 className="text-white text-xl md:text-2xl font-bold mb-6">
            More Like This
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {similarMovies.map((rec) => (
              <ContentCard key={rec.id} content={rec} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

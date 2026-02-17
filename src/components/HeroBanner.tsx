import Image from "next/image";
import { TMDBMovieDetails } from "@/types/tmdb";
import { getBackdropUrl, formatRuntime } from "@/lib/tmdb";

interface HeroBannerProps {
  movie: TMDBMovieDetails;
}

export default function HeroBanner({ movie }: HeroBannerProps) {
  const year = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "";
  const matchScore = Math.round(movie.vote_average * 10);

  return (
    <section className="relative w-full h-[85vh] min-h-[600px]">
      {/* Backdrop Image */}
      {movie.backdrop_path && (
        <Image
          src={getBackdropUrl(movie.backdrop_path, "original")}
          alt={movie.title}
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
      )}

      {/* Gradient overlays */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 hero-gradient-right" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 px-6 md:px-12 pb-24 md:pb-32">
        {/* Meta info */}
        <div className="flex items-center gap-3 mb-4 text-sm">
          <span className="text-green-500 font-bold">{matchScore}% Match</span>
          <span className="text-white">{year}</span>
          {movie.runtime > 0 && (
            <>
              <span className="border border-gray-400 text-gray-300 text-xs px-1.5 py-0.5 rounded">
                4K Ultra HD
              </span>
              <span className="text-white">{formatRuntime(movie.runtime)}</span>
            </>
          )}
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white uppercase tracking-tight leading-none mb-5 max-w-2xl">
          {movie.title}
        </h1>

        {/* Overview */}
        <p className="text-gray-200 text-sm md:text-base max-w-lg mb-6 leading-relaxed line-clamp-3">
          {movie.overview}
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white text-black font-bold px-6 py-2.5 rounded text-sm md:text-base hover:bg-gray-200 transition-colors">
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
            Play
          </button>
          <button className="flex items-center gap-2 bg-gray-500/60 text-white font-bold px-6 py-2.5 rounded text-sm md:text-base hover:bg-gray-500/40 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z"
              />
            </svg>
            More Info
          </button>
        </div>
      </div>
    </section>
  );
}

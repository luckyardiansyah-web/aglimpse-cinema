"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  TMDBContentDetails,
  isMovieDetails,
  getDetailsTitle,
  getDetailsDate,
  getDetailsWatchHref,
} from "@/types/tmdb";
import { getBackdropUrl, formatRuntime } from "@/lib/tmdb";

interface HeroBannerProps {
  content: TMDBContentDetails;
}

export default function HeroBanner({ content }: HeroBannerProps) {
  const [isMuted, setIsMuted] = useState(true);

  const title = getDetailsTitle(content);
  const dateStr = getDetailsDate(content);
  const year = dateStr ? new Date(dateStr).getFullYear() : "";
  const matchScore = Math.round(content.vote_average * 10);
  const watchHref = getDetailsWatchHref(content);

  // Age rating
  const ageRating = content.adult ? "18+" : "13+";

  // Genre labels
  const genreString = content.genres
    ?.slice(0, 3)
    .map((g) => g.name)
    .join(" \u2022 ");

  // Runtime display: movie has runtime, TV has episode_run_time array
  const runtimeDisplay = isMovieDetails(content)
    ? content.runtime > 0
      ? formatRuntime(content.runtime)
      : ""
    : content.number_of_seasons > 0
      ? `${content.number_of_seasons} Season${content.number_of_seasons > 1 ? "s" : ""}`
      : "";

  return (
    <section className="relative w-full h-[85vh] min-h-150">
      {/* Backdrop Image */}
      {content.backdrop_path && (
        <Image
          src={getBackdropUrl(content.backdrop_path, "original")}
          alt={title}
          fill
          className="object-cover object-[center_top] md:object-[85%_top] "
          priority
          quality={90}
        />
      )}

      {/* Gradient overlays */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 hero-gradient-right" />

      {/* Age Rating badge - right side */}
      <div className="absolute right-0 bottom-36 md:bottom-44 flex items-center gap-3">
        {/* Mute / Unmute button */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="w-10 h-10 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors bg-black/30"
          aria-label={isMuted ? "Unmute" : "Mute"}
          title={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="white"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.25 9.75 19.5 12m0 0 2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="white"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"
              />
            </svg>
          )}
        </button>

        {/* Age rating badge */}
        <div className="bg-black/60 border-l-2 border-white/70 px-3 py-1.5 text-white text-sm font-medium">
          {ageRating}
        </div>
      </div>

      {/* Content */}
      <div className="absolute -bottom-16 md:-bottom-16 left-0 right-0 px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 pb-24 md:pb-32">
        {/* Meta info */}
        <div className="flex items-center gap-3 mb-4 text-sm flex-wrap">
          <span className="text-green-500 font-bold">{matchScore}% Match</span>
          <span className="text-white">{year}</span>
          {runtimeDisplay && (
            <>
              <span className="border border-gray-400 text-gray-300 text-xs px-1.5 py-0.5 rounded">
                {isMovieDetails(content) ? "4K Ultra HD" : "Series"}
              </span>
              <span className="text-white">{runtimeDisplay}</span>
            </>
          )}
          {/* Age rating inline */}
          <span className="border border-gray-400 text-gray-300 text-xs px-1.5 py-0.5 rounded">
            {ageRating}
          </span>
        </div>

        {/* Title */}
        <h1
          className={`font-extrabold text-white uppercase tracking-tight leading-none mb-4 max-w-4xl ${title.length > 30
            ? "text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
            : title.length > 20
              ? "text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
              : "text-5xl md:text-7xl lg:text-8xl xl:text-9xl"
            }`}
        >
          {title}
        </h1>

        {/* Genre tags */}
        {genreString && (
          <p className="text-gray-300 text-sm md:text-base mb-4 font-medium">
            {genreString}
          </p>
        )}

        {/* Overview */}
        <p className="text-gray-200 text-base md:text-lg lg:text-xl max-w-2xl mb-2 leading-relaxed line-clamp-3 drop-shadow-md">
          {content.overview}
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href={watchHref}
            className="flex items-center gap-2 bg-white text-black font-bold px-6 py-2.5 rounded text-sm md:text-base hover:bg-gray-200 transition-colors"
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
            Play
          </Link>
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

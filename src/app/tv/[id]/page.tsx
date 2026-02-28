import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContentCard from "@/components/ContentCard";
import {
  getTVDetails,
  getTVCredits,
  getTVRecommendations,
  getTVContentRatings,
  getSeasonDetails,
  getBackdropUrl,
  getImageUrl,
  extractTVRating,
} from "@/lib/tmdb";

interface TVPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: TVPageProps) {
  const { id } = await params;
  const tvId = parseInt(id, 10);
  if (isNaN(tvId)) return { title: "TV Show Not Found" };

  try {
    const show = await getTVDetails(tvId);
    return {
      title: `${show.name} - aglimpse`,
      description: show.overview,
    };
  } catch {
    return { title: "TV Show Not Found" };
  }
}

export default async function TVPage({ params }: TVPageProps) {
  const { id } = await params;
  const tvId = parseInt(id, 10);
  if (isNaN(tvId)) notFound();

  let show, credits, recommendations, contentRatings;

  try {
    [show, credits, recommendations, contentRatings] = await Promise.all([
      getTVDetails(tvId),
      getTVCredits(tvId),
      getTVRecommendations(tvId),
      getTVContentRatings(tvId),
    ]);
  } catch {
    notFound();
  }

  const year = show.first_air_date
    ? new Date(show.first_air_date).getFullYear()
    : "";
  const lastYear =
    show.last_air_date && !show.in_production
      ? new Date(show.last_air_date).getFullYear()
      : null;
  const yearDisplay = lastYear && lastYear !== year ? `${year} - ${lastYear}` : `${year}`;
  const rating = extractTVRating(contentRatings);
  const genreString = show.genres?.map((g) => g.name).join(", ");
  const topCast = credits.cast.slice(0, 6);
  const similarShows = recommendations.results.slice(0, 8);

  // Fetch first season details if available
  const firstSeason = show.seasons?.find((s) => s.season_number === 1);
  let seasonDetails = null;
  if (firstSeason) {
    try {
      seasonDetails = await getSeasonDetails(tvId, 1);
    } catch {
      // Season details not available
    }
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Section with Backdrop */}
      <section className="relative w-full h-[65vh] min-h-[450px]">
        {show.backdrop_path && (
          <Image
            src={getBackdropUrl(show.backdrop_path, "original")}
            alt={show.name}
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
            {show.name}
          </h1>

          {/* Meta info row */}
          <div className="flex items-center gap-2 text-gray-300 text-sm md:text-base mb-5 flex-wrap">
            <span>{yearDisplay}</span>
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
              {rating}
            </span>
            <span className="text-gray-500">&bull;</span>
            <span className="text-white">
              {show.number_of_seasons} Season{show.number_of_seasons !== 1 ? "s" : ""}
            </span>
            <span className="text-gray-500">&bull;</span>
            <span className="text-white">
              {show.number_of_episodes} Episode{show.number_of_episodes !== 1 ? "s" : ""}
            </span>
          </div>

          {/* Overview */}
          <p className="text-gray-300 text-sm md:text-base max-w-2xl leading-relaxed mb-8">
            {show.overview}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <Link
              href={`/watch/${tvId}?type=tv`}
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

      {/* Seasons Overview */}
      {show.seasons && show.seasons.length > 0 && (
        <section className="px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 py-10">
          <h2 className="text-white text-xl md:text-2xl font-bold mb-6">
            Seasons
          </h2>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide pb-4">
            {show.seasons
              .filter((s) => s.season_number > 0)
              .map((season) => (
                <div
                  key={season.id}
                  className="shrink-0 w-36 md:w-44"
                >
                  <div className="relative aspect-2/3 rounded-lg overflow-hidden mb-2 bg-gray-900">
                    {season.poster_path ? (
                      <Image
                        src={getImageUrl(season.poster_path, "w300")}
                        alt={season.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 144px, 176px"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-600">
                        <span className="text-4xl font-bold">
                          S{season.season_number}
                        </span>
                      </div>
                    )}
                  </div>
                  <p className="text-white text-sm font-medium truncate">
                    {season.name}
                  </p>
                  <p className="text-gray-400 text-xs">
                    {season.episode_count} Episode{season.episode_count !== 1 ? "s" : ""}
                    {season.air_date &&
                      ` \u2022 ${new Date(season.air_date).getFullYear()}`}
                  </p>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* Episodes (Season 1) */}
      {seasonDetails && seasonDetails.episodes.length > 0 && (
        <section className="px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 py-10">
          <h2 className="text-white text-xl md:text-2xl font-bold mb-6">
            Episodes - Season 1
          </h2>
          <div className="space-y-4">
            {seasonDetails.episodes.slice(0, 10).map((episode) => (
              <div
                key={episode.id}
                className="flex gap-4 bg-gray-900/50 rounded-lg overflow-hidden hover:bg-gray-900/80 transition-colors group"
              >
                {/* Episode thumbnail */}
                <div className="relative shrink-0 w-40 md:w-52 aspect-video bg-gray-800">
                  {episode.still_path ? (
                    <Image
                      src={getImageUrl(episode.still_path, "w300")}
                      alt={episode.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 160px, 208px"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-600">
                      <span className="text-lg font-bold">
                        E{episode.episode_number}
                      </span>
                    </div>
                  )}
                  {/* Play overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                    <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="black"
                        className="w-4 h-4 ml-0.5"
                      >
                        <path
                          fillRule="evenodd"
                          d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Episode info */}
                <div className="flex-1 py-3 pr-4 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-white text-sm font-semibold truncate">
                      {episode.episode_number}. {episode.name}
                    </h3>
                    {episode.runtime && (
                      <span className="text-gray-400 text-xs shrink-0">
                        {episode.runtime}m
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-xs mt-1 line-clamp-2 leading-relaxed">
                    {episode.overview || "No description available."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Created By */}
      {show.created_by && show.created_by.length > 0 && (
        <section className="px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 py-6">
          <p className="text-gray-400 text-sm">
            <span className="text-gray-500">Created by: </span>
            <span className="text-white">
              {show.created_by.map((c) => c.name).join(", ")}
            </span>
          </p>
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
                <p className="text-white text-xs md:text-sm font-semibold leading-tight">
                  {actor.name}
                </p>
                <p className="text-gray-400 text-[10px] md:text-xs mt-0.5 leading-tight">
                  {actor.character}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Networks */}
      {show.networks && show.networks.length > 0 && (
        <section className="px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 py-6">
          <p className="text-gray-400 text-sm">
            <span className="text-gray-500">Available on: </span>
            <span className="text-white">
              {show.networks.map((n) => n.name).join(", ")}
            </span>
          </p>
        </section>
      )}

      {/* More Like This Section */}
      {similarShows.length > 0 && (
        <section className="px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 py-10">
          <h2 className="text-white text-xl md:text-2xl font-bold mb-6">
            More Like This
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {similarShows.map((rec) => (
              <ContentCard key={rec.id} content={rec} />
            ))}
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}

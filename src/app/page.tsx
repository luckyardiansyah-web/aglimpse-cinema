import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import GenreFilter from "@/components/GenreFilter";
import ContinueWatching from "@/components/ContinueWatching";
import ContentRow from "@/components/ContentRow";
import TopRatedRow from "@/components/TopRatedRow";
import Footer from "@/components/Footer";
import {
  getTrending,
  getTopRated,
  getNewReleases,
  getPopular,
  getMovieDetails,
  getTrendingTV,
  getTopRatedTV,
  getTrendingAll,
  getTVDetails,
} from "@/lib/tmdb";
import { TMDBContent, TMDBContentDetails, isMovie } from "@/types/tmdb";

export default async function Home() {
  // Fetch all data in parallel
  const [
    trendingData,
    topRatedData,
    newReleasesData,
    popularData,
    trendingTVData,
    topRatedTVData,
    trendingAllData,
  ] = await Promise.all([
    getTrending(),
    getTopRated(),
    getNewReleases(),
    getPopular(),
    getTrendingTV(),
    getTopRatedTV(),
    getTrendingAll(),
  ]);

  // Pick a featured item from trending all (could be movie or TV)
  const featuredItem = trendingAllData.results[0];
  let featuredContent: TMDBContentDetails | null = null;

  if (featuredItem) {
    try {
      if (isMovie(featuredItem)) {
        featuredContent = await getMovieDetails(featuredItem.id);
      } else {
        featuredContent = await getTVDetails(featuredItem.id);
      }
    } catch {
      // Fallback: try the first trending movie
      try {
        const fallbackId = trendingData.results[0]?.id;
        if (fallbackId) featuredContent = await getMovieDetails(fallbackId);
      } catch {
        // No featured content
      }
    }
  }

  // Mix content for Continue Watching (use popular movies + trending TV)
  const continueWatchingItems: TMDBContent[] = [
    ...popularData.results.slice(0, 4),
    ...trendingTVData.results.slice(0, 4),
  ];

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Banner */}
      {featuredContent && <HeroBanner content={featuredContent} />}

      {/* Genre Filter Pills */}
      <GenreFilter />

      {/* Content Sections */}
      <div className="relative z-10">
        {/* Continue Watching (mixed content) */}
        <ContinueWatching items={continueWatchingItems.slice(0, 8)} />

        {/* Trending Now (mixed) */}
        <ContentRow
          title="Trending Now"
          items={trendingAllData.results.slice(0, 15) as TMDBContent[]}
        />

        {/* Top Rated Movies */}
        <TopRatedRow
          title="Top Rated on aglimpse"
          items={topRatedData.results.slice(0, 10)}
        />

        {/* Trending TV Shows */}
        <ContentRow
          title="Trending TV Shows"
          items={trendingTVData.results.slice(0, 15)}
        />

        {/* New Releases (Movies) */}
        <ContentRow
          title="New Releases"
          items={newReleasesData.results.slice(0, 15)}
        />

        {/* Top Rated TV Shows */}
        <TopRatedRow
          title="Top Rated TV Shows"
          items={topRatedTVData.results.slice(0, 10)}
        />

        {/* Trending Movies */}
        <ContentRow
          title="Trending Movies"
          items={trendingData.results.slice(0, 15)}
        />
      </div>

      <Footer />
    </div>
  );
}

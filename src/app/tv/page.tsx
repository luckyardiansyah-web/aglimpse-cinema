import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import GenreFilter from "@/components/GenreFilter";
import ContentRow from "@/components/ContentRow";
import TopRatedRow from "@/components/TopRatedRow";
import Footer from "@/components/Footer";
import {
  getTrendingTV,
  getTopRatedTV,
  getPopularTV,
  getOnTheAirTV,
  getTVDetails,
} from "@/lib/tmdb";

export const metadata = {
  title: "TV Shows - aglimpse",
  description: "Discover trending TV shows, top rated series, and new episodes on aglimpse cinema.",
};

export default async function TVShowsPage() {
  const [trendingData, topRatedData, popularData, onTheAirData] =
    await Promise.all([
      getTrendingTV(),
      getTopRatedTV(),
      getPopularTV(),
      getOnTheAirTV(),
    ]);

  // Use the first trending TV show as the hero banner
  const featuredShowId = trendingData.results[0]?.id;
  let featuredShow = null;
  if (featuredShowId) {
    try {
      featuredShow = await getTVDetails(featuredShowId);
    } catch {
      // No featured show
    }
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Banner */}
      {featuredShow && <HeroBanner content={featuredShow} />}

      {/* Genre Filter Pills */}
      <GenreFilter />

      {/* TV Show Sections */}
      <div className="relative z-10">
        {/* Trending TV */}
        <ContentRow
          title="Trending TV Shows"
          items={trendingData.results.slice(0, 15)}
        />

        {/* Top Rated TV */}
        <TopRatedRow
          title="Top Rated TV Shows"
          items={topRatedData.results.slice(0, 10)}
        />

        {/* On The Air */}
        <ContentRow
          title="Currently On Air"
          items={onTheAirData.results.slice(0, 15)}
        />

        {/* Popular TV */}
        <ContentRow
          title="Popular TV Shows"
          items={popularData.results.slice(0, 15)}
        />
      </div>

      <Footer />
    </div>
  );
}

import Navbar from "@/components/Navbar";
import HeroBanner from "@/components/HeroBanner";
import MovieRow from "@/components/MovieRow";
import TopRatedRow from "@/components/TopRatedRow";
import Footer from "@/components/Footer";
import {
  getTrending,
  getTopRated,
  getNewReleases,
  getMovieDetails,
} from "@/lib/tmdb";

export default async function Home() {
  // Fetch all data in parallel
  const [trendingData, topRatedData, newReleasesData] = await Promise.all([
    getTrending(),
    getTopRated(),
    getNewReleases(),
  ]);

  // Use the first trending movie as the hero banner
  const featuredMovieId = trendingData.results[0]?.id;
  const featuredMovie = featuredMovieId
    ? await getMovieDetails(featuredMovieId)
    : null;

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Hero Banner */}
      {featuredMovie && <HeroBanner movie={featuredMovie} />}

      {/* Movie Sections */}
      <div className="-mt-16 relative z-10">
        <MovieRow title="Trending Now" movies={trendingData.results.slice(0, 10)} />
        <TopRatedRow
          title="Top Rated on aglimpse"
          movies={topRatedData.results.slice(0, 10)}
        />
        <MovieRow
          title="New Releases"
          movies={newReleasesData.results.slice(0, 10)}
        />
      </div>

      <Footer />
    </div>
  );
}

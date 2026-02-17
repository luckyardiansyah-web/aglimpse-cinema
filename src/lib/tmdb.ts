import {
  TMDBResponse,
  TMDBTVResponse,
  TMDBMultiResponse,
  TMDBMovieDetails,
  TMDBTVShowDetails,
  TMDBSeasonDetails,
  TMDBCredits,
  TMDBReleaseDatesResponse,
  TMDBContentRatingsResponse,
  TMDBVideosResponse,
  TMDBVideo,
  TMDBImagesResponse,
  TMDBExternalIds,
  TMDBKeywordsResponse,
} from "@/types/tmdb";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

const headers = {
  Authorization: `Bearer ${process.env.TMDB_API_TOKEN}`,
  "Content-Type": "application/json",
};

async function fetchTMDB<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${TMDB_BASE_URL}${endpoint}`, {
    headers,
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// ============================================================
// Movie Endpoints
// ============================================================

export async function getTrending(): Promise<TMDBResponse> {
  return fetchTMDB<TMDBResponse>("/trending/movie/week?language=en-US");
}

export async function getTopRated(): Promise<TMDBResponse> {
  return fetchTMDB<TMDBResponse>("/movie/top_rated?language=en-US&page=1");
}

export async function getNewReleases(): Promise<TMDBResponse> {
  return fetchTMDB<TMDBResponse>("/movie/now_playing?language=en-US&page=1");
}

export async function getPopular(): Promise<TMDBResponse> {
  return fetchTMDB<TMDBResponse>("/movie/popular?language=en-US&page=2");
}

export async function getMovieDetails(
  movieId: number
): Promise<TMDBMovieDetails> {
  return fetchTMDB<TMDBMovieDetails>(`/movie/${movieId}?language=en-US`);
}

export async function getMovieCredits(movieId: number): Promise<TMDBCredits> {
  return fetchTMDB<TMDBCredits>(`/movie/${movieId}/credits?language=en-US`);
}

export async function getMovieRecommendations(
  movieId: number
): Promise<TMDBResponse> {
  return fetchTMDB<TMDBResponse>(
    `/movie/${movieId}/recommendations?language=en-US&page=1`
  );
}

export async function getMovieReleaseDates(
  movieId: number
): Promise<TMDBReleaseDatesResponse> {
  return fetchTMDB<TMDBReleaseDatesResponse>(
    `/movie/${movieId}/release_dates`
  );
}

export async function getMovieVideos(
  movieId: number
): Promise<TMDBVideosResponse> {
  return fetchTMDB<TMDBVideosResponse>(
    `/movie/${movieId}/videos?language=en-US`
  );
}

export async function getMovieImages(
  movieId: number
): Promise<TMDBImagesResponse> {
  return fetchTMDB<TMDBImagesResponse>(
    `/movie/${movieId}/images?include_image_language=en,null`
  );
}

export async function getMovieExternalIds(
  movieId: number
): Promise<TMDBExternalIds> {
  return fetchTMDB<TMDBExternalIds>(`/movie/${movieId}/external_ids`);
}

export async function getMovieKeywords(
  movieId: number
): Promise<TMDBKeywordsResponse> {
  return fetchTMDB<TMDBKeywordsResponse>(`/movie/${movieId}/keywords`);
}

// ============================================================
// TV Show Endpoints
// ============================================================

export async function getTrendingTV(): Promise<TMDBTVResponse> {
  return fetchTMDB<TMDBTVResponse>("/trending/tv/week?language=en-US");
}

export async function getTopRatedTV(): Promise<TMDBTVResponse> {
  return fetchTMDB<TMDBTVResponse>("/tv/top_rated?language=en-US&page=1");
}

export async function getPopularTV(): Promise<TMDBTVResponse> {
  return fetchTMDB<TMDBTVResponse>("/tv/popular?language=en-US&page=1");
}

export async function getOnTheAirTV(): Promise<TMDBTVResponse> {
  return fetchTMDB<TMDBTVResponse>("/tv/on_the_air?language=en-US&page=1");
}

export async function getTVDetails(
  tvId: number
): Promise<TMDBTVShowDetails> {
  return fetchTMDB<TMDBTVShowDetails>(`/tv/${tvId}?language=en-US`);
}

export async function getTVCredits(tvId: number): Promise<TMDBCredits> {
  return fetchTMDB<TMDBCredits>(`/tv/${tvId}/credits?language=en-US`);
}

export async function getTVRecommendations(
  tvId: number
): Promise<TMDBTVResponse> {
  return fetchTMDB<TMDBTVResponse>(
    `/tv/${tvId}/recommendations?language=en-US&page=1`
  );
}

export async function getTVContentRatings(
  tvId: number
): Promise<TMDBContentRatingsResponse> {
  return fetchTMDB<TMDBContentRatingsResponse>(
    `/tv/${tvId}/content_ratings`
  );
}

export async function getTVVideos(
  tvId: number
): Promise<TMDBVideosResponse> {
  return fetchTMDB<TMDBVideosResponse>(`/tv/${tvId}/videos?language=en-US`);
}

export async function getTVImages(
  tvId: number
): Promise<TMDBImagesResponse> {
  return fetchTMDB<TMDBImagesResponse>(
    `/tv/${tvId}/images?include_image_language=en,null`
  );
}

export async function getTVExternalIds(
  tvId: number
): Promise<TMDBExternalIds> {
  return fetchTMDB<TMDBExternalIds>(`/tv/${tvId}/external_ids`);
}

export async function getTVKeywords(
  tvId: number
): Promise<TMDBKeywordsResponse> {
  return fetchTMDB<TMDBKeywordsResponse>(`/tv/${tvId}/keywords`);
}

export async function getSeasonDetails(
  tvId: number,
  seasonNumber: number
): Promise<TMDBSeasonDetails> {
  return fetchTMDB<TMDBSeasonDetails>(
    `/tv/${tvId}/season/${seasonNumber}?language=en-US`
  );
}

// ============================================================
// Mixed / Multi Endpoints
// ============================================================

export async function getTrendingAll(): Promise<TMDBMultiResponse> {
  return fetchTMDB<TMDBMultiResponse>("/trending/all/week?language=en-US");
}

// ============================================================
// Helpers
// ============================================================

/** Extract the best YouTube trailer key from a videos list */
export function getTrailerKey(videos: TMDBVideo[]): string | null {
  const youtubeVideos = videos.filter((v) => v.site === "YouTube");

  const officialTrailer = youtubeVideos.find(
    (v) => v.type === "Trailer" && v.official
  );
  if (officialTrailer) return officialTrailer.key;

  const anyTrailer = youtubeVideos.find((v) => v.type === "Trailer");
  if (anyTrailer) return anyTrailer.key;

  const officialTeaser = youtubeVideos.find(
    (v) => v.type === "Teaser" && v.official
  );
  if (officialTeaser) return officialTeaser.key;

  const anyTeaser = youtubeVideos.find((v) => v.type === "Teaser");
  if (anyTeaser) return anyTeaser.key;

  return youtubeVideos.length > 0 ? youtubeVideos[0].key : null;
}

/** Extract US certification from movie release dates */
export function extractCertification(
  releaseDates: TMDBReleaseDatesResponse
): string {
  const priorities = ["US", "GB", "DE", "AU"];
  for (const country of priorities) {
    const result = releaseDates.results.find((r) => r.iso_3166_1 === country);
    if (result) {
      const cert = result.release_dates.find((rd) => rd.certification);
      if (cert?.certification) return cert.certification;
    }
  }
  for (const result of releaseDates.results) {
    const cert = result.release_dates.find((rd) => rd.certification);
    if (cert?.certification) return cert.certification;
  }
  return "NR";
}

/** Extract TV content rating (US preferred) */
export function extractTVRating(
  ratings: TMDBContentRatingsResponse
): string {
  const priorities = ["US", "GB", "DE", "AU"];
  for (const country of priorities) {
    const result = ratings.results.find((r) => r.iso_3166_1 === country);
    if (result?.rating) return result.rating;
  }
  const any = ratings.results.find((r) => r.rating);
  return any?.rating || "NR";
}

/** Get the best English logo from images response */
export function getBestLogo(images: TMDBImagesResponse): string | null {
  // Prefer English logos, then null (no language = usually good)
  const englishLogos = images.logos.filter((l) => l.iso_639_1 === "en");
  if (englishLogos.length > 0) {
    // Pick highest voted or widest
    const sorted = [...englishLogos].sort(
      (a, b) => b.vote_average - a.vote_average || b.width - a.width
    );
    return sorted[0].file_path;
  }
  const nullLogos = images.logos.filter((l) => l.iso_639_1 === null);
  if (nullLogos.length > 0) return nullLogos[0].file_path;
  if (images.logos.length > 0) return images.logos[0].file_path;
  return null;
}

// Image URL helpers
export function getImageUrl(
  path: string | null,
  size:
    | "w200"
    | "w300"
    | "w400"
    | "w500"
    | "w780"
    | "w1280"
    | "original" = "w500"
): string {
  if (!path) return "/placeholder.svg";
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
}

export function getBackdropUrl(
  path: string | null,
  size: "w780" | "w1280" | "original" = "original"
): string {
  if (!path) return "";
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
}

// Format runtime to "Xh Ym"
export function formatRuntime(minutes: number): string {
  if (!minutes || minutes <= 0) return "";
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  return `${h}h ${m}m`;
}

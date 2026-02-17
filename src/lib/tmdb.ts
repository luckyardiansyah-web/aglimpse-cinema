import { TMDBResponse, TMDBMovieDetails } from "@/types/tmdb";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

const headers = {
  Authorization: `Bearer ${process.env.TMDB_API_TOKEN}`,
  "Content-Type": "application/json",
};

async function fetchTMDB<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${TMDB_BASE_URL}${endpoint}`, {
    headers,
    next: { revalidate: 3600 }, // cache for 1 hour
  });

  if (!res.ok) {
    throw new Error(`TMDB API error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

// Fetch trending movies (week)
export async function getTrending(): Promise<TMDBResponse> {
  return fetchTMDB<TMDBResponse>("/trending/movie/week?language=en-US");
}

// Fetch top rated movies
export async function getTopRated(): Promise<TMDBResponse> {
  return fetchTMDB<TMDBResponse>("/movie/top_rated?language=en-US&page=1");
}

// Fetch now playing (new releases)
export async function getNewReleases(): Promise<TMDBResponse> {
  return fetchTMDB<TMDBResponse>("/movie/now_playing?language=en-US&page=1");
}

// Fetch movie details (for hero banner)
export async function getMovieDetails(
  movieId: number
): Promise<TMDBMovieDetails> {
  return fetchTMDB<TMDBMovieDetails>(
    `/movie/${movieId}?language=en-US`
  );
}

// Image URL helpers
export function getImageUrl(
  path: string | null,
  size: "w200" | "w300" | "w400" | "w500" | "w780" | "w1280" | "original" = "w500"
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
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m}m`;
}

// ============================================================
// Base Media (shared properties between Movie & TV)
// ============================================================

export interface TMDBBaseMedia {
  id: number;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids: number[];
  original_language: string;
  adult: boolean;
}

// ============================================================
// Movie Types
// ============================================================

export interface TMDBMovie extends TMDBBaseMedia {
  title: string;
  original_title: string;
  release_date: string;
  video: boolean;
  media_type?: "movie" | string;
}

export interface TMDBMovieDetails extends TMDBMovie {
  runtime: number;
  genres: { id: number; name: string }[];
  tagline: string;
  status: string;
  budget: number;
  revenue: number;
  production_companies: {
    id: number;
    name: string;
    logo_path: string | null;
    origin_country: string;
  }[];
  belongs_to_collection: {
    id: number;
    name: string;
    poster_path: string | null;
    backdrop_path: string | null;
  } | null;
}

// ============================================================
// TV Show Types
// ============================================================

export interface TMDBTVShow extends TMDBBaseMedia {
  name: string;
  original_name: string;
  first_air_date: string;
  origin_country: string[];
  media_type?: "tv";
}

export interface TMDBTVShowDetails extends TMDBTVShow {
  created_by: {
    id: number;
    credit_id: string;
    name: string;
    profile_path: string | null;
  }[];
  episode_run_time: number[];
  genres: { id: number; name: string }[];
  homepage: string;
  in_production: boolean;
  languages: string[];
  last_air_date: string;
  last_episode_to_air: TMDBEpisode | null;
  next_episode_to_air: TMDBEpisode | null;
  networks: {
    name: string;
    id: number;
    logo_path: string | null;
    origin_country: string;
  }[];
  number_of_episodes: number;
  number_of_seasons: number;
  seasons: TMDBSeason[];
  status: string;
  tagline: string;
  type: string;
}

export interface TMDBSeason {
  air_date: string;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  season_number: number;
  vote_average: number;
}

export interface TMDBEpisode {
  air_date: string;
  episode_number: number;
  id: number;
  name: string;
  overview: string;
  production_code: string;
  runtime: number | null;
  season_number: number;
  show_id: number;
  still_path: string | null;
  vote_average: number;
  vote_count: number;
}

export interface TMDBSeasonDetails {
  _id: string;
  air_date: string;
  episodes: TMDBEpisode[];
  name: string;
  overview: string;
  id: number;
  poster_path: string | null;
  season_number: number;
  vote_average: number;
}

// ============================================================
// Union Type & Type Guards (Movie | TV)
// ============================================================

export type TMDBContent = TMDBMovie | TMDBTVShow;

export function isMovie(content: TMDBContent): content is TMDBMovie {
  return "title" in content;
}

export function isTVShow(content: TMDBContent): content is TMDBTVShow {
  return "name" in content && !("title" in content);
}

/** Get the display title regardless of Movie or TV */
export function getContentTitle(content: TMDBContent): string {
  return isMovie(content) ? content.title : content.name;
}

/** Get the release/air date regardless of Movie or TV */
export function getContentDate(content: TMDBContent): string {
  return isMovie(content) ? content.release_date : content.first_air_date;
}

/** Get the detail page path for a content item */
export function getContentHref(content: TMDBContent): string {
  return isMovie(content)
    ? `/movie/${content.id}`
    : `/tv/${content.id}`;
}

/** Get the watch page path for a content item */
export function getContentWatchHref(content: TMDBContent): string {
  return isMovie(content)
    ? `/watch/${content.id}`
    : `/watch/${content.id}?type=tv`;
}

// ============================================================
// Detail Union Type & Helpers
// ============================================================

export type TMDBContentDetails = TMDBMovieDetails | TMDBTVShowDetails;

export function isMovieDetails(
  content: TMDBContentDetails
): content is TMDBMovieDetails {
  return "title" in content;
}

export function isTVShowDetails(
  content: TMDBContentDetails
): content is TMDBTVShowDetails {
  return "name" in content && !("title" in content);
}

/** Get the display title from a details object */
export function getDetailsTitle(content: TMDBContentDetails): string {
  return isMovieDetails(content) ? content.title : content.name;
}

/** Get the release/air date from a details object */
export function getDetailsDate(content: TMDBContentDetails): string {
  return isMovieDetails(content)
    ? content.release_date
    : content.first_air_date;
}

/** Get the detail page path for a details object */
export function getDetailsHref(content: TMDBContentDetails): string {
  return isMovieDetails(content)
    ? `/movie/${content.id}`
    : `/tv/${content.id}`;
}

/** Get the watch page path for a details object */
export function getDetailsWatchHref(content: TMDBContentDetails): string {
  return isMovieDetails(content)
    ? `/watch/${content.id}`
    : `/watch/${content.id}?type=tv`;
}

// ============================================================
// API Response Types
// ============================================================

export interface TMDBResponse {
  page: number;
  results: TMDBMovie[];
  total_pages: number;
  total_results: number;
}

export interface TMDBTVResponse {
  page: number;
  results: TMDBTVShow[];
  total_pages: number;
  total_results: number;
}

/** Mixed content response (from /trending/all) */
export interface TMDBMultiResponse {
  page: number;
  results: TMDBContent[];
  total_pages: number;
  total_results: number;
}

// ============================================================
// Credits
// ============================================================

export interface TMDBCastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
  known_for_department: string;
}

export interface TMDBCredits {
  id: number;
  cast: TMDBCastMember[];
  crew: {
    id: number;
    name: string;
    job: string;
    department: string;
    profile_path: string | null;
  }[];
}

// ============================================================
// Certifications / Content Ratings
// ============================================================

export interface TMDBReleaseDateResult {
  iso_3166_1: string;
  release_dates: {
    certification: string;
    release_date: string;
    type: number;
  }[];
}

export interface TMDBReleaseDatesResponse {
  id: number;
  results: TMDBReleaseDateResult[];
}

export interface TMDBContentRatingResult {
  descriptors: string[];
  iso_3166_1: string;
  rating: string;
}

export interface TMDBContentRatingsResponse {
  id: number;
  results: TMDBContentRatingResult[];
}

// ============================================================
// Videos
// ============================================================

export interface TMDBVideo {
  id: string;
  iso_639_1: string;
  iso_3166_1: string;
  key: string;
  name: string;
  site: string;
  size: number;
  type: string;
  official: boolean;
  published_at: string;
}

export interface TMDBVideosResponse {
  id: number;
  results: TMDBVideo[];
}

// ============================================================
// Images (Logos for Hero Section, etc.)
// ============================================================

export interface TMDBImage {
  aspect_ratio: number;
  height: number;
  iso_639_1: string | null;
  file_path: string;
  vote_average: number;
  vote_count: number;
  width: number;
}

export interface TMDBImagesResponse {
  id: number;
  backdrops: TMDBImage[];
  logos: TMDBImage[];
  posters: TMDBImage[];
}

// ============================================================
// External IDs (for IMDb links, etc.)
// ============================================================

export interface TMDBExternalIds {
  imdb_id: string | null;
  wikidata_id: string | null;
  facebook_id: string | null;
  instagram_id: string | null;
  twitter_id: string | null;
}

// ============================================================
// Keywords
// ============================================================

export interface TMDBKeyword {
  id: number;
  name: string;
}

export interface TMDBKeywordsResponse {
  id: number;
  keywords?: TMDBKeyword[]; // Movie uses "keywords"
  results?: TMDBKeyword[]; // TV uses "results"
}

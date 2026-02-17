# Plan: aglimpse Cinema Landing Page

## Overview
Implement the landing page for aglimpse cinema based on the design in `public/aglimpse_home_landing.png`, using TMDB API data.

## Tech Stack
- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4
- TMDB API via Bearer token (`TMDB_API_TOKEN` in `.env.local`)

## Files to Create/Modify

### 1. `src/types/movie.ts` (CREATE)

```typescript
export interface Movie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids: number[];
  adult: boolean;
  original_language: string;
  video: boolean;
  media_type?: string;
}

export interface TMDBResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface MovieDetails extends Movie {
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
}
```

### 2. `src/lib/tmdb.ts` (CREATE)

```typescript
import type { TMDBResponse, MovieDetails } from "@/types/movie";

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

export async function getTrending(): Promise<TMDBResponse> {
  return fetchTMDB<TMDBResponse>("/trending/movie/week?language=en-US");
}

export async function getTopRated(): Promise<TMDBResponse> {
  return fetchTMDB<TMDBResponse>("/movie/top_rated?language=en-US&page=1");
}

export async function getNowPlaying(): Promise<TMDBResponse> {
  return fetchTMDB<TMDBResponse>("/movie/now_playing?language=en-US&page=1");
}

export async function getMovieDetails(id: number): Promise<MovieDetails> {
  return fetchTMDB<MovieDetails>(`/movie/${id}?language=en-US`);
}

export function getPosterUrl(path: string | null, size: string = "w500"): string {
  if (!path) return "/placeholder-poster.png";
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
}

export function getBackdropUrl(path: string | null, size: string = "original"): string {
  if (!path) return "/placeholder-backdrop.png";
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
}
```

### 3. `next.config.ts` (MODIFY)

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "image.tmdb.org",
        pathname: "/t/p/**",
      },
    ],
  },
};

export default nextConfig;
```

### 4. `src/app/globals.css` (MODIFY)

```css
@import "tailwindcss";

:root {
  --background: #141414;
  --foreground: #ffffff;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: Arial, Helvetica, sans-serif;
}

/* Hide scrollbar for movie rows */
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
```

### 5. `src/app/layout.tsx` (MODIFY)

```typescript
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "aglimpse - Watch Movies & TV Shows",
  description: "Stream your favorite movies and TV shows on aglimpse",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#141414] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
```

### 6. `src/components/Navbar.tsx` (CREATE)

```typescript
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-3 transition-colors duration-300 ${
        scrolled ? "bg-[#141414]" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      {/* Left section */}
      <div className="flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex gap-0.5">
            <div className="w-1.5 h-5 bg-red-600 rounded-sm" />
            <div className="w-1.5 h-5 bg-red-600 rounded-sm" />
            <div className="w-1.5 h-5 bg-red-600 rounded-sm" />
          </div>
          <span className="text-xl font-bold text-white">aglimpse</span>
        </Link>
        <div className="hidden md:flex items-center gap-5 text-sm">
          <Link href="/" className="text-white font-semibold hover:text-gray-300 transition">Home</Link>
          <Link href="#" className="text-gray-300 hover:text-white transition">TV Shows</Link>
          <Link href="#" className="text-gray-300 hover:text-white transition">Movies</Link>
          <Link href="#" className="text-gray-300 hover:text-white transition">New & Popular</Link>
          <Link href="#" className="text-gray-300 hover:text-white transition">My List</Link>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-5">
        <button className="text-white hover:text-gray-300 transition" aria-label="Search">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
        </button>
        <button className="text-white hover:text-gray-300 transition" aria-label="Notifications">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
          </svg>
        </button>
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 rounded bg-green-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-white">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
          </div>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-white">
            <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </div>
    </nav>
  );
}
```

### 7. `src/components/Hero.tsx` (CREATE)

```typescript
import Image from "next/image";
import type { MovieDetails } from "@/types/movie";
import { getBackdropUrl } from "@/lib/tmdb";

interface HeroProps {
  movie: MovieDetails;
}

export default function Hero({ movie }: HeroProps) {
  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : "";
  const hours = Math.floor(movie.runtime / 60);
  const minutes = movie.runtime % 60;
  const duration = `${hours}h ${minutes}m`;
  const matchPercent = Math.round(movie.vote_average * 10);

  return (
    <section className="relative w-full h-[85vh] min-h-[600px]">
      {/* Backdrop Image */}
      <div className="absolute inset-0">
        <Image
          src={getBackdropUrl(movie.backdrop_path)}
          alt={movie.title}
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full px-8 pb-32 max-w-2xl">
        {/* Meta info */}
        <div className="flex items-center gap-3 mb-4 text-sm">
          <span className="text-green-500 font-semibold">{matchPercent}% Match</span>
          <span>{year}</span>
          <span className="border border-gray-400 px-1.5 py-0.5 text-xs rounded">4K Ultra HD</span>
          <span>{duration}</span>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl font-extrabold uppercase tracking-wide mb-5 leading-tight">
          {movie.title}
        </h1>

        {/* Overview */}
        <p className="text-sm md:text-base text-gray-200 mb-6 max-w-lg leading-relaxed line-clamp-3">
          {movie.overview}
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 bg-white text-black font-semibold px-6 py-2.5 rounded hover:bg-gray-200 transition text-sm md:text-base">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
            </svg>
            Play
          </button>
          <button className="flex items-center gap-2 bg-gray-500/70 text-white font-semibold px-6 py-2.5 rounded hover:bg-gray-500/50 transition text-sm md:text-base">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
            </svg>
            More Info
          </button>
        </div>
      </div>
    </section>
  );
}
```

### 8. `src/components/MovieCard.tsx` (CREATE)

```typescript
import Image from "next/image";
import { getPosterUrl } from "@/lib/tmdb";
import type { Movie } from "@/types/movie";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <div className="flex-shrink-0 w-[150px] md:w-[180px] cursor-pointer group">
      <div className="relative aspect-[2/3] rounded-md overflow-hidden">
        <Image
          src={getPosterUrl(movie.poster_path)}
          alt={movie.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="180px"
        />
      </div>
    </div>
  );
}
```

### 9. `src/components/MovieRow.tsx` (CREATE)

```typescript
import type { Movie } from "@/types/movie";
import MovieCard from "./MovieCard";

interface MovieRowProps {
  title: string;
  movies: Movie[];
}

export default function MovieRow({ title, movies }: MovieRowProps) {
  return (
    <section className="px-8 mb-10">
      <h2 className="text-xl md:text-2xl font-bold mb-4">{title}</h2>
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-4">
        {movies.slice(0, 10).map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
```

### 10. `src/components/TopRatedRow.tsx` (CREATE)

```typescript
import Image from "next/image";
import type { Movie } from "@/types/movie";
import { getPosterUrl } from "@/lib/tmdb";

interface TopRatedRowProps {
  movies: Movie[];
}

export default function TopRatedRow({ movies }: TopRatedRowProps) {
  return (
    <section className="px-8 mb-10">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Top Rated on aglimpse</h2>
      <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
        {movies.slice(0, 10).map((movie, index) => (
          <div key={movie.id} className="flex-shrink-0 flex items-end cursor-pointer group">
            <span
              className="text-7xl md:text-9xl font-extrabold text-gray-700 leading-none select-none"
              style={{
                WebkitTextStroke: "2px rgba(255,255,255,0.3)",
                color: "transparent",
              }}
            >
              {index + 1}
            </span>
            <div className="relative w-[100px] md:w-[130px] aspect-[2/3] rounded-md overflow-hidden -ml-4">
              <Image
                src={getPosterUrl(movie.poster_path)}
                alt={movie.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                sizes="130px"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

### 11. `src/components/Footer.tsx` (CREATE)

```typescript
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="px-8 py-12 mt-10 text-gray-400 text-sm">
      {/* Social Icons */}
      <div className="flex gap-4 mb-6">
        <a href="#" aria-label="Instagram" className="hover:text-white transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        </a>
        <a href="#" aria-label="YouTube" className="hover:text-white transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
          </svg>
        </a>
        <a href="#" aria-label="Threads" className="hover:text-white transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017C1.5 8.418 2.35 5.564 3.995 3.514 5.845 1.21 8.598.03 12.179.006h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.592 12c.024 3.088.715 5.5 2.054 7.164 1.43 1.779 3.63 2.691 6.54 2.712 2.275-.021 4.105-.601 5.436-1.725 1.483-1.253 2.073-2.947 1.747-5.027-.225-1.42-.961-2.578-2.127-3.35-.896-.593-1.99-.93-3.156-1.004a13.238 13.238 0 01.194 2.063c1.2.144 2.032.515 2.598.97.738.593 1.078 1.39 1.222 2.267.216 1.312-.164 2.396-1.098 3.183-.963.812-2.325 1.246-3.93 1.255h-.032c-1.478-.007-2.733-.472-3.63-1.347-.88-.858-1.365-2.063-1.404-3.487l2.004-.048c.05 2.003 1.167 2.833 3.034 2.84h.02c1.098-.006 1.97-.277 2.52-.782.485-.449.71-1.034.647-1.69-.085-.88-.56-1.508-1.374-1.816-.416-.157-.947-.254-1.564-.299a11.3 11.3 0 01-.524-.032c-.763-.059-1.538-.199-2.256-.432-1.607-.52-2.81-1.427-3.476-2.626-.589-1.06-.838-2.33-.719-3.672.192-2.173 1.16-3.803 2.806-4.724a6.39 6.39 0 013.352-.9h.075c2.56.044 4.463 1.206 5.505 3.362l-1.82.854c-.721-1.49-2.025-2.215-3.7-2.243-.85.015-1.63.216-2.27.596-1.093.648-1.725 1.772-1.836 3.261-.089 1.006.067 1.914.461 2.624.43.775 1.186 1.369 2.245 1.762.574.214 1.2.354 1.846.422a14.2 14.2 0 012.076.328c1.553.38 2.871 1.128 3.81 2.166 1.009 1.116 1.583 2.553 1.66 4.158.108 2.254-.612 4.196-2.083 5.618C17.706 23.222 15.277 23.975 12.186 24z"/>
          </svg>
        </a>
        <a href="#" aria-label="GitHub" className="hover:text-white transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
          </svg>
        </a>
      </div>

      {/* Links Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        <div className="flex flex-col gap-2">
          <Link href="#" className="hover:text-white transition">Audio Description</Link>
          <Link href="#" className="hover:text-white transition">Investor Relations</Link>
          <Link href="#" className="hover:text-white transition">Legal Notices</Link>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="#" className="hover:text-white transition">Help Center</Link>
          <Link href="#" className="hover:text-white transition">Jobs</Link>
          <Link href="#" className="hover:text-white transition">Cookie Preferences</Link>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="#" className="hover:text-white transition">Gift Cards</Link>
          <Link href="#" className="hover:text-white transition">Terms of Use</Link>
          <Link href="#" className="hover:text-white transition">Corporate Information</Link>
        </div>
        <div className="flex flex-col gap-2">
          <Link href="#" className="hover:text-white transition">Media Center</Link>
          <Link href="#" className="hover:text-white transition">Privacy</Link>
          <Link href="#" className="hover:text-white transition">Contact Us</Link>
        </div>
      </div>

      {/* Service Code Button */}
      <button className="border border-gray-400 text-gray-400 px-3 py-1 text-sm rounded hover:text-white hover:border-white transition mb-4">
        Service Code
      </button>

      {/* Copyright */}
      <p className="text-xs text-gray-500 mt-4">&copy; 1997 - 2024 aglimpse, Inc.</p>
    </footer>
  );
}
```

### 12. `src/app/page.tsx` (MODIFY - complete rewrite)

```typescript
import { getTrending, getTopRated, getNowPlaying, getMovieDetails } from "@/lib/tmdb";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MovieRow from "@/components/MovieRow";
import TopRatedRow from "@/components/TopRatedRow";
import Footer from "@/components/Footer";

export default async function Home() {
  const [trending, topRated, nowPlaying] = await Promise.all([
    getTrending(),
    getTopRated(),
    getNowPlaying(),
  ]);

  // Get first trending movie for hero section
  const heroMovie = trending.results[0]
    ? await getMovieDetails(trending.results[0].id)
    : null;

  return (
    <div className="min-h-screen bg-[#141414]">
      <Navbar />

      {heroMovie && <Hero movie={heroMovie} />}

      <main className="-mt-20 relative z-10">
        <MovieRow title="Trending Now" movies={trending.results} />
        <TopRatedRow movies={topRated.results} />
        <MovieRow title="New Releases" movies={nowPlaying.results} />
      </main>

      <Footer />
    </div>
  );
}
```

## Summary of Changes

| File | Action | Description |
|------|--------|-------------|
| `src/types/movie.ts` | CREATE | TypeScript interfaces for TMDB data |
| `src/lib/tmdb.ts` | CREATE | TMDB API helpers with server-side auth |
| `next.config.ts` | MODIFY | Add image.tmdb.org remote pattern |
| `src/app/globals.css` | MODIFY | Dark theme, scrollbar-hide utility |
| `src/app/layout.tsx` | MODIFY | Update metadata, dark bg on body |
| `src/components/Navbar.tsx` | CREATE | Fixed navbar with logo, nav, icons |
| `src/components/Hero.tsx` | CREATE | Full-width hero with movie backdrop |
| `src/components/MovieCard.tsx` | CREATE | Reusable poster card component |
| `src/components/MovieRow.tsx` | CREATE | Horizontal scrolling movie row |
| `src/components/TopRatedRow.tsx` | CREATE | Ranked row with big numbers |
| `src/components/Footer.tsx` | CREATE | Footer with links and copyright |
| `src/app/page.tsx` | MODIFY | Main page fetching TMDB data |

## TMDB API Endpoints Used
- `/trending/movie/week` - Hero + Trending Now section
- `/movie/top_rated` - Top Rated on aglimpse section
- `/movie/now_playing` - New Releases section
- `/movie/{id}` - Detailed info for hero movie

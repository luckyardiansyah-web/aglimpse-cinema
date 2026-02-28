"use client";

import Image from "next/image";
import Link from "next/link";
import {
  TMDBContent,
  getContentTitle,
  getContentHref,
} from "@/types/tmdb";
import { getImageUrl } from "@/lib/tmdb";

interface ContinueWatchingProps {
  items: TMDBContent[];
}

export default function ContinueWatching({ items }: ContinueWatchingProps) {
  // Simulate random progress for demo purposes (seeded by id for consistency)
  const getProgress = (id: number) => {
    return ((id * 7 + 13) % 80) + 10; // 10-90% range
  };

  return (
    <section className="px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 py-6">
      <h2 className="text-white text-lg md:text-xl font-bold mb-4">
        Continue Watching
      </h2>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-4">
        {items.map((item) => {
          const progress = getProgress(item.id);
          const title = getContentTitle(item);
          const href = getContentHref(item);

          return (
            <Link
              href={href}
              key={`${item.id}-${"title" in item ? "m" : "tv"}`}
              className="shrink-0 w-50 md:w-62.5 cursor-pointer group block"
            >
              {/* Thumbnail (landscape) */}
              <div className="relative aspect-video rounded-t overflow-hidden">
                <Image
                  src={getImageUrl(item.backdrop_path || item.poster_path, "w500")}
                  alt={title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 200px, 250px"
                />
                {/* Play overlay on hover */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                  <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="black"
                      className="w-5 h-5 ml-0.5"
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

              {/* Progress bar */}
              <div className="w-full h-1 bg-gray-700 rounded-b overflow-hidden">
                <div
                  className="h-full bg-red-600 rounded-b"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Title */}
              <p className="text-gray-300 text-xs mt-2 truncate group-hover:text-white transition-colors">
                {title}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

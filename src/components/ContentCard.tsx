"use client";

import Image from "next/image";
import Link from "next/link";
import {
  TMDBContent,
  getContentTitle,
  getContentHref,
  getContentWatchHref,
} from "@/types/tmdb";
import { getImageUrl } from "@/lib/tmdb";

interface ContentCardProps {
  content: TMDBContent;
}

export default function ContentCard({ content }: ContentCardProps) {
  const title = getContentTitle(content);
  const detailHref = getContentHref(content);
  const watchHref = getContentWatchHref(content);

  return (
    <div className="shrink-0 w-30 md:w-37.5 group relative block">
      <div className="relative aspect-2/3 rounded overflow-hidden">
        <Image
          src={getImageUrl(content.poster_path, "w300")}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
          sizes="(max-width: 768px) 120px, 150px"
        />

        {/* Main link overlay */}
        <Link href={detailHref} className="absolute inset-0 z-10" aria-label={title} />

        {/* Hover overlay with action buttons */}
        <div className="absolute inset-0 z-20 bg-linear-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-2 pointer-events-none">
          {/* Action buttons row */}
          <div className="flex items-center justify-center gap-1.5 mb-1.5 pointer-events-auto">
            {/* Play */}
            <Link
              href={watchHref}
              onClick={(e) => e.stopPropagation()}
              className="w-7 h-7 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition-colors"
              aria-label={`Play ${title}`}
              title="Play"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="black"
                className="w-3.5 h-3.5 ml-0.5"
              >
                <path
                  fillRule="evenodd"
                  d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>

            {/* Add to list */}
            <button
              onClick={(e) => e.preventDefault()}
              className="w-7 h-7 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors"
              aria-label={`Add ${title} to My List`}
              title="Add to My List"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="white"
                className="w-3.5 h-3.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 4.5v15m7.5-7.5h-15"
                />
              </svg>
            </button>

            {/* Like */}
            <button
              onClick={(e) => e.preventDefault()}
              className="w-7 h-7 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors"
              aria-label={`Like ${title}`}
              title="Like"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="white"
                className="w-3.5 h-3.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6.633 10.25c.806 0 1.533-.446 2.031-1.08a9.041 9.041 0 0 1 2.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 0 0 .322-1.672V3a.75.75 0 0 1 .75-.75 2.25 2.25 0 0 1 2.25 2.25c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282m0 0h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 0 1-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 0 0-1.423-.23H5.904m10.598-9.052a14.867 14.867 0 0 0 0 9.052"
                />
              </svg>
            </button>

            {/* More info */}
            <button
              onClick={(e) => e.preventDefault()}
              className="w-7 h-7 rounded-full border-2 border-gray-400 flex items-center justify-center hover:border-white transition-colors"
              aria-label={`More info about ${title}`}
              title="More Info"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="white"
                className="w-3.5 h-3.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m19.5 8.25-7.5 7.5-7.5-7.5"
                />
              </svg>
            </button>
          </div>

          {/* Title */}
          <p className="text-white text-[10px] font-semibold truncate text-center">
            {title}
          </p>
        </div>
      </div>
    </div>
  );
}

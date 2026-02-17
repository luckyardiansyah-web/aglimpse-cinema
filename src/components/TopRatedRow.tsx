"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TMDBContent, getContentTitle, getContentHref } from "@/types/tmdb";
import { getImageUrl } from "@/lib/tmdb";

interface TopRatedRowProps {
  title: string;
  items: TMDBContent[];
}

export default function TopRatedRow({ title, items }: TopRatedRowProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = el.clientWidth * 0.75;
    el.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="px-6 md:px-12 py-6 group/row">
      <h2 className="text-white text-lg md:text-xl font-bold mb-4">{title}</h2>
      <div className="relative">
        {/* Left Arrow */}
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-0 bottom-4 z-10 w-10 bg-black/60 hover:bg-black/80 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity rounded-r"
            aria-label="Scroll left"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="white"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5 8.25 12l7.5-7.5"
              />
            </svg>
          </button>
        )}

        {/* Right Arrow */}
        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-0 bottom-4 z-10 w-10 bg-black/60 hover:bg-black/80 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity rounded-l"
            aria-label="Scroll right"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="white"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m8.25 4.5 7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        )}

        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-6 md:gap-8 overflow-x-auto scrollbar-hide pb-4"
        >
          {items.slice(0, 10).map((item, index) => {
            const title = getContentTitle(item);
            const href = getContentHref(item);

            return (
              <Link
                href={href}
                key={`${item.id}-${"title" in item ? "m" : "tv"}`}
                className="shrink-0 flex items-end cursor-pointer group"
              >
                {/* Large number */}
                <span
                  className="text-[80px] md:text-[120px] font-black leading-none text-transparent select-none"
                  style={{
                    WebkitTextStroke: "2px rgba(255,255,255,0.3)",
                  }}
                >
                  {index + 1}
                </span>

                {/* Poster */}
                <div className="relative w-22.5 md:w-30 aspect-2/3 rounded overflow-hidden -ml-4 md:-ml-6">
                  <Image
                    src={getImageUrl(item.poster_path, "w300")}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 90px, 120px"
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

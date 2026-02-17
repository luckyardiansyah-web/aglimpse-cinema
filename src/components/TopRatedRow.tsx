import Image from "next/image";
import { TMDBMovie } from "@/types/tmdb";
import { getImageUrl } from "@/lib/tmdb";

interface TopRatedRowProps {
  title: string;
  movies: TMDBMovie[];
}

export default function TopRatedRow({ title, movies }: TopRatedRowProps) {
  return (
    <section className="px-6 md:px-12 py-6">
      <h2 className="text-white text-lg md:text-xl font-bold mb-4">{title}</h2>
      <div className="flex gap-6 md:gap-8 overflow-x-auto scrollbar-hide pb-4">
        {movies.slice(0, 10).map((movie, index) => (
          <div
            key={movie.id}
            className="flex-shrink-0 flex items-end cursor-pointer group"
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
            <div className="relative w-[90px] md:w-[120px] aspect-[2/3] rounded overflow-hidden -ml-4 md:-ml-6">
              <Image
                src={getImageUrl(movie.poster_path, "w300")}
                alt={movie.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 90px, 120px"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

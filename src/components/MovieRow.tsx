import Image from "next/image";
import { TMDBMovie } from "@/types/tmdb";
import { getImageUrl } from "@/lib/tmdb";

interface MovieRowProps {
  title: string;
  movies: TMDBMovie[];
}

export default function MovieRow({ title, movies }: MovieRowProps) {
  return (
    <section className="px-6 md:px-12 py-6">
      <h2 className="text-white text-lg md:text-xl font-bold mb-4">{title}</h2>
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-4">
        {movies.map((movie) => (
          <div
            key={movie.id}
            className="flex-shrink-0 w-[120px] md:w-[150px] cursor-pointer group"
          >
            <div className="relative aspect-[2/3] rounded overflow-hidden">
              <Image
                src={getImageUrl(movie.poster_path, "w300")}
                alt={movie.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 768px) 120px, 150px"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

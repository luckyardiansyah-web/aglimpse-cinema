"use client";

const genres = [
  "All",
  "Action",
  "Comedy",
  "Drama",
  "Sci-Fi",
  "Horror",
  "Romance",
  "Thriller",
  "Animation",
  "Documentary",
];

interface GenreFilterProps {
  selected?: string;
  onSelect?: (genre: string) => void;
}

export default function GenreFilter({ selected = "All", onSelect }: GenreFilterProps) {
  return (
    <div className="px-8 md:px-16 lg:px-24 xl:px-32 2xl:px-40 pt-20 pb-2">
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => onSelect?.(genre)}
            className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
              selected === genre
                ? "bg-white text-black"
                : "bg-gray-800/80 text-gray-300 hover:bg-gray-700 hover:text-white border border-gray-600"
            }`}
          >
            {genre}
          </button>
        ))}
      </div>
    </div>
  );
}

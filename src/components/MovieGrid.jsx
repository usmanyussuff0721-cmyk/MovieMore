import MovieCard from "./MovieCard.jsx";

export const DEFAULT_COLUMNS = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6";

export default function MovieGrid({ movies, columns = DEFAULT_COLUMNS }) {
  return (
    <ul className={`grid gap-4 md:gap-5 ${columns}`}>
      {movies.map((movie) => (
        <li key={movie.id}><MovieCard movie={movie} /></li>
      ))}
    </ul>
  );
}

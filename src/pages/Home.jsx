import { Link, useSearchParams } from "react-router-dom";
import GenreChips from "../components/GenreChips.jsx";
import Hero from "../components/Hero.jsx";
import MovieResults from "../components/MovieResults.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useBrowseMovies, useGenres } from "../hooks/useMovies.js";
import { flattenPages } from "../utils/format.js";

export default function Home() {
  useDocumentTitle();
  const [params, setParams] = useSearchParams();
  const genreId = params.get("genre"); // URL-driven: /?genre=28 is shareable
  const { data: genres = [] } = useGenres();
  const query = useBrowseMovies(genreId);
  const movies = flattenPages(query.data);
  const genreName = genres.find((g) => String(g.id) === genreId)?.name;

  return (
    <div className="flex flex-col gap-8 pt-2">
      <Hero />
      <GenreChips genres={genres} selected={genreId} onSelect={(id) => setParams(id ? { genre: id } : {}, { replace: true })} />
      <section aria-labelledby="browse-title">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 id="browse-title" className="text-2xl font-extrabold md:text-3xl">
            {genreName ? `Popular in ${genreName}` : "Trending this week"}
          </h2>
          <Link to="/search" className="font-bold text-acc">See all</Link>
        </div>
        <MovieResults query={query} movies={movies} />
      </section>
    </div>
  );
}

import { Link } from "react-router-dom";
import { useGenreMap } from "../hooks/useMovies.js";
import { year } from "../utils/format.js";
import Poster from "./Poster.jsx";
import RatingStub from "./RatingStub.jsx";

export default function MovieCard({ movie }) {
  const { data: genreMap } = useGenreMap(); // deduped: one request, shared cache
  const genre = genreMap?.[movie.genre_ids?.[0]];
  return (
    <Link to={`/movie/${movie.id}`} className="group block">
      <Poster movie={movie} className="group-hover:-translate-y-1">
        <RatingStub value={movie.vote_average} floating />
      </Poster>
      <h3 className="mt-2.5 font-sans text-[15px] font-bold leading-snug tracking-normal">{movie.title}</h3>
      <p className="mt-0.5 text-[13px] text-dim">{[year(movie.release_date), genre].filter(Boolean).join(" · ")}</p>
    </Link>
  );
}

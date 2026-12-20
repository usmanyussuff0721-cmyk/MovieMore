import { Link } from "react-router-dom";
import { useGenreMap, useTrendingHero } from "../hooks/useMovies.js";
import { year } from "../utils/format.js";
import Poster from "./Poster.jsx";
import WatchlistButton from "./WatchlistButton.jsx";

export default function Hero() {
  const { data: movie, isPending, isError } = useTrendingHero();
  const { data: genreMap } = useGenreMap();

  if (isError) return null; // the grid below shows the real error state
  if (isPending) return <div aria-hidden="true" className="h-[420px] animate-pulse rounded-[20px] bg-skel md:h-[380px] md:rounded-3xl" />;

  const meta = [year(movie.release_date), genreMap?.[movie.genre_ids[0]], movie.vote_average ? `★ ${movie.vote_average.toFixed(1)}` : null];
  return (
    <section aria-labelledby="hero-title" className="flex items-center justify-between gap-14 rounded-[20px] bg-hero p-6 text-white md:rounded-3xl md:p-12">
      <div className="flex max-w-[620px] flex-col gap-3 md:gap-[18px]">
        <p className="eyebrow text-[#A9A4FF]">Trending today</p>
        <h1 id="hero-title" className="text-4xl font-extrabold leading-none md:text-[64px] md:leading-[0.98]">{movie.title}</h1>
        <p className="text-sm text-[#C9C5E0] md:text-[15px]">{meta.filter(Boolean).join(" · ")}</p>
        <p className="line-clamp-3 text-[15px] leading-relaxed text-[#E4E1F2] md:text-[17px]">{movie.overview}</p>
        <div className="mt-1.5 flex flex-col gap-3 sm:flex-row">
          <Link to={`/movie/${movie.id}`} className="btn btn-light">View details</Link>
          <WatchlistButton movie={movie} />
        </div>
      </div>
      <div className="hidden w-[230px] shrink-0 md:block">
        <Poster movie={movie} alt={`${movie.title} poster`} size="w342" className="rotate-3" />
      </div>
    </section>
  );
}

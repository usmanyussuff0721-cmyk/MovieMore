import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import CastList from "../components/CastList.jsx";
import ErrorState from "../components/ErrorState.jsx";
import MovieCard from "../components/MovieCard.jsx";
import Poster from "../components/Poster.jsx";
import RatingStub from "../components/RatingStub.jsx";
import Trailer from "../components/Trailer.jsx";
import WatchlistButton from "../components/WatchlistButton.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useMovie } from "../hooks/useMovies.js";
import { runtime, year } from "../utils/format.js";
import NotFound from "./NotFound.jsx";

const H2 = "mb-4 mt-8 text-2xl font-extrabold md:mb-5 md:mt-12 md:text-[28px]";

function DetailSkeleton() {
  return (
    <div aria-hidden="true" className="flex animate-pulse flex-col gap-4 rounded-[20px] bg-skel p-6 md:h-[560px] md:flex-row md:gap-14 md:rounded-3xl md:p-12">
      <div className="aspect-[2/3] w-[200px] self-center rounded-[14px] bg-line md:w-[300px] md:self-start" />
      <div className="flex-1 space-y-4"><div className="h-12 w-2/3 rounded-lg bg-line" /><div className="h-4 w-1/2 rounded bg-line" /><div className="h-24 rounded bg-line" /></div>
    </div>
  );
}

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { data: movie, isPending, isError, error, refetch } = useMovie(id);
  useDocumentTitle(movie?.title);

  if (isPending) return <DetailSkeleton />;
  if (isError) return error.status === 404 ? <NotFound message="We couldn’t find that movie." /> : <ErrorState error={error} onRetry={refetch} />;

  const director = movie.credits?.crew.find((c) => c.job === "Director")?.name;
  const videos = movie.videos?.results.filter((v) => v.site === "YouTube") ?? [];
  const trailer = videos.find((v) => v.type === "Trailer" && v.official) ?? videos.find((v) => v.type === "Trailer");
  const cast = movie.credits?.cast.slice(0, 10) ?? [];
  const similar = movie.similar?.results.slice(0, 5) ?? [];
  const meta = [year(movie.release_date), runtime(movie.runtime), director && `Directed by ${director}`].filter(Boolean).join(" · ");
  const facts = [
    ["Language", movie.spoken_languages?.[0]?.english_name ?? movie.original_language],
    ["Status", movie.status],
    ["Runtime", movie.runtime ? `${movie.runtime} minutes` : "—"],
    ["Original title", movie.original_title],
  ];
  const canGoBack = location.key !== "default"; // false when the page was opened directly

  return (
    <div className="pt-2">
      {canGoBack ? (
        <button type="button" onClick={() => navigate(-1)} className="mb-4 flex min-h-11 items-center font-bold text-acc">← Back to results</button>
      ) : (
        <Link to="/" className="mb-4 flex min-h-11 items-center font-bold text-acc">← Discover movies</Link>
      )}

      <section className="flex flex-col gap-4 rounded-[20px] bg-hero p-6 text-white md:flex-row md:items-start md:gap-14 md:rounded-3xl md:p-12">
        <Poster movie={movie} alt={`${movie.title} poster`} className="w-[200px] self-center md:w-[300px] md:shrink-0 md:self-start" />
        <div className="flex max-w-[640px] flex-col gap-3.5 md:gap-[18px]">
          <p className="eyebrow text-[#A9A4FF]">{movie.genres.map((g) => g.name).join(" · ")}</p>
          <h1 className="text-[42px] font-extrabold leading-none md:text-7xl md:leading-[0.98]">{movie.title}</h1>
          {movie.tagline && <p className="italic text-[#C9C5E0]">{movie.tagline}</p>}
          <p className="text-sm text-[#C9C5E0] md:text-[15px]">{meta}</p>
          <div className="flex items-center gap-3">
            <RatingStub value={movie.vote_average} large />
            <span className="text-sm text-[#C9C5E0]">{movie.vote_count.toLocaleString()} votes</span>
          </div>
          <p className="text-base leading-relaxed text-[#E4E1F2] md:text-lg">{movie.overview || "No overview available."}</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <WatchlistButton movie={movie} className="btn btn-light" />
            {trailer && (
              <button type="button" className="btn btn-outline-light" onClick={() => document.getElementById("trailer")?.scrollIntoView({ behavior: "smooth", block: "center" })}>
                Watch trailer
              </button>
            )}
          </div>
        </div>
      </section>

      {cast.length > 0 && (<><h2 className={H2}>Cast</h2><CastList cast={cast} /></>)}

      <div className="mt-8 flex flex-col gap-8 md:mt-12 md:flex-row md:items-end">
        {trailer && (
          <div className="flex-1">
            <h2 className="mb-4 text-2xl font-extrabold md:mb-5 md:text-[28px]">Trailer</h2>
            <Trailer video={trailer} title={movie.title} />
          </div>
        )}
        <dl className="flex flex-col gap-3.5 rounded-[18px] bg-card p-6 text-[15px] md:w-[300px]">
          {facts.map(([label, value]) => (
            <div key={label}><dt className="text-[13px] text-dim">{label}</dt><dd className="font-bold">{value}</dd></div>
          ))}
        </dl>
      </div>

      {similar.length > 0 && (
        <>
          <h2 className={H2}>More like this</h2>
          <ul className="-mx-5 flex gap-3.5 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-5 md:gap-5 md:px-0">
            {similar.map((m) => (
              <li key={m.id} className="w-[130px] shrink-0 md:w-auto"><MovieCard movie={m} /></li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

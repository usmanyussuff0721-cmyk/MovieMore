import { useWatchlist } from "../context/WatchlistContext.jsx";

export default function WatchlistButton({ movie, className = "btn btn-outline-light" }) {
  const { has, toggle } = useWatchlist();
  const saved = has(movie.id);
  return (
    <button type="button" aria-pressed={saved} onClick={() => toggle(movie)} className={className}>
      {saved ? "✓ In watchlist" : "Add to watchlist"}
    </button>
  );
}

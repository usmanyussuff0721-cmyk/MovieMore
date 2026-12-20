import { useState } from "react";
import { Link } from "react-router-dom";
import Poster from "../components/Poster.jsx";
import RatingStub from "../components/RatingStub.jsx";
import { useWatchlist } from "../context/WatchlistContext.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { year } from "../utils/format.js";

function Item({ item, onToggleWatched, onRemove }) {
  return (
    <li className="flex items-center gap-3.5 md:block">
      <Link to={`/movie/${item.id}`} tabIndex={-1} aria-hidden="true" className="block w-[84px] shrink-0 md:w-full">
        <Poster movie={item} compact>
          <RatingStub value={item.vote_average} floating className="hidden md:block" />
        </Poster>
      </Link>
      <div className="min-w-0 md:mt-2.5">
        <h3 className="font-sans text-[15px] font-bold leading-snug tracking-normal">
          <Link to={`/movie/${item.id}`}>{item.title}</Link>
        </h3>
        <p className="mt-0.5 text-[13px] text-dim">{year(item.release_date)} · ★ {item.vote_average ? item.vote_average.toFixed(1) : "NR"}</p>
        <div className="mt-3 flex gap-2">
          <button type="button" className="chip h-11" onClick={() => onToggleWatched(item.id)}>{item.watched ? "Move to watch" : "Mark watched"}</button>
          <button type="button" className="chip h-11" aria-label={`Remove ${item.title} from watchlist`} onClick={() => onRemove(item.id)}>Remove</button>
        </div>
      </div>
    </li>
  );
}

export default function Watchlist() {
  useDocumentTitle("Watchlist");
  const { items, remove, toggleWatched } = useWatchlist();
  const [tab, setTab] = useState("toWatch");
  const toWatch = items.filter((i) => !i.watched);
  const watched = items.filter((i) => i.watched);
  const list = tab === "toWatch" ? toWatch : watched;

  return (
    <div className="pt-2">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-[32px] font-extrabold leading-tight md:text-[44px]">Your watchlist</h1>
          <p className="mt-1.5 text-[15px] text-dim">{items.length} saved on this device</p>
        </div>
        <div role="group" aria-label="Watchlist view" className="flex gap-2">
          <button type="button" className="chip h-11" aria-pressed={tab === "toWatch"} onClick={() => setTab("toWatch")}>To watch · {toWatch.length}</button>
          <button type="button" className="chip h-11" aria-pressed={tab === "watched"} onClick={() => setTab("watched")}>Watched · {watched.length}</button>
        </div>
      </div>

      {items.length === 0 ? (
        <section className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
          <h2 className="text-3xl font-extrabold">Nothing saved yet</h2>
          <p className="text-dim">Add movies from any detail page and they’ll show up here, even after you close the tab.</p>
          <Link to="/" className="btn">Discover movies</Link>
        </section>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3 lg:grid-cols-4">
          {list.map((item) => <Item key={item.id} item={item} onToggleWatched={toggleWatched} onRemove={remove} />)}
          {tab === "toWatch" && (
            <li>
              <Link to="/" className="flex min-h-[72px] items-center justify-center rounded-[14px] border-2 border-dashed border-line p-6 text-center font-bold text-acc md:aspect-[2/3]">
                Find something to add
              </Link>
            </li>
          )}
          {list.length === 0 && tab === "watched" && <li className="py-8 text-dim">Nothing marked as watched yet.</li>}
        </ul>
      )}
    </div>
  );
}

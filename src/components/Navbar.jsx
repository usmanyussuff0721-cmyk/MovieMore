import { Link, NavLink } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext.jsx";
import SearchBar from "./SearchBar.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const linkClass = ({ isActive }) =>
  isActive ? "text-acc" : "text-ink hover:text-acc";

export default function Navbar() {
  const { toWatchCount } = useWatchlist();
  return (
    <header className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-8 gap-y-3 px-5 py-4 md:px-12 md:py-5">
      <Link
        to="/"
        className="font-display text-[26px] font-extrabold tracking-tighter"
      >
        MovieMoree
      </Link>
      <SearchBar className="order-last w-full md:order-none md:max-w-[480px] md:flex-1" />
      <div className="ml-auto flex items-center gap-7">
        <nav
          aria-label="Main"
          className="hidden items-center gap-7 font-medium md:flex"
        >
          <NavLink to="/" end className={linkClass}>
            Discover
          </NavLink>
          <NavLink to="/watchlist" className={linkClass}>
            Watchlist
            {toWatchCount > 0 && (
              <span className="ml-1.5 rounded-full bg-brand px-2 py-0.5 text-xs font-bold text-white">
                {toWatchCount}
                <span className="sr-only"> to watch</span>
              </span>
            )}
          </NavLink>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

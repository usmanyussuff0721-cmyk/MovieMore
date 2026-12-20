import { useEffect, useId, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useDebounce } from "../hooks/useDebounce.js";

export default function SearchBar({ className = "" }) {
  const id = useId();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const onSearchPage = pathname === "/search";
  const urlQuery = onSearchPage ? params.get("q") ?? "" : "";

  const [value, setValue] = useState(urlQuery);
  const debounced = useDebounce(value, 400);
  // The last term we pushed to (or read from) the URL. Prevents the two sync effects
  // below from fighting each other while the user is still typing.
  const synced = useRef(urlQuery.trim());

  const commit = (term) => {
    if (term === synced.current) return;
    synced.current = term;
    const next = new URLSearchParams(onSearchPage ? params : undefined); // keep filters
    if (term) next.set("q", term);
    else next.delete("q");
    navigate({ pathname: "/search", search: next.toString() }, { replace: onSearchPage });
  };

  // URL -> input (back/forward, "Clear search" buttons)
  useEffect(() => {
    if (urlQuery.trim() !== synced.current) {
      synced.current = urlQuery.trim();
      setValue(urlQuery);
    }
  }, [urlQuery]);

  // input -> URL (debounced)
  useEffect(() => {
    commit(debounced.trim());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debounced]);

  return (
    <form
      role="search"
      className={`flex h-[46px] items-center gap-2.5 rounded-full border border-line bg-card px-[18px] text-dim ${className}`}
      onSubmit={(e) => {
        e.preventDefault();
        commit(value.trim()); // Enter searches immediately
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        <circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" />
      </svg>
      <label htmlFor={id} className="sr-only">Search movies</label>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search movies"
        className="min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-dim"
      />
    </form>
  );
}

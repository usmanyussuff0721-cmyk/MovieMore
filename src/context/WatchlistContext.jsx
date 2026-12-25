import { createContext, useCallback, useContext, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";

const WatchlistContext = createContext(null);

// Store a small snapshot so the watchlist renders offline, without refetching every movie.
const snapshot = (m) => ({
  id: m.id,
  title: m.title,
  poster_path: m.poster_path,
  release_date: m.release_date,
  vote_average: m.vote_average,
  watched: false,
  addedAt: Date.now(),
});

export function WatchlistProvider({ children }) {
  const [items, setItems] = useLocalStorage("moviemoree-watchlist", []);

  const toggle = useCallback(
    (movie) =>
      setItems((prev) =>
        prev.some((i) => i.id === movie.id)
          ? prev.filter((i) => i.id !== movie.id)
          : [snapshot(movie), ...prev],
      ),
    [setItems],
  );
  const remove = useCallback(
    (id) => setItems((prev) => prev.filter((i) => i.id !== id)),
    [setItems],
  );
  const toggleWatched = useCallback(
    (id) =>
      setItems((prev) =>
        prev.map((i) => (i.id === id ? { ...i, watched: !i.watched } : i)),
      ),
    [setItems],
  );

  const value = useMemo(() => {
    const ids = new Set(items.map((i) => i.id));
    return {
      items,
      has: (id) => ids.has(id),
      toWatchCount: items.filter((i) => !i.watched).length,
      toggle,
      remove,
      toggleWatched,
    };
  }, [items, toggle, remove, toggleWatched]);

  return (
    <WatchlistContext.Provider value={value}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx)
    throw new Error("useWatchlist must be used inside <WatchlistProvider>");
  return ctx;
}

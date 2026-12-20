import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

export const DEFAULT_SORT = "popularity.desc";

// The URL is the single source of truth for search + filters, so links are shareable
// and the back button just works.
export function useSearchFilters() {
  const [params, setParams] = useSearchParams();

  const filters = useMemo(
    () => ({
      q: params.get("q") ?? "",
      genres: params.get("genres") ?? "",
      from: params.get("from") ?? "",
      to: params.get("to") ?? "",
      rating: params.get("rating") ?? "",
      sort: params.get("sort") ?? DEFAULT_SORT,
    }),
    [params]
  );

  const update = useCallback(
    (patch) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [key, value] of Object.entries(patch)) {
            const empty = value === "" || value == null || (key === "sort" && value === DEFAULT_SORT) || (key === "rating" && Number(value) === 0);
            if (empty) next.delete(key);
            else next.set(key, String(value));
          }
          return next;
        },
        { replace: true } // filter tweaks shouldn't fill the history stack
      );
    },
    [setParams]
  );

  const genreIds = filters.genres ? filters.genres.split(",") : [];
  const toggleGenre = (id) => {
    const key = String(id);
    const next = genreIds.includes(key) ? genreIds.filter((g) => g !== key) : [...genreIds, key];
    update({ genres: next.join(",") });
  };

  const clearFilters = () => update({ genres: "", from: "", to: "", rating: "", sort: "" });
  const clearAll = () => setParams({}, { replace: true });
  const activeCount = genreIds.length + (filters.from || filters.to ? 1 : 0) + (filters.rating ? 1 : 0);

  return { filters, genreIds, update, toggleGenre, clearFilters, clearAll, activeCount };
}

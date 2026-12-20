import { useCallback, useState } from "react";
import ActiveFilters from "../components/ActiveFilters.jsx";
import FilterPanel from "../components/FilterPanel.jsx";
import MovieResults from "../components/MovieResults.jsx";
import SearchEmpty from "../components/SearchEmpty.jsx";
import Sheet from "../components/Sheet.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useSearchMovies } from "../hooks/useMovies.js";
import { useSearchFilters } from "../hooks/useSearchFilters.js";
import { flattenPages } from "../utils/format.js";

const COLUMNS = "grid-cols-2 sm:grid-cols-3 xl:grid-cols-4";

export default function Search() {
  const { filters, activeCount, clearAll } = useSearchFilters();
  const [sheetOpen, setSheetOpen] = useState(false);
  const closeSheet = useCallback(() => setSheetOpen(false), []);
  const query = useSearchMovies(filters);
  const movies = flattenPages(query.data);
  const total = query.data?.pages[0]?.total_results;

  useDocumentTitle(filters.q ? `Search: ${filters.q}` : "Discover");

  // With a text query we filter client-side, so the API total would be misleading.
  let heading = filters.q ? `Results for “${filters.q}”` : "Discover movies";
  let count = null;
  if (query.data) {
    count = filters.q && activeCount > 0 ? `${movies.length} matches so far` : `${(total ?? movies.length).toLocaleString()} results`;
  }

  return (
    <div className="pt-2 lg:flex lg:items-start lg:gap-10">
      <aside aria-label="Filters" className="hidden w-64 shrink-0 rounded-[18px] bg-card p-6 lg:block">
        <FilterPanel />
      </aside>

      <section aria-label="Results" className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 className="text-[26px] font-extrabold leading-tight md:text-[40px] md:leading-none">{heading}</h1>
            {count && <p role="status" className="mt-2 text-sm text-dim">{count}</p>}
          </div>
          <button type="button" className="btn btn-sm shrink-0 lg:hidden" onClick={() => setSheetOpen(true)}>
            Filters{activeCount ? ` · ${activeCount}` : ""}
          </button>
        </div>

        <ActiveFilters />

        <div className="mt-4">
          <MovieResults query={query} movies={movies} columns={COLUMNS} empty={<SearchEmpty query={filters.q} onClear={clearAll} />} />
        </div>
      </section>

      <Sheet open={sheetOpen} onClose={closeSheet} title="Filters">
        <FilterPanel variant="sheet" onDone={closeSheet} />
      </Sheet>
    </div>
  );
}

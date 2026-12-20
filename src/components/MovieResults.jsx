import ErrorState from "./ErrorState.jsx";
import MovieGrid, { DEFAULT_COLUMNS } from "./MovieGrid.jsx";
import { GridSkeleton } from "./Skeletons.jsx";
import StaleBanner from "./StaleBanner.jsx";

// One place that handles every async state for a paginated list:
// loading, error, stale-but-cached, empty, loading more, load-more button.
export default function MovieResults({ query, movies, columns = DEFAULT_COLUMNS, empty = null }) {
  const { data, isPending, isError, error, refetch, dataUpdatedAt, hasNextPage, isFetchingNextPage, isPlaceholderData, fetchNextPage } = query;

  if (isPending) return <GridSkeleton columns={columns} />;
  if (isError && !data) return <ErrorState error={error} onRetry={refetch} />;
  if (movies.length === 0 && !hasNextPage) return empty;

  return (
    <div aria-busy={isPlaceholderData} className={isPlaceholderData ? "opacity-60 transition-opacity" : ""}>
      {isError && <StaleBanner updatedAt={dataUpdatedAt} onRetry={refetch} />}
      {movies.length > 0 ? (
        <MovieGrid movies={movies} columns={columns} />
      ) : (
        <p className="py-8 text-dim">No matches on the pages loaded so far.</p>
      )}
      {isFetchingNextPage && (
        <>
          <p role="status" className="mb-3.5 mt-9 text-sm text-dim">Loading more movies…</p>
          <GridSkeleton columns={columns} />
        </>
      )}
      {hasNextPage && !isFetchingNextPage && (
        <div className="mt-9 text-center">
          <button type="button" className="btn btn-ghost w-full sm:w-auto" onClick={() => fetchNextPage()}>
            Load more · showing {movies.length}
          </button>
        </div>
      )}
    </div>
  );
}

import { keepPreviousData, useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { discoverMovies, getGenres, getMovie, getTrending, searchMovies } from "../api/tmdb.js";

const nextPage = (last) => (last.page < Math.min(last.total_pages, 500) ? last.page + 1 : undefined);

export const useGenres = () =>
  useQuery({ queryKey: ["genres"], queryFn: ({ signal }) => getGenres(signal), staleTime: Infinity });

// { 18: "Drama", ... } built from the same cached request.
export const useGenreMap = () =>
  useQuery({
    queryKey: ["genres"],
    queryFn: ({ signal }) => getGenres(signal),
    staleTime: Infinity,
    select: (list) => Object.fromEntries(list.map((g) => [g.id, g.name])),
  });

export const useTrendingHero = () =>
  useQuery({
    queryKey: ["trending", "day"],
    queryFn: ({ signal }) => getTrending({ window: "day" }, signal),
    select: (data) => data.results[0],
  });

// Home grid: trending, or "popular in <genre>" when a genre chip is selected.
export const useBrowseMovies = (genreId) =>
  useInfiniteQuery({
    queryKey: ["browse", genreId ?? "trending"],
    queryFn: ({ pageParam, signal }) =>
      genreId
        ? discoverMovies({ genres: genreId, page: pageParam }, signal)
        : getTrending({ window: "week", page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: nextPage,
  });

// TMDB's /search endpoint can't filter, so with a text query we filter the results client-side.
function applyClientFilters(results, { genres, from, to, rating }) {
  const ids = genres ? genres.split(",").map(Number) : [];
  return results.filter((m) => {
    const y = Number(m.release_date?.slice(0, 4)) || 0;
    if (ids.length && !ids.some((id) => m.genre_ids.includes(id))) return false;
    if (from && y < Number(from)) return false;
    if (to && y > Number(to)) return false;
    if (rating && m.vote_average < Number(rating)) return false;
    return true;
  });
}

export function useSearchMovies(filters) {
  const { q, genres, from, to, rating, sort } = filters;
  return useInfiniteQuery({
    // Client-side filters are NOT in the key for text search, so toggling them never refetches.
    queryKey: q ? ["search", q] : ["discover", { genres, from, to, rating, sort }],
    queryFn: ({ pageParam, signal }) =>
      q
        ? searchMovies({ query: q, page: pageParam }, signal)
        : discoverMovies({ genres, yearFrom: from, yearTo: to, rating, sort, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: nextPage,
    placeholderData: keepPreviousData, // old results stay visible while new ones load: no flicker
    select: q
      ? (data) => ({ ...data, pages: data.pages.map((p) => ({ ...p, results: applyClientFilters(p.results, filters) })) })
      : undefined,
  });
}

export const useMovie = (id) =>
  useQuery({ queryKey: ["movie", id], queryFn: ({ signal }) => getMovie(id, signal) });

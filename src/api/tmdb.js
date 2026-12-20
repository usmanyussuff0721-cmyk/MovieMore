const BASE = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

export class ApiError extends Error {
  constructor(status, message, path) {
    super(message);
    this.name = "ApiError";
    this.status = status; // 0 = network failure
    this.path = path;
  }
}

async function request(path, params = {}, signal) {
  if (!API_KEY) throw new ApiError(401, "Missing VITE_TMDB_API_KEY", path);
  const url = new URL(BASE + path);
  url.searchParams.set("api_key", API_KEY);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, value);
  }
  let res;
  try {
    res = await fetch(url, { signal });
  } catch (err) {
    if (err.name === "AbortError") throw err; // React Query cancelled it; not an error
    throw new ApiError(0, "Network error", path);
  }
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new ApiError(res.status, body.status_message || res.statusText, path);
  }
  return res.json();
}

export const imageUrl = (path, size = "w500") => (path ? `https://image.tmdb.org/t/p/${size}${path}` : null);

export const getGenres = (signal) => request("/genre/movie/list", {}, signal).then((d) => d.genres);

export const getTrending = ({ window = "week", page = 1 }, signal) =>
  request(`/trending/movie/${window}`, { page }, signal);

export const searchMovies = ({ query, page = 1 }, signal) =>
  request("/search/movie", { query, page, include_adult: false }, signal);

export const discoverMovies = ({ genres, yearFrom, yearTo, rating, sort = "popularity.desc", page = 1 }, signal) =>
  request(
    "/discover/movie",
    {
      with_genres: genres ? genres.replace(/,/g, "|") : undefined, // "|" = OR, "," = AND
      "primary_release_date.gte": yearFrom ? `${yearFrom}-01-01` : undefined,
      "primary_release_date.lte": yearTo ? `${yearTo}-12-31` : undefined,
      "vote_average.gte": rating || undefined,
      "vote_count.gte": rating ? 50 : undefined, // ignore 10/10 movies with 1 vote
      sort_by: sort,
      include_adult: false,
      page,
    },
    signal
  );

// One request for details + cast + trailers + similar movies.
export const getMovie = (id, signal) =>
  request(`/movie/${id}`, { append_to_response: "credits,videos,similar" }, signal);

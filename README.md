# MovieMoree

Movie discovery app: browse trending titles, search and filter, view details, and keep a watchlist.
React 18 · Vite · React Router · TanStack Query · Context API · Tailwind CSS v4 · plain JavaScript.

## Run it

```bash
npm install
cp .env.example .env     # then paste your free TMDB v3 key (themoviedb.org/settings/api)
npm run dev
```

## How the code is organised

| Concern                         | Where                                                  | Why                                                   |
| ------------------------------- | ------------------------------------------------------ | ----------------------------------------------------- |
| Server state (movies, genres)   | `hooks/useMovies.js` + TanStack Query                  | caching, dedup, cancellation, pagination, retry       |
| Client state (theme, watchlist) | `context/*` + `useLocalStorage`                        | Context removes prop drilling; persisted locally      |
| Search + filters                | URL via `hooks/useSearchFilters.js`                    | shareable links, working back button                  |
| API access                      | `api/tmdb.js`                                          | one `request()` with typed errors (`ApiError.status`) |
| Async UI states                 | `components/MovieResults.jsx`                          | loading, error, stale-cache banner, empty, load more  |
| Responsive filters              | `FilterPanel` in sidebar (desktop) or `Sheet` (mobile) | one component, two presentations                      |
| Theming                         | CSS variables in `index.css` + `.dark` class           | the whole UI re-themes by swapping ~8 variables       |

## Decisions worth explaining in an interview

- **Server vs client state are separate.** Fetched data is never copied into `useState`.
- **Filters live in the URL**, so `/search?q=night&genres=18,53&rating=7` is a shareable view.
- **Search/URL sync without loops.** `SearchBar` and `FilterPanel` use a "last synced" ref so debounced writes
  and URL reads don't overwrite what the user is typing.
- **TMDB `/search` can't filter**, so with a text query the genre/year/rating filters run client-side in
  React Query's `select` (no refetch when a filter changes). Without a query, filters go to `/discover`.
- **`keepPreviousData`** keeps old results visible while new ones load, so there's no flicker.
- **Stale-while-error:** if a refetch fails but cached data exists, show it with a banner instead of an error page.
- **Accessibility:** skip link, labelled controls, `aria-pressed` toggles, `role="status"`/`alert`, visible focus,
  44px touch targets, Escape-to-close sheet.

## Deploying (SPA)

Deep links like `/movie/603` need a rewrite to `index.html`. Included for Netlify (`public/_redirects`) and Vercel (`vercel.json`).

## API key note

Anything in a Vite bundle is public. TMDB keys are low-risk, but for a production app proxy requests through a
serverless function and keep the key server-side.

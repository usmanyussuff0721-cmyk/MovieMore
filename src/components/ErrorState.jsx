import { Link } from "react-router-dom";

const COPY = {
  429: { title: "We can’t reach the movie database", body: "Too many requests were sent in a short time. Your watchlist is safe on this device. Try again in a few seconds." },
  401: { title: "The API key was rejected", body: "Check VITE_TMDB_API_KEY in your .env file, then restart the dev server." },
};

export default function ErrorState({ error, onRetry }) {
  const status = error?.status;
  const copy = COPY[status] ?? { title: "Something went wrong", body: "We couldn’t load movies right now. Check your connection and try again." };
  return (
    <section role="alert" className="mx-auto flex max-w-xl flex-col items-start gap-4 py-12 md:py-16">
      <p className="eyebrow text-acc">{status ? `Error ${status}` : "Network error"}</p>
      <h1 className="text-4xl font-extrabold leading-none md:text-5xl">{copy.title}</h1>
      <p className="text-base leading-relaxed text-dim md:text-[17px]">{copy.body}</p>
      {error?.path && (
        <code className="break-words rounded-lg border border-line bg-card px-3.5 py-2.5 font-mono text-xs text-dim md:text-[13px]">
          GET {error.path} → {status || "failed"}
        </code>
      )}
      <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <button type="button" className="btn" onClick={onRetry}>Try again</button>
        <Link to="/watchlist" className="btn btn-ghost">View watchlist</Link>
      </div>
    </section>
  );
}

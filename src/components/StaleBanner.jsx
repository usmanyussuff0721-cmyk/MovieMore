import { timeAgo } from "../utils/format.js";

// Shown when a refetch fails but cached data is still on screen.
export default function StaleBanner({ updatedAt, onRetry }) {
  return (
    <div role="status" className="mb-5 flex items-center justify-between gap-4 rounded-xl border border-line bg-card px-4 py-3 text-sm md:px-5 md:text-[15px]">
      <span>Showing saved results from {timeAgo(updatedAt)}.</span>
      <button type="button" onClick={onRetry} className="font-bold text-acc">Retry</button>
    </div>
  );
}

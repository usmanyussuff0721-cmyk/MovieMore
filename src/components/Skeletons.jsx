import { DEFAULT_COLUMNS } from "./MovieGrid.jsx";

export function CardSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[2/3] rounded-[14px] bg-skel" />
      <div className="mt-3 h-3 w-4/5 rounded-md bg-skel" />
      <div className="mt-3 h-3 w-1/2 rounded-md bg-skel" />
    </div>
  );
}

export function GridSkeleton({ count = 6, columns = DEFAULT_COLUMNS }) {
  return (
    <div aria-hidden="true" className={`grid gap-4 md:gap-5 ${columns}`}>
      {Array.from({ length: count }, (_, i) => <CardSkeleton key={i} />)}
    </div>
  );
}

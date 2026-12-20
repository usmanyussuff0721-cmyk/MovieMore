import { useEffect } from "react";

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} · Moviemore`
      : "Moviemore — Discover movies";
  }, [title]);
}

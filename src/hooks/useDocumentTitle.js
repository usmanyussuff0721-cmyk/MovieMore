import { useEffect } from "react";

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} · Moviemoree`
      : "Moviemoree — Discover movies";
  }, [title]);
}

import { useEffect } from "react";

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Reelhouse` : "Reelhouse — Discover movies";
  }, [title]);
}

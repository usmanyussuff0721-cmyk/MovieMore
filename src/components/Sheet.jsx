import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

// Minimal accessible bottom sheet: Esc + backdrop close, locks page scroll, moves focus in.
export default function Sheet({ open, onClose, title, children }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} aria-hidden="true" />
      <section ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} className="relative max-h-[88dvh] overflow-y-auto rounded-t-3xl border-t border-line bg-card px-5 pb-6 pt-3 outline-none">
        <div className="mx-auto mb-4 h-[5px] w-11 rounded-full bg-line" aria-hidden="true" />
        {children}
      </section>
    </div>,
    document.body
  );
}

import { NavLink } from "react-router-dom";

const TABS = [
  { to: "/", label: "Discover", end: true, icon: <><circle cx="12" cy="12" r="9" /><path d="M15 9l-2 5-5 1 2-5z" /></> },
  { to: "/search", label: "Search", icon: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></> },
  { to: "/watchlist", label: "Watchlist", icon: <path d="M6 4h12v17l-6-4-6 4z" /> },
];

// Mobile-only bottom navigation (the desktop navbar hides its links below md).
export default function TabBar() {
  return (
    <nav aria-label="Primary" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-line bg-card pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 text-xs font-bold md:hidden">
      {TABS.map(({ to, label, end, icon }) => (
        <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex min-h-11 flex-col items-center justify-center gap-1 ${isActive ? "text-acc" : "text-dim"}`}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{icon}</svg>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

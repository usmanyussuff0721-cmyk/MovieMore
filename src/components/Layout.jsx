import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import TabBar from "./TabBar.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]); // not on ?query changes
  return null;
}

export default function Layout() {
  return (
    <div className="min-h-dvh">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Navbar />
      <main
        id="main"
        className="mx-auto max-w-[1400px] px-5 pb-28 md:px-12 md:pb-16"
      >
        <Suspense
          fallback={
            <p role="status" className="py-24 text-center text-dim">
              Loading…
            </p>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <TabBar />
      <ScrollToTop />
    </div>
  );
}

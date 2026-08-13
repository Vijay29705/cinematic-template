import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";
import CustomCursor from "./components/CustomCursor";
import Home from "./pages/Home";
import { scrollTo } from "./lib/lenis";

const CaseStudyPage = lazy(() => import("./pages/CaseStudyPage"));

function Fallback() {
  return (
    <div className="flex h-screen items-center justify-center bg-ink">
      <span className="text-xs font-semibold uppercase tracking-[0.5em] text-mist">
        Loading
      </span>
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollTo(0);
  }, [pathname]);

  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/film/:slug"
          element={
            <Suspense fallback={<Fallback />}>
              <CaseStudyPage />
            </Suspense>
          }
        />
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}
import { lazy, Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Stats from "../sections/Stats";
import FeaturedFilms from "../sections/FeaturedFilms";
import CaseStudies from "../sections/CaseStudies";
import Brands from "../sections/Brands";
import Gallery from "../sections/Gallery";
import Services from "../sections/Services";
import Testimonials from "../sections/Testimonials";
import Contact from "../sections/Contact";
import Footer from "../sections/Footer";
import StickyCta from "../components/StickyCta";
import { scrollTo } from "../lib/lenis";

const FilmReel = lazy(() => import("../sections/FilmReel"));

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const timer = setTimeout(() => scrollTo(`#${id}`), 350);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <>
      <Hero />
      <About />
      <Stats />
      <FeaturedFilms />
      <CaseStudies />
      <Brands />
      <Gallery />
      <Services />
      <Testimonials />
      <Suspense fallback={<div className="h-svh bg-ink" />}>
        <FilmReel />
      </Suspense>
      <Contact />
      <Footer />
      <StickyCta />
    </>
  );
}
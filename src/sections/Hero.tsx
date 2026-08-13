import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import { heroVideo } from "../data/site";
import { scrollTo } from "../lib/lenis";
import RevealText from "../components/RevealText";

export default function Hero() {
  const scope = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ delay: 0.15 });
      timeline
        .fromTo(
          ".hero-video",
          { opacity: 0, scale: 1.08 },
          { opacity: 1, scale: 1, duration: 2.4, ease: "power2.out" }
        )
        .fromTo(
          ".hero-eyebrow",
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
          "-=1.6"
        )
        .fromTo(
          ".hero-name-line",
          { yPercent: 112 },
          { yPercent: 0, duration: 1.5, ease: "power4.out", stagger: 0.12 },
          "-=0.9"
        )
        .fromTo(
          ".hero-sub",
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" },
          "-=1.0"
        )
        .fromTo(
          ".hero-desc",
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 1.1, ease: "power3.out" },
          "-=0.85"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12 },
          "-=0.8"
        )
        .fromTo(
          ".hero-scroll",
          { opacity: 0 },
          { opacity: 1, duration: 1.2 },
          "-=0.4"
        );
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={scope}
      className="relative flex min-h-svh flex-col justify-end overflow-hidden"
    >
      <video
        className="hero-video absolute inset-0 h-full w-full object-cover opacity-0"
        src={heroVideo}
        poster="/media/hero-poster.webp"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/30 to-ink" />

      <div className="relative z-10 px-6 pb-16 pt-32 md:px-12 md:pb-24">
        <p className="hero-eyebrow mb-8 text-[10px] font-semibold uppercase tracking-[0.45em] text-mist md:mb-10">
          Portfolio — 2016–2026
        </p>

        <h1 className="select-none">
          <span className="block overflow-hidden">
            <span className="hero-name-line block text-[clamp(4rem,13vw,11.5rem)] font-black uppercase leading-[0.88] tracking-[-0.045em] text-paper">
              Christoph
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="hero-name-line text-stroke block text-[clamp(4rem,13vw,11.5rem)] font-black uppercase leading-[0.88] tracking-[-0.045em]">
              Malik
            </span>
          </span>
        </h1>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <RevealText
              as="p"
              text="Cinematographer • Director • Visual Storyteller"
              className="hero-sub text-base font-medium tracking-wide text-paper/90 md:text-xl"
              onMount
              delay={0.2}
            />
          </div>
          <div className="md:col-span-4 md:col-start-8">
            <p className="hero-desc font-serif text-lg font-light italic leading-relaxed text-mist md:text-xl">
              I make films the way documentaries do — slowly, quietly, and with
              an unreasonable amount of patience.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-10 md:mt-14">
          <button
            onClick={() => scrollTo("#work")}
            className="hero-cta group flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.3em] text-paper"
          >
            <span className="relative">
              View Work
              <span className="absolute -bottom-1.5 left-0 h-px w-full bg-paper/30 transition-all duration-500 group-hover:w-8" />
            </span>
            <FiArrowDown className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-1" />
          </button>
          <button
            onClick={() => scrollTo("#contact")}
            className="hero-cta group flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.3em] text-paper/70 transition-colors duration-300 hover:text-paper"
          >
            Get in Touch
            <FiArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      <div className="hero-scroll pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="text-[9px] font-semibold uppercase tracking-[0.45em] text-mist">
          Scroll
        </span>
        <span className="h-12 w-px bg-gradient-to-b from-paper/40 to-transparent" />
      </div>
    </section>
  );
}
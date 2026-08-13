import { useRef, useState } from "react";
import ReactPlayer from "react-player";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlay, FaStop } from "react-icons/fa";
import SectionLabel from "../components/SectionLabel";
import RevealText from "../components/RevealText";
import { reelVideo } from "../data/site";
import { EASE } from "../lib/motion";

export default function FilmReel() {
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);

  return (
    <section className="relative h-svh w-full overflow-hidden bg-ink">
      <div ref={wrapper} className="absolute inset-0">
        {ready && (
          <ReactPlayer
            url={reelVideo}
            playing={playing}
            muted={!playing}
            loop
            volume={1}
            width="100%"
            height="100%"
            playsinline
            onReady={() => setReady(true)}
            style={{ opacity: playing ? 1 : 0.75 }}
          />
        )}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-black/55" />

      <AnimatePresence>
        {!playing && (
          <motion.button
            key="overlay"
            onClick={() => setPlaying(true)}
            className="absolute inset-0 z-10 flex h-full w-full flex-col items-center justify-center gap-10"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            aria-label="Play the 2026 showreel"
          >
            <SectionLabel className="justify-center">
              Film Reel — 2026 Showreel
            </SectionLabel>
            <div className="flex h-28 w-28 items-center justify-center rounded-full border border-paper/40 transition-all duration-700 hover:scale-105 hover:border-paper md:h-36 md:w-36">
              <FaPlay className="ml-1 h-6 w-6 text-paper md:h-8 md:w-8" />
            </div>
            <RevealText
              as="span"
              text="Three minutes of light and patience"
              className="px-6 text-center font-serif text-xl font-light italic text-paper/85 md:text-3xl"
              onMount
              delay={0.16}
            />
          </motion.button>
        )}
      </AnimatePresence>

      {playing && (
        <button
          onClick={() => setPlaying(false)}
          className="absolute right-6 top-24 z-20 flex h-12 w-12 items-center justify-center rounded-full border border-paper/30 text-paper transition-colors duration-300 hover:bg-paper hover:text-ink md:right-12"
          aria-label="Stop the reel"
        >
          <FaStop className="h-3.5 w-3.5" />
        </button>
      )}
    </section>
  );
}
import { useState } from "react";
import { FaPlay } from "react-icons/fa";

interface FilmPlayerProps {
  src: string;
  poster: string;
  title: string;
  className?: string;
}

export default function FilmPlayer({
  src,
  poster,
  title,
  className = "",
}: FilmPlayerProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      className={`group relative aspect-video overflow-hidden bg-ash ${className}`}
      data-cursor="watch"
    >
      {playing ? (
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          className="h-full w-full object-cover"
        />
      ) : (
        <button
          onClick={() => setPlaying(true)}
          className="absolute inset-0 h-full w-full text-left"
          aria-label={`Play ${title}`}
        >
          <img
            src={poster}
            alt={title}
            loading="lazy"
            decoding="async"
            className="img-cine h-full w-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-[1.05]"
          />
          <span className="absolute inset-0 bg-black/35 transition-colors duration-700 group-hover:bg-black/20" />
          <span className="absolute bottom-6 left-6 right-6 flex items-end justify-between md:bottom-8 md:left-8 md:right-8">
            <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-paper/80">
              {title}
            </span>
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-paper/30 transition-all duration-500 group-hover:scale-105 group-hover:border-paper/70">
              <FaPlay className="ml-0.5 h-4 w-4 text-paper" />
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
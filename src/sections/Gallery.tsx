import SectionLabel from "../components/SectionLabel";
import FadeIn from "../components/FadeIn";
import { gallery } from "../data/site";

export default function Gallery() {
  return (
    <section className="px-6 py-28 md:px-12 md:py-44">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-8 md:mb-24">
          <div>
            <SectionLabel className="mb-10">Gallery</SectionLabel>
            <FadeIn>
              <h2 className="max-w-2xl font-serif text-[clamp(2.2rem,5.6vw,4.8rem)] font-light leading-[1.05] text-paper">
                Frames from the road.
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={0.15}>
            <p className="max-w-xs pb-2 text-sm font-light leading-relaxed text-neutral-500">
              Unreleased frames, location scouts and accidental masterpieces —
              hover to look closer.
            </p>
          </FadeIn>
        </div>

        <div className="columns-1 gap-5 sm:columns-2 md:columns-3 md:gap-6">
          {gallery.map((item, i) => (
            <FadeIn key={item.src} delay={(i % 3) * 0.06} y={30}>
              <figure
                className="group relative mb-5 break-inside-avoid overflow-hidden bg-ash md:mb-6"
                data-cursor="watch"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={1000}
                  className="img-cine w-full transition-transform duration-[2000ms] ease-out group-hover:scale-[1.06]"
                />
                <figcaption className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent p-6 opacity-0 transition-opacity duration-700 group-hover:opacity-100 md:p-7">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-paper">
                    {item.title}
                  </span>
                </figcaption>
              </figure>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
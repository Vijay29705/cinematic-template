import SectionLabel from "../components/SectionLabel";
import RevealText from "../components/RevealText";
import FadeIn from "../components/FadeIn";
import ParallaxImage from "../components/ParallaxImage";
import { processRows } from "../data/site";

const keywords = [
  "Natural light",
  "Handheld intimacy",
  "Anamorphic width",
  "Grain over sharpness",
  "Silence over score",
];

export default function About() {
  return (
    <section id="about" className="px-6 py-28 md:px-12 md:py-44">
      <div className="mx-auto max-w-[1400px]">
        <SectionLabel className="mb-16 md:mb-24">About</SectionLabel>

        <RevealText
          as="h2"
          text="I create emotionally driven visual stories."
          className="mb-20 max-w-5xl font-serif text-[clamp(2.2rem,5.6vw,4.8rem)] font-light leading-[1.08] tracking-[-0.01em] text-paper md:mb-32"
          stagger={0.06}
        />

        <div className="grid gap-16 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <div className="md:sticky md:top-32">
              <ParallaxImage
                src="/media/about-portrait.webp"
                alt="Christoph Malik on location"
                className="aspect-[3/4] w-full max-w-sm"
              />
              <p className="mt-6 max-w-xs text-[11px] font-medium uppercase tracking-[0.3em] text-mist">
                On location — somewhere between the take and the truth
              </p>
            </div>
          </div>

          <div className="space-y-16 md:col-span-7 md:col-start-6 md:space-y-20">
            <FadeIn>
              <p className="max-w-xl text-lg font-light leading-relaxed text-paper/85 md:text-xl">
                Twelve years ago I borrowed a camera for a funeral in a small
                village and never gave it back. My first film had no dialogue,
                no music, and no cut for eleven minutes — just a man, a boat,
                and a river that refused to hurry. Nobody watched it. But I
                never forgot how that silence felt, and sixteen hundred frames
                later I still build every shot the same way:{" "}
                <em className="font-serif italic text-paper">
                  one quiet truth at a time.
                </em>
              </p>
            </FadeIn>

            <FadeIn>
              <p className="max-w-xl text-lg font-light leading-relaxed text-neutral-400 md:text-xl">
                I don't chase light — I wait for it. Great cinematography is
                mostly patience, an honest lens, and knowing exactly when a
                scene has stopped needing you. I direct with the camera and cut
                like memory works: in feelings, not in scenes.
              </p>
            </FadeIn>

            <FadeIn>
              <div className="flex items-center gap-6">
                <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-mist">
                  Experience
                </span>
                <span className="h-px flex-1 bg-line" />
                <span className="text-sm font-medium tracking-wide text-paper">
                  4 feature films · 21 commercials · 2 festivals · 1 borrowed
                  camera
                </span>
              </div>
            </FadeIn>

            <div>
              <SectionLabel className="mb-8">Working process</SectionLabel>
              <div>
                {processRows.map((row, i) => (
                  <FadeIn key={row.index} delay={i * 0.06}>
                    <div className="group border-b border-line py-7 first:border-t">
                      <div className="flex items-baseline gap-6">
                        <span className="text-[11px] font-semibold tracking-[0.2em] text-mist">
                          {row.index}
                        </span>
                        <div className="flex-1">
                          <h3 className="mb-2 font-serif text-2xl font-light italic text-paper transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">
                            {row.title}
                          </h3>
                          <p className="max-w-xl text-sm font-light leading-relaxed text-neutral-500">
                            {row.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </div>

            <div>
              <SectionLabel className="mb-8">Visual style</SectionLabel>
              <div className="flex flex-wrap gap-x-10 gap-y-5">
                {keywords.map((k) => (
                  <span
                    key={k}
                    className="text-sm font-medium uppercase tracking-[0.25em] text-neutral-500"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
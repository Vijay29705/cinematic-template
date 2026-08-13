import SectionLabel from "../components/SectionLabel";
import FadeIn from "../components/FadeIn";
import RevealText from "../components/RevealText";
import { services } from "../data/site";

export default function Services() {
  return (
    <section id="services" className="px-6 py-28 md:px-12 md:py-44">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-16 md:mb-28">
          <SectionLabel className="mb-10">Services</SectionLabel>
          <FadeIn>
            <h2 className="max-w-3xl font-serif text-[clamp(2.2rem,5.6vw,4.8rem)] font-light leading-[1.05] text-paper">
              What I bring to your story.
            </h2>
          </FadeIn>
        </div>

        <div className="grid border-t border-line md:grid-cols-2">
          {services.map((service, i) => (
            <FadeIn key={service.name} delay={(i % 2) * 0.08} y={20}>
              <button
                className="group flex w-full items-baseline justify-between gap-6 border-b border-line py-8 text-left transition-colors duration-300 hover:bg-ash md:py-11"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                <span className="flex items-baseline gap-6">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-mist transition-colors duration-300 group-hover:text-paper">
                    {service.index}
                  </span>
                  <RevealText
                    as="span"
                    text={service.name}
                    className="text-2xl font-light tracking-[-0.01em] text-paper/75 transition-all duration-500 group-hover:translate-x-3 group-hover:text-paper md:text-4xl"
                    stagger={0.02}
                  />
                </span>
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-paper/20 opacity-0 transition-all duration-500 group-hover:bg-paper group-hover:opacity-100"
                  aria-hidden
                />
              </button>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
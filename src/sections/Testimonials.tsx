import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import SectionLabel from "../components/SectionLabel";
import { testimonials } from "../data/site";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="px-6 py-28 md:px-12 md:py-44">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-16 flex items-end justify-between md:mb-24">
          <SectionLabel>Words from clients</SectionLabel>
          <span className="text-[11px] font-semibold tracking-[0.3em] text-mist">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(testimonials.length).padStart(2, "0")}
          </span>
        </div>

        <Swiper
          modules={[Autoplay, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          autoplay={{ delay: 6500, disableOnInteraction: false }}
          loop
          speed={1400}
          onSlideChange={(swiper) => setActive(swiper.realIndex)}
          className="overflow-visible!"
        >
          {testimonials.map((t) => (
            <SwiperSlide key={t.name}>
              <blockquote className="mx-auto max-w-5xl text-center">
                <p className="font-serif text-[clamp(1.6rem,4vw,3.2rem)] font-light italic leading-[1.3] text-paper">
                  “{t.quote}”
                </p>
                <footer className="mt-12 flex flex-col items-center gap-4">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    loading="lazy"
                    decoding="async"
                    width={64}
                    height={64}
                    className="h-14 w-14 rounded-full object-cover grayscale"
                  />
                  <div>
                    <p className="text-sm font-semibold tracking-wide text-paper">
                      {t.name}
                    </p>
                    <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.3em] text-mist">
                      {t.company} — {t.role}
                    </p>
                  </div>
                </footer>
              </blockquote>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
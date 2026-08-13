import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { stats } from "../data/site";
import SectionLabel from "../components/SectionLabel";
import FadeIn from "../components/FadeIn";

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: target,
      duration: 2.2,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => {
        el.textContent = `${Math.round(obj.v)}${suffix}`;
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      0{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="px-6 py-28 md:px-12 md:py-44">
      <div className="mx-auto max-w-[1400px]">
        <SectionLabel className="mb-16 md:mb-24">By the numbers</SectionLabel>

        <div>
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.08}>
              <div className="flex items-baseline justify-between gap-6 border-b border-line py-10 first:border-t md:py-14">
                <span className="text-6xl font-black lowercase tracking-[-0.04em] text-paper md:text-[7.5rem] md:leading-none">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </span>
                <span className="text-right text-[11px] font-semibold uppercase tracking-[0.35em] text-mist md:text-xs">
                  {stat.label}
                </span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
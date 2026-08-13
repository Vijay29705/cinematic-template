import { createElement, useEffect, useRef } from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface RevealTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "blockquote";
  delay?: number;
  stagger?: number;
  onMount?: boolean;
  sr?: boolean;
}

export default function RevealText({
  text,
  className = "",
  as = "p",
  delay = 0,
  stagger = 0.05,
  onMount = false,
  sr = true,
}: RevealTextProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const words = el.querySelectorAll<HTMLElement>(".rw");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 120 },
        {
          yPercent: 0,
          duration: 1.3,
          ease: "power4.out",
          stagger,
          delay,
          ...(onMount
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: "top 88%",
                  once: true,
                },
              }),
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text, delay, stagger, onMount]);

  return createElement(
    as,
    {
      ref: ref as RefObject<HTMLElement>,
      className,
      ...(sr ? { "aria-label": text } : {}),
    },
    <>
      {text.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="mb-[0.1em] inline-block overflow-hidden pb-[0.08em] align-bottom"
          aria-hidden={sr}
        >
          <span className="rw inline-block will-change-transform">{word}</span>
          {i < text.split(" ").length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </>
  );
}
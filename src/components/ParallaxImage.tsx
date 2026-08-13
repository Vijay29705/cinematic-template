import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  speed?: number;
  eager?: boolean;
}

export default function ParallaxImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  speed = 8,
  eager = false,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const inner = el.querySelector<HTMLElement>(".pix-inner");
    if (!inner) return;

    const tween = gsap.fromTo(
      inner,
      { scale: 1.25, yPercent: -speed },
      {
        scale: 1,
        yPercent: speed,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [speed]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className="pix-inner h-full w-full will-change-transform">
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`img-cine h-full w-full object-cover transition-opacity duration-1000 ${loaded ? "opacity-100" : "opacity-0"} ${imgClassName}`}
        />
      </div>
    </div>
  );
}
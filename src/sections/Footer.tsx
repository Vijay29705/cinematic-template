import {
  FaInstagram,
  FaYoutube,
  FaVimeoV,
  FaLinkedinIn,
  FaBehance,
} from "react-icons/fa";
import { FiArrowUp } from "react-icons/fi";
import { socials } from "../data/site";
import { scrollTo } from "../lib/lenis";

const iconMap = {
  Instagram: FaInstagram,
  YouTube: FaYoutube,
  Vimeo: FaVimeoV,
  LinkedIn: FaLinkedinIn,
  Behance: FaBehance,
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden px-6 pb-8 pt-24 md:px-12 md:pt-32">
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-col gap-12 border-b border-line pb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-mist">
              Follow the work
            </p>
            <div className="mt-6 flex items-center gap-4">
              {socials.map((social) => {
                const Icon = iconMap[social.label as keyof typeof iconMap];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-line text-paper/70 transition-all duration-500 hover:border-paper hover:bg-paper hover:text-ink"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => scrollTo(0)}
            className="group inline-flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-paper/70 transition-colors hover:text-paper"
          >
            Back to top
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line transition-all duration-500 group-hover:border-paper">
              <FiArrowUp className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5" />
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-[10px] font-medium uppercase tracking-[0.3em] text-neutral-600 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Christoph Malik — All rights reserved</p>
          <p>
            Studio: Chennai — Mumbai — Worldwide ·{" "}
            <a
              href="mailto:studio@christophmalik.film"
              className="transition-colors hover:text-paper"
            >
              studio@christophmalik.film
            </a>
          </p>
          <p>Made with light</p>
        </div>
      </div>

      <p
        aria-hidden
        className="pointer-events-none mt-10 select-none whitespace-nowrap text-center text-[19vw] font-black uppercase leading-[0.8] tracking-[-0.04em] text-paper/[0.04]"
      >
        Christoph Malik
      </p>
    </footer>
  );
}
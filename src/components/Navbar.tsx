import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { getLenis, scrollTo } from "../lib/lenis";
import { EASE } from "../lib/motion";

const links = [
  { label: "Work", id: "work" },
  { label: "Case Studies", id: "case-studies" },
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Contact", id: "contact" },
];

function useScrollDirection() {
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last.current;
      last.current = y;
      setHidden(delta > 3 && y > 160);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return hidden;
}

export default function Navbar() {
  const hidden = useScrollDirection();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const go = (id: string) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
    } else {
      scrollTo(`#${id}`);
    }
  };

  useEffect(() => {
    if (open) getLenis()?.stop();
    else getLenis()?.start();
  }, [open]);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-[100]"
        initial={{ y: 0 }}
        animate={{ y: hidden && !open ? "-110%" : 0 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <div className="flex items-center justify-between px-6 py-5 md:px-12 md:py-7">
          <button
            onClick={() => go("hero")}
            className="text-[15px] font-bold uppercase tracking-[0.2em] text-paper"
            aria-label="Back to top"
          >
            CM
            <span className="ml-0.5 align-super text-[8px] tracking-normal">®</span>
          </button>

          <nav className="hidden items-center gap-10 md:flex">
            {links.map((l) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="group relative text-[11px] font-medium uppercase tracking-[0.3em] text-paper/70 transition-colors duration-300 hover:text-paper"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-paper transition-all duration-500 group-hover:w-full" />
              </button>
            ))}
            <a
              href="mailto:studio@christophmalik.film"
              className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.3em] text-paper transition-opacity hover:opacity-60"
            >
              Get in Touch <FiArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="text-paper md:hidden"
            aria-label="Menu"
          >
            {open ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[99] flex flex-col justify-between bg-ink px-6 pb-10 pt-28"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <nav className="flex flex-col gap-2">
              {links.map((l, i) => (
                <motion.button
                  key={l.id}
                  onClick={() => go(l.id)}
                  className="flex items-baseline gap-4 py-3 text-left"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.08 * i, duration: 0.6, ease: EASE }}
                >
                  <span className="text-[10px] tracking-[0.3em] text-mist">
                    0{i + 1}
                  </span>
                  <span className="font-serif text-4xl font-light text-paper">
                    {l.label}
                  </span>
                </motion.button>
              ))}
            </nav>
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.3em] text-mist">
                studio@christophmalik.film
              </span>
              <Link
                to="/film/the-weight-of-silence"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-paper"
              >
                Latest Film <FiArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
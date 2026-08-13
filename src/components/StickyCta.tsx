import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "../lib/motion";
import { scrollTo } from "../lib/lenis";

export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById("hero");
      const contact = document.getElementById("contact");
      if (!hero || !contact) return;
      const pastHero = window.scrollY > hero.offsetHeight * 0.7;
      const inContact = window.scrollY > contact.offsetTop - window.innerHeight;
      setShow(pastHero && !inContact);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.button
      onClick={() => scrollTo("#contact")}
      className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 md:hidden"
      animate={{ y: show ? 0 : 120, opacity: show ? 1 : 0 }}
      transition={{ duration: 0.6, ease: EASE }}
      aria-label="Start a project"
    >
      <span className="whitespace-nowrap rounded-full bg-paper px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.3em] text-ink shadow-2xl shadow-black/60">
        Start a Project
      </span>
    </motion.button>
  );
}
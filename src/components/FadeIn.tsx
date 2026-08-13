import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../lib/motion";

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export default function FadeIn({ children, className, delay = 0, y = 40 }: FadeInProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ ...fadeUp, delay }}
    >
      {children}
    </motion.div>
  );
}
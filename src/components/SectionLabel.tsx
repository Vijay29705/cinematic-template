import type { ReactNode } from "react";

interface SectionLabelProps {
  children: ReactNode;
  className?: string;
}

export default function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="h-px w-10 bg-paper/30" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.4em] text-mist">
        {children}
      </span>
    </div>
  );
}
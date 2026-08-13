interface MarqueeProps {
  items: string[];
  speed?: number;
}

const styles = [
  "text-lg font-black uppercase tracking-[0.3em]",
  "font-serif text-2xl font-light italic lowercase",
  "text-base font-light uppercase tracking-[0.55em]",
  "text-xl font-bold uppercase tracking-[0.15em]",
  "text-sm font-medium uppercase tracking-[0.4em]",
];

export default function Marquee({ items, speed = 42 }: MarqueeProps) {
  const row = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden py-2"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <div
        className="flex w-max items-center gap-20 pr-20"
        style={{ animation: `marquee ${speed}s linear infinite` }}
      >
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className={`whitespace-nowrap text-mist transition-colors duration-500 hover:text-paper ${styles[i % styles.length]}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
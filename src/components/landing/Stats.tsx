import { useEffect, useRef, useState } from "react";

import { Reveal } from "./Reveal";

// Placeholder figures: replace with the company's real numbers.
const STATS = [
  { value: 15, prefix: "+", suffix: "", label: "سنة خبرة في السوق العقاري" },
  { value: 1200, prefix: "+", suffix: "", label: "صفقة ناجحة" },
  { value: 98, prefix: "", suffix: "%", label: "نسبة رضا العملاء" },
  { value: 40, prefix: "+", suffix: "", label: "شريك تطوير عقاري" },
];

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const duration = 1600;
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          setShown(Math.round(value * (1 - Math.pow(1 - t, 3))));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{shown.toLocaleString("en-US")}</span>;
}

export function Stats() {
  return (
    <section id="stats" aria-label="أرقام V.I.P" className="relative z-10 -mt-24 px-5 lg:px-8">
      <Reveal className="mx-auto max-w-7xl">
        <dl className="grid grid-cols-2 overflow-hidden rounded-xl border border-primary/25 bg-card/80 shadow-deep backdrop-blur-xl lg:grid-cols-4">
          {STATS.map((stat, index) => (
            <div
              key={stat.label}
              className={
                "flex flex-col-reverse items-center gap-2 px-4 py-8 text-center sm:py-10 " +
                (index % 2 === 1 ? "border-s border-border " : "") +
                (index > 1 ? "border-t border-border lg:border-t-0 " : "") +
                (index === 2 ? "lg:border-s" : "")
              }
            >
              <dt className="text-sm text-muted-foreground sm:text-base">{stat.label}</dt>
              <dd
                dir="ltr"
                className="font-display text-4xl font-extrabold text-gold-gradient sm:text-5xl"
              >
                {stat.prefix}
                <CountUp value={stat.value} />
                {stat.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}

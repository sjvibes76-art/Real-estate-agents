import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export function AnimatedCounter({ target, prefix = '', suffix = '', decimals }: AnimatedCounterProps) {
  const isDecimal = decimals !== undefined ? decimals > 0 : !Number.isInteger(target);
  const [displayValue, setDisplayValue] = useState(target);
  const hasAnimated = useRef(false);
  const elRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || hasAnimated.current) return;

    const node = elRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const duration = 900;

          const tick = (now: number) => {
            const elapsed = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            setDisplayValue(target * eased);
            if (elapsed < 1) {
              requestAnimationFrame(tick);
            } else {
              setDisplayValue(target);
            }
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  const formatted = isDecimal
    ? displayValue.toFixed(decimals ?? 1)
    : Math.round(displayValue).toLocaleString('en-US');

  return (
    <span ref={elRef} className="tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

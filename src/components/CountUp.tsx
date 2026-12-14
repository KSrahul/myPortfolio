"use client";
import { useCallback, useState } from "react";
import styles from "@components/portfolio.module.css";
// A number like "97+" that counts up from 0 the first time it scrolls into
// view, then stays put. Search engines, and visitors who turned motion off,
// just see the final number.
export default function CountUp({ value }: { value: string }) {
  const target = parseInt(value);
  const ending = value.replace(/^\d+/, "");
  const [count, setCount] = useState<number | null>(null);
  // Starts at 0 once the page loads, and counts up when the number is mostly
  // on the screen. Easing makes it slow down as it gets close.
  const watch = useCallback((element: HTMLElement | null) => {
    if (!element || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCount(0);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        setCount(Math.round(target * (1 - (1 - progress) ** 3)));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [target]);
  return (
    // The final number sits hidden underneath and keeps the space, so the
    // label beside it doesn't shift while the count grows.
    <strong ref={watch} className={styles.countUp}>
      <span className={styles.countSpace} aria-hidden>{value}</span>
      <span>{count ?? target}{ending}</span>
    </strong>
  );
}
// How long the count takes, in milliseconds.
const duration = 1000;

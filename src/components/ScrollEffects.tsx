"use client";

import { useEffect } from "react";

/** Fades in `.reveal` blocks and counts up the stats when they scroll into view. */
export function ScrollEffects() {
  useEffect(() => {
    const timers: number[] = [];

    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

    const count = (el: HTMLElement) => {
      const target = Number(el.dataset.target);
      const step = Math.ceil(target / 60);
      let value = 0;
      const timer = window.setInterval(() => {
        value = Math.min(value + step, target);
        el.textContent = `${value}+`;
        if (value >= target) window.clearInterval(timer);
      }, 25);
      timers.push(timer);
    };

    const stats = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.querySelectorAll<HTMLElement>(".stat-num[data-target]").forEach(count);
        }),
      { threshold: 0.3 },
    );
    const grid = document.querySelector(".stats-grid");
    if (grid) stats.observe(grid);

    return () => {
      reveal.disconnect();
      stats.disconnect();
      timers.forEach(window.clearInterval);
    };
  }, []);

  return null;
}

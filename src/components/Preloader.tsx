"use client";

import { useEffect, useState } from "react";

const BLOCKED_KEYS = new Set([
  "ArrowDown",
  "ArrowUp",
  "PageDown",
  "PageUp",
  "Home",
  "End",
  " ",
  "Spacebar",
]);

export function Preloader() {
  const [percent, setPercent] = useState(0);
  const [fading, setFading] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });

    function preventWheelOrTouch(e: Event) {
      e.preventDefault();
    }

    function preventScrollKeys(e: KeyboardEvent) {
      if (BLOCKED_KEYS.has(e.key)) {
        e.preventDefault();
      }
    }

    window.addEventListener("wheel", preventWheelOrTouch, { passive: false });
    window.addEventListener("touchmove", preventWheelOrTouch, { passive: false });
    window.addEventListener("keydown", preventScrollKeys);

    let rafId = 0;
    let holdTimer: ReturnType<typeof setTimeout> | undefined;
    let removeTimer: ReturnType<typeof setTimeout> | undefined;
    const duration = 1000;
    const start = performance.now();

    function cleanupListeners() {
      window.removeEventListener("wheel", preventWheelOrTouch);
      window.removeEventListener("touchmove", preventWheelOrTouch);
      window.removeEventListener("keydown", preventScrollKeys);
    }

    function tick(now: number) {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setPercent(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPercent(100);
        holdTimer = setTimeout(() => {
          window.scrollTo({
            top: 0,
            left: 0,
            behavior: "instant" as ScrollBehavior,
          });
          cleanupListeners();
          setFading(true);
          removeTimer = setTimeout(() => {
            document.documentElement.setAttribute("data-preloader-done", "true");
            setRemoved(true);
          }, 250);
        }, 120);
      }
    }

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      if (holdTimer) clearTimeout(holdTimer);
      if (removeTimer) clearTimeout(removeTimer);
      cleanupListeners();
    };
  }, []);

  if (removed) {
    return null;
  }

  return (
    <div
      id="site-preloader"
      aria-hidden="true"
      className={`fixed inset-0 z-[99999] flex h-dvh w-screen flex-col items-center justify-center overflow-hidden bg-white px-4 text-center transition-opacity duration-200 dark:bg-black ${
        fading ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="loader" />

      <p className="mt-4 font-mono text-lg font-semibold tabular-nums tracking-widest text-[#0F172A] dark:text-white sm:text-2xl">
        {percent}%
      </p>

      <div className="mt-3 h-[2px] w-48 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800 sm:w-64">
        <div
          style={{ width: `${percent}%` }}
          className="h-full bg-[#0F172A] transition-[width] duration-75 ease-out dark:bg-white"
        />
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STATUS_MESSAGES = [
  "INITIALIZING SYSTEM...",
  "LOADING PYTHON BACKEND & AI MODULES...",
  "READY // NIKHIL VERMA",
];

const SESSION_KEY = "nikhil_preloader_seen";

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        return;
      }
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // If sessionStorage is unavailable, still run once on mount
    }

    setVisible(true);

    const t1 = setTimeout(() => setStepIdx(1), 500);
    const t2 = setTimeout(() => setStepIdx(2), 1150);
    const p1 = setTimeout(() => setProgress(45), 120);
    const p2 = setTimeout(() => setProgress(82), 650);
    const p3 = setTimeout(() => setProgress(100), 1250);
    const done = setTimeout(() => setVisible(false), 1800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(p1);
      clearTimeout(p2);
      clearTimeout(p3);
      clearTimeout(done);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black px-6"
        >
          {/* Top-Left Corner Neon-Green Lines */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="absolute left-6 top-6 h-[2px] w-24 origin-left bg-[#00FF66] shadow-[0_0_12px_#00FF66] sm:left-10 sm:top-10 sm:w-40"
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="absolute left-6 top-6 h-24 w-[2px] origin-top bg-[#00FF66] shadow-[0_0_12px_#00FF66] sm:left-10 sm:top-10 sm:h-40"
          />

          {/* Bottom-Right Corner Neon-Green Lines */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="absolute bottom-6 right-6 h-[2px] w-24 origin-right bg-[#00FF66] shadow-[0_0_12px_#00FF66] sm:bottom-10 sm:right-10 sm:w-40"
          />
          <motion.div
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="absolute bottom-6 right-6 h-24 w-[2px] origin-bottom bg-[#00FF66] shadow-[0_0_12px_#00FF66] sm:bottom-10 sm:right-10 sm:h-40"
          />

          {/* Centerpiece: Cursive Neon-Green Name + Monospace Status */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex w-full max-w-md flex-col items-center text-center"
          >
            <div className="cyber-cursive-glow">
              <span className="cyber-shimmer font-cursive text-5xl leading-tight sm:text-7xl">
                Nikhil Verma
              </span>
            </div>

            <p className="mt-4 min-h-[1.25rem] font-mono text-[11px] tracking-[0.18em] text-[#00FF66]/90 sm:text-xs">
              {STATUS_MESSAGES[stepIdx]}
            </p>

            {/* Thin Neon-Green Progress Bar */}
            <div className="mt-4 h-[2px] w-56 overflow-hidden rounded-full bg-neutral-900 sm:w-72">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-[#00FF66] shadow-[0_0_10px_#00FF66] transition-all duration-500 ease-out"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

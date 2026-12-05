"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  hoverLift?: number;
  onClick?: () => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLElement>) => void;
  tabIndex?: number;
  role?: string;
  "aria-label"?: string;
}

export function SpotlightCard({
  children,
  className = "",
  delay = 0,
  hoverLift = -3,
  onClick,
  onKeyDown,
  tabIndex,
  role,
  "aria-label": ariaLabel,
}: SpotlightCardProps) {
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
      whileHover={{ y: hoverLift }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      onKeyDown={onKeyDown}
      tabIndex={tabIndex}
      role={role}
      aria-label={ariaLabel}
      className={`relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm transition-colors hover:border-[#CBD5E1] dark:border-neutral-800 dark:bg-[#0A0A0A] dark:hover:border-neutral-700 ${className}`}
    >
      {/* Subtle dark-mode cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 dark:block"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(320px circle at ${pos.x}px ${pos.y}px, rgba(59, 130, 246, 0.12), transparent 65%)`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </motion.article>
  );
}

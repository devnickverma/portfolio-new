"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Images, X, ZoomIn } from "lucide-react";
import type { ProjectScreenshot } from "@/data/projects";

interface ProjectGalleryProps {
  screenshots?: ProjectScreenshot[];
  projectTitle: string;
}

export function ProjectGallery({
  screenshots,
  projectTitle,
}: ProjectGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const items = screenshots ?? [];
  const isOpen = openIndex !== null && items.length > 0;
  const activeItem = isOpen ? items[openIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenIndex(null);
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        setOpenIndex((prev) =>
          prev === null ? 0 : (prev - 1 + items.length) % items.length
        );
      } else if (e.key === "ArrowRight" && items.length > 1) {
        setOpenIndex((prev) =>
          prev === null ? 0 : (prev + 1) % items.length
        );
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, items.length]);

  if (items.length === 0) {
    return null;
  }

  function step(delta: number) {
    setOpenIndex((prev) =>
      prev === null ? 0 : (prev + delta + items.length) % items.length
    );
  }

  return (
    <>
      <section className="min-w-0 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-[#0A0A0A] sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Images className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]" />
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
              Screenshots &amp; Visuals
            </h2>
          </div>
          <span className="font-mono text-xs text-[#64748B] dark:text-neutral-400">
            {items.length} {items.length === 1 ? "image" : "images"}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((shot, idx) => (
            <button
              key={shot.src}
              type="button"
              onClick={() => setOpenIndex(idx)}
              aria-label={`Open ${shot.title} in lightbox`}
              className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-left transition-all hover:-translate-y-0.5 hover:border-[#2563EB] hover:shadow-md dark:border-neutral-800 dark:bg-[#111111] dark:hover:border-neutral-600"
            >
              <div className="relative flex h-64 w-full items-center justify-center rounded-t-xl bg-slate-100/80 p-2.5 dark:bg-black sm:h-60 sm:p-3">
                <img
                  src={shot.src}
                  alt={shot.title}
                  className="h-auto w-auto max-h-full max-w-full rounded-md object-contain shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/80 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="w-full border-t border-[#E2E8F0]/70 px-3.5 py-2.5 dark:border-neutral-800">
                <p className="truncate text-xs font-semibold text-[#0F172A] dark:text-white">
                  {shot.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Interactive Lightbox Slideshow Modal */}
      <AnimatePresence>
        {isOpen && activeItem && openIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} — ${activeItem.title}`}
            className="fixed inset-0 z-[100] flex flex-col bg-black/92 backdrop-blur-sm"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-black/90 px-4 py-3 text-white sm:px-5">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2.5">
                  <span className="shrink-0 rounded-md bg-white/10 px-2 py-0.5 font-mono text-xs text-slate-200">
                    {openIndex + 1} / {items.length}
                  </span>
                  <h3 className="truncate text-sm font-semibold">
                    {activeItem.title}
                  </h3>
                </div>
                {activeItem.caption && (
                  <p className="mt-0.5 truncate text-xs text-slate-300">
                    {activeItem.caption}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setOpenIndex(null)}
                aria-label="Close slideshow"
                title="Close (Esc)"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Stage */}
            <div
              onClick={() => setOpenIndex(null)}
              className="relative flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-6"
            >
              {items.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label="Previous screenshot"
                  className="fixed left-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0F172A]/85 text-white transition-colors hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:inline-flex"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <motion.div
                key={activeItem.src}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.16 }}
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-center"
              >
                <img
                  src={activeItem.src}
                  alt={activeItem.title}
                  className="max-h-[72dvh] max-w-[92vw] rounded-xl bg-white object-contain shadow-2xl"
                />
              </motion.div>

              {items.length > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label="Next screenshot"
                  className="fixed right-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0F172A]/85 text-white transition-colors hover:border-[#3B82F6] hover:bg-[#3B82F6] sm:inline-flex"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Mobile Touch-Friendly Bottom Navigation Bar */}
            {items.length > 1 && (
              <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#0F172A]/90 px-4 py-3 text-white sm:hidden">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous screenshot"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-sm font-semibold text-white active:bg-white/20"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <span className="shrink-0 font-mono text-xs text-slate-300">
                  {openIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next screenshot"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-sm font-semibold text-white active:bg-white/20"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

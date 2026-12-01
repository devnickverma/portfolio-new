"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface LightboxItem {
  src: string;
  title: string;
  caption: string;
}

interface CredentialModalProps {
  items: LightboxItem[];
  initialIndex: number;
  isOpen: boolean;
  onClose: () => void;
}

export function CredentialModal({
  items,
  initialIndex,
  isOpen,
  onClose,
}: CredentialModalProps) {
  const [index, setIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIndex(initialIndex);
      setZoomed(false);
    }
  }, [isOpen, initialIndex]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && items.length > 1) {
        setIndex((i) => (i - 1 + items.length) % items.length);
        setZoomed(false);
      } else if (e.key === "ArrowRight" && items.length > 1) {
        setIndex((i) => (i + 1) % items.length);
        setZoomed(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, items.length, onClose]);

  const activeItem = items[index];

  return (
    <AnimatePresence>
      {isOpen && activeItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-[100] flex flex-col bg-black/92 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-black/90 px-4 py-3 text-white sm:px-5">
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-sm font-semibold">{activeItem.title}</h3>
              <p className="truncate text-xs text-slate-300">{activeItem.caption}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              title="Close (Esc)"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            onClick={onClose}
            className="relative flex flex-1 items-center justify-center overflow-auto p-3 sm:p-6"
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex((i) => (i - 1 + items.length) % items.length);
                  setZoomed(false);
                }}
                aria-label="Previous image"
                className="fixed left-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0F172A]/85 text-white transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] sm:inline-flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.div
              key={activeItem.src}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => {
                e.stopPropagation();
                setZoomed((z) => !z);
              }}
              className="flex items-center justify-center"
            >
              <img
                src={activeItem.src}
                alt={activeItem.caption}
                style={{ transform: zoomed ? "scale(1.35)" : "scale(1)" }}
                className={`max-h-[80dvh] max-w-[94vw] rounded-lg bg-white object-contain shadow-2xl transition-transform duration-200 ${
                  zoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                }`}
              />
            </motion.div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex((i) => (i + 1) % items.length);
                  setZoomed(false);
                }}
                aria-label="Next image"
                className="fixed right-4 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0F172A]/85 text-white transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] sm:inline-flex"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {items.length > 1 && (
            <div className="flex items-center justify-between gap-3 border-t border-white/10 bg-[#0F172A]/90 px-4 py-3 text-white sm:hidden">
              <button
                type="button"
                onClick={() => {
                  setIndex((i) => (i - 1 + items.length) % items.length);
                  setZoomed(false);
                }}
                aria-label="Previous image"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-sm font-semibold text-white active:bg-white/20"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>
              <span className="shrink-0 font-mono text-xs text-slate-300">
                {index + 1} / {items.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setIndex((i) => (i + 1) % items.length);
                  setZoomed(false);
                }}
                aria-label="Next image"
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
  );
}

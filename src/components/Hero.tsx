"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy, Mail, MapPin } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function Hero() {
  const [copied, setCopied] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 35 });

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y });
  }

  return (
    <section id="about" className="scroll-mt-20 pt-10 pb-8 sm:pt-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          onMouseMove={handleMouseMove}
          className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm sm:p-10"
        >
          {/* Subtle animated radial dot-grid + interactive cursor spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "radial-gradient(#CBD5E1 1px, transparent 1px)",
              backgroundSize: "22px 22px",
              maskImage:
                "radial-gradient(ellipse 75% 70% at 70% 30%, #000 35%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 75% 70% at 70% 30%, #000 35%, transparent 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(480px circle at ${spot.x}% ${spot.y}%, rgba(37, 99, 235, 0.08), transparent 65%)`,
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative z-10"
          >
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#475569]">
              <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>{PORTFOLIO_PROFILE.location}</span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.05 }}
              className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-5xl"
            >
              {PORTFOLIO_PROFILE.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="mt-2.5 text-lg font-semibold text-[#2563EB] sm:text-xl"
            >
              {PORTFOLIO_PROFILE.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 }}
              className="mt-4 max-w-3xl text-base leading-relaxed text-[#475569]"
            >
              {PORTFOLIO_PROFILE.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
              >
                <span>Contact Me</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.25 }}
              className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E2E8F0] pt-5 text-sm text-[#475569]"
            >
              <div className="inline-flex items-center gap-2">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#2563EB]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{PORTFOLIO_PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide transition-colors ${
                    copied
                      ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                      : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#2563EB] hover:text-[#2563EB]"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <span className="hidden text-[#CBD5E1] sm:inline">&middot;</span>
              <a
                href={PORTFOLIO_PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium transition-colors hover:text-[#2563EB]"
              >
                linkedin.com/in/devnickverma
              </a>
              <span className="hidden text-[#CBD5E1] sm:inline">&middot;</span>
              <a
                href={PORTFOLIO_PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium transition-colors hover:text-[#2563EB]"
              >
                github.com/devnickverma
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export default function HireMePage() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] transition-colors dark:bg-black dark:text-white">
      <Navbar />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-[#0A0A0A] sm:p-10"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold text-[#1D4ED8] dark:border-[#1E3A8A] dark:bg-[#1E3A8A]/30 dark:text-[#93C5FD]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              Open to Software Engineering, Python Backend &amp; Full-Stack Roles
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-4xl">
            Let&apos;s Work Together
          </h1>

          <p className="mt-3 text-justify text-base leading-relaxed text-[#475569] dark:text-neutral-300 sm:text-left">
            I build reliable Python backend APIs (FastAPI, Flask), full-stack Next.js and React applications, normalized PostgreSQL/Supabase data models, and applied AI workflows. Available for full-time software engineering opportunities and technical collaborations.
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-[#64748B] dark:text-neutral-400">
            <MapPin className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
            <span>{PORTFOLIO_PROFILE.location}</span>
          </div>

          {/* Clean, Untruncated Direct Contact Rows */}
          <div className="mt-8 space-y-3.5 border-t border-[#E2E8F0] pt-7 dark:border-neutral-800">
            {/* Email Row */}
            <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-neutral-800 dark:bg-[#111111] sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#2563EB] dark:border-neutral-800 dark:bg-black dark:text-[#60A5FA]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-neutral-400">
                    Email
                  </span>
                  <a
                    href={PORTFOLIO_PROFILE.gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="break-all text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#2563EB] dark:text-white dark:hover:text-[#60A5FA] sm:text-base"
                  >
                    {PORTFOLIO_PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    copied
                      ? "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                      : "border-[#CBD5E1] bg-white text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-neutral-700 dark:bg-black dark:text-neutral-200 dark:hover:border-neutral-500 dark:hover:text-white"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <a
                  href={PORTFOLIO_PROFILE.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
                >
                  <span>Send Email via Gmail</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* LinkedIn Row */}
            <a
              href={PORTFOLIO_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-start justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:border-[#2563EB]/60 dark:border-neutral-800 dark:bg-[#111111] dark:hover:border-neutral-600 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#2563EB] dark:border-neutral-800 dark:bg-black dark:text-[#60A5FA]">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-neutral-400">
                    LinkedIn
                  </span>
                  <span className="break-all text-sm font-semibold text-[#0F172A] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA] sm:text-base">
                    linkedin.com/in/devnickverma
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 self-end text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] sm:self-center">
                <span>Open Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>

            {/* GitHub Row */}
            <a
              href={PORTFOLIO_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col items-start justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 transition-colors hover:border-[#2563EB]/60 dark:border-neutral-800 dark:bg-[#111111] dark:hover:border-neutral-600 sm:flex-row sm:items-center"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#2563EB] dark:border-neutral-800 dark:bg-black dark:text-[#60A5FA]">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-neutral-400">
                    GitHub
                  </span>
                  <span className="break-all text-sm font-semibold text-[#0F172A] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA] sm:text-base">
                    github.com/devnickverma
                  </span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 self-end text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] sm:self-center">
                <span>View Repositories</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>
        </motion.section>
      </main>
    </div>
  );
}

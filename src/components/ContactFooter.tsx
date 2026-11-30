"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function ContactFooter() {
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
    <>
      <section id="contact" className="scroll-mt-20 pt-9 pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm lg:grid-cols-12 sm:p-9"
          >
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
                Let&apos;s Connect
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                Open to full-time software engineering, Python backend, and full-stack roles. Recruiters and engineering teams are welcome to reach out directly.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:col-span-7">
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  Email
                </span>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 truncate text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#2563EB]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span className="truncate">{PORTFOLIO_PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className={`inline-flex shrink-0 items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide transition-colors ${
                      copied
                        ? "border-emerald-300 bg-emerald-50 text-emerald-700"
                        : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#2563EB]"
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
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  LinkedIn
                </span>
                <a
                  href={PORTFOLIO_PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 flex items-center gap-1.5 truncate text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#2563EB]"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span className="truncate">linkedin.com/in/devnickverma</span>
                </a>
              </div>

              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                  GitHub
                </span>
                <a
                  href={PORTFOLIO_PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 flex items-center gap-1.5 truncate text-sm font-semibold text-[#0F172A] transition-colors hover:text-[#2563EB]"
                >
                  <Github className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span className="truncate">github.com/devnickverma</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-[#E2E8F0] bg-white py-5">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-[#64748B] sm:px-6">
          &copy; 2026 Nikhil Verma
        </div>
      </footer>
    </>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy, Mail, MapPin, Terminal } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";

type TerminalTab = "whoami" | "stack" | "status";

export function Hero() {
  const { theme, mounted } = useTheme();
  const [copied, setCopied] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 35 });
  const [termTab, setTermTab] = useState<TerminalTab>("whoami");

  const isDark = mounted && theme === "dark";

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
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          onMouseMove={handleMouseMove}
          className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition-colors dark:border-neutral-800 dark:bg-[#0A0A0A] sm:p-10"
        >
          {/* Subtle animated radial dot-grid + interactive cursor spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-35"
            style={{
              backgroundImage: isDark
                ? "radial-gradient(#262626 1px, transparent 1px)"
                : "radial-gradient(#CBD5E1 1px, transparent 1px)",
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
              background: isDark
                ? `radial-gradient(480px circle at ${spot.x}% ${spot.y}%, rgba(59, 130, 246, 0.14), transparent 65%)`
                : `radial-gradient(480px circle at ${spot.x}% ${spot.y}%, rgba(37, 99, 235, 0.08), transparent 65%)`,
            }}
          />

          <div className="relative z-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left: Main Editorial Bio */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="lg:col-span-7"
            >
              <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#475569] dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300">
                <MapPin className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                <span>{PORTFOLIO_PROFILE.location}</span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-5xl">
                {PORTFOLIO_PROFILE.name}
              </h1>

              <p className="mt-2.5 text-lg font-semibold text-[#2563EB] dark:text-[#60A5FA] sm:text-xl">
                {PORTFOLIO_PROFILE.headline}
              </p>

              <p className="mt-4 max-w-2xl text-justify text-base leading-relaxed text-[#475569] dark:text-neutral-300 sm:text-left">
                {PORTFOLIO_PROFILE.bio}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
                >
                  <span>View Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/hire-me"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#F8FAFC] dark:border-neutral-700 dark:bg-[#111111] dark:text-white dark:hover:border-neutral-500 dark:hover:bg-[#171717]"
                >
                  <span>Hire Me</span>
                </Link>
              </div>
            </motion.div>

            {/* Right: Compact Interactive Developer Terminal Card */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] dark:border-neutral-800 dark:bg-black">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-white px-3.5 py-2.5 dark:border-neutral-800 dark:bg-[#111111]">
                  <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[#475569] dark:text-neutral-300">
                    <Terminal className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#00FF66]" />
                    <span>devnick.sh</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {(["whoami", "stack", "status"] as TerminalTab[]).map(
                      (tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setTermTab(tab)}
                          className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                            termTab === tab
                              ? "bg-[#2563EB] text-white dark:bg-neutral-800 dark:text-[#00FF66]"
                              : "text-[#64748B] hover:text-[#0F172A] dark:text-neutral-400 dark:hover:text-white"
                          }`}
                        >
                          {tab}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div className="space-y-2 p-4 font-mono text-xs leading-relaxed text-[#334155] dark:text-neutral-200">
                  {termTab === "whoami" && (
                    <>
                      <p className="text-[#64748B] dark:text-neutral-400">
                        $ whoami
                      </p>
                      <p>Nikhil Verma — CS Engineer</p>
                      <p>
                        Focus:{" "}
                        <span className="text-[#2563EB] dark:text-[#60A5FA]">
                          Python Backend, Full-Stack &amp; Applied AI
                        </span>
                      </p>
                      <p>Location: Indore, India</p>
                    </>
                  )}

                  {termTab === "stack" && (
                    <>
                      <p className="text-[#64748B] dark:text-neutral-400">
                        $ cat stack.json
                      </p>
                      <p>backend: [&quot;Python&quot;, &quot;FastAPI&quot;, &quot;Flask&quot;, &quot;PostgreSQL&quot;]</p>
                      <p>frontend: [&quot;Next.js&quot;, &quot;React&quot;, &quot;TypeScript&quot;]</p>
                      <p>ai_media: [&quot;Gemini&quot;, &quot;Deepgram&quot;, &quot;FFmpeg&quot;]</p>
                    </>
                  )}

                  {termTab === "status" && (
                    <>
                      <p className="text-[#64748B] dark:text-neutral-400">
                        $ ./check-availability
                      </p>
                      <p className="flex items-center gap-2">
                        <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                        <span>Open to SDE / Backend Roles</span>
                      </p>
                      <p>Degree: B.Tech. CSE (2022–2026)</p>
                      <p>Response time: &lt; 24h via Gmail</p>
                    </>
                  )}

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3 dark:border-neutral-800">
                    <a
                      href={PORTFOLIO_PROFILE.gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      <span>Message on Gmail</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                        copied
                          ? "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "border-[#CBD5E1] bg-white text-[#475569] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-neutral-700 dark:bg-[#111111] dark:text-neutral-300 dark:hover:border-neutral-500 dark:hover:text-white"
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3" />
                          <span>Copied Email</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quick Contact Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.2 }}
            className="relative z-10 mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E2E8F0] pt-5 text-sm text-[#475569] dark:border-neutral-800 dark:text-neutral-400"
          >
            <a
              href={PORTFOLIO_PROFILE.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 break-all font-medium transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
            >
              <Mail className="h-4 w-4 shrink-0" />
              <span>{PORTFOLIO_PROFILE.email}</span>
            </a>
            <span className="hidden text-[#CBD5E1] dark:text-neutral-700 sm:inline">
              &middot;
            </span>
            <a
              href={PORTFOLIO_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
            >
              linkedin.com/in/devnickverma
            </a>
            <span className="hidden text-[#CBD5E1] dark:text-neutral-700 sm:inline">
              &middot;
            </span>
            <a
              href={PORTFOLIO_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
            >
              github.com/devnickverma
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

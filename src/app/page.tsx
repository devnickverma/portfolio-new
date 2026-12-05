"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award, Briefcase, Code2, GraduationCap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";

const METRIC_TILES = [
  {
    value: "2",
    label: "Internships",
    sub: "Backend & Web Dev",
    href: "/experience",
    icon: Briefcase,
  },
  {
    value: "4",
    label: "Full-Stack & AI Projects",
    sub: "SaaS, Biometrics & ML",
    href: "/projects",
    icon: Code2,
  },
  {
    value: "9",
    label: "Verified Honors & Certs",
    sub: "Awards & NVIDIA DLI",
    href: "/credentials",
    icon: Award,
  },
  {
    value: "7.08",
    label: "B.Tech. CSE CGPA",
    sub: "PIEMR · 2022–2026",
    href: "/experience",
    icon: GraduationCap,
  },
];

export default function HomePage() {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] transition-colors dark:bg-black dark:text-white">
      <Navbar />
      <main className="pb-12">
        <Hero />

        {/* Compact Key Highlights Metrics Strip */}
        <section aria-label="Key highlights" className="pb-4">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {METRIC_TILES.map((tile, idx) => {
                const Icon = tile.icon;
                return (
                  <motion.div
                    key={tile.label}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.06,
                      ease: "easeOut",
                    }}
                    whileHover={{ y: -3 }}
                  >
                    <Link
                      href={tile.href}
                      className="group flex h-full items-center gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm transition-colors hover:border-[#2563EB]/60 hover:shadow-md dark:border-neutral-800 dark:bg-[#0A0A0A] dark:hover:border-neutral-600"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[#2563EB] transition-colors group-hover:border-[#BFDBFE] group-hover:bg-[#EFF6FF] dark:border-neutral-800 dark:bg-[#111111] dark:text-[#60A5FA]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-mono text-lg font-bold text-[#0F172A] dark:text-white">
                            {tile.value}
                          </span>
                          <span className="truncate text-xs font-semibold text-[#0F172A] group-hover:text-[#2563EB] dark:text-neutral-200 dark:group-hover:text-[#60A5FA]">
                            {tile.label}
                          </span>
                        </div>
                        <p className="truncate text-[11px] text-[#64748B] dark:text-neutral-400">
                          {tile.sub}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <Skills />
        <Experience />

        {/* Compact Selected Work & Credentials Preview Strip */}
        <section aria-label="Explore projects and credentials" className="pt-4">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                whileHover={{ y: -3 }}
              >
                <Link
                  href="/projects"
                  className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-colors hover:border-[#2563EB]/60 hover:shadow-md dark:border-neutral-800 dark:bg-[#0A0A0A] dark:hover:border-neutral-600"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                      Selected Work
                    </span>
                    <h2 className="mt-1 text-lg font-bold text-[#0F172A] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA]">
                      Explore Engineering Projects
                    </h2>
                    <p className="mt-1 text-sm text-[#475569] dark:text-neutral-400">
                      NarrateIt, NagarMitram, BioAttend &amp; ML Regression Pipelines
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-[#2563EB] transition-transform duration-200 group-hover:translate-x-1 dark:text-[#60A5FA]" />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
                whileHover={{ y: -3 }}
              >
                <Link
                  href="/credentials"
                  className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-colors hover:border-[#2563EB]/60 hover:shadow-md dark:border-neutral-800 dark:bg-[#0A0A0A] dark:hover:border-neutral-600"
                >
                  <div className="min-w-0">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                      Verified Credentials
                    </span>
                    <h2 className="mt-1 text-lg font-bold text-[#0F172A] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA]">
                      Honors &amp; Certifications
                    </h2>
                    <p className="mt-1 text-sm text-[#475569] dark:text-neutral-400">
                      AURIA 2025 Best Project, TechNova Finalist, NVIDIA DLI &amp; More
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-[#2563EB] transition-transform duration-200 group-hover:translate-x-1 dark:text-[#60A5FA]" />
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION, EXPERIENCES } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

interface ExperienceProps {
  showHeader?: boolean;
}

export function Experience({ showHeader = true }: ExperienceProps) {
  return (
    <section id="experience" className="scroll-mt-20 py-9">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mb-7"
          >
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
              Experience &amp; Education
            </h2>
            <p className="mt-1 text-sm text-[#475569] dark:text-neutral-400">
              Career progression across backend engineering and full-stack web development.
            </p>
          </motion.div>
        )}

        {/* Single-column vertical transition timeline */}
        <div className="flex flex-col">
          {EXPERIENCES.map((exp, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === EXPERIENCES.length - 1;

            return (
              <div
                key={exp.company}
                className={`flex items-stretch gap-3 sm:gap-5 ${
                  isLast ? "" : "pb-6"
                }`}
              >
                {/* Left Rail: compact on mobile, exact horizontal centering */}
                <div
                  aria-hidden="true"
                  className="relative flex w-5 shrink-0 flex-col items-center self-stretch sm:w-7"
                >
                  <div
                    className={`h-6 w-[2px] shrink-0 sm:h-7 ${
                      isFirst
                        ? "bg-transparent"
                        : "bg-[#93C5FD] dark:bg-[#1D4ED8]"
                    }`}
                  />

                  <span
                    className={`relative z-10 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 bg-[#F8FAFC] dark:bg-black sm:h-6 sm:w-6 ${
                      isFirst
                        ? "border-[#2563EB] shadow-[0_0_0_4px_rgba(37,99,235,0.12)] dark:border-[#60A5FA] dark:shadow-[0_0_0_4px_rgba(96,165,250,0.16)]"
                        : "border-[#94A3B8] dark:border-neutral-600"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full sm:h-2.5 sm:w-2.5 ${
                        isFirst
                          ? "bg-[#2563EB] dark:bg-[#60A5FA]"
                          : "bg-[#64748B] dark:bg-neutral-400"
                      }`}
                    />
                  </span>

                  {!isLast && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className="-mb-6 w-[2px] flex-1 bg-gradient-to-b from-[#2563EB] to-[#93C5FD] dark:from-[#3B82F6] dark:to-[#1D4ED8]"
                    />
                  )}
                </div>

                {/* Timeline Card */}
                <SpotlightCard
                  delay={idx * 0.06}
                  hoverLift={-2}
                  className="min-w-0 flex-1 p-5 sm:p-6"
                >
                  <div className="mb-4 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="text-base font-bold text-[#0F172A] dark:text-white sm:text-lg">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                        {exp.company}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#64748B] dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-400">
                      {exp.period} &middot; {exp.location}
                    </span>
                  </div>

                  <ul className="list-disc space-y-2.5 pl-4 text-justify text-sm leading-relaxed text-[#475569] dark:text-neutral-300 sm:text-left">
                    {exp.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </SpotlightCard>
              </div>
            );
          })}
        </div>

        {/* Compact Education Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
          className="mt-7 flex flex-col items-start gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-[#0A0A0A] sm:flex-row sm:items-center sm:justify-between sm:px-6"
        >
          <div className="flex min-w-0 items-start gap-3.5">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#EFF6FF] text-[#2563EB] dark:border-[#1E3A8A] dark:bg-[#1E3A8A]/30 dark:text-[#60A5FA]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-bold text-[#0F172A] dark:text-white">
                {EDUCATION.institution}
              </h3>
              <p className="text-sm text-[#475569] dark:text-neutral-300">
                {EDUCATION.degree}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            <span className="font-medium text-[#64748B] dark:text-neutral-400">
              {EDUCATION.location} &middot; {EDUCATION.period}
            </span>
            <span className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 font-mono text-xs font-semibold text-[#2563EB] dark:border-[#1E3A8A] dark:bg-[#1E3A8A]/30 dark:text-[#93C5FD]">
              CGPA: {EDUCATION.cgpa}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION, EXPERIENCES } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-20 py-9">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.35 }}
          className="mb-7"
        >
          <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            Experience &amp; Education
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Career progression across backend engineering and full-stack web development.
          </p>
        </motion.div>

        {/* Single-column vertical transition timeline */}
        <div className="relative pl-8 sm:pl-10">
          {/* Vertical connecting line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            aria-hidden="true"
            className="absolute bottom-6 left-[11px] top-3 w-0.5 origin-top bg-gradient-to-b from-[#2563EB] via-[#93C5FD] to-[#E2E8F0] sm:left-[15px]"
          />

          <div className="flex flex-col gap-6">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.company}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                whileHover={{ y: -2 }}
                className="relative rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-colors hover:border-[#CBD5E1]"
              >
                {/* Circular node dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-8 top-7 flex h-6 w-6 items-center justify-center rounded-full border-2 bg-white sm:-left-10 ${
                    idx === 0
                      ? "border-[#2563EB] shadow-[0_0_0_4px_rgba(37,99,235,0.12)]"
                      : "border-[#94A3B8]"
                  }`}
                >
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      idx === 0 ? "bg-[#2563EB]" : "bg-[#64748B]"
                    }`}
                  />
                </span>

                <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-[#0F172A]">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-[#2563EB]">
                      {exp.company}
                    </p>
                  </div>
                  <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#64748B]">
                    {exp.period} &middot; {exp.location}
                  </span>
                </div>

                <ul className="list-disc space-y-2.5 pl-4 text-sm leading-relaxed text-[#475569]">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Compact Education Banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.35, delay: 0.12 }}
          className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white px-6 py-5 shadow-sm"
        >
          <div className="flex items-start gap-3.5">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#EFF6FF] text-[#2563EB]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#0F172A]">
                {EDUCATION.institution}
              </h3>
              <p className="text-sm text-[#475569]">{EDUCATION.degree}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="font-medium text-[#64748B]">
              {EDUCATION.location} &middot; {EDUCATION.period}
            </span>
            <span className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 font-mono text-xs font-semibold text-[#2563EB]">
              CGPA: {EDUCATION.cgpa}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

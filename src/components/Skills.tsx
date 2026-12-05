"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SpotlightCard } from "./SpotlightCard";

const FILTER_OPTIONS = ["All", ...SKILL_CATEGORIES.map((c) => c.title)];

export function Skills() {
  const [selected, setSelected] = useState<string>("All");

  const visibleCategories =
    selected === "All"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.title === selected);

  return (
    <section id="skills" className="scroll-mt-20 py-9">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mb-6 flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end"
        >
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
              Technical Skills
            </h2>
            <p className="mt-1 text-sm text-[#475569] dark:text-neutral-400">
              Core languages, frameworks, relational databases, and applied AI tools.
            </p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter technical skills"
            className="flex max-w-full flex-wrap gap-1.5"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selected === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelected(option)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    isActive
                      ? "border-[#2563EB] bg-[#2563EB] text-white dark:border-[#3B82F6] dark:bg-[#3B82F6]"
                      : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#CBD5E1] hover:text-[#0F172A] dark:border-neutral-800 dark:bg-[#0A0A0A] dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:text-white"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category, idx) => (
            <SpotlightCard key={category.title} delay={idx * 0.06} className="p-5">
              <div>
                <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#64748B] dark:text-neutral-400">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#334155] transition-colors hover:border-[#2563EB]/60 hover:text-[#2563EB] dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-200 dark:hover:border-[#60A5FA]/60 dark:hover:text-[#60A5FA]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

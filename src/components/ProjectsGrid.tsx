"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { SpotlightCard } from "./SpotlightCard";

interface ProjectsGridProps {
  showHeader?: boolean;
  showViewAllLink?: boolean;
}

export function ProjectsGrid({
  showHeader = true,
  showViewAllLink = true,
}: ProjectsGridProps) {
  const router = useRouter();

  return (
    <section id="projects" className="scroll-mt-20 py-9">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {showHeader && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="mb-6 flex flex-wrap items-end justify-between gap-4"
          >
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                Featured Projects
              </h2>
              <p className="mt-1 text-sm text-[#475569] dark:text-neutral-400">
                Click any project card to read the full architecture and engineering case study.
              </p>
            </div>

            {showViewAllLink && (
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#93C5FD]"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </motion.div>
        )}

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <SpotlightCard
              key={project.slug}
              delay={idx * 0.06}
              hoverLift={-4}
              onClick={() => router.push(`/projects/${project.slug}`)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  router.push(`/projects/${project.slug}`);
                }
              }}
              tabIndex={0}
              role="link"
              aria-label={`Read case study for ${project.title}`}
              className="group min-w-0 cursor-pointer p-5 hover:border-[#2563EB]/60 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#2563EB] dark:hover:border-neutral-600 sm:p-6"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#1D4ED8] dark:border-[#1E3A8A] dark:bg-[#1E3A8A]/30 dark:text-[#93C5FD]">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA]">
                  {project.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-justify text-sm leading-relaxed text-[#475569] dark:text-neutral-300 sm:text-left">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-medium text-[#334155] dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-200"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 5 && (
                    <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-medium text-[#64748B] dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-400">
                      +{project.stack.length - 5}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t border-[#E2E8F0] pt-4 dark:border-neutral-800">
                <div className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                  <span>Read Case Study</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {project.repoLinks.map((repo) => {
                    const isLive = repo.kind === "live";
                    return (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={
                          isLive
                            ? "inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
                            : "inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB] dark:border-neutral-700 dark:bg-[#111111] dark:text-neutral-200 dark:hover:border-neutral-500 dark:hover:text-white"
                        }
                      >
                        {isLive ? (
                          <ExternalLink className="h-3.5 w-3.5" />
                        ) : (
                          <Github className="h-3.5 w-3.5" />
                        )}
                        <span>{repo.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

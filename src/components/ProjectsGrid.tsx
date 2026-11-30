"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight, Github } from "lucide-react";
import { PROJECTS } from "@/data/projects";

export function ProjectsGrid() {
  const router = useRouter();

  return (
    <section id="projects" className="scroll-mt-20 py-9">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.35 }}
          className="mb-6"
        >
          <h2 className="text-2xl font-bold tracking-tight text-[#0F172A]">
            Featured Projects
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Click any project card to read the full architecture and engineering case study.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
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
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm transition-colors hover:border-[#2563EB]/60 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#1D4ED8]">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#2563EB]">
                  {project.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#475569]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-medium text-[#334155]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.stack.length > 5 && (
                    <span className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-0.5 text-xs font-medium text-[#64748B]">
                      +{project.stack.length - 5}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                <div className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]">
                  <span>Read Case Study</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {project.repoLinks.map((repo) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>{repo.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

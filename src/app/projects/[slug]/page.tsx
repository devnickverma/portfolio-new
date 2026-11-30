import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Github, Layers } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ContactFooter } from "@/components/ContactFooter";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Minimal Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#475569] transition-colors hover:text-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>

          <Link
            href="/"
            className="text-sm font-bold tracking-tight text-[#0F172A] hover:text-[#2563EB]"
          >
            Nikhil Verma
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
        {/* Project Header Card */}
        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-0.5 text-xs font-semibold uppercase tracking-wide text-[#1D4ED8]">
              {project.category}
            </span>
            <span className="text-xs font-medium text-[#64748B]">
              Role: {project.role}
            </span>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#475569]">
            {project.summary}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#334155]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3 border-t border-[#E2E8F0] pt-6">
            {project.repoLinks.map((repo) => (
              <a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
              >
                <Github className="h-4 w-4" />
                <span>{repo.label}</span>
              </a>
            ))}
          </div>
        </section>

        {/* Case Study Breakdown */}
        <div className="mt-8 space-y-6">
          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
              Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#475569]">
              {project.overview}
            </p>
          </section>

          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
              Key Engineering Highlights
            </h2>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#475569] sm:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm sm:p-8">
            <div className="flex items-center gap-2">
              <Layers className="h-5 w-5 text-[#2563EB]" />
              <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
                System Architecture &amp; Technical Stack
              </h2>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.architecture.map((block) => (
                <div
                  key={block.label}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5"
                >
                  <h3 className="text-sm font-bold text-[#0F172A]">
                    {block.label}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {block.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A]">
              Outcomes
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[#475569] sm:text-base">
              {project.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <ContactFooter />
    </div>
  );
}

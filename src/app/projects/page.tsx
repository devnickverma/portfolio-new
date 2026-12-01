import { Navbar } from "@/components/Navbar";
import { ProjectsGrid } from "@/components/ProjectsGrid";

export default function ProjectsPage() {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] transition-colors dark:bg-black dark:text-white">
      <Navbar />

      <main className="pb-12">
        <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6 sm:pt-12 lg:px-8">
          <div className="mb-2 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-[#0A0A0A] sm:p-9">
            <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-4xl">
              Projects
            </h1>
            <p className="mt-2 max-w-2xl text-base text-[#475569] dark:text-neutral-300">
              Full-stack SaaS systems, civic platforms, and applied machine learning pipelines. Open any project for architecture details and screenshots.
            </p>
          </div>
        </div>

        <ProjectsGrid showHeader={false} showViewAllLink={false} />
      </main>
    </div>
  );
}

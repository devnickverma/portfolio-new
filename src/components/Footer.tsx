import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white py-8 transition-colors dark:border-neutral-800 dark:bg-black">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          {/* Left: Identity */}
          <div>
            <Link
              href="/"
              className="text-sm font-bold tracking-wider text-[#0F172A] transition-colors hover:text-[#2563EB] dark:text-white dark:hover:text-[#60A5FA]"
            >
              NIKHIL VERMA
            </Link>
            <p className="mt-1 text-xs text-[#475569] dark:text-neutral-400">
              Python Backend &middot; Full-Stack &middot; Applied AI
            </p>
          </div>

          {/* Center: Clean Inline Page Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium"
          >
            <Link
              href="/"
              className="text-[#475569] transition-colors hover:text-[#2563EB] dark:text-neutral-300 dark:hover:text-[#60A5FA]"
            >
              About
            </Link>
            <Link
              href="/experience"
              className="text-[#475569] transition-colors hover:text-[#2563EB] dark:text-neutral-300 dark:hover:text-[#60A5FA]"
            >
              Experience
            </Link>
            <Link
              href="/projects"
              className="text-[#475569] transition-colors hover:text-[#2563EB] dark:text-neutral-300 dark:hover:text-[#60A5FA]"
            >
              Projects
            </Link>
            <Link
              href="/credentials"
              className="text-[#475569] transition-colors hover:text-[#2563EB] dark:text-neutral-300 dark:hover:text-[#60A5FA]"
            >
              Achievements
            </Link>
            <Link
              href="/hire-me"
              className="text-[#2563EB] transition-colors hover:text-[#1D4ED8] dark:text-[#60A5FA] dark:hover:text-[#93C5FD]"
            >
              Hire Me
            </Link>
          </nav>

          {/* Right: Compact Social Links */}
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
            <a
              href={PORTFOLIO_PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#475569] transition-colors hover:text-[#2563EB] dark:text-neutral-300 dark:hover:text-[#60A5FA]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PORTFOLIO_PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#475569] transition-colors hover:text-[#2563EB] dark:text-neutral-300 dark:hover:text-[#60A5FA]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={PORTFOLIO_PROFILE.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#475569] transition-colors hover:text-[#2563EB] dark:text-neutral-300 dark:hover:text-[#60A5FA]"
            >
              <span>Gmail</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Slim Bottom Bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-neutral-200/70 pt-4 text-xs text-neutral-500 dark:border-neutral-900 sm:flex-row">
          <p>Indore, India</p>
          <p>&copy; 2026 Nikhil Verma</p>
        </div>
      </div>
    </footer>
  );
}

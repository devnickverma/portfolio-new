"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Github, Menu, Moon, Sun, X } from "lucide-react";
import { PORTFOLIO_PROFILE } from "@/data/portfolio";
import { useTheme } from "./ThemeProvider";

const CENTER_LINKS = [
  { id: "about", label: "About", href: "/" },
  { id: "experience", label: "Experience", href: "/experience" },
  { id: "projects", label: "Projects", href: "/projects" },
  { id: "achievements", label: "Achievements", href: "/credentials" },
];

const MOBILE_LINKS = [
  ...CENTER_LINKS,
  { id: "hire-me", label: "Hire Me", href: "/hire-me" },
];

function getActiveRouteId(pathname: string): string {
  if (pathname === "/experience") return "experience";
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/credentials")) return "achievements";
  if (pathname === "/hire-me") return "hire-me";
  return "about";
}

export function Navbar() {
  const pathname = usePathname();
  const { theme, mounted, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeId = getActiveRouteId(pathname);

  return (
    <header className="sticky top-0 z-50 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md dark:border-neutral-800 dark:bg-black/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap text-base font-bold tracking-tight text-[#0F172A] transition-colors hover:text-[#2563EB] dark:text-white dark:hover:text-[#60A5FA]"
        >
          {PORTFOLIO_PROFILE.name}
        </Link>

        {/* Center Navigation Links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {CENTER_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <Link
                key={link.id}
                href={link.href}
                className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-[#2563EB] dark:text-[#60A5FA]"
                    : "text-[#475569] hover:text-[#0F172A] dark:text-neutral-400 dark:hover:text-white"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-x-3.5 -bottom-[1px] h-0.5 rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <a
            href={PORTFOLIO_PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB] dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:bg-[#171717] dark:hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            title={
              mounted && theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB] dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:bg-[#171717] dark:hover:text-white"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <Link
            href="/hire-me"
            className={`hidden h-9 items-center rounded-lg px-3.5 text-sm font-semibold transition-colors md:inline-flex ${
              activeId === "hire-me"
                ? "bg-[#1D4ED8] text-white ring-2 ring-[#2563EB]/30 dark:bg-[#2563EB]"
                : "bg-[#2563EB] text-white hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB]"
            }`}
          >
            Hire Me
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#E2E8F0] bg-white dark:border-neutral-800 dark:bg-black md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
              {MOBILE_LINKS.map((link) => (
                <Link
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    activeId === link.id
                      ? "bg-[#EFF6FF] text-[#2563EB] dark:bg-[#111111] dark:text-[#60A5FA]"
                      : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] dark:text-neutral-400 dark:hover:bg-[#111111] dark:hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Award } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <ProjectsGrid />

        {/* Compact Credentials Highlight Banner */}
        <section className="py-5">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3 }}
            >
              <Link
                href="/credentials"
                className="group flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white px-6 py-5 shadow-sm transition-all hover:border-[#2563EB]/60 hover:shadow-md"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]">
                    <Award className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0F172A] sm:text-base">
                      4 Honors &amp; Hackathons &middot; 4 Certifications
                    </p>
                    <p className="text-xs text-[#475569] sm:text-sm">
                      View verified credentials, certificates &amp; descriptions
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]">
                  <span>Explore Credentials</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          </div>
        </section>

        <ContactFooter />
      </main>
    </div>
  );
}

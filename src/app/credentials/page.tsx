import fs from "fs";
import path from "path";
import Link from "next/link";
import { ArrowRight, Award } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  type CredentialItem,
} from "@/data/credentials";
import { Navbar } from "@/components/Navbar";

const BADGE_STYLES: Record<CredentialItem["badgeTone"], string> = {
  honor:
    "border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8] dark:border-[#1E3A8A] dark:bg-[#1E3A8A]/30 dark:text-[#93C5FD]",
  hackathon:
    "border-[#FDE68A] bg-[#FEF3C7] text-[#B45309] dark:border-amber-700/60 dark:bg-amber-950/50 dark:text-amber-300",
  cert:
    "border-[#BBF7D0] bg-[#F0FDF4] text-[#15803D] dark:border-emerald-700/60 dark:bg-emerald-950/50 dark:text-emerald-300",
};

function hasPublicFile(publicPath?: string): boolean {
  if (!publicPath) return false;
  const normalized = publicPath.replace(/^\/+/, "");
  return fs.existsSync(path.join(process.cwd(), "public", normalized));
}

function CredentialSummaryCard({ item }: { item: CredentialItem }) {
  const previewExists = hasPublicFile(item.previewSrc);

  return (
    <Link
      href={`/credentials/${item.slug}`}
      className="group flex min-w-0 flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#2563EB]/60 hover:shadow-md dark:border-neutral-800 dark:bg-[#0A0A0A] dark:hover:border-neutral-600"
    >
      <div>
        <div className="mb-4 flex h-52 w-full items-center justify-center rounded-lg border border-slate-200/70 bg-slate-100/80 p-2.5 dark:border-neutral-800 dark:bg-black sm:h-56 sm:p-3">
          {previewExists && item.previewSrc ? (
            <img
              src={item.previewSrc}
              alt={item.previewAlt}
              className="h-auto w-auto max-h-full max-w-full rounded object-contain shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 px-4 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#2563EB] dark:border-neutral-800 dark:bg-[#111111] dark:text-[#60A5FA]">
                <Award className="h-5 w-5" />
              </div>
              <span className="text-xs font-medium text-[#64748B] dark:text-neutral-400">
                {item.issuer}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${
              BADGE_STYLES[item.badgeTone]
            }`}
          >
            {item.badge}
          </span>
          <span className="text-xs font-medium text-[#64748B] dark:text-neutral-400">
            {item.date}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-bold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA]">
          {item.title}
        </h3>
        <p className="mt-1 text-xs font-semibold text-[#64748B] dark:text-neutral-400">
          {item.issuer}
        </p>
        <p className="mt-2 line-clamp-2 text-justify text-sm leading-relaxed text-[#475569] dark:text-neutral-300 sm:text-left">
          {item.shortSummary}
        </p>
      </div>

      <div className="mt-5 inline-flex items-center gap-1.5 border-t border-[#E2E8F0] pt-4 text-sm font-semibold text-[#2563EB] dark:border-neutral-800 dark:text-[#60A5FA]">
        <span>View Details</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

export default function CredentialsPage() {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] transition-colors dark:bg-black dark:text-white">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="mb-10 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-[#0A0A0A] sm:p-9">
          <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-4xl">
            Honors &amp; Certifications
          </h1>
          <p className="mt-2 max-w-2xl text-base text-[#475569] dark:text-neutral-300">
            International project awards, national hackathon finals, and technical certifications. Select any credential to inspect the certificate and verification details.
          </p>
        </div>

        {/* Section 1: Honors & Achievements */}
        <section id="achievements" className="scroll-mt-24">
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
              Honors &amp; Achievements
            </h2>
            <p className="mt-1 text-sm text-[#475569] dark:text-neutral-400">
              International awards and competitive hackathon milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {ACHIEVEMENTS.map((item) => (
              <CredentialSummaryCard key={item.slug} item={item} />
            ))}
          </div>
        </section>

        {/* Section 2: Licenses & Certifications */}
        <section id="certifications" className="mt-14 scroll-mt-24">
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white">
              Licenses &amp; Certifications
            </h2>
            <p className="mt-1 text-sm text-[#475569] dark:text-neutral-400">
              Industry training, cloud infrastructure labs, and applied AI credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {CERTIFICATIONS.map((item) => (
              <CredentialSummaryCard key={item.slug} item={item} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

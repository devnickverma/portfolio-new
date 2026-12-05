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
      className="group flex h-full min-w-0 flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-3.5 shadow-sm transition-all hover:-translate-y-1 hover:border-[#2563EB]/60 hover:shadow-md dark:border-neutral-800 dark:bg-[#0A0A0A] dark:hover:border-neutral-600"
    >
      <div>
        <div className="mb-3 flex h-32 w-full items-center justify-center rounded-lg border border-neutral-200/80 bg-neutral-100 p-2 dark:border-neutral-800 dark:bg-neutral-950 sm:h-36">
          {previewExists && item.previewSrc ? (
            <img
              src={item.previewSrc}
              alt={item.previewAlt}
              className="h-auto w-auto max-h-full max-w-full rounded object-contain shadow-sm transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-1.5 px-2 text-center">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#2563EB] dark:border-neutral-800 dark:bg-[#111111] dark:text-[#60A5FA]">
                <Award className="h-4 w-4" />
              </div>
              <span className="line-clamp-1 text-[11px] font-medium text-[#64748B] dark:text-neutral-400">
                {item.issuer}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px]">
          <span
            className={`inline-flex rounded-full border px-2 py-0.5 font-semibold uppercase tracking-wide ${
              BADGE_STYLES[item.badgeTone]
            }`}
          >
            {item.badge}
          </span>
          <span className="truncate font-medium text-[#64748B] dark:text-neutral-400">
            {item.date}
          </span>
        </div>

        <h3 className="mt-2.5 line-clamp-2 text-sm font-semibold leading-snug text-[#0F172A] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA] sm:text-[15px]">
          {item.title}
        </h3>
        <p className="mt-1 truncate text-xs font-medium text-[#64748B] dark:text-neutral-400">
          {item.issuer}
        </p>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
          {item.shortSummary}
        </p>
      </div>

      <div className="mt-3.5 inline-flex items-center gap-1 border-t border-[#E2E8F0] pt-2.5 text-xs font-semibold text-[#2563EB] dark:border-neutral-800 dark:text-[#60A5FA]">
        <span>View Details</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
      </div>
    </Link>
  );
}

export default function CredentialsPage() {
  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] transition-colors dark:bg-black dark:text-white">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-8 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-[#0A0A0A] sm:p-7">
          <h1 className="text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-3xl">
            Honors &amp; Certifications
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#475569] dark:text-neutral-300 sm:text-base">
            International project awards, national hackathon finals, and technical certifications. Select any credential to inspect the full certificate and verification details.
          </p>
        </div>

        {/* Section 1: Honors & Achievements */}
        <section id="achievements" className="scroll-mt-24">
          <div className="mb-4 flex items-baseline justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                Honors &amp; Achievements
              </h2>
              <p className="mt-0.5 text-xs text-[#475569] dark:text-neutral-400 sm:text-sm">
                International awards and competitive hackathon milestones.
              </p>
            </div>
            <span className="font-mono text-xs text-[#64748B] dark:text-neutral-400">
              {ACHIEVEMENTS.length} items
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {ACHIEVEMENTS.map((item) => (
              <CredentialSummaryCard key={item.slug} item={item} />
            ))}
          </div>
        </section>

        {/* Section 2: Licenses & Certifications */}
        <section id="certifications" className="mt-12 scroll-mt-24">
          <div className="mb-4 flex items-baseline justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                Licenses &amp; Certifications
              </h2>
              <p className="mt-0.5 text-xs text-[#475569] dark:text-neutral-400 sm:text-sm">
                Industry training, cloud infrastructure labs, and applied AI credentials.
              </p>
            </div>
            <span className="font-mono text-xs text-[#64748B] dark:text-neutral-400">
              {CERTIFICATIONS.length} items
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {CERTIFICATIONS.map((item) => (
              <CredentialSummaryCard key={item.slug} item={item} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

import fs from "fs";
import path from "path";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Home,
  ShieldCheck,
} from "lucide-react";
import { ALL_CREDENTIALS, type CredentialItem } from "@/data/credentials";
import { CredentialViewer } from "@/components/CredentialViewer";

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

export function generateStaticParams() {
  return ALL_CREDENTIALS.map((cred) => ({
    slug: cred.slug,
  }));
}

export default async function CredentialDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const credential = ALL_CREDENTIALS.find((c) => c.slug === slug);

  if (!credential) {
    notFound();
  }

  const hasPreviewFile = hasPublicFile(credential.previewSrc);

  return (
    <div className="bg-[#F8FAFC] text-[#0F172A] transition-colors dark:bg-black dark:text-white">
      <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md dark:border-neutral-800 dark:bg-black/95">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/credentials"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#475569] transition-colors hover:text-[#2563EB] dark:text-neutral-300 dark:hover:text-[#60A5FA]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Credentials</span>
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#475569] transition-colors hover:text-[#2563EB] dark:text-neutral-300 dark:hover:text-[#60A5FA]"
          >
            <Home className="h-4 w-4" />
            <span>Home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Header + Large Inline Certificate Viewer */}
        <section className="min-w-0 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-[#0A0A0A] sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-semibold uppercase tracking-wide ${
                BADGE_STYLES[credential.badgeTone]
              }`}
            >
              {credential.badge}
            </span>
            <span className="text-xs font-medium text-[#64748B] dark:text-neutral-400">
              {credential.date}
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#0F172A] dark:text-white sm:text-4xl">
            {credential.title}
          </h1>
          <p className="mt-2 text-base font-semibold text-[#2563EB] dark:text-[#60A5FA]">
            {credential.issuer}
          </p>

          <CredentialViewer
            slug={credential.slug}
            title={credential.title}
            previewSrc={credential.previewSrc}
            previewAlt={credential.previewAlt}
            lightboxTitle={credential.lightboxTitle}
            lightboxCaption={credential.lightboxCaption}
            mediaTabs={credential.mediaTabs}
            hasPreviewFile={hasPreviewFile}
            credentialId={credential.credentialId}
          />
        </section>

        {/* Detailed Description Section */}
        <div className="mt-8 space-y-6">
          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-[#0A0A0A] sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
              Overview
            </h2>
            <p className="mt-3 text-justify text-base leading-relaxed text-[#475569] dark:text-neutral-300 sm:text-left">
              {credential.overview}
            </p>
          </section>

          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-[#0A0A0A] sm:p-8">
            <h2 className="text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
              Key Highlights &amp; Skills Covered
            </h2>
            <ul className="mt-4 space-y-3">
              {credential.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-justify text-sm leading-relaxed text-[#475569] dark:text-neutral-300 sm:text-left sm:text-base"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {credential.skills && credential.skills.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-5 dark:border-neutral-800">
                {credential.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#334155] dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-[#0A0A0A] sm:p-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]" />
              <h2 className="text-xl font-bold tracking-tight text-[#0F172A] dark:text-white">
                Verification Details
              </h2>
            </div>

            <dl className="mt-4 space-y-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-sm dark:border-neutral-800 dark:bg-[#111111]">
              {credential.verificationDetails.map((detail) => (
                <div
                  key={detail.label}
                  className="grid grid-cols-1 gap-1 sm:grid-cols-[160px_1fr] sm:gap-4"
                >
                  <dt className="font-semibold text-[#64748B] dark:text-neutral-400">
                    {detail.label}
                  </dt>
                  <dd className="text-[#0F172A] dark:text-neutral-100">
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>

            {credential.externalUrl &&
              credential.externalUrl.startsWith("https://") && (
                <div className="mt-5">
                  <a
                    href={credential.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB] dark:border-neutral-700 dark:bg-[#111111] dark:text-white dark:hover:border-neutral-500"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>
                      {credential.externalUrlLabel || "Verify Credential"}
                    </span>
                  </a>
                </div>
              )}
          </section>
        </div>
      </main>
    </div>
  );
}

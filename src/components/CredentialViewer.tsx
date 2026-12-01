"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Check, Copy, ZoomIn } from "lucide-react";
import type { CredentialMediaTab } from "@/data/credentials";
import { CredentialModal, type LightboxItem } from "./CredentialModal";

interface CredentialViewerProps {
  slug: string;
  title: string;
  previewSrc?: string;
  previewAlt: string;
  lightboxTitle: string;
  lightboxCaption: string;
  mediaTabs?: CredentialMediaTab[];
  hasPreviewFile: boolean;
  credentialId?: string;
}

export function CredentialViewer({
  slug,
  title,
  previewSrc,
  previewAlt,
  lightboxTitle,
  lightboxCaption,
  mediaTabs,
  hasPreviewFile,
  credentialId,
}: CredentialViewerProps) {
  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  const hasTabs = Boolean(mediaTabs && mediaTabs.length > 0);
  const activeTab = hasTabs ? mediaTabs![activeTabIdx] : null;
  const activeSrc = activeTab ? activeTab.src : previewSrc;

  async function handleCopyId() {
    if (!credentialId) return;
    try {
      await navigator.clipboard.writeText(credentialId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      setCopiedId(false);
    }
  }

  const modalItems: LightboxItem[] =
    hasTabs && mediaTabs
      ? mediaTabs.map((t) => ({
          src: t.src,
          title: t.title,
          caption: t.caption,
        }))
      : activeSrc
      ? [
          {
            src: activeSrc,
            title: lightboxTitle,
            caption: lightboxCaption,
          },
        ]
      : [];

  return (
    <>
      {credentialId && (
        <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold text-[#64748B] dark:text-neutral-400">
            Credential ID:
          </span>
          <button
            type="button"
            onClick={handleCopyId}
            className="inline-flex items-center gap-2 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1 font-mono text-xs text-[#0F172A] transition-colors hover:border-[#2563EB] hover:bg-[#EFF6FF] dark:border-neutral-800 dark:bg-[#111111] dark:text-white dark:hover:border-neutral-600"
          >
            <span>{credentialId}</span>
            <span
              className={`inline-flex items-center gap-1 font-sans text-[11px] font-bold uppercase tracking-wider ${
                copiedId
                  ? "text-emerald-700 dark:text-emerald-300"
                  : "text-[#2563EB] dark:text-[#60A5FA]"
              }`}
            >
              {copiedId ? (
                <>
                  <Check className="h-3 w-3" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </span>
          </button>
        </div>
      )}

      <div className="mt-7 border-t border-[#E2E8F0] pt-7 dark:border-neutral-800">
        {hasTabs && mediaTabs && (
          <div
            role="tablist"
            aria-label={`${title} verification visuals`}
            className="mx-auto mb-4 grid max-w-md grid-cols-2 gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] p-1 dark:border-neutral-800 dark:bg-[#111111]"
          >
            {mediaTabs.map((tab, idx) => {
              const isActive = idx === activeTabIdx;
              return (
                <button
                  key={tab.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTabIdx(idx)}
                  className={`relative rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                    isActive
                      ? "text-[#2563EB] dark:text-white"
                      : "text-[#475569] hover:text-[#0F172A] dark:text-neutral-400 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`viewer-tab-${slug}`}
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-neutral-800"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {hasPreviewFile && activeSrc ? (
          <div className="mx-auto max-w-3xl">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              aria-label={`Zoom in on ${title}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 transition-all hover:border-[#2563EB] hover:shadow-md dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-600 sm:p-3"
            >
              <img
                src={activeSrc}
                alt={activeTab ? activeTab.title : previewAlt}
                className="mx-auto h-auto max-h-[560px] w-auto max-w-full rounded-xl bg-white object-contain"
              />
              <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full bg-black/85 px-3.5 py-1.5 text-xs font-semibold text-white transition-colors group-hover:bg-[#2563EB]">
                <ZoomIn className="h-3.5 w-3.5" />
                <span>Click to Zoom</span>
              </span>
            </button>
          </div>
        ) : (
          <div className="mx-auto flex max-w-2xl flex-col items-center justify-center rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-6 py-12 text-center dark:border-neutral-800 dark:bg-[#111111]">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#2563EB] dark:border-neutral-800 dark:bg-black dark:text-[#60A5FA]">
              <Award className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-[#0F172A] dark:text-white">
              Credential Verification Record
            </p>
            <p className="mt-1 max-w-md text-xs text-[#64748B] dark:text-neutral-400">
              Official issuer details and verification metadata are listed below.
            </p>
          </div>
        )}
      </div>

      <CredentialModal
        items={modalItems}
        initialIndex={activeTabIdx}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}

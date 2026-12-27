"use client";

import { useEffect, useState } from "react";
import {
  X,
  Check,
  Copy,
  Download,
  ExternalLink,
  Briefcase,
  Layers,
  MapPin,
  Mail,
} from "lucide-react";
import { profile } from "@/data/profile";

interface RecruiterSnapshotProps {
  isOpen: boolean;
  onClose: () => void;
}

const EMAIL = "rajpurohitkuldeep@gmail.com"; // Fallback if not set in profile.ts
const RESUME_PATH = "/resume/Kuldeep-Singh-SDET-Resume.pdf";

export function RecruiterSnapshot({ isOpen, onClose }: RecruiterSnapshotProps) {
  const [copied, setCopied] = useState(false);

  const contactEmail =
    (profile as { email?: string })?.email || EMAIL;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored for restricted clipboard contexts
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="snapshot-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close snapshot"
        className="absolute inset-0 bg-[#0E1015]/80 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative z-10 w-full max-w-lg rounded-2xl border border-white/10 bg-[#171A22] p-6 shadow-2xl shadow-black/50 sm:p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#34D399]">
              60s Recruiter Snapshot
            </p>
            <h2
              id="snapshot-title"
              className="mt-1 text-xl font-semibold tracking-tight text-white"
            >
              Kuldeep Singh
            </h2>
            <p className="mt-0.5 text-sm text-zinc-400">
              Senior QA Engineer &amp; SDET · Manual &amp; Automation
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close recruiter snapshot"
            className="rounded-lg border border-white/10 p-1.5 text-zinc-400 transition hover:border-white/20 hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Key Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-white/5 bg-[#0E1015]/70 p-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Focus Split
            </span>
            <p className="mt-1 text-sm font-semibold text-white">
              60% Manual · 40% Auto
            </p>
          </div>
          <div className="rounded-xl border border-white/5 bg-[#0E1015]/70 p-3">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Current Domain
            </span>
            <p className="mt-1 text-sm font-semibold text-white">
              CX &amp; Mobile Apps
            </p>
          </div>
          <div className="col-span-2 rounded-xl border border-white/5 bg-[#0E1015]/70 p-3 sm:col-span-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Location
            </span>
            <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-white">
              <MapPin className="h-3.5 w-3.5 text-[#34D399]" />
              India
            </p>
          </div>
        </div>

        {/* Recent Experience */}
        <div className="mt-5 space-y-2.5">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            <Briefcase className="h-3.5 w-3.5 text-[#818CF8]" />
            <span>Recent Impact</span>
          </div>
          <div className="space-y-2 rounded-xl border border-white/5 bg-[#0E1015]/50 p-3.5 text-sm text-zinc-300">
            <div>
              <span className="font-medium text-white">
                Alphabin Tech Consulting
              </span>{" "}
              <span className="text-zinc-500">· SolarSquare CX</span>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                End-to-end CApp pod testing, onboarding flows, Android/iOS
                debugging, consumer escalations &amp; Nakama portal replacing
                Freshchat.
              </p>
            </div>
            <div className="border-t border-white/5 pt-2">
              <span className="font-medium text-white">Vehicle Info.</span>{" "}
              <span className="text-zinc-500">
                · CARS24 Group (ended June 2026)
              </span>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">
                Functional, regression &amp; cross-platform QA across high-traffic
                consumer automotive workflows.
              </p>
            </div>
          </div>
        </div>

        {/* Core Stack */}
        <div className="mt-5 space-y-2">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            <Layers className="h-3.5 w-3.5 text-[#34D399]" />
            <span>Core Stack</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              "Selenium (Java)",
              "Page Object Model",
              "REST Assured",
              "BDD / Shift-Left",
              "Android & iOS QA",
              "API & Regression",
              "AI-Augmented QA",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-white/10 bg-[#0E1015]/80 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition hover:border-[#34D399]/50 hover:bg-[#34D399]/10"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#34D399]" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Mail className="h-3.5 w-3.5 text-zinc-400" />
                <span>Copy Email</span>
                <Copy className="h-3 w-3 text-zinc-500" />
              </>
            )}
          </button>

          <a
            href={RESUME_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#0E1015] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>View PDF</span>
          </a>

          <a
            href={RESUME_PATH}
            download="Kuldeep-Singh-SDET-Resume.pdf"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#34D399] px-3.5 py-2 text-xs font-semibold text-[#0E1015] transition hover:bg-[#34D399]/90"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download</span>
          </a>
        </div>
      </div>
    </div>
  );
}
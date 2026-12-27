"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Download,
  Sparkles,
  Copy,
  Check,
  Target,
} from "lucide-react";
import { RecruiterSnapshot } from "./RecruiterSnapshotModal";
import { RoleFitModal } from "@/components/fit/RoleFitModal";
import { profile } from "@/data/profile";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#technology" },
  { label: "Contact", href: "#contact" },
];

const FIT_CUES = [
  "Expertise Fit Check",
  "Paste JD · Score /10",
  "Role Match Check",
];

const FALLBACK_EMAIL = "rajpurohitkuldeep009@gmail.com";
const RESUME_PATH = "/resume/Kuldeep-Singh-SDET-Resume.pdf";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [snapshotOpen, setSnapshotOpen] = useState(false);
  const [fitModalOpen, setFitModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [cueIndex, setCueIndex] = useState(0);

  const contactEmail =
    (profile as { email?: string })?.email || FALLBACK_EMAIL;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCueIndex((prev) => (prev + 1) % FIT_CUES.length);
    }, 3600);
    return () => window.clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard restricted
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-[#0E1015]/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Primary Name */}
          <Link
            href="#top"
            className="shrink-0 whitespace-nowrap text-base font-bold tracking-tight text-white transition hover:text-[#34D399] sm:text-lg"
          >
            Kuldeep Singh
          </Link>

          {/* Center Spacer + Navigation Links */}
          <div className="hidden flex-1 items-center justify-between gap-12 pl-10 lg:flex xl:pl-16">
            <nav
              aria-label="Primary"
              className="flex items-center gap-7"
            >
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="whitespace-nowrap text-sm font-medium text-zinc-300 transition hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Action Buttons */}
            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => setFitModalOpen(true)}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#34D399]/40 bg-[#34D399]/10 px-3.5 py-1.5 text-sm font-medium text-[#34D399] transition hover:border-[#34D399]/75 hover:bg-[#34D399]/15"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#34D399]" />
                </span>
                <Target className="h-4 w-4" />
                <span className="min-w-[142px] text-left">
                  {FIT_CUES[cueIndex]}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSnapshotOpen(true)}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-[#171A22]/90 px-3 py-1.5 text-sm font-medium text-zinc-100 transition hover:border-[#818CF8]/70 hover:text-white"
              >
                <Sparkles className="h-4 w-4 text-[#818CF8]" />
                <span>60s Snapshot</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                title={`Copy ${contactEmail}`}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-[#171A22]/90 px-3 py-1.5 text-sm font-medium text-zinc-100 transition hover:border-[#34D399]/70 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#34D399]" />
                    <span className="text-[#34D399]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-zinc-300" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={RESUME_PATH}
                download="Kuldeep-Singh-SDET-Resume.pdf"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#34D399] px-3.5 py-1.5 text-sm font-semibold text-[#0E1015] transition hover:bg-[#34D399]/90"
              >
                <Download className="h-4 w-4" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Tablet Actions (md to lg) */}
          <div className="hidden items-center gap-2 md:flex lg:hidden">
            <button
              type="button"
              onClick={() => setFitModalOpen(true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#34D399]/40 bg-[#34D399]/10 px-3 py-1.5 text-sm font-medium text-[#34D399]"
            >
              <Target className="h-4 w-4" />
              <span>{FIT_CUES[cueIndex]}</span>
            </button>
            <button
              type="button"
              onClick={() => setSnapshotOpen(true)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-[#171A22]/90 px-3 py-1.5 text-sm font-medium text-zinc-100"
            >
              <Sparkles className="h-4 w-4 text-[#818CF8]" />
              <span>60s Snapshot</span>
            </button>
            <a
              href={RESUME_PATH}
              download="Kuldeep-Singh-SDET-Resume.pdf"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#34D399] px-3 py-1.5 text-sm font-semibold text-[#0E1015]"
            >
              <Download className="h-4 w-4" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#171A22]/90 p-2 text-zinc-100 transition hover:border-white/30 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-white/10 bg-[#0E1015]/95 px-5 pb-6 pt-4 backdrop-blur-md md:hidden">
            <nav aria-label="Mobile" className="flex flex-col space-y-1.5">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3.5 py-2.5 text-base font-medium text-zinc-200 transition hover:bg-white/5 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setFitModalOpen(true);
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#34D399]/40 bg-[#34D399]/10 px-4 py-2.5 text-sm font-semibold text-[#34D399] transition hover:bg-[#34D399]/15"
              >
                <Target className="h-4 w-4" />
                <span>Experience &amp; Skill Expertise Fit Check</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSnapshotOpen(true);
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#171A22] px-4 py-2.5 text-sm font-medium text-white transition hover:border-[#818CF8]/70"
              >
                <Sparkles className="h-4 w-4 text-[#818CF8]" />
                <span>60s Recruiter Snapshot</span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#171A22] px-4 py-2.5 text-sm font-medium text-white transition hover:border-[#34D399]/70"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#34D399]" />
                    <span className="text-[#34D399]">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-zinc-300" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={RESUME_PATH}
                download="Kuldeep-Singh-SDET-Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#34D399] px-4 py-2.5 text-sm font-semibold text-[#0E1015] transition hover:bg-[#34D399]/90"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <RecruiterSnapshot
        isOpen={snapshotOpen}
        onClose={() => setSnapshotOpen(false)}
      />

      <RoleFitModal
        isOpen={fitModalOpen}
        onClose={() => setFitModalOpen(false)}
      />
    </>
  );
}
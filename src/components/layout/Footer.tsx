"use client";

import React, { useState } from "react";
import { Check, Copy, FileText, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { getResumeHref, RESUME_FILENAME } from "@/lib/resume";
import { useSpecMode } from "@/components/motion/SpecModeProvider";

export function Footer() {
  const { specMode } = useSpecMode();
  const [copied, setCopied] = useState(false);
  const resumeHref = getResumeHref(profile.resumePath);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="spec-outline relative z-10 border-t border-white/10 bg-transparent"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        {specMode && (
          <div className="mb-3 font-mono text-[10px] text-[#818CF8]">
            [SEC-09:CONTACT · FOOTER]
          </div>
        )}

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-wider text-[#34D399] uppercase">
              09 / Contact
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#ECEEF2] sm:text-4xl">
              Open to senior QA engineering roles and select technical collaborations.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A1A9B8]">
              If you&apos;re hiring for a Senior QA Engineer or SDET, or want to discuss test architecture and release quality, reach out directly.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded border border-[#34D399] bg-[#34D399] px-4 py-2.5 font-mono text-xs font-medium text-[#0E1015] transition-colors hover:bg-[#ECEEF2] hover:border-[#ECEEF2]"
              >
                <Mail className="h-3.5 w-3.5" />
                {profile.email}
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-[#171A22] px-3 py-2.5 font-mono text-xs text-[#ECEEF2] hover:border-white/35"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#34D399]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-[#A1A9B8]">
              <a
                href={`tel:${profile.phone}`}
                className="inline-flex items-center gap-1.5 hover:text-[#ECEEF2]"
              >
                <Phone className="h-3.5 w-3.5" />
                {profile.phone}
              </a>
              <a
                href={resumeHref}
                download={RESUME_FILENAME}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#ECEEF2]"
              >
                <FileText className="h-3.5 w-3.5" />
                Resume PDF
              </a>
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ECEEF2]"
                >
                  LinkedIn
                </a>
              )}
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#ECEEF2]"
                >
                  GitHub
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 font-mono text-[11px] text-[#A1A9B8]/75 sm:flex-row">
          <span>{profile.name} · Kuldeep QA Portfolio</span>
          <span>{profile.location}</span>
        </div>
      </div>
    </footer>
  );
}
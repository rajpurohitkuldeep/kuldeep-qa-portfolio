"use client";

import React from "react";
import { ArrowUpRight, FileText, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { getResumeHref } from "@/lib/resume";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { TiltSpecCard } from "@/components/motion/TiltSpecCard";
import { useSpecMode } from "@/components/motion/SpecModeProvider";

const VERIFICATION_LINES = [
  { key: "ROLE", value: "Senior QA Engineer · SDET", status: "ACTIVE" },
  { key: "EXP", value: "7 Years · Web, Mobile & CX", status: "VERIFIED" },
  { key: "AUTOMATION", value: "Selenium, Java, TestNG, Maven", status: "READY" },
  { key: "BENCHMARK", value: "Weekly Regression → ~2h (saves 7–8h)", status: "NOTED" },
  { key: "CURRENT_POD", value: "SolarSquare CX · Nakama & Portals", status: "IN_SCOPE" },
];

export function Hero() {
  const { specMode } = useSpecMode();
  const resumeHref = getResumeHref(profile.resumePath);

  return (
    <section
      id="hero"
      className="spec-outline relative mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-28"
    >
      {specMode && (
        <div className="mb-4 font-mono text-[10px] text-[#818CF8]">
          [SEC-02:HERO · GRID-12 · 3D-SPEC-CARD]
        </div>
      )}

      <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-xs text-[#A1A9B8]">
            <span className="inline-flex items-center gap-1.5 rounded border border-[#34D399]/35 bg-[#34D399]/10 px-2.5 py-1 text-[#34D399]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
              {profile.title}
            </span>
            <span className="inline-flex items-center gap-1 text-[#A1A9B8]">
              <MapPin className="h-3.5 w-3.5" />
              {profile.location}
            </span>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-[#ECEEF2] sm:text-6xl sm:leading-[1.04]">
            {profile.name}
            <span className="mt-2 block font-serif text-3xl font-normal italic text-[#A1A9B8] sm:text-5xl">
              {profile.heroHeadline}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A9B8] sm:text-lg">
            {profile.heroIntro}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded border border-[#34D399] bg-[#34D399] px-5 py-3 font-mono text-xs font-medium tracking-wide text-[#0E1015] transition-colors hover:bg-[#ECEEF2] hover:border-[#ECEEF2]"
              >
                Let&apos;s Connect
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-white/15 bg-[#171A22] px-5 py-3 font-mono text-xs tracking-wide text-[#ECEEF2] transition-colors hover:border-white/35"
              >
                <FileText className="h-4 w-4" />
                View Resume
              </a>
            </MagneticButton>

            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 py-2 font-mono text-xs text-[#A1A9B8] underline-offset-4 hover:text-[#ECEEF2] hover:underline"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>

        <aside className="lg:col-span-5">
          <TiltSpecCard maxTilt={4}>
            <div className="relative rounded-xl border border-white/12 bg-[#171A22] p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px]">
                <span className="tracking-wider text-[#ECEEF2] uppercase">
                  QA_SPEC_SHEET.LOG
                </span>
                <span className="text-[#34D399]">BASELINE</span>
              </div>

              <dl className="mt-4 divide-y divide-white/10">
                {VERIFICATION_LINES.map((line) => (
                  <div
                    key={line.key}
                    className="flex items-baseline justify-between gap-3 py-2.5 text-xs"
                  >
                    <dt className="shrink-0 font-mono text-[10px] tracking-wider text-[#A1A9B8]">
                      {line.key}
                    </dt>
                    <dd className="text-right font-medium text-[#ECEEF2]">
                      {line.value}
                    </dd>
                    <span
                      className={`shrink-0 rounded px-1.5 py-0.5 font-mono text-[9px] ${
                        line.status === "NOTED"
                          ? "bg-[#F87171]/15 text-[#F87171]"
                          : "bg-[#34D399]/15 text-[#34D399]"
                      }`}
                    >
                      {line.status}
                    </span>
                  </div>
                ))}
              </dl>
            </div>
          </TiltSpecCard>
        </aside>
      </div>
    </section>
  );
}
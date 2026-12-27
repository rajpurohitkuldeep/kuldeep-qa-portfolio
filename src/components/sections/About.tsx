"use client";

import React from "react";
import { Award, GraduationCap, ShieldCheck } from "lucide-react";
import { profile } from "@/data/profile";
import { useSpecMode } from "@/components/motion/SpecModeProvider";

export function About() {
  const { specMode } = useSpecMode();

  return (
    <section id="about" className="spec-outline border-t border-white/10 bg-transparent">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        {specMode && (
          <div className="mb-3 font-mono text-[10px] text-[#818CF8]">
            [SEC-03:ABOUT · EDITORIAL-COPY]
          </div>
        )}

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs tracking-wider text-[#34D399] uppercase">
              03 / About Me
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#ECEEF2]">
              Quality as a release discipline.
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-8">
            {profile.about.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[#A1A9B8] sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}

            <div className="mt-8 grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/12 bg-[#171A22] p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#ECEEF2]">
                  <GraduationCap className="h-4 w-4 text-[#34D399]" />
                  EDUCATION
                </div>
                <p className="mt-2 text-sm font-medium text-[#ECEEF2]">
                  {profile.education.degree}
                </p>
                <p className="mt-0.5 text-xs text-[#A1A9B8]">
                  {profile.education.institution}
                </p>
                <p className="mt-1 font-mono text-[11px] text-[#A1A9B8]/75">
                  {profile.education.duration}
                </p>
              </div>

              <div className="rounded-xl border border-white/12 bg-[#171A22] p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#ECEEF2]">
                  <ShieldCheck className="h-4 w-4 text-[#34D399]" />
                  CERTIFICATIONS
                </div>
                <ul className="mt-2 space-y-1.5 text-xs text-[#A1A9B8]">
                  {profile.certifications.map((cert) => (
                    <li key={cert.title} className="leading-snug">
                      <span className="font-medium text-[#ECEEF2]">{cert.title}</span>
                      <span className="block font-mono text-[10px] text-[#A1A9B8]/75">
                        {cert.date}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-white/12 bg-[#171A22] p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] text-[#F87171]">
                  <Award className="h-4 w-4" />
                  RECOGNITION
                </div>
                {profile.awards.map((award) => (
                  <div key={award.title} className="mt-2">
                    <p className="text-sm font-medium text-[#ECEEF2]">
                      {award.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-[#A1A9B8]">
                      {award.organization} · {award.year}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A1A9B8]">
                      {award.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
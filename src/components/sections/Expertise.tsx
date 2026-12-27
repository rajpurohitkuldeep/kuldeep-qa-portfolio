"use client";

import React, { useState } from "react";
import { skillGroups } from "@/data/skills";
import { useSpecMode } from "@/components/motion/SpecModeProvider";

export function Expertise() {
  const { specMode } = useSpecMode();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <section id="expertise" className="spec-outline border-t border-white/10 bg-transparent">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        {specMode && (
          <div className="mb-3 font-mono text-[10px] text-[#818CF8]">
            [SEC-05:EXPERTISE · RESUME-GROUNDED]
          </div>
        )}

        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#34D399] uppercase">
              05 / Technical Expertise
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#ECEEF2]">
              Core QA Capabilities
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#A1A9B8]">
            End-to-end quality coverage across manual validation, automation engineering, and release readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const active = selectedId === group.id;
            return (
              <div
                key={group.id}
                onClick={() => setSelectedId(active ? null : group.id)}
                className={`group cursor-pointer rounded-xl border p-6 transition-colors ${
                  active
                    ? "border-[#34D399]/60 bg-[#1D212C]"
                    : "border-white/12 bg-[#171A22] hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#A1A9B8]">
                  <span>MOD_0{index + 1}</span>
                  <span className="text-[#34D399]">{group.items.length} ITEMS</span>
                </div>

                <h3 className="mt-3 text-lg font-semibold text-[#ECEEF2]">
                  {group.category}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A9B8]">
                  {group.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-white/10 bg-[#0E1015]/80 px-2 py-1 font-mono text-[11px] text-[#ECEEF2]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
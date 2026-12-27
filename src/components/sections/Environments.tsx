"use client";

import React from "react";
import { environments } from "@/data/environments";
import { useSpecMode } from "@/components/motion/SpecModeProvider";

export function Environments() {
  const { specMode } = useSpecMode();

  return (
    <section id="environments" className="spec-outline border-t border-white/10 bg-transparent">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        {specMode && (
          <div className="mb-3 font-mono text-[10px] text-[#818CF8]">
            [SEC-07:ENVIRONMENTS · DOMAIN-EXPOSURE]
          </div>
        )}

        <div className="mb-12">
          <p className="font-mono text-xs tracking-wider text-[#34D399] uppercase">
            07 / Industry &amp; Environment Exposure
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#ECEEF2]">
            Operating Contexts
          </h2>
        </div>

        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {environments.map((env, idx) => (
            <div
              key={env.id}
              className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <span className="font-mono text-xs text-[#A1A9B8]/75 sm:col-span-1">
                0{idx + 1}
              </span>
              <h3 className="text-base font-semibold text-[#ECEEF2] sm:col-span-4">
                {env.label}
              </h3>
              <span className="font-mono text-xs text-[#34D399] sm:col-span-3">
                {env.scope}
              </span>
              <p className="text-sm leading-relaxed text-[#A1A9B8] sm:col-span-4">
                {env.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
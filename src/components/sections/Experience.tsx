"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown, Award } from "lucide-react";
import { experience } from "@/data/experience";
import { useSpecMode } from "@/components/motion/SpecModeProvider";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const { specMode } = useSpecMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [openId, setOpenId] = useState<string | null>(experience[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 75%",
              end: "bottom 80%",
              scrub: 0.4,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="spec-outline border-t border-white/10 bg-transparent"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        {specMode && (
          <div className="mb-3 font-mono text-[10px] text-[#818CF8]">
            [SEC-04:EXPERIENCE · GSAP-TIMELINE · ACCORDION]
          </div>
        )}

        <div className="mb-12">
          <p className="font-mono text-xs tracking-wider text-[#34D399] uppercase">
            04 / Professional Experience
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#ECEEF2]">
            Career Timeline
          </h2>
        </div>

        <div className="relative pl-6 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-[1px] bg-white/12 sm:left-[11px]"
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-[1.5px] origin-top bg-[#34D399] sm:left-[11px]"
          />

          <div className="space-y-5">
            {experience.map((item, idx) => {
              const isOpen = openId === item.id;

              return (
                <article
                  key={item.id}
                  className={`relative rounded-xl border transition-colors ${
                    isOpen
                      ? "border-[#34D399]/40 bg-[#171A22]"
                      : "border-white/12 bg-[#171A22]/85 hover:border-white/25"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[23px] h-2.5 w-2.5 rounded-full border-2 border-[#0E1015] sm:-left-[35px] ${
                      idx === 0 ? "bg-[#34D399]" : "bg-[#818CF8]"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 className="text-lg font-semibold text-[#ECEEF2]">
                          {item.company}
                        </h3>
                        <span className="font-mono text-xs text-[#34D399]">
                          {item.role}
                        </span>
                      </div>

                      {item.context && (
                        <p className="mt-1 font-mono text-xs text-[#A1A9B8]">
                          {item.context}
                        </p>
                      )}

                      {item.award && (
                        <span className="mt-2 inline-flex items-center gap-1.5 rounded bg-[#F87171]/15 px-2 py-0.5 font-mono text-[11px] text-[#F87171]">
                          <Award className="h-3.5 w-3.5" />
                          {item.award}
                        </span>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="hidden font-mono text-xs text-[#A1A9B8] sm:inline">
                        {item.duration}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#A1A9B8] transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#34D399]" : ""
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="border-t border-white/10 px-5 pt-4 pb-6 sm:px-6">
                      <p className="mb-3 font-mono text-xs text-[#A1A9B8] sm:hidden">
                        {item.duration}
                      </p>

                      <ul className="space-y-2.5 text-sm leading-relaxed text-[#A1A9B8]">
                        {item.highlights.map((point, i) => (
                          <li key={i} className="flex gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {item.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-white/10 bg-[#0E1015]/80 px-2.5 py-1 font-mono text-[11px] text-[#ECEEF2]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
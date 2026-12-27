"use client";

import React, { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { projects } from "@/data/projects";
import { useSpecMode } from "@/components/motion/SpecModeProvider";

export function Projects() {
  const { specMode } = useSpecMode();
  const [expandedId, setExpandedId] = useState<string | null>("solarsquare-cx");

  return (
    <section id="projects" className="spec-outline border-t border-white/10 bg-transparent">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        {specMode && (
          <div className="mb-3 font-mono text-[10px] text-[#818CF8]">
            [SEC-08:PROJECTS · EXPANDABLE-CASE-CARDS]
          </div>
        )}

        <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#34D399] uppercase">
              08 / Selected Projects
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#ECEEF2]">
              Project Experience
            </h2>
          </div>
          <p className="font-mono text-xs text-[#A1A9B8]">
            Expand any card for testing contributions &amp; stack
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((project, index) => {
            const isExpanded = expandedId === project.id;
            return (
              <article
                key={project.id}
                className={`rounded-xl border transition-colors ${
                  index === 0 ? "md:col-span-2" : ""
                } ${
                  isExpanded
                    ? "border-[#34D399]/40 bg-[#1D212C]"
                    : "border-white/12 bg-[#171A22] hover:border-white/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : project.id)}
                  aria-expanded={isExpanded}
                  className="flex w-full items-start justify-between gap-4 p-6 text-left"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                      <span className="text-[#A1A9B8]">PRJ_0{index + 1}</span>
                      <span className="text-[#34D399]">{project.domain}</span>
                    </div>
                    <h3 className="mt-2 text-xl font-semibold text-[#ECEEF2]">
                      {project.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[#A1A9B8]">
                      {project.role}
                    </p>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#A1A9B8]">
                      {project.summary}
                    </p>
                  </div>

                  <ChevronDown
                    className={`mt-1 h-4 w-4 shrink-0 text-[#A1A9B8] transition-transform duration-200 ${
                      isExpanded ? "rotate-180 text-[#34D399]" : ""
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="border-t border-white/10 px-6 pt-4 pb-6">
                    {project.screenshot && (
                      <div className="mb-4 overflow-hidden rounded-lg border border-white/10 bg-[#0E1015]">
                        <img
                          src={project.screenshot}
                          alt={`${project.name} preview`}
                          className="h-56 w-full object-cover"
                        />
                      </div>
                    )}

                    <ul className="space-y-2 text-sm leading-relaxed text-[#A1A9B8]">
                      {project.contributions.map((line, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34D399]" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-white/10 bg-[#0E1015]/80 px-2.5 py-1 font-mono text-[11px] text-[#ECEEF2]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {project.externalLink && (
                        <a
                          href={project.externalLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-[#34D399] hover:underline"
                        >
                          Reference
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
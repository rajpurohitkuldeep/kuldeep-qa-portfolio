"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Filter, RotateCcw, Search } from "lucide-react";
import { techNodes, type TechCategory, type TechNode } from "@/data/skills";
import { useSpecMode } from "@/components/motion/SpecModeProvider";

const CATEGORIES: Array<"All" | TechCategory> = [
  "All",
  "Automation & Frameworks",
  "API & Performance",
  "CI/CD & Source Control",
  "Reporting & Diagnostics",
];

export function TechStack() {
  const { specMode } = useSpecMode();
  const [selectedCategory, setSelectedCategory] = useState<"All" | TechCategory>("All");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(techNodes[0]?.id ?? "");

  const filteredNodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return techNodes.filter((node) => {
      const matchesCat =
        selectedCategory === "All" || node.category === selectedCategory;
      const matchesQuery =
        !q ||
        node.name.toLowerCase().includes(q) ||
        node.roleTag.toLowerCase().includes(q) ||
        node.howUsed.toLowerCase().includes(q) ||
        node.whereApplied.some((w) => w.toLowerCase().includes(q)) ||
        node.artifacts.some((a) => a.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, query]);

  const activeNode: TechNode = useMemo(() => {
    return (
      filteredNodes.find((n) => n.id === selectedId) ??
      techNodes.find((n) => n.id === selectedId) ??
      filteredNodes[0] ??
      techNodes[0]
    );
  }, [filteredNodes, selectedId]);

  const handleSelectNode = (nodeId: string) => {
    setSelectedId(nodeId);
  };

  const selectByName = (name: string) => {
    const found = techNodes.find(
      (n) => n.name.toLowerCase() === name.toLowerCase()
    );
    if (found) {
      setSelectedCategory("All");
      setQuery("");
      setSelectedId(found.id);
    }
  };

  const resetFilters = () => {
    setSelectedCategory("All");
    setQuery("");
    setSelectedId(techNodes[0]?.id ?? "");
  };

  if (!activeNode) return null;

  return (
    <section
      id="technology"
      className="spec-outline relative border-t border-white/10 bg-transparent"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
        {specMode && (
          <div className="mb-3 font-mono text-[10px] text-[#818CF8]">
            [SEC-06:TECHNOLOGY · INTERACTIVE-MATRIX · {filteredNodes.length}/{techNodes.length} NODES · ACTIVE: {activeNode.id}]
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs tracking-wider text-[#34D399] uppercase">
              06 / Technology Stack
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#ECEEF2]">
              Tools &amp; Ecosystem Explorer
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A1A9B8]">
              Every node is interactive. Filter by discipline or select any tool card to inspect how it is used, which layers it covers, and what artifacts it produces.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[#A1A9B8]">
            <span>SELECTED:</span>
            <span className="rounded border border-[#34D399]/35 bg-[#34D399]/10 px-2 py-0.5 text-[#34D399]">
              {activeNode.name}
            </span>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Filter tools by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            <span className="mr-1 inline-flex items-center gap-1 font-mono text-[11px] text-[#A1A9B8]">
              <Filter className="h-3.5 w-3.5" />
              SCOPE
            </span>
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                    active
                      ? "border-[#34D399] bg-[#34D399] font-medium text-[#0E1015]"
                      : "border-white/12 bg-[#171A22] text-[#A1A9B8] hover:border-white/30 hover:text-[#ECEEF2]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <label className="relative flex-1 md:w-60">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#A1A9B8]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter tool, layer, use..."
                aria-label="Filter technology stack"
                className="w-full rounded border border-white/12 bg-[#171A22] py-1.5 pr-3 pl-8 font-mono text-xs text-[#ECEEF2] placeholder:text-[#A1A9B8]/65 focus:border-[#34D399] focus:outline-none"
              />
            </label>

            {(selectedCategory !== "All" || query.trim() !== "") && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex cursor-pointer items-center gap-1 rounded border border-white/12 bg-[#171A22] px-2.5 py-1.5 font-mono text-[11px] text-[#A1A9B8] hover:border-white/30 hover:text-[#ECEEF2]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Main Explorer Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Clickable Category Matrix */}
          <div className="space-y-4 lg:col-span-7">
            {filteredNodes.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/15 bg-[#171A22]/75 p-8 text-center">
                <p className="font-mono text-xs text-[#A1A9B8]">
                  No tools match &ldquo;{query}&rdquo; in {selectedCategory}.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-3 cursor-pointer rounded border border-[#34D399] px-3 py-1.5 font-mono text-xs text-[#34D399] hover:bg-[#34D399]/10"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {filteredNodes.map((node, index) => {
                  const isSelected = activeNode.id === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleSelectNode(node.id)}
                      className={`group relative z-10 flex cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-all focus-visible:ring-2 focus-visible:ring-[#34D399] focus-visible:outline-none ${
                        isSelected
                          ? "border-[#34D399]/70 bg-[#1D212C] shadow-[inset_3px_0_0_#34D399]"
                          : "border-white/12 bg-[#171A22] hover:border-white/28 hover:bg-[#1D212C]/80"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                        <span className="text-[#A1A9B8]">
                          NODE_{String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`rounded px-1.5 py-0.5 ${
                            isSelected
                              ? "bg-[#34D399] font-medium text-[#0E1015]"
                              : "bg-[#0E1015]/85 text-[#A1A9B8]"
                          }`}
                        >
                          {node.roleTag}
                        </span>
                      </div>

                      <div className="mt-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-base font-semibold text-[#ECEEF2]">
                            {node.name}
                          </span>
                          <ArrowUpRight
                            className={`h-4 w-4 transition-transform ${
                              isSelected
                                ? "translate-x-0.5 -translate-y-0.5 text-[#34D399]"
                                : "text-[#A1A9B8] group-hover:text-[#ECEEF2]"
                            }`}
                          />
                        </div>
                        <p className="mt-1 font-mono text-[11px] text-[#A1A9B8]">
                          {node.category}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Self-Exploratory Spec Inspector */}
          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="relative rounded-xl border border-white/15 bg-[#171A22] p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px]">
                <span className="text-[#A1A9B8]">CAPABILITY_SPEC</span>
                <span className="text-[#34D399]">{activeNode.category}</span>
              </div>

              <div className="mt-4">
                <span className="font-mono text-[10px] tracking-wider text-[#F87171] uppercase">
                  {activeNode.roleTag}
                </span>
                <h3 className="mt-1 text-2xl font-semibold text-[#ECEEF2]">
                  {activeNode.name}
                </h3>
              </div>

              <div className="mt-5 space-y-5">
                <div>
                  <h4 className="font-mono text-[11px] tracking-wider text-[#A1A9B8] uppercase">
                    How I Use It
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A1A9B8]">
                    {activeNode.howUsed}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <h4 className="font-mono text-[11px] tracking-wider text-[#A1A9B8] uppercase">
                    Where It Applies (Layers &amp; Workflows)
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#ECEEF2]">
                    {activeNode.whereApplied.map((layer) => (
                      <li key={layer} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" />
                        <span>{layer}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <h4 className="font-mono text-[11px] tracking-wider text-[#A1A9B8] uppercase">
                    Typical Outputs &amp; Artifacts
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeNode.artifacts.map((artifact) => (
                      <span
                        key={artifact}
                        className="rounded border border-white/12 bg-[#0E1015]/85 px-2.5 py-1 font-mono text-[11px] text-[#ECEEF2]"
                      >
                        {artifact}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <h4 className="font-mono text-[11px] tracking-wider text-[#A1A9B8] uppercase">
                    Connected Nodes
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeNode.related.map((rel) => (
                      <button
                        key={rel}
                        type="button"
                        onClick={() => selectByName(rel)}
                        className="cursor-pointer rounded border border-[#34D399]/35 bg-[#34D399]/10 px-2.5 py-1 font-mono text-[11px] text-[#34D399] transition-colors hover:bg-[#34D399] hover:font-medium hover:text-[#0E1015]"
                      >
                        {rel}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4">
                  <a
                    href="#expertise"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#ECEEF2] underline-offset-4 hover:text-[#34D399] hover:underline"
                  >
                    Inspect matching QA disciplines in Expertise
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
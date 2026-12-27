"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, FileText, ScanLine } from "lucide-react";
import { profile } from "@/data/profile";
import { getResumeHref, RESUME_FILENAME } from "@/lib/resume";
import { useSpecMode } from "@/components/motion/SpecModeProvider";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "expertise", label: "Expertise" },
  { id: "technology", label: "Technology" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const { specMode, toggleSpecMode } = useSpecMode();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const resumeHref = getResumeHref(profile.resumePath);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/15 bg-[#171A22]/95 backdrop-blur-md"
          : "border-b border-white/10 bg-[#0E1015]/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#"
          className="group flex shrink-0 items-baseline gap-2.5 text-[#ECEEF2]"
        >
          {/* <span className="font-mono text-xs font-medium text-[#34D399]">01</span> */}
          <span className="text-base font-semibold tracking-tight">{profile.name}</span>
          {specMode && (
            <span className="hidden font-mono text-[11px] text-[#818CF8] sm:inline">
              [SEC-01:NAV]
            </span>
          )}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                className={`relative py-2 text-sm tracking-wide transition-colors ${
                  active
                    ? "font-semibold text-[#ECEEF2]"
                    : "font-medium text-[#C5CCD8] hover:text-[#ECEEF2]"
                }`}
              >
                {item.label}
                <span
                  className={`absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#34D399] transition-transform duration-200 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleSpecMode}
            aria-pressed={specMode}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-3.5 py-2 text-xs font-semibold tracking-wide transition-colors ${
              specMode
                ? "border-[#818CF8] bg-[#818CF8] text-[#0E1015]"
                : "border-white/20 bg-[#171A22] text-[#ECEEF2] hover:border-white/35"
            }`}
          >
            <ScanLine className="h-4 w-4" />
            {specMode ? "SPEC: ON" : "Spec View"}
          </button>

          <a
            href={resumeHref}
            download={RESUME_FILENAME}
            className="inline-flex items-center gap-2 rounded-md border border-[#34D399] bg-[#34D399] px-4 py-2 text-xs font-semibold tracking-wide text-[#0E1015] transition-colors hover:border-[#ECEEF2] hover:bg-[#ECEEF2]"
          >
            <FileText className="h-4 w-4" />
            Download Resume
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-[#171A22] text-[#ECEEF2] hover:border-white/35 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/15 bg-[#171A22] px-5 py-5 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? "location" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-base transition-colors ${
                    active
                      ? "bg-[#34D399]/12 font-semibold text-[#34D399]"
                      : "font-medium text-[#ECEEF2] hover:bg-white/5"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="mt-3 flex flex-col gap-2.5 border-t border-white/15 pt-4 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  toggleSpecMode();
                  setMobileOpen(false);
                }}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-white/20 bg-[#0E1015] px-4 py-3 text-sm font-medium text-[#ECEEF2]"
              >
                <ScanLine className="h-4 w-4" />
                {specMode ? "Spec View: ON" : "Spec View: OFF"}
              </button>
              <a
                href={resumeHref}
                download={RESUME_FILENAME}
                onClick={() => setMobileOpen(false)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-[#34D399] px-4 py-3 text-sm font-semibold text-[#0E1015]"
              >
                <FileText className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
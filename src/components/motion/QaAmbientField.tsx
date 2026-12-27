"use client";

import React, { useEffect, useRef, useState } from "react";
import { useSpecMode } from "@/components/motion/SpecModeProvider";

interface QaScene {
  id: string;
  badge: string;
  title: string;
  codeLine: string;
  status: string;
  tone: "pass" | "indigo" | "defect";
  deviceKind: "mobile" | "tablet" | "desktop";
}

interface EdgeCardConfig {
  id: string;
  positionClass: string;
  states: Array<{
    domain: string;
    label: string;
    detail: string;
    tone: "pass" | "indigo" | "defect";
  }>;
}

const QA_SCENES: QaScene[] = [
  {
    id: "mobile-qa",
    badge: "DEVICE_LAB // ANDROID & IOS",
    title: "Mobile App & CX Flow Verification",
    codeLine: 'driver.findElement(AppiumBy.accessibilityId("nakama_handoff")).click();',
    status: "PASS · OS MATRIX",
    tone: "pass",
    deviceKind: "mobile",
  },
  {
    id: "tablet-qa",
    badge: "VIEWPORT // TABLET & SPLIT",
    title: "Responsive Portal & Agent Console Check",
    codeLine: 'await expect(page.locator("[data-testid=\'queue-sync\']")).toBeVisible();',
    status: "SYNCED · 1024px",
    tone: "indigo",
    deviceKind: "tablet",
  },
  {
    id: "desktop-code",
    badge: "LIVE_CODE // IDE & DEBUG",
    title: "Framework Development & Debugging",
    codeLine: "wait.until(ExpectedConditions.elementToBeClickable(checkoutBtn));",
    status: "DEBUGGED · 0 ERRORS",
    tone: "indigo",
    deviceKind: "desktop",
  },
  {
    id: "bug-report",
    badge: "DEFECT_LOG // TRIAGE",
    title: "Bug Reporting & Sanity Alignment",
    codeLine: "SANITY CHECK: handover session mismatch -> retest & verify",
    status: "REVIEW · REDLINE",
    tone: "defect",
    deviceKind: "desktop",
  },
  {
    id: "framework-release",
    badge: "RELEASE_GATE // SIGN-OFF",
    title: "POM Architecture & Release Readiness",
    codeLine: "mvn test -Dsuite=regression.xml && ExtentReport.publish()",
    status: "READY · SIGN-OFF",
    tone: "pass",
    deviceKind: "desktop",
  },
];

// 6 edge-positioned dynamic QA cards (placed along edges, away from the 4 corners)
const EDGE_CARDS: EdgeCardConfig[] = [
  {
    id: "edge-top-left",
    positionClass: "top-20 left-[22%] hidden xl:block",
    states: [
      { domain: "AUTOMATION", label: "POM / PageFactory", detail: "BaseClass & waits synced", tone: "indigo" },
      { domain: "LOGGING", label: "Extent & Listeners", detail: "Failure trace attached", tone: "pass" },
      { domain: "TESTING", label: "Smoke Suite", detail: "Critical paths queued", tone: "pass" },
    ],
  },
  {
    id: "edge-mid-left",
    positionClass: "top-[42%] left-3 hidden lg:block",
    states: [
      { domain: "BUG_TRACKING", label: "Triage Queue", detail: "Escalation retest pending", tone: "defect" },
      { domain: "UI/UX", label: "Handover Flow", detail: "Bot-to-agent state check", tone: "indigo" },
      { domain: "DEVICES", label: "Android 15", detail: "Low-bandwidth profile", tone: "pass" },
    ],
  },
  {
    id: "edge-bottom-left",
    positionClass: "bottom-16 left-[28%] hidden xl:block",
    states: [
      { domain: "LOGGING", label: "Console Audit", detail: "HTTP 200/4xx verified", tone: "pass" },
      { domain: "AUTOMATION", label: "Maven Runner", detail: "Weekly regression profile", tone: "indigo" },
      { domain: "BUG_TRACKING", label: "Sanity Diff", detail: "Alignment check active", tone: "defect" },
    ],
  },
  {
    id: "edge-top-right",
    positionClass: "top-24 right-[22%] hidden xl:block",
    states: [
      { domain: "UI/UX", label: "Viewport Audit", detail: "1440px & 390px parity", tone: "indigo" },
      { domain: "DEVICES", label: "iOS Simulator", detail: "Gesture & scroll lock", tone: "pass" },
      { domain: "LOGGING", label: "Screenshot Hook", detail: "On-fail capture armed", tone: "defect" },
    ],
  },
  {
    id: "edge-mid-right",
    positionClass: "top-[54%] right-3 hidden lg:block",
    states: [
      { domain: "TESTING", label: "API Contract", detail: "Payload & schema check", tone: "pass" },
      { domain: "BUG_TRACKING", label: "Regression Gate", detail: "Residual risk logged", tone: "defect" },
      { domain: "AUTOMATION", label: "XPath Guard", detail: "Dynamic locator stable", tone: "indigo" },
    ],
  },
  {
    id: "edge-bottom-right",
    positionClass: "bottom-14 right-[26%] hidden xl:block",
    states: [
      { domain: "DEVICES", label: "Tablet Split", detail: "Agent console layout", tone: "indigo" },
      { domain: "TESTING", label: "Release Sign-Off", detail: "Checklist verified", tone: "pass" },
      { domain: "LOGGING", label: "Build Digest", detail: "Artifacts archived", tone: "pass" },
    ],
  },
];

function toneHex(tone: "pass" | "indigo" | "defect"): string {
  if (tone === "defect") return "#F87171";
  if (tone === "indigo") return "#818CF8";
  return "#34D399";
}

function QaParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    if (reduced || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const palette = ["rgba(52, 211, 153, 0.45)", "rgba(129, 140, 248, 0.42)", "rgba(248, 113, 113, 0.35)"];
    const count = Math.min(34, Math.max(14, Math.floor((width * height) / 52000)));

    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1.2 + Math.random() * 1.6,
      color: palette[i % palette.length],
    }));

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", onResize, { passive: true });

    const render = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();

          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 135 * 135) {
              const alpha = (1 - Math.sqrt(distSq) / 135) * 0.12;
              ctx.strokeStyle = `rgba(236, 238, 242, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.7;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }
        }
      }
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />;
}

export function QaAmbientField() {
  const { specMode } = useSpecMode();
  const [sceneIndex, setSceneIndex] = useState(0);
  const [edgeTick, setEdgeTick] = useState(0);
  const [typedChars, setTypedChars] = useState(0);

  const scene = QA_SCENES[sceneIndex];

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setTypedChars(scene.codeLine.length);
      return;
    }

    setTypedChars(0);
    const typeTimer = window.setInterval(() => {
      if (document.hidden) return;
      setTypedChars((prev) => {
        if (prev >= scene.codeLine.length) {
          window.clearInterval(typeTimer);
          return prev;
        }
        return prev + 2;
      });
    }, 32);

    const sceneTimer = window.setInterval(() => {
      if (document.hidden) return;
      setSceneIndex((prev) => (prev + 1) % QA_SCENES.length);
    }, 5200);

    return () => {
      window.clearInterval(typeTimer);
      window.clearInterval(sceneTimer);
    };
  }, [sceneIndex, scene.codeLine.length]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const edgeTimer = window.setInterval(() => {
      if (document.hidden) return;
      setEdgeTick((prev) => prev + 1);
    }, 4200);

    return () => window.clearInterval(edgeTimer);
  }, []);

  const accentColor = toneHex(scene.tone);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* QA test-node & assertion-spark particle field */}
      <QaParticleCanvas />

      {/* Synced AI-editorial ambient glows */}
      <div
        className="qa-ambient-glow absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full blur-3xl"
        style={{ background: "var(--qa-glow-b)" }}
      />
      <div
        className="qa-ambient-glow absolute right-[-120px] bottom-[-140px] h-[460px] w-[460px] rounded-full blur-3xl"
        style={{ background: "var(--qa-glow-a)", animationDelay: "-6s" }}
      />

      {/* 6 additional edge-anchored dynamic QA cards (non-corner) */}
      <div
        className={`transition-opacity duration-700 ${
          specMode ? "opacity-45" : "opacity-[0.18]"
        }`}
      >
        {EDGE_CARDS.map((card, idx) => {
          const state = card.states[(edgeTick + idx + sceneIndex) % card.states.length];
          const color = toneHex(state.tone);
          const driftY = ((edgeTick + idx) % 2 === 0 ? -1 : 1) * 6;

          return (
            <div
              key={card.id}
              className={`fixed z-0 w-44 rounded-lg border border-white/10 bg-[#171A22]/85 px-3 py-2 font-mono text-[10px] transition-all duration-700 ${card.positionClass}`}
              style={{
                transform: `translate3d(0, ${driftY}px, 0)`,
                borderColor: `${color}55`,
              }}
            >
              <div className="flex items-center justify-between text-[8px] tracking-wider uppercase" style={{ color }}>
                <span>{state.domain}</span>
                <span>0{idx + 1}</span>
              </div>
              <div className="mt-1 truncate text-[10px] font-medium text-[#ECEEF2]">
                {state.label}
              </div>
              <div className="truncate text-[9px] text-[#A1A9B8]">
                {state.detail}
              </div>
            </div>
          );
        })}
      </div>

      {/* Existing 5-scene QA background stage (kept intact) */}
      <div
        className={`mx-auto flex h-full max-w-7xl items-center justify-between px-6 transition-opacity duration-700 ${
          specMode ? "opacity-30" : "opacity-[0.14]"
        }`}
      >
        <div className="hidden max-w-sm rounded-xl border border-white/10 bg-[#171A22]/85 p-4 font-mono text-[11px] lg:block">
          <div className="flex items-center justify-between text-[10px]" style={{ color: accentColor }}>
            <span>{scene.badge}</span>
            <span>{scene.status}</span>
          </div>
          <div className="mt-2 text-xs font-medium text-[#ECEEF2]">{scene.title}</div>
          <div className="mt-3 rounded bg-[#0E1015]/90 p-2.5 text-[10px] leading-relaxed text-[#A1A9B8]">
            <span>{scene.codeLine.slice(0, typedChars)}</span>
            <span className="ml-0.5 inline-block h-3 w-1.5 animate-pulse bg-[#34D399]" />
          </div>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <div
            className={`rounded-2xl border p-3 transition-all duration-500 ${
              scene.deviceKind === "mobile"
                ? "h-52 w-28 scale-105"
                : scene.deviceKind === "tablet"
                  ? "h-44 w-44"
                  : "h-40 w-64"
            }`}
            style={{
              borderColor: accentColor,
              backgroundColor: "rgba(23, 26, 34, 0.72)",
            }}
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5 font-mono text-[9px] text-[#A1A9B8]">
              <span>{scene.deviceKind.toUpperCase()}</span>
              <span style={{ color: accentColor }}>{scene.tone.toUpperCase()}</span>
            </div>
            <div className="mt-3 space-y-2">
              <div className="h-1.5 w-3/4 rounded-full bg-white/15" />
              <div
                className="h-1.5 w-1/2 rounded-full transition-all duration-500"
                style={{ backgroundColor: accentColor }}
              />
              <div className="mt-4 rounded border border-white/10 bg-[#0E1015]/70 p-2 font-mono text-[9px] text-[#ECEEF2]">
                {scene.id === "bug-report" ? "SANITY: CHECK DIFF" : "ASSERT: OK"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
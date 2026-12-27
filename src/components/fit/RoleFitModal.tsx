"use client";

import { useCallback, useEffect, useState } from "react";
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
  FileText,
  ArrowRight,
  Download,
  Mail,
  Phone,
  ShieldCheck,
  Share2,
} from "lucide-react";
import {
  analyzeJobFit,
  MIN_JD_WORDS,
  PORTFOLIO_CONTACT,
  type FitAnalysisResult,
  type FitTier,
} from "@/lib/jdFitScorer";
import { buildFitReportPdfBlob } from "@/lib/fitReportPdf";
import { buildShareableFitSummary } from "@/lib/shareableFitSummary";

interface RoleFitModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SAMPLE_JDS = [
  {
    label: "Mobile CX + API SDET",
    text: `Role: Senior Mobile CX QA Engineer. We are looking for a Senior QA Engineer / SDET to own end-to-end testing across Android and iOS consumer apps and internal support portals. Key responsibilities include onboarding flows, regression and smoke suites, consumer escalation debugging with cross-functional engineers, API testing using REST Assured/Postman, BDD scenarios, and shift-left Agile pod release sign-offs.`,
  },
  {
    label: "Selenium Java Automation",
    text: `Job Title: Automation SDET (Java & Selenium). Hiring an SDET with strong Java, Selenium WebDriver, Page Object Model (@FindBy), BDD/Cucumber step definitions, TestNG/JUnit, Git/CI-CD pipelines, and REST Assured API automation. You will balance functional/regression testing with framework maintenance, defect triage, root-cause analysis, and release readiness across web and mobile surfaces.`,
  },
  {
    label: "Playwright + Load QA",
    text: `Position: QA Automation & Performance Engineer. Seeking a QA Engineer focused on Playwright end-to-end browser automation, Cypress suites, JMeter/k6 performance and load testing, OWASP security checks, and Kubernetes CI/CD infrastructure for high-traffic web services, plus cross-team debugging and release quality ownership.`,
  },
];

function getScorePalette(score: number) {
  if (score >= 7.5) {
    return {
      bar: "bg-[#34D399]",
      text: "text-[#34D399]",
      ring: "border-[#34D399]/60",
      box: "border-[#34D399]/50 bg-[#34D399]/10",
    };
  }
  if (score >= 5.0) {
    return {
      bar: "bg-[#FACC15]",
      text: "text-[#FACC15]",
      ring: "border-[#FACC15]/60",
      box: "border-[#FACC15]/50 bg-[#FACC15]/10",
    };
  }
  return {
    bar: "bg-[#F87171]",
    text: "text-[#F87171]",
    ring: "border-[#F87171]/60",
    box: "border-[#F87171]/50 bg-[#F87171]/10",
  };
}

const TIER_BADGES: Record<FitTier, string> = {
  Excellent: "border-[#34D399]/45 bg-[#34D399]/15 text-[#34D399]",
  Good: "border-[#34D399]/35 bg-[#34D399]/10 text-[#34D399]",
  Average: "border-[#FACC15]/45 bg-[#FACC15]/15 text-[#FACC15]",
  Low: "border-[#F87171]/45 bg-[#F87171]/15 text-[#F87171]",
};

function sanitizeFilenameSegment(value: string): string {
  return value
    .replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

export function RoleFitModal({ isOpen, onClose }: RoleFitModalProps) {
  const [jdText, setJdText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<FitAnalysisResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [sharedCopied, setSharedCopied] = useState(false);

  const resetModalState = useCallback(() => {
    setJdText("");
    setAnalyzing(false);
    setResult(null);
    setCopied(false);
    setSharedCopied(false);
  }, []);

  const handleClose = useCallback(() => {
    resetModalState();
    onClose();
  }, [onClose, resetModalState]);

  useEffect(() => {
    if (!isOpen) {
      resetModalState();
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, handleClose, resetModalState]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const wordCount = jdText.trim()
    ? jdText.trim().split(/\s+/).filter(Boolean).length
    : 0;
  const charCount = jdText.length;
  const meetsMinimumWords = wordCount >= MIN_JD_WORDS;
  const wordsRemaining = Math.max(0, MIN_JD_WORDS - wordCount);

  const handleAnalyze = () => {
    if (!meetsMinimumWords) return;
    setAnalyzing(true);
    setResult(null);

    window.setTimeout(() => {
      setResult(analyzeJobFit(jdText));
      setAnalyzing(false);
    }, 520);
  };

  const handleCopyReport = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.copyableReport);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard restricted
    }
  };

  const handleCopyShareSummary = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(buildShareableFitSummary(result));
      setSharedCopied(true);
      window.setTimeout(() => setSharedCopied(false), 2000);
    } catch {
      // Clipboard restricted
    }
  };

  const handleDownloadPdf = () => {
    if (!result) return;
    const blob = buildFitReportPdfBlob(result);
    const url = URL.createObjectURL(blob);
    const slug = sanitizeFilenameSegment(result.requirementTitle) || "QA-SDET";
    const link = document.createElement("a");
    link.href = url;
    link.download = `Kuldeep-Singh-${slug}-Fit-Check-Report.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const overallPalette = result ? getScorePalette(result.overallScore) : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="role-fit-title"
    >
      <button
        type="button"
        onClick={handleClose}
        aria-label="Close fit check modal"
        className="absolute inset-0 bg-[#0E1015]/85 backdrop-blur-sm"
      />

      <div className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#171A22] shadow-2xl shadow-black/60">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div>
            <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#34D399]">
              <Sparkles className="h-4 w-4" />
              Role Compatibility Evaluator
            </p>
            <h2
              id="role-fit-title"
              className="mt-1.5 text-xl font-semibold tracking-tight text-white sm:text-2xl"
            >
              Experience &amp; Skill Expertise Fit Check
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Evaluates end-to-end requirements against career history, skills, projects, and tech stack (min. {MIN_JD_WORDS} words, no upper limit).
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="/resume/Kuldeep-Singh-SDET-Resume.pdf"
              download="Kuldeep-Singh-SDET-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-[#34D399] px-3.5 py-2 text-xs font-semibold text-[#0E1015] transition hover:bg-[#34D399]/90 sm:text-sm"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className="rounded-lg border border-white/10 p-2 text-zinc-400 transition hover:border-white/25 hover:bg-white/5 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Direct Contact Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0E1015]/60 px-6 py-2.5 text-xs text-zinc-300">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-semibold text-white">{PORTFOLIO_CONTACT.name}</span>
            <a
              href={`mailto:${PORTFOLIO_CONTACT.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#34D399]"
            >
              <Mail className="h-3.5 w-3.5 text-[#34D399]" />
              {PORTFOLIO_CONTACT.email}
            </a>
            <a
              href={`tel:${PORTFOLIO_CONTACT.phone}`}
              className="inline-flex items-center gap-1.5 hover:text-[#34D399]"
            >
              <Phone className="h-3.5 w-3.5 text-[#818CF8]" />
              {PORTFOLIO_CONTACT.phone}
            </a>
          </div>
          <a
            href="/resume/Kuldeep-Singh-SDET-Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] text-[#34D399] underline-offset-4 hover:underline"
          >
            Open Resume PDF
          </a>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {!result ? (
            <div className="space-y-5">
              <div>
                <p className="mb-2.5 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Sample role specifications (optional)
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {SAMPLE_JDS.map((sample) => (
                    <button
                      key={sample.label}
                      type="button"
                      onClick={() => setJdText(sample.text)}
                      className="rounded-lg border border-white/10 bg-[#0E1015]/80 px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-[#818CF8]/60 hover:text-white"
                    >
                      {sample.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <label
                    htmlFor="jd-input"
                    className="flex items-center gap-1.5 font-medium text-zinc-200"
                  >
                    <FileText className="h-4 w-4 text-[#818CF8]" />
                    End-to-End Requirements &amp; Job Description
                  </label>
                  <span
                    className={`font-mono ${
                      meetsMinimumWords ? "text-[#34D399]" : "text-[#FACC15]"
                    }`}
                  >
                    {wordCount} / {MIN_JD_WORDS}+ words · {charCount} chars
                  </span>
                </div>
                <textarea
                  id="jd-input"
                  value={jdText}
                  onChange={(e) => setJdText(e.target.value)}
                  rows={10}
                  placeholder="Paste the complete job description here (minimum 50 meaningful words) — responsibilities, automation stack, mobile/web platforms, API/BDD expectations, and nice-to-haves..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#0E1015] p-4 text-sm leading-relaxed text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-[#34D399]/60 focus:ring-1 focus:ring-[#34D399]/30"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-zinc-400">
                  {meetsMinimumWords
                    ? "Requirement length verified — ready for full experience & stack evaluation."
                    : `Add ${wordsRemaining} more word${wordsRemaining === 1 ? "" : "s"} to enable Analyze Fit.`}
                </p>

                <button
                  type="button"
                  onClick={handleAnalyze}
                  disabled={!meetsMinimumWords || analyzing}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#34D399] px-5 py-3 text-sm font-semibold text-[#0E1015] transition hover:bg-[#34D399]/90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {analyzing ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#0E1015]/30 border-t-[#0E1015]" />
                      <span>Evaluating Fit...</span>
                    </>
                  ) : (
                    <>
                      <span>Analyze Fit</span>
                      <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Score Banner */}
              <div className="flex flex-col gap-4 rounded-xl border border-white/10 bg-[#0E1015]/80 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider ${TIER_BADGES[result.tier]}`}
                    >
                      {result.tier} Match
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-300">
                      {result.requirementTitle}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white sm:text-xl">
                    {result.verdictTitle}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-zinc-300">
                    {result.verdictSummary}
                  </p>
                </div>

                <div
                  className={`flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-2xl border-2 bg-[#171A22] ${overallPalette?.ring}`}
                >
                  <span className="font-mono text-3xl font-bold leading-none text-white">
                    {result.overallScore.toFixed(1)}
                  </span>
                  <span className="mt-1.5 font-mono text-xs uppercase tracking-wider text-zinc-400">
                    / 10
                  </span>
                </div>
              </div>

              {/* Dimensions */}
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Dimension Breakdown
                </p>
                <div className="grid gap-3.5 sm:grid-cols-2">
                  {result.dimensions.map((dim) => {
                    const palette = getScorePalette(dim.score);
                    return (
                      <div
                        key={dim.id}
                        className="rounded-xl border border-white/10 bg-[#0E1015]/70 p-4"
                      >
                        <div className="flex items-center justify-between gap-2 text-sm">
                          <span className="font-medium text-zinc-100">
                            {dim.label}
                          </span>
                          <span className={`font-mono font-semibold ${palette.text}`}>
                            {dim.score.toFixed(1)}/10
                          </span>
                        </div>
                        <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/10">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${palette.bar}`}
                            style={{ width: `${Math.min(100, dim.score * 10)}%` }}
                          />
                        </div>
                        {dim.matchedSignals.length > 0 ? (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {dim.matchedSignals.slice(0, 4).map((sig) => (
                              <span
                                key={sig}
                                className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-zinc-300"
                              >
                                {sig}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="mt-2 text-xs text-zinc-400">
                            {dim.summary}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Best Evidence Across Entire Portfolio */}
              <div className="space-y-2.5">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#34D399]">
                  <CheckCircle2 className="h-4 w-4" />
                  Matched Experience, Stack &amp; Project Evidence
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {result.matchedEvidence.map((item) => (
                    <div
                      key={item.area}
                      className="rounded-xl border border-white/10 bg-[#0E1015]/60 p-4"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-sm font-semibold text-white">
                          {item.area}
                        </span>
                        <span className="font-mono text-xs text-[#818CF8]">
                          {item.source}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gaps */}
              {result.gaps.length > 0 && (
                <div className="space-y-2.5">
                  <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#FACC15]">
                    <AlertTriangle className="h-4 w-4" />
                    Areas to Clarify / Ramp-Up
                  </p>
                  <div className="space-y-2.5 rounded-xl border border-[#FACC15]/25 bg-[#FACC15]/5 p-4">
                    {result.gaps.map((gap) => (
                      <div key={gap.term} className="text-sm leading-relaxed">
                        <span className="font-semibold text-[#FACC15]">
                          {gap.term}:
                        </span>{" "}
                        <span className="text-zinc-200">{gap.note}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlighted Recommendation Box */}
              <div className={`rounded-xl border-2 p-4 ${overallPalette?.box}`}>
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-white">
                  <ShieldCheck className={`h-4 w-4 ${overallPalette?.text}`} />
                  <span>Hiring Recommendation · {result.tier} Fit</span>
                </div>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-zinc-100">
                  {result.recommendedAction}
                </p>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={resetModalState}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0E1015] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reset</span>
                </button>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyShareSummary}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#818CF8]/35 bg-[#818CF8]/10 px-4 py-2.5 text-sm font-medium text-[#C7D2FE] transition hover:border-[#818CF8]/70 hover:text-white"
                  >
                    {sharedCopied ? (
                      <>
                        <Check className="h-4 w-4 text-[#34D399]" />
                        <span className="text-[#34D399]">Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="h-4 w-4 text-[#818CF8]" />
                        <span>Copy Shareable Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyReport}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:border-[#34D399]/60"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#34D399]" />
                        <span className="text-[#34D399]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-zinc-300" />
                        <span>Copy Fit Report</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#34D399] px-4 py-2.5 text-sm font-semibold text-[#0E1015] transition hover:bg-[#34D399]/90"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Fit Report (PDF)</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
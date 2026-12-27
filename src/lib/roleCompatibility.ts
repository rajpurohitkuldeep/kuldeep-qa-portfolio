export type FitTier =
  | "Excellent"
  | "Good"
  | "Average"
  | "Partial / Needs Review";

export interface RoleFitResult {
  scoreOutOf10: number;
  tier: FitTier;
  confidenceLabel: string;
  wordCount: number;
  truncatedForScan: boolean;
  matchedSignals: string[];
  missingSignals: string[];
  highlights: string[];
  recruiterSummary: string;
}

interface RubricSignal {
  label: string;
  weight: number;
  keywords: string[];
  evidence: string;
}

const PORTFOLIO_RUBRIC: RubricSignal[] = [
  {
    label: "Manual, Functional & Regression QA",
    weight: 1.6,
    keywords: ["manual testing", "functional", "regression", "uat", "test cases", "qa", "quality assurance"],
    evidence: "Core 60% manual & end-to-end verification background across consumer products.",
  },
  {
    label: "Test Automation & SDET (Selenium / Java)",
    weight: 1.6,
    keywords: ["automation", "sdet", "selenium", "java", "page object", "pom", "bdd", "cucumber"],
    evidence: "40% automation focus with Selenium (Java), POM (@FindBy), and BDD workflows.",
  },
  {
    label: "API & Backend Validation",
    weight: 1.3,
    keywords: ["api", "rest assured", "postman", "rest", "payload", "contract testing", "integration"],
    evidence: "REST Assured and API/performance verification experience.",
  },
  {
    label: "Mobile QA (Android & iOS)",
    weight: 1.4,
    keywords: ["android", "ios", "mobile", "app", "capp", "cross-platform", "device"],
    evidence: "Hands-on Android/iOS debugging and release checks (SolarSquare CX & Vehicle Info).",
  },
  {
    label: "CX, Onboarding & Support Migrations",
    weight: 1.2,
    keywords: ["cx", "customer experience", "onboarding", "escalation", "support", "ticketing", "freshchat", "nakama"],
    evidence: "SolarSquare CApp pod onboarding, escalations, and Nakama replacing Freshchat.",
  },
  {
    label: "Shift-Left & Release Readiness",
    weight: 1.1,
    keywords: ["shift-left", "shift left", "ci/cd", "git", "triage", "release", "defect", "jira"],
    evidence: "Shift-left defect prevention, cross-team triage, and Git-based workflows.",
  },
  {
    label: "High-Scale Consumer Platforms",
    weight: 1.0,
    keywords: ["automotive", "fintech", "energy", "solar", "marketplace", "scale", "high-traffic"],
    evidence: "Vehicle Info (CARS24 Group, through June 2026) and SolarSquare CX.",
  },
  {
    label: "AI-Augmented QA & Tooling",
    weight: 0.9,
    keywords: ["ai", "llm", "copilot", "prompt", "ai-assisted", "observability", "telemetry"],
    evidence: "AI-augmented test authoring, triage, and editorial QA telemetry.",
  },
];

const MAX_SCAN_CHARS = 120_000;

function tierFromScore(score: number): { tier: FitTier; confidenceLabel: string } {
  if (score >= 8.5) return { tier: "Excellent", confidenceLabel: "High alignment — strong interview match" };
  if (score >= 6.8) return { tier: "Good", confidenceLabel: "Solid match — minor ramp-up on gaps" };
  if (score >= 4.5) return { tier: "Average", confidenceLabel: "Moderate match — targeted screening advised" };
  return { tier: "Partial / Needs Review", confidenceLabel: "Low keyword overlap — verify domain scope" };
}

export function evaluateRoleCompatibility(rawRequirement: string): RoleFitResult {
  const trimmed = rawRequirement.trim();
  const words = trimmed ? trimmed.split(/\s+/) : [];
  const wordCount = words.length;
  const truncatedForScan = trimmed.length > MAX_SCAN_CHARS;
  const normalized = trimmed.slice(0, MAX_SCAN_CHARS).toLowerCase();

  const matchedSignals: string[] = [];
  const missingSignals: string[] = [];
  const highlights: string[] = [];

  let earnedWeight = 0;
  let totalWeight = 0;

  for (const signal of PORTFOLIO_RUBRIC) {
    totalWeight += signal.weight;
    const hit = signal.keywords.some((kw) => normalized.includes(kw));
    if (hit) {
      earnedWeight += signal.weight;
      matchedSignals.push(signal.label);
      highlights.push(`${signal.label}: ${signal.evidence}`);
    } else {
      missingSignals.push(signal.label);
    }
  }

  // Slight bonus if JD explicitly asks for hybrid manual + automation
  const mentionsHybrid =
    (normalized.includes("manual") && normalized.includes("automat")) ||
    normalized.includes("hybrid");
  const hybridBonus = mentionsHybrid ? 0.6 : 0;

  const rawRatio = totalWeight > 0 ? earnedWeight / totalWeight : 0;
  const scoreOutOf10 = Number(
    Math.min(10, Math.max(1, rawRatio * 9.4 + hybridBonus)).toFixed(1)
  );

  const { tier, confidenceLabel } = tierFromScore(scoreOutOf10);

  const recruiterSummary = [
    `Kuldeep Singh — Role Fit: ${scoreOutOf10}/10 (${tier}).`,
    matchedSignals.length
      ? `Matches: ${matchedSignals.slice(0, 5).join(", ")}.`
      : "Matches: General QA engineering baseline.",
    missingSignals.length
      ? `Verify in screen: ${missingSignals.slice(0, 3).join(", ")}.`
      : "No major rubric gaps detected.",
  ].join(" ");

  return {
    scoreOutOf10,
    tier,
    confidenceLabel,
    wordCount,
    truncatedForScan,
    matchedSignals,
    missingSignals,
    highlights: highlights.slice(0, 4),
    recruiterSummary,
  };
}
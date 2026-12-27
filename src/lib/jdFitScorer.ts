export type FitTier = "Excellent" | "Good" | "Average" | "Low";

export interface DimensionScore {
  id: string;
  label: string;
  score: number; // 0 - 10
  weight: number;
  matchedSignals: string[];
  summary: string;
}

export interface EvidenceMatch {
  area: string;
  source: string;
  detail: string;
  relevanceScore?: number;
}

export interface GapItem {
  term: string;
  note: string;
}

export interface FitAnalysisResult {
  requirementTitle: string;
  overallScore: number; // 0.0 - 10.0
  tier: FitTier;
  verdictTitle: string;
  verdictSummary: string;
  wordCount: number;
  dimensions: DimensionScore[];
  matchedEvidence: EvidenceMatch[];
  gaps: GapItem[];
  recommendedAction: string;
  copyableReport: string;
}

export const MIN_JD_WORDS = 50;

export const PORTFOLIO_CONTACT = {
  name: "Kuldeep Singh",
  role: "Senior QA & SDET",
  email: "rajpurohitkuldeep009@gmail.com",
  phone: "9549805669",
  resumeUrl:
    "https://kuldeep-qa-portfolio.vercel.app/resume/Kuldeep-Singh-SDET-Resume.pdf",
  portfolioUrl: "https://kuldeep-qa-portfolio.vercel.app",
};

interface SignalRule {
  keywords: string[];
  label: string;
  weight?: number;
}

const CORE_QA_SIGNALS: SignalRule[] = [
  { keywords: ["manual testing", "manual qa", "functional testing", "functional"], label: "Manual & Functional QA", weight: 1.3 },
  { keywords: ["regression", "smoke", "sanity"], label: "Regression / Smoke / Sanity", weight: 1.2 },
  { keywords: ["end-to-end", "end to end", "e2e"], label: "End-to-End Testing", weight: 1.3 },
  { keywords: ["test plan", "test strategy", "test case", "test scenario", "test matrix"], label: "Test Planning & Design", weight: 1.1 },
  { keywords: ["bug", "defect", "triage", "jira", "root cause", "escalation"], label: "Defect Triage & Escalations", weight: 1.2 },
  { keywords: ["exploratory", "edge case", "boundary", "negative testing"], label: "Exploratory & Edge-Case QA", weight: 1.0 },
  { keywords: ["uat", "user acceptance", "release", "sign-off", "sign off", "production"], label: "Release & Production QA", weight: 1.1 },
];

const AUTOMATION_SIGNALS: SignalRule[] = [
  { keywords: ["selenium", "webdriver"], label: "Selenium WebDriver", weight: 1.5 },
  { keywords: ["java"], label: "Java", weight: 1.4 },
  { keywords: ["pom", "page object model", "page object", "@findby"], label: "Page Object Model (POM)", weight: 1.3 },
  { keywords: ["rest assured", "restassured", "api testing", "api automation", "postman", "swagger", "rest api"], label: "REST Assured & API Testing", weight: 1.4 },
  { keywords: ["bdd", "cucumber", "gherkin", "step definition"], label: "BDD / Cucumber", weight: 1.2 },
  { keywords: ["testng", "junit", "maven", "gradle"], label: "TestNG / JUnit / Build Tools", weight: 1.0 },
  { keywords: ["automation", "sdet", "framework"], label: "Test Automation / SDET", weight: 1.2 },
  { keywords: ["ci/cd", "jenkins", "github actions", "git"], label: "Git & CI/CD Workflows", weight: 0.9 },
];

const DOMAIN_PLATFORM_SIGNALS: SignalRule[] = [
  { keywords: ["android", "ios", "mobile", "mobile app", "app testing", "capp"], label: "Android & iOS Mobile QA", weight: 1.5 },
  { keywords: ["cx", "customer experience", "customer support", "onboarding", "support portal", "freshchat", "nakama"], label: "CX, Onboarding & Support Flows", weight: 1.5 },
  { keywords: ["web", "web app", "browser", "cross-browser", "responsive"], label: "Web & Cross-Browser QA", weight: 1.2 },
  { keywords: ["consumer", "b2c", "high-traffic", "high traffic", "product", "automotive"], label: "Consumer B2C Platforms", weight: 1.1 },
  { keywords: ["portal", "dashboard", "admin", "crm"], label: "Internal & Support Portals", weight: 1.1 },
  { keywords: ["wordpress", "cms", "lms", "elementor"], label: "CMS / Web Platforms", weight: 0.8 },
];

const OWNERSHIP_PROCESS_SIGNALS: SignalRule[] = [
  { keywords: ["shift-left", "shift left", "early testing"], label: "Shift-Left Testing", weight: 1.3 },
  { keywords: ["agile", "scrum", "sprint", "kanban", "pod"], label: "Agile / Pod Delivery", weight: 1.1 },
  { keywords: ["cross-functional", "cross team", "cross-team", "developers", "product manager", "stakeholder"], label: "Cross-Team Collaboration", weight: 1.2 },
  { keywords: ["debug", "debugging", "log", "charles", "proxy", "network", "devtools", "inspect"], label: "Cross-Platform Debugging", weight: 1.2 },
  { keywords: ["senior", "lead", "mentor", "ownership", "independent"], label: "Senior Ownership", weight: 1.1 },
  { keywords: ["ai", "llm", "voice", "tts", "prompt", "python", "livekit", "elevenlabs"], label: "AI-Augmented QA & Tools", weight: 1.0 },
];

const KNOWN_GAP_CHECKS: Array<{ keywords: string[]; term: string; note: string }> = [
  {
    keywords: ["playwright"],
    term: "Playwright",
    note: "Primary automation history is Selenium (Java) + POM; Playwright ramp-up is typically fast given strong E2E and locator fundamentals.",
  },
  {
    keywords: ["cypress"],
    term: "Cypress",
    note: "Core web automation is Selenium (Java); Cypress/JS-first roles may require brief framework onboarding.",
  },
  {
    keywords: ["jmeter", "k6", "gatling", "loadrunner", "performance testing", "load testing"],
    term: "Performance / Load Testing (JMeter / k6)",
    note: "Not a primary highlighted stack in the portfolio; clarify whether load testing is core or nice-to-have.",
  },
  {
    keywords: ["security testing", "penetration", "pentest", "owasp", "burp"],
    term: "Security / Pentesting",
    note: "Portfolio focuses on functional, API, CX, and automation QA rather than dedicated security testing.",
  },
  {
    keywords: ["kubernetes", "terraform", "aws cdk", "helm", "devops engineer"],
    term: "Deep Cloud / Infra DevOps",
    note: "Strong on QA/release engineering, less focused on dedicated infrastructure/DevOps administration.",
  },
  {
    keywords: ["appium"],
    term: "Appium",
    note: "Strong manual/debugging depth across Android & iOS CX apps; confirm whether automated Appium coverage is mandatory on day one.",
  },
];

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesKeyword(text: string, keyword: string): boolean {
  if (
    keyword.includes(" ") ||
    keyword.includes("-") ||
    keyword.includes("/") ||
    keyword.startsWith("@")
  ) {
    return text.includes(keyword);
  }
  return new RegExp(`\\b${escapeRegex(keyword)}\\b`, "i").test(text);
}

function countKeywordHits(text: string, keywords: string[]): number {
  return keywords.reduce((acc, kw) => acc + (matchesKeyword(text, kw) ? 1 : 0), 0);
}

export function extractRequirementTitle(rawText: string): string {
  const lines = rawText
    .split(/\r?\n/)
    .map((line) => line.replace(/^[-*#•\d.)\s]+/, "").trim())
    .filter(Boolean);

  const rolePatterns = [
    /(?:role|position|job\s*title|hiring(?:\s+for)?|looking\s+for(?:\s+a|\s+an)?)\s*[:\-–]?\s*([A-Za-z0-9/&(),.\s-]{4,70})/i,
    /\b((?:principal|staff|lead|senior|sr\.?|associate|mid-level)?\s*(?:qa|sdet|quality\s+assurance|test|automation|mobile|api|performance|release)\s*(?:engineer|architect|analyst|specialist|lead)(?:\s*[-–/]\s*[A-Za-z0-9+\s]+)?)/i,
  ];

  for (const line of lines.slice(0, 8)) {
    for (const pattern of rolePatterns) {
      const match = line.match(pattern);
      if (match?.[1]) {
        const cleaned = match[1]
          .replace(/\b(with|who|to|that|for|in|at|on|must|have|strong)\b.*$/i, "")
          .replace(/[,:;.\-]+$/, "")
          .trim();
        if (cleaned.length >= 4 && cleaned.length <= 64) {
          return cleaned;
        }
      }
    }
  }

  const lower = rawText.toLowerCase();
  const stackHints: Array<[string[], string]> = [
    [["playwright", "cypress"], "Web Automation QA"],
    [["selenium", "java"], "Selenium Java SDET"],
    [["rest assured", "api testing"], "API & Automation QA"],
    [["android", "ios", "cx"], "Mobile CX QA"],
  ];

  for (const [keywords, title] of stackHints) {
    if (keywords.some((kw) => matchesKeyword(lower, kw))) {
      return title;
    }
  }

  return "QA & SDET Requirement";
}

function scoreGroup(
  text: string,
  rules: SignalRule[],
  baseFloor: number,
  saturationTarget: number
): { score: number; matched: string[] } {
  const matched: string[] = [];
  let weightedHits = 0;

  for (const rule of rules) {
    if (rule.keywords.some((kw) => matchesKeyword(text, kw))) {
      matched.push(rule.label);
      weightedHits += rule.weight ?? 1;
    }
  }

  if (matched.length === 0) {
    return { score: baseFloor, matched: [] };
  }

  const normalized = Math.min(1, weightedHits / saturationTarget);
  const raw = baseFloor + (10 - baseFloor) * Math.pow(normalized, 0.78);
  return {
    score: Math.round(raw * 10) / 10,
    matched,
  };
}

function isGibberishOrLowSignal(text: string, words: string[]): boolean {
  if (words.length < MIN_JD_WORDS) return true;
  const alphaWords = words.filter((w) => /[a-zA-Z]{2,}/.test(w));
  if (alphaWords.length < MIN_JD_WORDS * 0.75) return true;

  const uniqueLower = new Set(alphaWords.map((w) => w.toLowerCase()));
  const diversity = uniqueLower.size / alphaWords.length;
  if (alphaWords.length >= 25 && diversity < 0.28) return true;

  const knownTerms = [
    "test", "testing", "qa", "quality", "automation", "api", "mobile", "android", "ios",
    "web", "selenium", "java", "bdd", "cucumber", "agile", "scrum", "sprint", "bug", "defect",
    "release", "regression", "end-to-end", "e2e", "customer", "experience", "support", "team",
    "experience", "requirements", "responsibilities", "skills", "engineer", "sdet", "ci", "cd",
    "git", "jira", "sql", "rest", "assured", "framework", "verification", "validation", "product",
  ];
  return countKeywordHits(text, knownTerms) === 0;
}

function buildBestEvidenceAcrossPortfolio(text: string): EvidenceMatch[] {
  const candidates: EvidenceMatch[] = [
    {
      area: "Automation & API Engineering",
      source: "SDET Stack · 60% Manual / 40% Automation",
      detail:
        "Selenium WebDriver with Java, Page Object Model (@FindBy), BDD/Cucumber step definitions, shift-left testing, and REST Assured API validation.",
      relevanceScore:
        countKeywordHits(text, [
          "selenium", "java", "pom", "page object", "bdd", "cucumber", "automation",
          "sdet", "framework", "rest assured", "api", "testng", "junit", "ci/cd",
        ]) + 2.2,
    },
    {
      area: "Technical Builder & AI/Voice Systems",
      source: "Portfolio Engineering · sonus & QA Tooling",
      detail:
        "Real-time Python TTS/voice agent pipeline (LiveKit, ElevenLabs), multilingual normalization, UX friction audits, and Next.js/TypeScript full-stack delivery.",
      relevanceScore:
        countKeywordHits(text, [
          "ai", "llm", "python", "voice", "tts", "architecture", "tooling", "debug",
          "performance", "typescript", "next.js", "ux",
        ]) + 2.0,
    },
    {
      area: "CX & Mobile App Pod QA",
      source: "Alphabin Tech Consulting · SolarSquare CX",
      detail:
        "End-to-end CApp pod testing, onboarding flows, Android/iOS debugging, consumer escalations, and Nakama customer support portal replacing Freshchat.",
      relevanceScore:
        countKeywordHits(text, [
          "cx", "customer", "onboarding", "support", "escalation", "capp", "freshchat",
          "nakama", "android", "ios", "mobile",
        ]) + 1.5,
    },
    {
      area: "High-Traffic Consumer QA",
      source: "Vehicle Info. · CARS24 Group (ended June 2026)",
      detail:
        "Functional, regression, smoke, and cross-platform release QA across consumer automotive journeys and live production touchpoints.",
      relevanceScore:
        countKeywordHits(text, [
          "consumer", "automotive", "regression", "release", "production", "web", "mobile", "b2c",
        ]) + 1.2,
    },
    {
      area: "Multi-Domain Release & Delivery QA",
      source: "Kamaldhari · Narola · Weingenious",
      detail:
        "Broad QA ownership across web portals, CMS/WordPress/LMS platforms, defect triage, test planning, and Agile cross-functional release cycles.",
      relevanceScore:
        countKeywordHits(text, [
          "agile", "scrum", "jira", "test plan", "test case", "wordpress", "cms", "lms", "portal",
        ]) + 1.0,
    },
  ];

  const sorted = [...candidates].sort(
    (a, b) => (b.relevanceScore ?? 0) - (a.relevanceScore ?? 0)
  );

  const mustIncludeAreas = [
    "Automation & API Engineering",
    "Technical Builder & AI/Voice Systems",
  ];
  const picked: EvidenceMatch[] = [];

  for (const area of mustIncludeAreas) {
    const match = sorted.find((item) => item.area === area);
    if (match) picked.push(match);
  }

  for (const item of sorted) {
    if (picked.length >= 4) break;
    if (!picked.some((p) => p.area === item.area)) {
      picked.push(item);
    }
  }

  return picked;
}

export function analyzeJobFit(rawText: string): FitAnalysisResult {
  const cleaned = rawText.trim();
  const normalized = cleaned.toLowerCase();
  const words = cleaned ? cleaned.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const requirementTitle = extractRequirementTitle(cleaned);

  if (isGibberishOrLowSignal(normalized, words)) {
    const dimensions: DimensionScore[] = [
      { id: "core-qa", label: "Core QA & Test Strategy", score: 1.0, weight: 30, matchedSignals: [], summary: "Insufficient recognizable QA requirements." },
      { id: "automation", label: "Automation & API Tooling", score: 1.0, weight: 28, matchedSignals: [], summary: "No verifiable automation/API signals." },
      { id: "domain", label: "Domain & Platform Fit", score: 1.0, weight: 24, matchedSignals: [], summary: "No platform/domain requirements detected." },
      { id: "ownership", label: "Ownership & Shift-Left Process", score: 1.0, weight: 18, matchedSignals: [], summary: "No engineering process context found." },
    ];
    const matchedEvidence = buildBestEvidenceAcrossPortfolio("");
    const verdictTitle = "Insufficient Requirement Signal";
    const verdictSummary =
      "The submitted text does not contain enough verifiable engineering or QA requirements (minimum 50 meaningful words required).";
    const recommendedAction =
      "Paste a complete role specification with responsibilities, stack, and domain expectations to generate a valid compatibility score.";

    return {
      requirementTitle,
      overallScore: 1.5,
      tier: "Low",
      verdictTitle,
      verdictSummary,
      wordCount,
      dimensions,
      matchedEvidence,
      gaps: [
        {
          term: "Missing Scope",
          note: "Provide at least 50 words describing testing scope, automation stack, platforms, or team expectations.",
        },
      ],
      recommendedAction,
      copyableReport: [
        `${PORTFOLIO_CONTACT.name} - ${PORTFOLIO_CONTACT.role} - ${requirementTitle} - Fit Check Report`,
        `Score: 1.5 / 10 (Low)`,
        verdictSummary,
        `Recommendation: ${recommendedAction}`,
      ].join("\n"),
    };
  }

  const qa = scoreGroup(normalized, CORE_QA_SIGNALS, 4.2, 4.5);
  const auto = scoreGroup(normalized, AUTOMATION_SIGNALS, 3.8, 4.8);
  const domain = scoreGroup(normalized, DOMAIN_PLATFORM_SIGNALS, 4.0, 4.2);
  const process = scoreGroup(normalized, OWNERSHIP_PROCESS_SIGNALS, 4.4, 3.8);

  const gaps: GapItem[] = KNOWN_GAP_CHECKS.filter((check) =>
    check.keywords.some((kw) => matchesKeyword(normalized, kw))
  ).map(({ term, note }) => ({ term, note }));

  const gapPenalty = Math.min(1.4, gaps.length * 0.35);

  const weighted =
    qa.score * 0.3 +
    auto.score * 0.28 +
    domain.score * 0.24 +
    process.score * 0.18;

  const isQaRelevant =
    qa.matched.length > 0 ||
    auto.matched.length > 0 ||
    domain.matched.length > 0 ||
    /\b(qa|sdet|quality|test|tester|testing)\b/i.test(normalized);

  let overallScore = isQaRelevant
    ? weighted - gapPenalty
    : Math.min(4.2, weighted * 0.55);

  overallScore = Math.max(1.5, Math.min(9.8, Math.round(overallScore * 10) / 10));

  let tier: FitTier = "Low";
  let verdictTitle = "Low Direct Match";
  let verdictSummary =
    "The requirements show limited overlap with Kuldeep's QA/SDET, automation, builder, and multi-domain delivery profile.";
  let recommendedAction =
    "Confirm whether this opening requires dedicated QA/SDET ownership or a separate engineering track before scheduling.";

  if (overallScore >= 8.2) {
    tier = "Excellent";
    verdictTitle = "Excellent Hiring Match";
    verdictSummary =
      "Strong alignment across QA strategy, Selenium/Java/API automation, technical tooling, and multi-platform product delivery.";
    recommendedAction =
      "Strong shortlist candidate — advance to technical & SDET panel review and share the resume directly.";
  } else if (overallScore >= 6.8) {
    tier = "Good";
    verdictTitle = "Good Match";
    verdictSummary =
      "Solid overlap with Kuldeep's manual + automation background and project history, with minor tool-specific ramp-up areas.";
    recommendedAction =
      "Recommended for an intro call to validate automation ratio and clarify secondary framework expectations.";
  } else if (overallScore >= 5.0) {
    tier = "Average";
    verdictTitle = "Average / Partial Match";
    verdictSummary =
      "Core testing fundamentals transfer well, though several specialized requirements sit outside the highlighted stack.";
    recommendedAction =
      "Review flagged gaps with the hiring manager to confirm day-one mandates versus nice-to-have skills.";
  }

  const dimensions: DimensionScore[] = [
    {
      id: "core-qa",
      label: "Core QA & Test Strategy",
      score: qa.score,
      weight: 30,
      matchedSignals: qa.matched,
      summary:
        qa.matched.length > 0
          ? `${qa.matched.length} requirement signal${qa.matched.length > 1 ? "s" : ""} matched directly.`
          : "No explicit manual/functional QA keywords detected.",
    },
    {
      id: "automation",
      label: "Automation & API Tooling",
      score: auto.score,
      weight: 28,
      matchedSignals: auto.matched,
      summary:
        auto.matched.length > 0
          ? `${auto.matched.length} automation/API signal${auto.matched.length > 1 ? "s" : ""} aligned.`
          : "No explicit automation/API stack keywords detected.",
    },
    {
      id: "domain",
      label: "Domain & Platform Fit",
      score: domain.score,
      weight: 24,
      matchedSignals: domain.matched,
      summary:
        domain.matched.length > 0
          ? `${domain.matched.length} platform/domain signal${domain.matched.length > 1 ? "s" : ""} aligned.`
          : "General platform requirements.",
    },
    {
      id: "ownership",
      label: "Ownership & Shift-Left Process",
      score: process.score,
      weight: 18,
      matchedSignals: process.matched,
      summary:
        process.matched.length > 0
          ? `${process.matched.length} process/collaboration signal${process.matched.length > 1 ? "s" : ""} aligned.`
          : "General engineering collaboration expectations.",
    },
  ];

  const matchedEvidence = buildBestEvidenceAcrossPortfolio(normalized);

  const reportLines = [
    `${PORTFOLIO_CONTACT.name} - ${PORTFOLIO_CONTACT.role} - ${requirementTitle} - Fit Check Report`,
    `Contact: ${PORTFOLIO_CONTACT.email} | ${PORTFOLIO_CONTACT.phone}`,
    `Resume: ${PORTFOLIO_CONTACT.resumeUrl}`,
    `Overall Score: ${overallScore.toFixed(1)} / 10 (${tier} Match)`,
    `Verdict: ${verdictTitle}`,
    `Summary: ${verdictSummary}`,
    ``,
    `Dimension Breakdown:`,
    ...dimensions.map(
      (d) => `- ${d.label}: ${d.score.toFixed(1)}/10 (${d.weight}% weight)`
    ),
    ``,
    `Matched Experience & Evidence:`,
    ...matchedEvidence.map((e) => `- ${e.area} (${e.source}): ${e.detail}`),
    ...(gaps.length > 0
      ? [``, `Gaps / Clarify in Interview:`, ...gaps.map((g) => `- ${g.term}: ${g.note}`)]
      : []),
    ``,
    `Recommendation: ${recommendedAction}`,
  ];

  return {
    requirementTitle,
    overallScore,
    tier,
    verdictTitle,
    verdictSummary,
    wordCount,
    dimensions,
    matchedEvidence,
    gaps,
    recommendedAction,
    copyableReport: reportLines.join("\n"),
  };
}
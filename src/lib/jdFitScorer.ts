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

interface EcosystemRule {
  id: string;
  term: string;
  keywords: string[];
  isHardBlockerWhenInTitle: boolean;
  penalty: number;
  note: string;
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
  { keywords: ["playwright"], label: "Playwright (Active)", weight: 1.3 },
  { keywords: ["appium"], label: "Appium (Working Knowledge)", weight: 1.2 },
  { keywords: ["rest assured", "restassured", "api testing", "api automation", "postman", "swagger", "rest api"], label: "REST Assured & API Testing", weight: 1.4 },
  { keywords: ["bdd", "cucumber", "gherkin", "step definition"], label: "BDD / Cucumber", weight: 1.2 },
  { keywords: ["testng", "junit", "maven", "gradle"], label: "TestNG / JUnit / Build Tools", weight: 1.0 },
  { keywords: ["automation", "sdet", "framework"], label: "Test Automation / SDET", weight: 1.2 },
  { keywords: ["ci/cd", "jenkins", "github actions", "git"], label: "Git & CI/CD Workflows", weight: 0.9 },
];

const DOMAIN_PLATFORM_SIGNALS: SignalRule[] = [
  { keywords: ["android", "ios", "mobile", "mobile app", "app testing", "capp", "appium"], label: "Android & iOS Mobile QA", weight: 1.5 },
  { keywords: ["cx", "customer experience", "customer support", "onboarding", "support portal", "freshchat", "nakama"], label: "CX, Onboarding & Support Flows", weight: 1.5 },
  { keywords: ["web", "web app", "browser", "cross-browser", "responsive", "playwright", "selenium"], label: "Web & Cross-Browser QA", weight: 1.2 },
  { keywords: ["consumer", "b2c", "high-traffic", "high traffic", "product", "automotive"], label: "Consumer B2C Platforms", weight: 1.1 },
  { keywords: ["portal", "dashboard", "admin", "crm"], label: "Internal & Support Portals", weight: 1.0 },
  { keywords: ["wordpress", "cms", "lms", "elementor"], label: "CMS / Web Platforms", weight: 0.8 },
];

const OWNERSHIP_PROCESS_SIGNALS: SignalRule[] = [
  { keywords: ["shift-left", "shift left", "early testing"], label: "Shift-Left Testing", weight: 1.3 },
  { keywords: ["performance testing", "load testing", "jmeter", "k6", "gatling", "loadrunner"], label: "Performance & Load Testing", weight: 1.2 },
  { keywords: ["agile", "scrum", "sprint", "kanban", "pod"], label: "Agile / Pod Delivery", weight: 1.1 },
  { keywords: ["cross-functional", "cross team", "cross-team", "developers", "product manager", "stakeholder", "business analyst", "sme"], label: "Cross-Team Collaboration", weight: 1.2 },
  { keywords: ["debug", "debugging", "log", "charles", "proxy", "network", "devtools", "inspect"], label: "Cross-Platform Debugging", weight: 1.2 },
  { keywords: ["senior", "lead", "mentor", "ownership", "independent"], label: "Senior Ownership", weight: 1.1 },
];

// Universal registry of specialized platforms, ERPs, CRMs & tools NOT in Kuldeep's verified work history
const UNVERIFIED_ECOSYSTEMS: EcosystemRule[] = [
  {
    id: "salesforce",
    term: "Salesforce Ecosystem (LWC, Apex, Flow, Sharing Models)",
    keywords: [
      "salesforce",
      "lwc",
      "lightning web component",
      "lightning web components",
      "apex",
      "salesforce flow",
      "soql",
      "sosl",
      "sfdc",
      "certinia",
      "financialforce",
      "managed package",
      "visualforce",
      "sales cloud",
      "service cloud",
    ],
    isHardBlockerWhenInTitle: true,
    penalty: 3.2,
    note: "No hands-on Salesforce, LWC, Apex, Flow, sharing model, or Certinia PSA experience in verified work history. Only general QA fundamentals (regression, UAT, defect triage) transfer.",
  },
  {
    id: "sap",
    term: "SAP / S/4HANA / ABAP",
    keywords: ["sap", "s/4hana", "s4hana", "abap", "sap fiori", "sap hana", "bw/4hana", "ecc"],
    isHardBlockerWhenInTitle: true,
    penalty: 3.2,
    note: "No SAP/ERP implementation or ABAP/Fiori testing experience in verified work history.",
  },
  {
    id: "servicenow",
    term: "ServiceNow",
    keywords: ["servicenow", "itsm", "cmdb", "glide"],
    isHardBlockerWhenInTitle: true,
    penalty: 2.8,
    note: "No hands-on ServiceNow platform administration or workflow testing in verified work history.",
  },
  {
    id: "workday",
    term: "Workday",
    keywords: ["workday", "workday hcm", "eib", "workday studio"],
    isHardBlockerWhenInTitle: true,
    penalty: 3.0,
    note: "No Workday HCM/Finance testing experience in verified work history.",
  },
  {
    id: "dynamics",
    term: "Microsoft Dynamics 365 / Power Platform",
    keywords: ["dynamics 365", "d365", "power platform", "power automate", "power apps", "dataverse"],
    isHardBlockerWhenInTitle: true,
    penalty: 2.8,
    note: "No Dynamics 365 or Power Platform testing experience in verified work history.",
  },
  {
    id: "guidewire",
    term: "Guidewire (PolicyCenter / ClaimCenter)",
    keywords: ["guidewire", "policycenter", "claimcenter", "billingcenter", "gosu"],
    isHardBlockerWhenInTitle: true,
    penalty: 3.0,
    note: "No Guidewire insurance suite testing experience in verified work history.",
  },
  {
    id: "oracle-erp",
    term: "Oracle EBS / NetSuite / PeopleSoft",
    keywords: ["oracle ebs", "netsuite", "peoplesoft", "oracle fusion", "oracle erp"],
    isHardBlockerWhenInTitle: true,
    penalty: 3.0,
    note: "No Oracle ERP / NetSuite / PeopleSoft testing experience in verified work history.",
  },
  {
    id: "mainframe",
    term: "Mainframe / COBOL",
    keywords: ["mainframe", "cobol", "jcl", "cics", "db2 z/os"],
    isHardBlockerWhenInTitle: true,
    penalty: 3.4,
    note: "No Mainframe/COBOL/JCL testing experience in verified work history.",
  },
  {
    id: "embedded",
    term: "Embedded / Firmware / Hardware QA",
    keywords: ["embedded", "firmware", "hil", "can bus", "rtos", "pcb", "hardware testing", "iot device"],
    isHardBlockerWhenInTitle: true,
    penalty: 3.2,
    note: "Portfolio covers software, mobile (Android/iOS), web, and API QA rather than embedded/hardware testing.",
  },
  {
    id: "data-etl",
    term: "Data Engineering / ETL / Warehouse QA",
    keywords: ["etl", "snowflake", "databricks", "pyspark", "airflow", "bigquery", "data warehouse", "informatica"],
    isHardBlockerWhenInTitle: true,
    penalty: 2.6,
    note: "No dedicated ETL/data warehouse pipeline testing highlighted in verified work history.",
  },
  {
    id: "cypress",
    term: "Cypress",
    keywords: ["cypress"],
    isHardBlockerWhenInTitle: false,
    penalty: 0.5,
    note: "Primary automation stack is Selenium (Java) + POM and Playwright; Cypress/JS-first roles require brief framework onboarding.",
  },
  {
    id: "security",
    term: "Security / Pentesting",
    keywords: ["security testing", "penetration", "pentest", "owasp", "burp"],
    isHardBlockerWhenInTitle: false,
    penalty: 1.0,
    note: "Portfolio focuses on functional, API, CX, automation, and performance QA rather than dedicated security testing.",
  },
  {
    id: "devops",
    term: "Deep Cloud / Infra DevOps",
    keywords: ["kubernetes", "terraform", "aws cdk", "helm", "devops engineer"],
    isHardBlockerWhenInTitle: false,
    penalty: 0.8,
    note: "Strong on QA/release engineering, less focused on dedicated infrastructure/DevOps administration.",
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
    /(?:title|role|position|job\s*title|hiring(?:\s+for)?|looking\s+for(?:\s+a|\s+an)?)\s*[:\-–]?\s*([A-Za-z0-9/&(),.\s-]{4,70})/i,
    /\b((?:principal|staff|lead|senior|sr\.?|associate|mid-level)?\s*(?:salesforce|sap|servicenow|workday|dynamics|guidewire|playwright|appium|qa|sdet|quality\s+assurance|test|automation|mobile|api|performance|release)\s*(?:qa|engineer|architect|analyst|specialist|lead)(?:\s*[-–/]\s*[A-Za-z0-9+\s]+)?)/i,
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
    "web", "selenium", "java", "playwright", "appium", "bdd", "cucumber", "agile", "scrum",
    "sprint", "bug", "defect", "release", "regression", "end-to-end", "e2e", "customer",
    "experience", "support", "team", "requirements", "responsibilities", "skills", "engineer",
    "sdet", "uat", "data", "performance", "load",
  ];
  return countKeywordHits(text, knownTerms) === 0;
}

function buildBestEvidenceAcrossPortfolio(
  text: string,
  hasHardEcosystemBlocker: boolean
): EvidenceMatch[] {
  const candidates: EvidenceMatch[] = [
    {
      area: "Selenium, Java, POM & BDD Automation",
      source: "SDET Framework · Web & API Suite",
      detail:
        "Hands-on Selenium WebDriver with Java, Page Object Model (@FindBy) architecture, BDD/Cucumber step definitions, regression suites, and REST Assured API checks.",
      relevanceScore:
        countKeywordHits(text, [
          "selenium", "webdriver", "java", "pom", "page object", "bdd", "cucumber",
          "automation", "sdet", "framework", "rest assured", "api", "testng", "junit",
          "ci/cd", "playwright", "e2e", "end-to-end",
        ]) + 1.5,
    },
    {
      area: "CX & Mobile App Pod QA",
      source: "Alphabin Tech Consulting · SolarSquare CX",
      detail:
        "End-to-end CApp pod testing, onboarding flows, Android/iOS debugging (with Appium working knowledge), consumer escalations, and Nakama support portal replacing Freshchat.",
      relevanceScore: countKeywordHits(text, [
        "cx", "customer", "onboarding", "support", "escalation", "capp", "freshchat",
        "nakama", "android", "ios", "mobile", "appium",
      ]),
    },
    {
      area: "High-Traffic Consumer QA",
      source: "Vehicle Info. · CARS24 Group (ended June 2026)",
      detail:
        "Functional, regression, smoke, and cross-platform release QA across consumer automotive journeys and live production touchpoints.",
      relevanceScore: countKeywordHits(text, [
        "consumer", "automotive", "regression", "release", "production", "web", "mobile", "b2c",
      ]),
    },
    {
      area: "Performance, Load & Release Governance",
      source: "Kamaldhari · Narola · Weingenious",
      detail:
        "Test planning, load/performance handling, UAT coordination, defect triage, persona/role checks, and cross-functional Agile release sign-offs.",
      relevanceScore: countKeywordHits(text, [
        "performance", "load", "jmeter", "k6", "uat", "test plan", "test case", "defect",
        "triage", "business analyst", "sme", "agile", "scrum",
      ]),
    },
  ];

  const sorted = [...candidates].sort(
    (a, b) => (b.relevanceScore ?? 0) - (a.relevanceScore ?? 0)
  );

  if (hasHardEcosystemBlocker) {
    return sorted.filter((c) => (c.relevanceScore ?? 0) > 0).slice(0, 2);
  }

  return sorted.slice(0, 4);
}

export function analyzeJobFit(rawText: string): FitAnalysisResult {
  const cleaned = rawText.trim();
  const normalized = cleaned.toLowerCase();
  const words = cleaned ? cleaned.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const requirementTitle = extractRequirementTitle(cleaned);
  const titleLower = requirementTitle.toLowerCase();

  if (isGibberishOrLowSignal(normalized, words)) {
    const dimensions: DimensionScore[] = [
      { id: "core-qa", label: "Core QA & Test Strategy", score: 1.0, weight: 30, matchedSignals: [], summary: "Insufficient recognizable QA requirements." },
      { id: "automation", label: "Automation & API Tooling", score: 1.0, weight: 28, matchedSignals: [], summary: "No verifiable automation/API signals." },
      { id: "domain", label: "Domain & Platform Fit", score: 1.0, weight: 24, matchedSignals: [], summary: "No platform/domain requirements detected." },
      { id: "ownership", label: "Ownership & Shift-Left Process", score: 1.0, weight: 18, matchedSignals: [], summary: "No engineering process context found." },
    ];
    return {
      requirementTitle,
      overallScore: 1.5,
      tier: "Low",
      verdictTitle: "Insufficient Requirement Signal",
      verdictSummary:
        "The submitted text does not contain enough verifiable engineering or QA requirements (minimum 50 meaningful words required).",
      wordCount,
      dimensions,
      matchedEvidence: [],
      gaps: [
        {
          term: "Missing Scope",
          note: "Provide at least 50 words describing testing scope, automation stack, platforms, or team expectations.",
        },
      ],
      recommendedAction:
        "Paste a complete role specification with responsibilities, stack, and domain expectations to generate a valid compatibility score.",
      copyableReport: `${PORTFOLIO_CONTACT.name} - Insufficient Requirement Signal (1.5/10 Low)`,
    };
  }

  const detectedEcosystems = UNVERIFIED_ECOSYSTEMS.filter((eco) =>
    eco.keywords.some((kw) => matchesKeyword(normalized, kw))
  );

  const hardBlockers = detectedEcosystems.filter(
    (eco) =>
      eco.isHardBlockerWhenInTitle &&
      (eco.keywords.some((kw) => matchesKeyword(titleLower, kw)) ||
        countKeywordHits(normalized, eco.keywords) >= 2)
  );

  const hasHardBlocker = hardBlockers.length > 0;

  const qa = scoreGroup(normalized, CORE_QA_SIGNALS, 2.5, 4.5);
  const auto = scoreGroup(normalized, AUTOMATION_SIGNALS, 1.5, 4.8);
  const domain = scoreGroup(normalized, DOMAIN_PLATFORM_SIGNALS, 1.5, 4.2);
  const process = scoreGroup(normalized, OWNERSHIP_PROCESS_SIGNALS, 2.5, 3.8);

  let domainSummary =
    domain.matched.length > 0
      ? `${domain.matched.length} platform/domain signal${domain.matched.length > 1 ? "s" : ""} aligned.`
      : "General platform requirements.";

  if (hasHardBlocker) {
    domain.score = Math.min(domain.score, 2.2);
    domain.matched = [];
    domainSummary = `Missing required platform: ${hardBlockers.map((h) => h.term).join(", ")}.`;
    if (auto.matched.length === 0) {
      auto.score = Math.min(auto.score, 2.0);
    }
  }

  const totalPenalty = Math.min(
    4.2,
    detectedEcosystems.reduce((sum, eco) => sum + eco.penalty, 0)
  );

  const weighted =
    qa.score * 0.3 +
    auto.score * 0.28 +
    domain.score * 0.24 +
    process.score * 0.18;

  let overallScore = weighted - (hasHardBlocker ? totalPenalty * 0.55 : totalPenalty * 0.4);

  if (hasHardBlocker) {
    overallScore = Math.min(4.2, overallScore);
  }

  overallScore = Math.max(1.5, Math.min(9.8, Math.round(overallScore * 10) / 10));

  let tier: FitTier = "Low";
  let verdictTitle = "Low Direct Match";
  let verdictSummary =
    "The requirements show limited overlap with Kuldeep's verified QA/SDET, mobile/web CX, and automation history.";
  let recommendedAction =
    "Not a direct match for day-one specialized platform requirements. Only proceed if transferable QA fundamentals are acceptable with ramp-up.";

  if (hasHardBlocker) {
    const missingNames = hardBlockers.map((h) => h.term).join(" & ");
    verdictTitle = "Low Direct Match — Missing Core Platform";
    verdictSummary = `This role requires hands-on ${missingNames}, which is not part of Kuldeep's verified work history. Only general QA process skills (test planning, regression, UAT, defect triage) transfer.`;
    recommendedAction = `Hold off on shortlisting for immediate ${missingNames} delivery unless your team provides dedicated platform onboarding.`;
  } else if (overallScore >= 8.2) {
    tier = "Excellent";
    verdictTitle = "Excellent Hiring Match";
    verdictSummary =
      "Strong alignment across QA strategy, Selenium/Java/POM/BDD & Playwright automation, mobile/Appium coverage, performance/load handling, and product delivery.";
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
          ? `${qa.matched.length} transferable QA signal${qa.matched.length > 1 ? "s" : ""} matched.`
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
          : "No verified automation/API stack keywords matched.",
    },
    {
      id: "domain",
      label: "Domain & Platform Fit",
      score: domain.score,
      weight: 24,
      matchedSignals: domain.matched,
      summary: domainSummary,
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

  const matchedEvidence = buildBestEvidenceAcrossPortfolio(normalized, hasHardBlocker);
  const gaps: GapItem[] = detectedEcosystems.map(({ term, note }) => ({
    term,
    note,
  }));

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
    ...(matchedEvidence.length > 0
      ? [
          ``,
          hasHardBlocker
            ? `Transferable QA Experience (Non-Platform-Specific):`
            : `Matched Experience & Evidence:`,
          ...matchedEvidence.map((e) => `- ${e.area} (${e.source}): ${e.detail}`),
        ]
      : []),
    ...(gaps.length > 0
      ? [
          ``,
          `Gaps / Missing Required Experience:`,
          ...gaps.map((g) => `- ${g.term}: ${g.note}`),
        ]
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
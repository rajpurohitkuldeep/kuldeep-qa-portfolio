export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: "testing",
    category: "Core Testing Disciplines",
    description: "End-to-end validation across web, mobile, and cross-platform releases.",
    items: [
      "Manual Testing",
      "Automation Testing",
      "Functional Testing",
      "Regression Testing",
      "Smoke & Sanity Testing",
      "Integration Testing",
      "End-to-End Testing",
      "Cross-Browser Testing",
      "Cross-Platform Testing",
    ],
  },
  {
    id: "automation",
    category: "Automation & Framework Engineering",
    description: "Maintainable, reusable test architecture built for fast weekly regression.",
    items: [
      "Selenium WebDriver",
      "Playwright",
      "Java",
      "TestNG",
      "Maven",
      "Appium",
      "Page Object Model (POM)",
      "Page Factory",
      "Data Driven Testing",
      "Custom XPath",
      "Reusable Components",
      "Explicit Waits",
      "Extent Reports",
      "TestNG Listeners",
    ],
  },
  {
    id: "api-performance",
    category: "API & Performance Testing",
    description: "Service-layer verification and load resilience testing.",
    items: [
      "REST API Testing",
      "Postman",
      "Request/Response Validation",
      "API Automation",
      "Apache JMeter",
      "Load Testing",
      "Stress Testing",
      "Endurance Testing",
    ],
  },
  {
    id: "cicd",
    category: "CI/CD & Version Control",
    description: "Integrated test execution and collaborative source management.",
    items: ["Jenkins", "Git", "GitHub", "GitLab"],
  },
  {
    id: "ai-qa",
    category: "AI-Augmented QA Engineering",
    description: "Using AI to accelerate coverage, test data, and script optimization.",
    items: [
      "AI-Assisted Test Case Generation",
      "Test Scenario Design",
      "Test Data Generation",
      "Automation Script Generation",
      "Test Script Optimization",
      "Defect Analysis",
      "Test Coverage Analysis",
      "QA Documentation",
    ],
  },
  {
    id: "processes",
    category: "QA Processes & Delivery",
    description: "Structured quality practices aligned with agile release cycles.",
    items: [
      "SDLC & STLC",
      "Requirement Analysis",
      "Test Planning",
      "Test Scenario Design",
      "Test Case Development",
      "Defect Lifecycle",
      "Release Validation",
    ],
  },
];

export const techEcosystem = [
  "Selenium WebDriver",
  "Playwright",
  "Java",
  "TestNG",
  "Maven",
  "Appium",
  "Postman",
  "Apache JMeter",
  "Jenkins",
  "Git",
  "GitHub",
  "GitLab",
  "Extent Reports",
  "REST API",
];

export type TechCategory =
  | "Automation & Frameworks"
  | "API & Performance"
  | "CI/CD & Source Control"
  | "Reporting & Diagnostics";

export interface TechNode {
  id: string;
  name: string;
  category: TechCategory;
  roleTag: string;
  howUsed: string;
  whereApplied: string[];
  artifacts: string[];
  related: string[];
}

export const techNodes: TechNode[] = [
  {
    id: "selenium-webdriver",
    name: "Selenium WebDriver",
    category: "Automation & Frameworks",
    roleTag: "Web UI Automation",
    howUsed:
      "Drives browser sessions with Page Object Model / Page Factory, explicit waits, reusable wrappers, and custom XPath locators for dynamic DOM elements.",
    whereApplied: [
      "Weekly regression suites",
      "Cross-browser smoke & sanity checks",
      "Multi-portal workflow verification",
    ],
    artifacts: ["POM page classes", "BaseClass driver lifecycle", "Failure screenshots"],
    related: ["Java", "TestNG", "Maven", "Extent Reports"],
  },
  {
    id: "playwright",
    name: "Playwright",
    category: "Automation & Frameworks",
    roleTag: "Browser Automation",
    howUsed:
      "Supports modern web automation workflows, deterministic element assertions, and multi-context verification where fast browser coverage is needed.",
    whereApplied: [
      "Cross-browser UI validation",
      "End-to-end journey checks",
      "Regression modernization evaluation",
    ],
    artifacts: ["Spec modules", "Trace/assertion checks"],
    related: ["Selenium WebDriver", "Git", "Jenkins"],
  },
  {
    id: "java",
    name: "Java",
    category: "Automation & Frameworks",
    roleTag: "Core Framework Language",
    howUsed:
      "Implements typed test utilities, configuration readers, synchronization helpers, data-driven test loaders, and custom listeners.",
    whereApplied: [
      "Framework architecture",
      "Reusable test libraries",
      "Assertion & retry logic",
    ],
    artifacts: ["Utility helpers", "Config managers", "TestNG listeners"],
    related: ["Selenium WebDriver", "TestNG", "Maven"],
  },
  {
    id: "testng",
    name: "TestNG",
    category: "Automation & Frameworks",
    roleTag: "Execution & Listeners",
    howUsed:
      "Structures test suites, parallel/grouped execution, parameter injection, dependency ordering, and hook-based failure capture.",
    whereApplied: [
      "Smoke, sanity & full regression suites",
      "Release-gate batch runs",
      "Listener-driven diagnostics",
    ],
    artifacts: ["Suite XMLs", "ITestListener hooks", "Execution summaries"],
    related: ["Java", "Maven", "Extent Reports"],
  },
  {
    id: "maven",
    name: "Maven",
    category: "Automation & Frameworks",
    roleTag: "Build & Dependency Control",
    howUsed:
      "Standardizes dependency versions, compiler profiles, surefire/failsafe test invocation, and repeatable local-to-CI builds.",
    whereApplied: [
      "Automated build pipelines",
      "Environment-specific profile runs",
      "Framework portability",
    ],
    artifacts: ["pom.xml profiles", "Reproducible CLI runs"],
    related: ["Java", "TestNG", "Jenkins"],
  },
  {
    id: "appium",
    name: "Appium",
    category: "Automation & Frameworks",
    roleTag: "Mobile Automation",
    howUsed:
      "Automates native and hybrid mobile flows across Android and iOS capabilities, gestures, and device-state assertions (certified Feb 2023).",
    whereApplied: [
      "Mobile regression checks",
      "OS/device matrix validation",
      "Release sanity verification",
    ],
    artifacts: ["Desired-capability configs", "Mobile page objects"],
    related: ["Java", "TestNG", "Git"],
  },
  {
    id: "rest-api",
    name: "REST API",
    category: "API & Performance",
    roleTag: "Contract & Payload QA",
    howUsed:
      "Validates HTTP status codes, JSON/header schemas, authentication states, error boundaries, and UI-to-backend data consistency.",
    whereApplied: [
      "Integration & service-layer checks",
      "Pre-UI defect isolation",
      "Data-integrity verification",
    ],
    artifacts: ["Endpoint checklists", "Negative/boundary cases"],
    related: ["Postman", "Apache JMeter"],
  },
  {
    id: "postman",
    name: "Postman",
    category: "API & Performance",
    roleTag: "API Exploration & Assertions",
    howUsed:
      "Organizes environment variables, auth tokens, chained requests, and response validation scripts for rapid backend debugging.",
    whereApplied: [
      "API smoke & regression collections",
      "Environment-to-environment parity checks",
      "Bug reproduction payloads",
    ],
    artifacts: ["Collections", "Environment specs", "Response logs"],
    related: ["REST API", "Git"],
  },
  {
  id: "rest-assured",
  name: "REST Assured",
  category: "API & Performance",
  roleTag: "API AUTOMATION",
  howUsed:
    "Java-based HTTP/API verification paired with Postman contract checks to validate status codes, payloads, and regression endpoints.",
  whereApplied: [
    "Backend & Service Layer",
    "Regression Suites",
    "CI Release Gates",
  ],
  artifacts: [
    "API Test Specs",
    "Schema & Status Assertions",
    "CI Console Logs",
  ],
  related: ["Postman", "TestNG", "Maven", "Jenkins"],
},
  {
    id: "apache-jmeter",
    name: "Apache JMeter",
    category: "API & Performance",
    roleTag: "Performance & Resilience",
    howUsed:
      "Designs thread groups, ramp-up profiles, timers, and listeners to evaluate throughput, latency, and stability (certified Jun 2025).",
    whereApplied: [
      "Load testing",
      "Stress testing",
      "Endurance / soak validation",
    ],
    artifacts: ["JMX test plans", "Latency & error summaries"],
    related: ["REST API", "Jenkins"],
  },
  {
    id: "jenkins",
    name: "Jenkins",
    category: "CI/CD & Source Control",
    roleTag: "Scheduled & Triggered Runs",
    howUsed:
      "Wires automated regression jobs to build triggers, workspace artifacts, and release-readiness feedback loops.",
    whereApplied: [
      "CI regression orchestration",
      "Build-verification gates",
      "Team visibility & triage",
    ],
    artifacts: ["Pipeline/job configs", "Archived test reports"],
    related: ["Maven", "Git", "Extent Reports"],
  },
  {
    id: "git",
    name: "Git",
    category: "CI/CD & Source Control",
    roleTag: "Branching & Review Hygiene",
    howUsed:
      "Manages feature/framework branches, atomic commits, diff reviews, and clean separation between test code and environment secrets.",
    whereApplied: [
      "Framework version control",
      "Peer code reviews",
      "Release tagging & rollbacks",
    ],
    artifacts: ["Branch workflows", "PR diffs"],
    related: ["GitHub", "GitLab", "Jenkins"],
  },
  {
    id: "github",
    name: "GitHub",
    category: "CI/CD & Source Control",
    roleTag: "Repository Collaboration",
    howUsed:
      "Coordinates pull requests, code review discussions, issue/change tracking, and shared automation standards.",
    whereApplied: [
      "SDET team collaboration",
      "Framework maintenance",
      "Code-quality gates",
    ],
    artifacts: ["Pull requests", "Review comments"],
    related: ["Git", "Jenkins"],
  },
  {
    id: "gitlab",
    name: "GitLab",
    category: "CI/CD & Source Control",
    roleTag: "Source & Pipeline Ecosystem",
    howUsed:
      "Supports repository management, merge-request workflows, and integrated CI/CD visibility across engineering teams.",
    whereApplied: [
      "Versioned test repositories",
      "Merge-request validation",
      "Cross-team handoffs",
    ],
    artifacts: ["Merge requests", "Repo branches"],
    related: ["Git", "Jenkins"],
  },
  {
    id: "extent-reports",
    name: "Extent Reports",
    category: "Reporting & Diagnostics",
    roleTag: "Execution Telemetry & Proof",
    howUsed:
      "Generates structured HTML execution reports with pass/fail breakdowns, stack traces, and attached failure screenshots for fast triage.",
    whereApplied: [
      "Post-run defect analysis",
      "Stakeholder release evidence",
      "Flakiness & regression audits",
    ],
    artifacts: ["HTML run reports", "Embedded screenshots"],
    related: ["TestNG", "Selenium WebDriver", "Jenkins"],
  },
];
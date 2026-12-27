export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  domain: string;
  summary: string;
  technologies: string[];
  contributions: string[];
  screenshot?: string; // Add path like "/projects/solarsquare.png" later
  externalLink?: string;
}

export const projects: ProjectItem[] = [
  {
    id: "solarsquare-cx",
    name: "SolarSquare – Customer Experience (CX) Platform",
    role: "Senior QA Engineer – CX Platform Testing",
    domain: "Energy · Customer Experience",
    summary:
      "End-to-end functional, regression, and mobile compatibility testing across Android, iOS, internal portals, OMS, RM Portal, and the Nakama customer support platform.",
    technologies: ["Android & iOS", "Nakama", "OMS", "RM Portal", "Cloud Emulators", "Physical Devices"],
    contributions: [
      "Validated Nakama support workflows across Console and Agent Portal, including bot configuration, chat journeys, bot-to-agent handover, assignment, group routing, and resolution.",
      "Executed mobile compatibility testing across physical devices, cloud emulators, OS versions, screen sizes, and varying network conditions including poor connectivity.",
      "Conducted post-release sanity testing and release validation to confirm build stability and QA sign-off.",
    ],
  },
  {
    id: "vehicle-info-app",
    name: "Vehicle Info – Multi-Platform RTO Services",
    role: "Senior QA Engineer – Web & Mobile Testing",
    domain: "Automotive · Consumer Services",
    summary:
      "Manual and automated testing across web, Android, and iOS covering vehicle details, challan payments, insurance, RTO services, FASTag recharges, and service history.",
    technologies: ["Selenium WebDriver", "Java", "TestNG", "Maven", "Web, Android & iOS"],
    contributions: [
      "Built a web automation framework from scratch that cut weekly release regression testing to 2 hours, saving roughly 7–8 hours of manual effort per release.",
      "Verified transaction behavior, data accuracy, cross-platform consistency, and integrations across critical user journeys.",
      "Documented defects with supporting evidence and owned release testing and production validation.",
    ],
  },
  {
    id: "swimgds",
    name: "SwimGDS – B2B Global Distribution System",
    role: "Senior QA Engineer – Automation Testing",
    domain: "B2B SaaS · Multi-Portal",
    summary:
      "Selenium WebDriver automation framework covering interconnected Admin, Seller, and Buyer portals with Jenkins CI integration and Extent Reports.",
    technologies: ["Selenium WebDriver", "Java", "TestNG", "Maven", "Page Factory", "Jenkins", "Extent Reports"],
    contributions: [
      "Architected WebDriver setup, BaseClass, reusable methods, explicit waits, configuration management, and custom XPath locators for dynamic elements.",
      "Implemented screenshot capture, Extent Reports, and TestNG listeners integrated with Jenkins for automated regression runs.",
      "Led QA automation collaboration, mentoring team members, reviewing code, triaging defects, and tracking QA milestones.",
    ],
  },
  {
    id: "swimpay",
    name: "SwimPay – Fintech Currency Converter",
    role: "QA Test Engineer – Automation Testing",
    domain: "FinTech · Payments",
    summary:
      "Independent end-to-end QA ownership and Selenium automation for wallet features and real-time multi-currency conversion workflows.",
    technologies: ["Selenium WebDriver", "Java", "TestNG", "Maven", "Page Factory"],
    contributions: [
      "Managed QA planning, test case preparation, automation development, functional, integration, and regression testing independently.",
      "Validated real-time multi-currency conversion, wallet features, and transaction workflows with custom XPath locators and reusable components.",
    ],
  },
  {
    id: "thecuelist",
    name: "TheCueList – Event Management Platform",
    role: "Senior QA Engineer",
    domain: "Event Tech · Web & Mobile",
    summary:
      "Single QA point of contact handling test strategy, manual testing, and Selenium automation across web and mobile applications.",
    technologies: ["Selenium WebDriver", "Java", "TestNG", "Cross-Browser Testing"],
    contributions: [
      "Owned test planning, strategy, and execution across web and mobile platforms.",
      "Communicated directly with clients, developers, and stakeholders while tracking defect resolutions and proposing improvements.",
    ],
  },
];
export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  context?: string;
  highlights: string[];
  technologies: string[];
  award?: string;
}

export const experience: ExperienceItem[] = [
  {
    id: "alphabin",
    company: "Alphabin Technology Consulting",
    role: "Senior QA Engineer",
    duration: "July 2026 – Present",
    context: "Client: SolarSquare Energies · Team: Customer Experience (CX)",
    highlights: [
      "Senior QA Engineer in the Customer Experience (CX) team, responsible for testing customer-facing applications and internal portals.",
      "Executing functional, regression, integration, and end-to-end testing across CX applications and platforms to ensure application reliability and stability.",
      "Validating customer information, application behaviour, and business workflows across customer applications and internal portals to ensure data accuracy and seamless service communication.",
      "Developing and executing comprehensive test cases and scenarios based on business requirements, ensuring application functionality aligns accurately with business expectations.",
      "Managing the complete defect lifecycle including identification, reporting, tracking, retesting, and collaborating with developers and cross-functional teams to drive timely resolutions.",
      "Owning complete QA sign-off for releases by proactively identifying high-risk areas, prioritizing critical path testing, and communicating known issues and residual risks."
    ],
    technologies: ["CX Platform Testing", "Android & iOS", "Nakama", "OMS", "RM Portal", "Regression Testing", "Release Sign-Off"],
  },
  {
    id: "vehicle-info",
    company: "Vehicle Info.",
    role: "Senior QA Engineer",
    duration: "July 2025 – June 2026",
    highlights: [
      "Managed end-to-end QA activities for web and mobile applications, including test case development, maintenance, and release cycles.",
      "Analyzed business and functional requirements to define release testing scope, identify potential risks, and prepare test scenarios, test cases, and test execution plans.",
      "Performed manual and web automation testing using Selenium WebDriver, Java, TestNG, and Maven; developed and maintained automated test scripts for application workflows.",
      "Executed functional, regression, smoke, sanity, cross-platform, and end-to-end testing across supported environments.",
      "Developed a web automation framework from scratch, enabling complete web application regression testing for weekly releases within 2 hours and saving approximately 7–8 hours of manual testing effort per release."
    ],
    technologies: ["Selenium WebDriver", "Java", "TestNG", "Maven", "Manual Testing", "Web & Mobile QA"],
  },
  {
    id: "kamaldhari",
    company: "Kamaldhari Infotech",
    role: "Senior QA Engineer",
    duration: "January 2024 – May 2025",
    highlights: [
      "Performed end-to-end QA activities across SaaS and entertainment domain applications, including functional, regression, and manual testing.",
      "Analyzed requirements, prepared test scenarios, and validated application workflows while collaborating with developers and stakeholders for defect investigation, resolution, and retesting.",
      "Managed project ownership responsibilities, client communication, and overall QA coordination; contributed to POC activities and incorporated client feedback into application validation."
    ],
    technologies: ["SaaS QA", "Manual Testing", "Regression Testing", "POC Validation", "Client Communication"],
  },
  {
    id: "narola",
    company: "Narola Infotech",
    role: "Senior QA Engineer",
    duration: "December 2021 – January 2024",
    context: "Domains: SaaS, Social Networking, FinTech, Logistics, Healthcare",
    highlights: [
      "Worked on multiple application projects across SaaS, social networking, FinTech, logistics, and healthcare domains, gaining experience in diverse application environments.",
      "Performed manual and automation testing using Selenium WebDriver, Java, TestNG, and Maven to validate application functionality and workflows.",
      "Analyzed requirements, prepared test scenarios, executed test cases, developed and maintained automation scripts, and reported defects."
    ],
    technologies: ["Selenium WebDriver", "Java", "TestNG", "Maven", "Page Object Model", "Cross-Domain QA"],
    award: "Best Customer Buddy Award (2023)",
  },
  {
    id: "weingenious",
    company: "Weingenious Technocrats",
    role: "Software Tester",
    duration: "March 2020 – December 2021",
    context: "Exposure: Tanishq, Meraya Diamonds, PHitesh & Co, Physome Ecommerce",
    highlights: [
      "Performed manual testing on e-commerce websites and application workflows, validating product listings, product details, shopping workflows, and user-facing functionalities.",
      "Analyzed functional requirements and prepared and executed test cases to validate application functionality and expected behavior.",
      "Identified and documented defects, coordinated with developers for defect resolution, performed retesting, and conducted regression testing."
    ],
    technologies: ["E-Commerce QA", "Manual Testing", "Regression Testing", "Defect Tracking"],
  },
];
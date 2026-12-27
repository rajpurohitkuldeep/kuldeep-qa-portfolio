export interface EnvironmentItem {
  id: string;
  label: string;
  scope: string;
  detail: string;
}

export const environments: EnvironmentItem[] = [
  {
    id: "cx-platforms",
    label: "Customer Experience (CX) Ecosystems",
    scope: "Enterprise Client Product",
    detail: "Testing interconnected customer apps, internal support portals, bot-to-agent handovers, and release sign-off.",
  },
  {
    id: "ecommerce",
    label: "E-Commerce Platforms",
    scope: "Retail & Jewelry",
    detail: "Validating product catalogs, shopping workflows, and user-facing storefronts including Tanishq and Meraya Diamonds.",
  },
  {
    id: "fintech",
    label: "FinTech & Payments",
    scope: "Transactions & Wallets",
    detail: "End-to-end validation of wallet features, multi-currency conversion, challan payments, and transaction accuracy.",
  },
  {
    id: "saas-b2b",
    label: "SaaS & Multi-Portal B2B",
    scope: "Admin, Seller & Buyer",
    detail: "Cross-portal automation and manual validation across interconnected web applications and client POCs.",
  },
  {
    id: "multi-domain",
    label: "Diverse Industry Exposure",
    scope: "Cross-Vertical",
    detail: "Hands-on testing experience across entertainment, social networking, logistics, healthcare, and automotive RTO services.",
  },
];
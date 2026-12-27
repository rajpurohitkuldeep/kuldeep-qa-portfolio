import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { PORTFOLIO_CONTACT } from "@/lib/jdFitScorer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kuldeep Singh — Senior QA Engineer & SDET",
  description:
    "Senior QA Engineer & SDET specializing in Android/iOS CX testing, Selenium (Java), POM, BDD, REST Assured APIs, and shift-left quality engineering.",
  metadataBase: new URL(PORTFOLIO_CONTACT.portfolioUrl),
  openGraph: {
    title: "Kuldeep Singh — Senior QA Engineer & SDET",
    description:
      "End-to-end QA, CX/mobile pod validation, API & UI automation, and interactive Role Compatibility Evaluator.",
    url: PORTFOLIO_CONTACT.portfolioUrl,
    siteName: "Kuldeep Singh Portfolio",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kuldeep Singh — Senior QA Engineer & SDET",
    description:
      "Interactive JD Fit Check, 60s Recruiter Snapshot, and PDF Fit Reports.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: PORTFOLIO_CONTACT.name,
    jobTitle: "Senior QA Engineer & SDET",
    email: `mailto:${PORTFOLIO_CONTACT.email}`,
    telephone: PORTFOLIO_CONTACT.phone,
    url: PORTFOLIO_CONTACT.portfolioUrl,
    knowsAbout: [
      "Quality Assurance",
      "SDET",
      "Selenium WebDriver",
      "Java",
      "Page Object Model",
      "BDD / Cucumber",
      "REST Assured",
      "Android & iOS Testing",
      "Customer Experience QA",
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      id="top"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#0E1015] font-sans text-zinc-100 antialiased selection:bg-[#34D399]/25 selection:text-[#34D399]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
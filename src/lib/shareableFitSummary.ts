import { PORTFOLIO_CONTACT, type FitAnalysisResult } from "@/lib/jdFitScorer";

export function buildShareableFitSummary(result: FitAnalysisResult): string {
  const topEvidence = result.matchedEvidence
    .slice(0, 3)
    .map((item) => `• ${item.area} (${item.source})`)
    .join("\n");

  const gapLine =
    result.gaps.length > 0
      ? `Clarify: ${result.gaps.map((g) => g.term).join(", ")}`
      : "Clarify: None flagged for core stack";

  return [
    `${PORTFOLIO_CONTACT.name} — ${result.requirementTitle} Fit: ${result.overallScore.toFixed(1)}/10 (${result.tier})`,
    topEvidence,
    gapLine,
    `Contact: ${PORTFOLIO_CONTACT.email} | ${PORTFOLIO_CONTACT.phone}`,
    `Resume: ${PORTFOLIO_CONTACT.resumeUrl}`,
  ].join("\n");
}
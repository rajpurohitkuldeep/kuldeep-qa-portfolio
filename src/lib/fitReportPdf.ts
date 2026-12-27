import { PORTFOLIO_CONTACT, type FitAnalysisResult } from "@/lib/jdFitScorer";

function escapePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function fitSingleLine(text: string, maxChars: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxChars) return clean;
  return `${clean.slice(0, Math.max(0, maxChars - 3)).trimEnd()}...`;
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.replace(/\s+/g, " ").trim().split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    if (!word) continue;
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function scoreRgb(score: number): [number, number, number] {
  if (score >= 7.5) return [0.204, 0.827, 0.6]; // Emerald Green
  if (score >= 5.0) return [0.98, 0.8, 0.082]; // Gold Yellow
  return [0.973, 0.443, 0.443]; // Red
}

function fmt(n: number): string {
  return n.toFixed(3);
}

export function buildFitReportPdfBlob(result: FitAnalysisResult): Blob {
  const pageW = 595.28; // A4
  const pageH = 841.89;
  const marginX = 36;
  const contentW = pageW - marginX * 2;
  const ops: string[] = [];

  // Background (#0E1015)
  ops.push(`0.055 0.063 0.082 rg 0 0 ${fmt(pageW)} ${fmt(pageH)} re f`);

  const [tr, tg, tb] = scoreRgb(result.overallScore);

  // Header Card (#171A22)
  const headerH = 138;
  const headerY = pageH - 34 - headerH;
  ops.push(`0.09 0.102 0.133 rg ${fmt(marginX)} ${fmt(headerY)} ${fmt(contentW)} ${fmt(headerH)} re f`);
  ops.push(`0.22 0.26 0.34 RG 1 w ${fmt(marginX)} ${fmt(headerY)} ${fmt(contentW)} ${fmt(headerH)} re S`);

  // Dedicated right-hand Rating Box (adjusted wider with clean internal spacing)
  const boxW = 126;
  const boxH = 108;
  const boxGap = 18;
  const boxX = marginX + contentW - boxW - 14;
  const boxY = headerY + (headerH - boxH) / 2;

  // Left text column strictly ends at boxX - boxGap (zero overlap)
  const textStartX = marginX + 16;
  const textMaxW = boxX - textStartX - boxGap;

  // Single-line dynamic title scaled so it never crops or clips
  const rawTitle = `${PORTFOLIO_CONTACT.name} - ${PORTFOLIO_CONTACT.role} - ${result.requirementTitle} - Fit Check Report`;
  const titleFontSize = Math.max(8.2, Math.min(11.2, (textMaxW / Math.max(1, rawTitle.length)) * 1.82));
  const titleChars = Math.max(36, Math.floor(textMaxW / (titleFontSize * 0.51)));
  const oneLineTitle = fitSingleLine(rawTitle, titleChars);

  const metaChars = Math.max(42, Math.floor(textMaxW / 4.75));
  const bodyChars = Math.max(36, Math.floor(textMaxW / 4.85));

  ops.push(
    `BT /F2 ${titleFontSize.toFixed(1)} Tf 1 1 1 rg ${fmt(textStartX)} ${fmt(headerY + headerH - 25)} Td (${escapePdfText(oneLineTitle)}) Tj ET`
  );
  ops.push(
    `BT /F1 8.5 Tf 0.76 0.8 0.86 rg ${fmt(textStartX)} ${fmt(headerY + headerH - 44)} Td (${escapePdfText(
      fitSingleLine(
        `Email: ${PORTFOLIO_CONTACT.email}  |  Phone: ${PORTFOLIO_CONTACT.phone}`,
        metaChars
      )
    )}) Tj ET`
  );
  ops.push(
    `BT /F1 8.2 Tf 0.204 0.827 0.6 rg ${fmt(textStartX)} ${fmt(headerY + headerH - 59)} Td (${escapePdfText(
      fitSingleLine(`Resume: ${PORTFOLIO_CONTACT.resumeUrl}`, metaChars)
    )}) Tj ET`
  );

  const verdictLines = wrapText(
    `${result.verdictTitle}: ${result.verdictSummary}`,
    bodyChars
  ).slice(0, 3);
  verdictLines.forEach((line, idx) => {
    ops.push(
      `BT /F1 8.6 Tf 0.87 0.89 0.93 rg ${fmt(textStartX)} ${fmt(headerY + headerH - 79 - idx * 12.5)} Td (${escapePdfText(line)}) Tj ET`
    );
  });

  // Upgraded Rating Box (cleanly aligned, tinted fill, double border, score + tier pill)
  ops.push(`${fmt(tr * 0.14)} ${fmt(tg * 0.14)} ${fmt(tb * 0.14)} rg ${fmt(boxX)} ${fmt(boxY)} ${fmt(boxW)} ${fmt(boxH)} re f`);
  ops.push(`${fmt(tr)} ${fmt(tg)} ${fmt(tb)} RG 1.8 w ${fmt(boxX)} ${fmt(boxY)} ${fmt(boxW)} ${fmt(boxH)} re S`);
  ops.push(`${fmt(tr)} ${fmt(tg)} ${fmt(tb)} RG 0.65 w ${fmt(boxX + 4)} ${fmt(boxY + 4)} ${fmt(boxW - 8)} ${fmt(boxH - 8)} re S`);

  ops.push(`BT /F2 8 Tf ${fmt(tr)} ${fmt(tg)} ${fmt(tb)} rg ${fmt(boxX + 34)} ${fmt(boxY + boxH - 19)} Td (FIT RATING) Tj ET`);
  ops.push(`BT /F2 24 Tf 1 1 1 rg ${fmt(boxX + 20)} ${fmt(boxY + 52)} Td (${escapePdfText(result.overallScore.toFixed(1))}) Tj ET`);
  ops.push(`BT /F1 9.5 Tf 0.84 0.87 0.91 rg ${fmt(boxX + 74)} ${fmt(boxY + 56)} Td (/ 10) Tj ET`);

  const tierLabel = `${result.tier.toUpperCase()} MATCH`;
  const tierOffset = Math.max(12, (boxW - tierLabel.length * 5.2) / 2);
  ops.push(`${fmt(tr * 0.28)} ${fmt(tg * 0.28)} ${fmt(tb * 0.28)} rg ${fmt(boxX + 12)} ${fmt(boxY + 26)} ${fmt(boxW - 24)} 18 re f`);
  ops.push(`BT /F2 8.5 Tf ${fmt(tr)} ${fmt(tg)} ${fmt(tb)} rg ${fmt(boxX + tierOffset)} ${fmt(boxY + 32)} Td (${escapePdfText(tierLabel)}) Tj ET`);
  ops.push(`BT /F1 7.6 Tf 0.75 0.79 0.85 rg ${fmt(boxX + 27)} ${fmt(boxY + 11)} Td (Weighted Rubric) Tj ET`);

  let y = headerY - 22;

  // Dimension Breakdown (2x2 with Green/Gold/Red bars)
  ops.push(`BT /F2 10 Tf 0.88 0.9 0.94 rg ${fmt(marginX)} ${fmt(y)} Td (DIMENSION BREAKDOWN) Tj ET`);
  y -= 12;

  const colGap = 12;
  const cardW = (contentW - colGap) / 2;
  const cardH = 72;

  for (let i = 0; i < result.dimensions.length; i += 2) {
    const rowY = y - cardH;
    for (let c = 0; c < 2; c++) {
      const dim = result.dimensions[i + c];
      if (!dim) continue;
      const x = marginX + c * (cardW + colGap);
      const [dr, dg, db] = scoreRgb(dim.score);
      const pct = Math.max(0, Math.min(1, dim.score / 10));

      ops.push(`0.09 0.102 0.133 rg ${fmt(x)} ${fmt(rowY)} ${fmt(cardW)} ${fmt(cardH)} re f`);
      ops.push(`0.2 0.24 0.31 RG 0.8 w ${fmt(x)} ${fmt(rowY)} ${fmt(cardW)} ${fmt(cardH)} re S`);

      ops.push(`BT /F2 10 Tf 0.96 0.97 0.99 rg ${fmt(x + 11)} ${fmt(rowY + cardH - 19)} Td (${escapePdfText(dim.label)}) Tj ET`);
      ops.push(`BT /F2 10 Tf ${fmt(dr)} ${fmt(dg)} ${fmt(db)} rg ${fmt(x + cardW - 52)} ${fmt(rowY + cardH - 19)} Td (${escapePdfText(dim.score.toFixed(1))}/10) Tj ET`);

      const barX = x + 11;
      const barY = rowY + cardH - 35;
      const barW = cardW - 22;
      ops.push(`0.18 0.2 0.25 rg ${fmt(barX)} ${fmt(barY)} ${fmt(barW)} 6 re f`);
      ops.push(`${fmt(dr)} ${fmt(dg)} ${fmt(db)} rg ${fmt(barX)} ${fmt(barY)} ${fmt(barW * pct)} 6 re f`);

      const signals =
        dim.matchedSignals.length > 0
          ? dim.matchedSignals.slice(0, 3).join(" · ")
          : dim.summary;
      wrapText(signals, 44)
        .slice(0, 2)
        .forEach((line, idx) => {
          ops.push(
            `BT /F1 8.5 Tf 0.72 0.76 0.82 rg ${fmt(x + 11)} ${fmt(rowY + 20 - idx * 11)} Td (${escapePdfText(line)}) Tj ET`
          );
        });
    }
    y = rowY - 10;
  }

  y -= 10;

  // Matched Evidence
  ops.push(`BT /F2 10 Tf 0.204 0.827 0.6 rg ${fmt(marginX)} ${fmt(y)} Td (MATCHED EXPERIENCE, STACK & PROJECT EVIDENCE) Tj ET`);
  y -= 12;

  for (const item of result.matchedEvidence.slice(0, 4)) {
    const lines = wrapText(`${item.area} (${item.source}) - ${item.detail}`, 104);
    const blockH = Math.max(28, lines.length * 12 + 10);
    if (y - blockH < 118) break;

    ops.push(`0.09 0.102 0.133 rg ${fmt(marginX)} ${fmt(y - blockH)} ${fmt(contentW)} ${fmt(blockH)} re f`);
    lines.forEach((line, idx) => {
      ops.push(
        `BT /F1 9 Tf 0.9 0.92 0.95 rg ${fmt(marginX + 11)} ${fmt(y - 14 - idx * 12)} Td (${escapePdfText(line)}) Tj ET`
      );
    });
    y -= blockH + 7;
  }

  // Gaps / Clarifications
  if (result.gaps.length > 0 && y > 125) {
    y -= 4;
    ops.push(`BT /F2 10 Tf 0.98 0.8 0.082 rg ${fmt(marginX)} ${fmt(y)} Td (AREAS TO CLARIFY / RAMP-UP) Tj ET`);
    y -= 12;

    for (const gap of result.gaps.slice(0, 3)) {
      const lines = wrapText(`${gap.term}: ${gap.note}`, 104);
      const blockH = Math.max(24, lines.length * 12 + 8);
      if (y - blockH < 102) break;

      ops.push(`0.14 0.12 0.07 rg ${fmt(marginX)} ${fmt(y - blockH)} ${fmt(contentW)} ${fmt(blockH)} re f`);
      lines.forEach((line, idx) => {
        ops.push(
          `BT /F1 8.8 Tf 0.97 0.91 0.65 rg ${fmt(marginX + 11)} ${fmt(y - 13 - idx * 12)} Td (${escapePdfText(line)}) Tj ET`
        );
      });
      y -= blockH + 6;
    }
  }

  // Highlighted Bottom Recommendation Box
  const recH = 54;
  const recY = 34;
  ops.push(`${fmt(tr * 0.14)} ${fmt(tg * 0.14)} ${fmt(tb * 0.14)} rg ${fmt(marginX)} ${fmt(recY)} ${fmt(contentW)} ${fmt(recH)} re f`);
  ops.push(`${fmt(tr)} ${fmt(tg)} ${fmt(tb)} RG 1.6 w ${fmt(marginX)} ${fmt(recY)} ${fmt(contentW)} ${fmt(recH)} re S`);
  ops.push(`BT /F2 9.5 Tf ${fmt(tr)} ${fmt(tg)} ${fmt(tb)} rg ${fmt(marginX + 14)} ${fmt(recY + recH - 18)} Td (HIRING RECOMMENDATION - ${escapePdfText(result.tier.toUpperCase())} FIT) Tj ET`);
  wrapText(result.recommendedAction, 98)
    .slice(0, 2)
    .forEach((line, idx) => {
      ops.push(
        `BT /F1 9.5 Tf 1 1 1 rg ${fmt(marginX + 14)} ${fmt(recY + recH - 33 - idx * 13)} Td (${escapePdfText(line)}) Tj ET`
      );
    });

  const contentStream = ops.join("\n");

  const objects: string[] = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    `3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 ${fmt(pageW)} ${fmt(pageH)}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj`,
    "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    "5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj",
    `6 0 obj << /Length ${contentStream.length} >> stream\n${contentStream}\nendstream endobj`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += `${obj}\n`;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}
export const RESUME_FILENAME = "Kuldeep-Singh-SDET-Resume.pdf";

export function getResumeHref(rawPath: string): string {
  const normalized = rawPath
    .replace(/^public[\\/]+/i, "/")
    .replace(/\\/g, "/");
  const withLeadingSlash = normalized.startsWith("/")
    ? normalized
    : `/${normalized}`;
  return encodeURI(withLeadingSlash);
}
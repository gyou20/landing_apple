export type SeoValidationIssue = {
  code: string;
  level: "error" | "warning";
  message: string;
};

export function validateSeo(input: { title?: unknown; description?: unknown; canonical?: unknown; body?: unknown }) {
  const issues: SeoValidationIssue[] = [];
  const title = String(input.title ?? "").trim();
  const description = String(input.description ?? "").trim();
  const canonical = String(input.canonical ?? "").trim();
  const body = String(input.body ?? "");
  if (!title) issues.push({ code: "seo-title-missing", level: "error", message: "SEO title을 입력하세요." });
  if (title.length > 60) issues.push({ code: "seo-title-long", level: "warning", message: "SEO title은 60자 이내를 권장합니다." });
  if (!description) issues.push({ code: "seo-description-missing", level: "warning", message: "meta description이 비어 있습니다." });
  if (description.length > 160) issues.push({ code: "seo-description-long", level: "warning", message: "meta description은 160자 이내를 권장합니다." });
  if (canonical && !/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*)(?:\/[^\s]*)?$/.test(canonical) && !/^https?:\/\//.test(canonical)) {
    issues.push({ code: "seo-canonical-invalid", level: "error", message: "canonical은 상대 경로 또는 http(s) URL이어야 합니다." });
  }
  const headings = Array.from(body.matchAll(/<h([1-5])\b[^>]*>/gi), (match) => Number(match[1]));
  const h1Count = headings.filter((level) => level === 1).length;
  if (body && h1Count === 0) issues.push({ code: "heading-h1-missing", level: "warning", message: "본문에 H1이 없습니다." });
  if (h1Count > 1) issues.push({ code: "heading-h1-multiple", level: "warning", message: "본문에 H1이 여러 개입니다." });
  for (let index = 1; index < headings.length; index += 1) {
    if (headings[index] > headings[index - 1] + 1) {
      issues.push({ code: "heading-level-skipped", level: "warning", message: `H${headings[index - 1]} 다음에 H${headings[index]}가 바로 나옵니다.` });
      break;
    }
  }
  if (/<img\b(?![^>]*\balt=)/i.test(body)) issues.push({ code: "image-alt-missing", level: "warning", message: "alt 속성이 없는 이미지가 있습니다." });
  if (/<a\b(?![^>]*\bhref=)/i.test(body)) issues.push({ code: "link-href-missing", level: "warning", message: "href가 없는 링크가 있습니다." });
  return { valid: !issues.some((issue) => issue.level === "error"), issues, headings };
}

const BLOCKED_SCRIPT_PATTERNS: Array<[string, RegExp]> = [
  ["eval", /\beval\s*\(/i],
  ["new-function", /\bnew\s+Function\s*\(/i],
  ["javascript-url", /javascript\s*:/i],
  ["inline-event", /\bon[a-z]+\s*=/i],
  ["cookie-access", /document\.cookie/i],
];

export function validateScript(code: string) {
  const issues: SeoValidationIssue[] = [];
  for (const [codeName, pattern] of BLOCKED_SCRIPT_PATTERNS) {
    if (pattern.test(code)) issues.push({ code: `script-${codeName}`, level: "error", message: `위험 패턴(${codeName})이 감지되었습니다.` });
  }
  const externalUrls = Array.from(code.matchAll(/https?:\/\/[^\s"']+/gi), (match) => match[0]);
  if (externalUrls.length > 5) issues.push({ code: "script-many-external-urls", level: "warning", message: "외부 URL이 많아 성능 검토가 필요합니다." });
  return { valid: !issues.some((issue) => issue.level === "error"), issues, externalUrls };
}

export function normalizeScriptVersion(version: number) {
  return `v${Math.max(1, Math.floor(version))}.0`;
}

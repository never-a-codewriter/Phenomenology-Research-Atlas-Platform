import type { BibliographicReference } from "@/types/atlas";

export interface CitationAuditResult {
  verifiedKeys: string[];
  rejectedKeys: string[];
  fabricatedPageWarnings: string[];
  sanitizedText: string;
  isClean: boolean;
}

const REPLACEMENT_NOTE = "(unverified page omitted; use structural locator)";
const EM_DASH_CHAR = String.fromCharCode(0x2014);
const EN_DASH_CHAR = String.fromCharCode(0x2013);

// Epistemic status and UI metadata tags share hyphenated lowercase syntax with citation keys.
const NON_CITATION_LABELS = new Set<string>([
  "established-scholarship",
  "textual-paraphrase",
  "working-interpretation",
  "open-hypothesis",
  "verified-edition",
  "section-only",
  "unverified-omitted",
  "corpus-deterministic",
  "llm-verified",
  "primary-source",
  "secondary-source",
  "secondary-literature",
  "reference-only",
  "exegetical-baseline",
  "interpretive-synthesis",
  "structural-locator",
  "unverified-page",
]);

function normalizeToken(value: string): string {
  return value
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function isExcludedLabel(key: string, refByKey: Map<string, BibliographicReference>): boolean {
  if (refByKey.has(key)) return false;
  if (NON_CITATION_LABELS.has(key)) return true;
  return /^(?:rq|ag)-\d{2}$/.test(key);
}

function extractSurnameTokens(ref: BibliographicReference): string[] {
  const contributors = [...ref.authors, ...ref.editors];
  const surnames: string[] = [];
  for (const person of contributors) {
    const cleaned = person.replace(/\(.*?\)/g, "").trim();
    if (!cleaned) continue;
    const parts = cleaned.split(/\s+/);
    const last = parts[parts.length - 1];
    if (last && last.length >= 3) {
      surnames.push(normalizeToken(last));
    }
  }
  return surnames;
}

export function auditCitationsAndPages(
  text: string,
  candidateKeys: string[],
  corpusReferences: BibliographicReference[]
): CitationAuditResult {
  const refByKey = new Map<string, BibliographicReference>(
    corpusReferences.map((ref) => [ref.citation_key, ref])
  );

  const discoveredKeys: string[] = [];
  const pushKey = (rawKey: string) => {
    const key = rawKey.trim();
    if (!key || isExcludedLabel(key, refByKey)) return;
    if (!discoveredKeys.includes(key)) {
      discoveredKeys.push(key);
    }
  };

  // Scan bracketed expressions in document order, matching strict [key] and [key, locator] forms.
  const bracketScanRegex = /\[([^\]]+)\]/g;
  for (const match of text.matchAll(bracketScanRegex)) {
    const inner = match[1]?.trim();
    if (!inner) continue;
    if (/^[a-z0-9]+(?:-[a-z0-9]+){1,8}$/.test(inner)) {
      pushKey(inner);
      continue;
    }
    const extendedMatch = /^([a-z0-9]+(?:-[a-z0-9]+){1,8})\s*[,;:]\s*(.+)$/.exec(inner);
    if (extendedMatch) {
      if (extendedMatch[1]) pushKey(extendedMatch[1]);
      if (extendedMatch[2]) {
        for (const segment of extendedMatch[2].split(/[;,]/)) {
          const trimmed = segment.trim();
          if (/^[a-z0-9]+(?:-[a-z0-9]+){1,8}$/.test(trimmed)) {
            pushKey(trimmed);
          }
        }
      }
    }
  }

  for (const candidate of candidateKeys) {
    if (/^[a-z0-9]+(?:-[a-z0-9]+){1,8}$/.test(candidate.trim())) {
      pushKey(candidate);
    } else if (candidate.trim()) {
      const normalizedKey = candidate.trim();
      if (!isExcludedLabel(normalizedKey, refByKey) && !discoveredKeys.includes(normalizedKey)) {
        discoveredKeys.push(normalizedKey);
      }
    }
  }

  const verifiedKeys: string[] = [];
  const rejectedKeys: string[] = [];
  for (const key of discoveredKeys) {
    if (refByKey.has(key)) {
      verifiedKeys.push(key);
    } else {
      rejectedKeys.push(key);
    }
  }

  const fabricatedPageWarnings: string[] = [];
  const pushWarning = (warning: string) => {
    if (!fabricatedPageWarnings.includes(warning)) {
      fabricatedPageWarnings.push(warning);
    }
  };

  const pageTokenPattern = `(?:pp?\\.|SS?\\.)\\s*\\d+(?:\\s*[-${EN_DASH_CHAR}]\\s*\\d+|\\s*ff?\\.?)?`;
  let workingText = text;

  // 1. Page claims placed directly inside bracketed citation keys, e.g. [merleau-ponty-1945-php, p. 42].
  const inlineBracketPageRegex = new RegExp(
    `\\[([a-z0-9]+(?:-[a-z0-9]+){1,8})(\\s*[,;:]\\s*)([^\\]]*?)(${pageTokenPattern})([^\\]]*)\\]`,
    "g"
  );
  workingText = workingText.replace(
    inlineBracketPageRegex,
    (fullMatch, key: string, sep: string, beforePage: string, pageClaim: string, afterPage: string) => {
      if (isExcludedLabel(key, refByKey)) return fullMatch;
      const ref = refByKey.get(key);
      if (ref?.page_verification_status === "verified_edition") {
        return fullMatch;
      }
      const statusLabel = ref ? ref.page_verification_status : "unverified_reference";
      const locatorHint = ref?.structural_locator ?? "structural section locator";
      pushWarning(
        `Unverified page claim "${pageClaim.trim()}" attached to [${key}] (${statusLabel}); use ${locatorHint}.`
      );
      const residualPrefix = beforePage.trim();
      const residualSuffix = afterPage.trim();
      if (!residualPrefix && !residualSuffix) {
        return `[${key}] ${REPLACEMENT_NOTE}`;
      }
      return `[${key}${sep}${beforePage}${REPLACEMENT_NOTE}${afterPage}]`;
    }
  );

  // 2. Page claims immediately following a bracketed citation key, e.g. [merleau-ponty-1945-php] (p. 42) or [key], S. 88.
  const postKeyParenPageRegex = new RegExp(
    `(\\[([a-z0-9]+(?:-[a-z0-9]+){1,8})\\])(\\s*\\(\\s*)(${pageTokenPattern})(\\s*\\))`,
    "g"
  );
  workingText = workingText.replace(
    postKeyParenPageRegex,
    (fullMatch, bracketed: string, key: string, _open: string, pageClaim: string) => {
      if (isExcludedLabel(key, refByKey)) return fullMatch;
      const ref = refByKey.get(key);
      if (ref?.page_verification_status === "verified_edition") {
        return fullMatch;
      }
      const statusLabel = ref ? ref.page_verification_status : "unverified_reference";
      pushWarning(
        `Unverified page claim "${pageClaim.trim()}" attached to [${key}] (${statusLabel}); omitted in favor of structural locator.`
      );
      return `${bracketed} ${REPLACEMENT_NOTE}`;
    }
  );

  const postKeyInlinePageRegex = new RegExp(
    `(\\[([a-z0-9]+(?:-[a-z0-9]+){1,8})\\])(\\s*(?:[,:]\\s*|\\((?:(?!\\b(?:18|19|20)\\d{2}\\b)[^);])*?))(${pageTokenPattern})`,
    "g"
  );
  workingText = workingText.replace(
    postKeyInlinePageRegex,
    (fullMatch, bracketed: string, key: string, connector: string, pageClaim: string) => {
      if (isExcludedLabel(key, refByKey)) return fullMatch;
      const ref = refByKey.get(key);
      if (ref?.page_verification_status === "verified_edition") {
        return fullMatch;
      }
      const statusLabel = ref ? ref.page_verification_status : "unverified_reference";
      pushWarning(
        `Unverified page claim "${pageClaim.trim()}" attached to [${key}] (${statusLabel}); omitted in favor of structural locator.`
      );
      return `${bracketed}${connector}${REPLACEMENT_NOTE}`;
    }
  );

  // 3. Bare parenthetical author/year page citations such as (1945, p. 142) or (Husserl 1952, S. 88).
  const bareYearPageRegex = new RegExp(
    `(\\((?:[^()\\d]{0,45}?)?\\b((?:18|19|20)\\d{2})\\b\\s*[,;:]\\s*)(${pageTokenPattern})(\\s*\\))`,
    "g"
  );
  workingText = workingText.replace(
    bareYearPageRegex,
    (
      fullMatch,
      prefixWithYear: string,
      yearStr: string,
      pageClaim: string,
      closingParen: string,
      offset: number,
      source: string
    ) => {
      const year = Number(yearStr);
      const lookbehind = normalizeToken(
        source.slice(Math.max(0, offset - 60), offset) + " " + prefixWithYear
      );

      const yearMatches = corpusReferences.filter(
        (ref) => ref.publication_year === year || ref.original_year === year
      );
      if (yearMatches.length === 0) {
        return fullMatch;
      }

      const authorFiltered = yearMatches.filter((ref) =>
        extractSurnameTokens(ref).some((surname) => lookbehind.includes(surname))
      );
      const relevantRefs = authorFiltered.length > 0 ? authorFiltered : yearMatches;

      const hasVerifiedEdition = relevantRefs.some(
        (ref) => ref.page_verification_status === "verified_edition"
      );
      const unverifiedRef = relevantRefs.find(
        (ref) => ref.page_verification_status !== "verified_edition"
      );

      if (!hasVerifiedEdition && unverifiedRef) {
        pushWarning(
          `Bare page citation "${fullMatch.trim()}" matches [${unverifiedRef.citation_key}] (${unverifiedRef.page_verification_status}); page number omitted.`
        );
        return `${prefixWithYear}${REPLACEMENT_NOTE}${closingParen}`;
      }
      return fullMatch;
    }
  );

  // 4. Remaining clause-level page claims preceding a citation key or tied to an unpaginated corpus author.
  const standalonePageRegex = new RegExp(
    `(?:\\(\\s*(${pageTokenPattern})\\s*\\)|(\\b${pageTokenPattern}))`,
    "g"
  );
  workingText = workingText.replace(
    standalonePageRegex,
    (
      fullMatch: string,
      parenPage: string | undefined,
      barePage: string | undefined,
      offset: number,
      source: string
    ) => {
      const pageClaim = (parenPage ?? barePage ?? fullMatch).trim();
      const immediateBefore = source.slice(Math.max(0, offset - 60), offset);

      // Skip page spans already validated by an immediately preceding [verified-key] or (Year, p. X) citation.
      if (/\[([a-z0-9]+(?:-[a-z0-9]+){1,8})\]\s*(?:[,;:]\s*|\([^)]*)?$/.test(immediateBefore)) {
        return fullMatch;
      }
      const lastOpenParen = immediateBefore.lastIndexOf("(");
      const lastCloseParen = immediateBefore.lastIndexOf(")");
      if (
        lastOpenParen > lastCloseParen &&
        /\b(?:18|19|20)\d{2}\b/.test(immediateBefore.slice(lastOpenParen))
      ) {
        return fullMatch;
      }

      // Determine enclosing clause boundaries to avoid cross-sentence attribution.
      const beforeSlice = source.slice(0, offset);
      const afterSlice = source.slice(offset + fullMatch.length);
      const clauseStart = Math.max(
        beforeSlice.lastIndexOf(". ") + 2,
        beforeSlice.lastIndexOf("; ") + 2,
        beforeSlice.lastIndexOf("\n") + 1,
        0
      );
      const nextPeriod = afterSlice.indexOf(". ");
      const nextSemi = afterSlice.indexOf("; ");
      const nextNewline = afterSlice.indexOf("\n");
      const endCandidates = [nextPeriod, nextSemi, nextNewline].filter((idx) => idx >= 0);
      const clauseEnd =
        endCandidates.length > 0
          ? offset + fullMatch.length + Math.min(...endCandidates)
          : source.length;

      const clauseText = source.slice(clauseStart, clauseEnd);
      const relativePagePos = offset - clauseStart;

      // Bind to the closest inline [key] within 100 characters in the same clause.
      let nearestKey: string | null = null;
      let nearestDistance = 100;
      for (const keyMatch of clauseText.matchAll(/\[([a-z0-9]+(?:-[a-z0-9]+){1,8})\]/g)) {
        const candidate = keyMatch[1];
        if (!candidate || isExcludedLabel(candidate, refByKey)) continue;
        const keyPos = keyMatch.index ?? 0;
        const distance = Math.abs(keyPos - relativePagePos);
        if (distance <= nearestDistance) {
          nearestDistance = distance;
          nearestKey = candidate;
        }
      }

      if (nearestKey) {
        const ref = refByKey.get(nearestKey);
        if (ref?.page_verification_status === "verified_edition") {
          return fullMatch;
        }
        const statusLabel = ref ? ref.page_verification_status : "unverified_reference";
        pushWarning(
          `Unverified page claim "${pageClaim}" in clause citing [${nearestKey}] (${statusLabel}); omitted in favor of structural locator.`
        );
        return REPLACEMENT_NOTE;
      }

      // Check whether the clause names a corpus author whose references are exclusively non-paginated.
      const normalizedClause = normalizeToken(clauseText);
      const matchingAuthorRefs = corpusReferences.filter((ref) =>
        extractSurnameTokens(ref).some((surname) => normalizedClause.includes(surname))
      );
      if (
        matchingAuthorRefs.length > 0 &&
        matchingAuthorRefs.every((ref) => ref.page_verification_status !== "verified_edition")
      ) {
        const primaryMatch = matchingAuthorRefs[0]!;
        pushWarning(
          `Unverified bare page claim "${pageClaim}" attributed to ${primaryMatch.authors[0] ?? primaryMatch.citation_key} ([${primaryMatch.citation_key}], ${primaryMatch.page_verification_status}); omitted.`
        );
        return REPLACEMENT_NOTE;
      }

      return fullMatch;
    }
  );

  const emDashRegex = new RegExp(`\\s*${EM_DASH_CHAR}\\s*`, "g");
  const sanitizedText = workingText.replace(emDashRegex, ": ");

  return {
    verifiedKeys,
    rejectedKeys,
    fabricatedPageWarnings,
    sanitizedText,
    isClean: rejectedKeys.length === 0 && fabricatedPageWarnings.length === 0,
  };
}

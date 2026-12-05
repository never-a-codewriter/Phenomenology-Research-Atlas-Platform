import { auditCitationsAndPages } from "@/lib/guardrails/citationGuard";
import type {
  AgentAnalysisResponse,
  AgentId,
  AtlasSnapshot,
  BibliographicReference,
  Philosopher,
  PhilosophicalArgument,
  PhilosophicalConcept,
  PrimaryText,
  SecondaryLiterature,
  SymbolicEfficacyPathway,
} from "@/types/atlas";

export interface AgentDefinition {
  id: AgentId;
  code: string;
  title: string;
  germanSubtitle: string;
  responsibility: string;
  epistemicProtocol: string;
  samplePrompts: string[];
}

export const AGENT_DEFINITIONS: AgentDefinition[] = [
  {
    id: "literature-research",
    code: "AG-01",
    title: "Literature & Edition Research Agent",
    germanSubtitle: "Quellen- und Editionsrecherche (EN / FR / DE)",
    responsibility:
      "Retrieves and ranks primary phenomenological editions and peer-reviewed secondary scholarship across French, German, and English, pairing verified page spans or structural locators with LMU Munich thesis chapters.",
    epistemicProtocol:
      "Separates attested bibliographic metadata and established textual summaries from chapter-level thesis hypotheses; enforces verified_edition page spans and section_only structural locators.",
    samplePrompts: [
      "Identify primary and secondary sources bridging Merleau-Ponty's corps propre with Lévi-Strauss's efficacité symbolique.",
      "Which German and French editions ground the distinction between Leib, Körper, and pathic responsivity in ritual experience?",
      "Compile verified literature on bodily habit, monastic ritual discipline, and charismatic healing touch.",
    ],
  },
  {
    id: "conceptual-analysis",
    code: "AG-02",
    title: "Trilingual Conceptual Analysis Agent",
    germanSubtitle: "Dreigliedrige Begriffs- und Strukturfeldanalyse",
    responsibility:
      "Resolves concepts across English, French (term_fr), and German (term_de), traverses taxonomic relations and comparative thinker positions, and sharpens distinctions such as Leib vs. Körper and corps propre vs. corps-objet.",
    epistemicProtocol:
      "Places canonical textual definitions and trilingual terminological boundaries in established findings, reserving cross-tradition synthesis for interpretive analysis.",
    samplePrompts: [
      "Analyze how Merleau-Ponty's la chair and chiasmic écart radicalize Husserl's Leib vs. Körper distinction for material religious symbols.",
      "Trace the conceptual relations linking motor intentionality (je peux / Ich kann), habit, and symbolic efficacy.",
      "Compare Cassirer's symbolische Prägnanz with Lévi-Strauss's efficacité symbolique and Merleau-Ponty's gestural sense.",
    ],
  },
  {
    id: "philosophical-criticism",
    code: "AG-03",
    title: "Dialectical & Cross-Tradition Criticism Agent",
    germanSubtitle: "Dialektische Einwand- und Traditionskritik",
    responsibility:
      "Stages rigorous objections and phenomenological replies across structuralism, semiotic anthropology, Foucauldian genealogy, transcendental phenomenology, and responsive phenomenology.",
    epistemicProtocol:
      "Reconstructs each rival tradition's strongest textual objection faithfully before formulating an embodied phenomenological reply anchored in verified corpus citations.",
    samplePrompts: [
      "Stage Lévi-Strauss's structuralist unconscious objection against Merleau-Ponty's motor-intentional account of Cuna healing.",
      "How does Talal Asad's genealogical critique of Clifford Geertz challenge phenomenological accounts of liturgical symbols?",
      "Evaluate Husserlian transcendental cautions against late Merleau-Ponty's ontology of la chair and Waldenfels's pathic Widerfahrnis.",
    ],
  },
  {
    id: "argument-mapping",
    code: "AG-04",
    title: "Inferential & Pathway Mapping Agent",
    germanSubtitle: "Argumentations- und Wirksamkeitspfad-Rekonstruktion",
    responsibility:
      "Constructs formal premise-conclusion reconstructions from corpus arguments, identifies mediating concepts, and maps inferential links onto concrete ritual symbolic-efficacy pathways.",
    epistemicProtocol:
      "Distinguishes exegetical premises reconstructed from primary texts from constructive bridge inferences connecting phenomenology to ritual ethnography.",
    samplePrompts: [
      "Map the premises, mediating concept, and ritual pathway for Merleau-Ponty's motor intentionality argument in relation to Cuna healing.",
      "Reconstruct the sacramental expression argument and trace how Eucharistic incorporation overcomes cognitivist sign theory.",
      "Map Csordas's somatic modes of attention argument and its inferential links to intercorporeal laying-on of hands.",
    ],
  },
  {
    id: "writing-review",
    code: "AG-05",
    title: "Phenomenological Writing & Citation Audit Agent",
    germanSubtitle: "Terminologie-, Epistemik- und Zitationsprüfung",
    responsibility:
      "Audits academic thesis drafts for French/German terminological precision, clear separation between exegesis and thesis claims, and strict citation and page-number verification.",
    epistemicProtocol:
      "Flags conflations of Leib/Körper or corps propre/corps-objet, detects unmarked interpretive leaps, rejects unverified citation keys, and strips fabricated page numbers.",
    samplePrompts: [
      "In Phenomenology of Perception [merleau-ponty-1945-php, p. 142], Merleau-Ponty proves that the physical Körper directly enacts Byzantine icon veneration through symbolic efficacy [levi-strauss-1949-efficacite] (pp. 5-27).",
      "Husserl (1952, S. 88) equates Leib with anatomical tissue, while [unverified-smith-2021] shows that Geertz [geertz-1966-cultural-system] (pp. 1-46) anticipates carnal hermeneutics.",
      "Building on Merleau-Ponty's analysis of corps propre and habitude [merleau-ponty-1945-php], I propose as a working interpretation that liturgical kneeling dilates the body schema alongside Csordas's somatic modes of attention [csordas-1990-embodiment] (pp. 5-47).",
    ],
  },
];

export interface RunAgentInput {
  agentId: AgentId;
  prompt: string;
  focalConceptSlug?: string;
  philosopherSlugs?: string[];
  draftText?: string;
}

interface InternalAgentDraft {
  establishedFindings: string;
  interpretiveAnalysis: string;
  candidateKeys: string[];
  structuredPayload: Record<string, unknown>;
}

interface CriticObjectionEntry {
  id: string;
  keywords: string[];
  philosopherSlugs: string[];
  conceptSlugs: string[];
  challenger: string;
  targetClaim: string;
  objectionType: string;
  critique: string;
  phenomenologicalReply: string;
  citationKey: string;
  secondaryCitationKeys: string[];
}

const EM_DASH_CHAR = String.fromCharCode(0x2014);

const STOPWORDS = new Set<string>([
  "about",
  "across",
  "after",
  "against",
  "also",
  "among",
  "analysis",
  "analyze",
  "argue",
  "argues",
  "avec",
  "between",
  "both",
  "compare",
  "compile",
  "concept",
  "concepts",
  "dans",
  "does",
  "durch",
  "eine",
  "einer",
  "explain",
  "from",
  "have",
  "into",
  "more",
  "oder",
  "only",
  "over",
  "pour",
  "show",
  "shows",
  "some",
  "such",
  "that",
  "their",
  "them",
  "then",
  "there",
  "these",
  "they",
  "this",
  "through",
  "trace",
  "uber",
  "under",
  "upon",
  "what",
  "when",
  "where",
  "which",
  "while",
  "with",
  "within",
  "without",
]);

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizePrompt(text: string): string[] {
  const normalized = normalizeSearch(text);
  const rawTokens = normalized.split(/[^a-z0-9-]+/).filter(Boolean);
  const unique: string[] = [];
  for (const token of rawTokens) {
    if (token.length < 3) continue;
    if (STOPWORDS.has(token)) continue;
    if (!unique.includes(token)) {
      unique.push(token);
    }
  }
  return unique;
}

function formatReferenceLocator(ref: BibliographicReference): string {
  if (ref.page_verification_status === "verified_edition" && ref.pages_verified) {
    return `pp. ${ref.pages_verified}`;
  }
  return ref.structural_locator ?? "Structural edition locator";
}

function resolveArgumentCitationKey(
  arg: PhilosophicalArgument,
  snapshot: AtlasSnapshot
): string | null {
  if (arg.primary_text_id) {
    const pt = snapshot.primaryTexts.find((item) => item.id === arg.primary_text_id);
    if (pt?.citation_key) return pt.citation_key;
    const ref = pt
      ? snapshot.references.find((r) => r.id === pt.bibliographic_ref_id)
      : undefined;
    if (ref) return ref.citation_key;
  }
  if (arg.secondary_lit_id) {
    const sl = snapshot.secondaryLiterature.find((item) => item.id === arg.secondary_lit_id);
    if (sl?.citation_key) return sl.citation_key;
    const ref = sl
      ? snapshot.references.find((r) => r.id === sl.bibliographic_ref_id)
      : undefined;
    if (ref) return ref.citation_key;
  }
  return null;
}

function resolveMatchedPhilosophers(
  input: RunAgentInput,
  snapshot: AtlasSnapshot
): Philosopher[] {
  const requestedSlugs = new Set(input.philosopherSlugs ?? []);
  const combinedNorm = normalizeSearch(`${input.prompt} ${input.draftText ?? ""}`);
  const scored: Array<{ phil: Philosopher; score: number }> = [];

  for (const phil of snapshot.philosophers) {
    let score = 0;
    if (requestedSlugs.has(phil.slug)) score += 20;
    const fullNorm = normalizeSearch(phil.full_name);
    const parts = fullNorm.split(" ");
    const surname = parts[parts.length - 1] ?? fullNorm;
    if (combinedNorm.includes(fullNorm)) score += 12;
    else if (surname.length >= 4 && combinedNorm.includes(surname)) score += 10;
    if (combinedNorm.includes(phil.slug)) score += 10;
    if (score > 0) {
      scored.push({ phil, score });
    }
  }

  return scored.sort((a, b) => b.score - a.score).map((entry) => entry.phil);
}

function splitTrilingualTerms(termString: string): string[] {
  return termString
    .replace(/\(vs\.[^)]*\)/gi, "")
    .replace(/\([^)]*\)/g, "")
    .split(/[·,/]/)
    .map((part) => part.trim())
    .filter((part) => part.length >= 3);
}

function resolveMatchedConcepts(
  input: RunAgentInput,
  snapshot: AtlasSnapshot
): PhilosophicalConcept[] {
  const combinedNorm = normalizeSearch(`${input.prompt} ${input.draftText ?? ""}`);
  const tokens = tokenizePrompt(`${input.prompt} ${input.draftText ?? ""}`);
  const scored: Array<{ concept: PhilosophicalConcept; score: number }> = [];

  for (const concept of snapshot.concepts) {
    let score = 0;
    if (input.focalConceptSlug && concept.slug === input.focalConceptSlug) {
      score += 30;
    }
    if (combinedNorm.includes(concept.slug.replace(/-/g, " ")) || combinedNorm.includes(concept.slug)) {
      score += 14;
    }
    if (combinedNorm.includes(normalizeSearch(concept.name_en))) {
      score += 12;
    }
    for (const term of [
      ...splitTrilingualTerms(concept.term_fr),
      ...splitTrilingualTerms(concept.term_de),
    ]) {
      const normTerm = normalizeSearch(term);
      if (normTerm.length >= 4 && combinedNorm.includes(normTerm)) {
        score += 12;
      }
    }

    const definitionBlob = normalizeSearch(
      `${concept.name_en} ${concept.term_fr} ${concept.term_de} ${concept.established_definition} ${concept.project_interpretation}`
    );
    for (const token of tokens) {
      if (definitionBlob.includes(token)) {
        score += 2;
      }
    }

    if (score > 0) {
      scored.push({ concept, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  if (scored.length > 0) {
    return scored.map((entry) => entry.concept);
  }

  // Fallback to core Atlas triad when prompt is completely general.
  const fallbackSlugs = ["symbolic-efficacy", "lived-body", "flesh"];
  return fallbackSlugs
    .map((slug) => snapshot.concepts.find((c) => c.slug === slug))
    .filter((item): item is PhilosophicalConcept => Boolean(item));
}

function runLiteratureResearchAgent(
  input: RunAgentInput,
  snapshot: AtlasSnapshot
): InternalAgentDraft {
  const tokens = tokenizePrompt(input.prompt);
  const matchedPhilosophers = resolveMatchedPhilosophers(input, snapshot);
  const matchedConcepts = resolveMatchedConcepts(input, snapshot).slice(0, 3);
  const matchedPhilIds = new Set(matchedPhilosophers.map((p) => p.id));
  const conceptRefIds = new Set(matchedConcepts.map((c) => c.primary_anchor_ref_id));
  const promptNorm = normalizeSearch(input.prompt);

  const primaryByRefId = new Map<number, PrimaryText>(
    snapshot.primaryTexts.map((pt) => [pt.bibliographic_ref_id, pt])
  );
  const secondaryByRefId = new Map<number, SecondaryLiterature>(
    snapshot.secondaryLiterature.map((sl) => [sl.bibliographic_ref_id, sl])
  );

  const scoredRefs = snapshot.references.map((ref) => {
    let score = 0;
    const pt = primaryByRefId.get(ref.id);
    const sl = secondaryByRefId.get(ref.id);

    if (promptNorm.includes(ref.citation_key)) score += 25;
    if (conceptRefIds.has(ref.id)) score += 10;
    if (pt && matchedPhilIds.has(pt.philosopher_id)) score += 14;

    for (const phil of matchedPhilosophers) {
      const surname = normalizeSearch(phil.full_name).split(" ").pop() ?? "";
      if (
        surname &&
        ref.authors.some((author) => normalizeSearch(author).includes(surname))
      ) {
        score += 12;
      }
    }

    if (
      (promptNorm.includes("german") || promptNorm.includes("deutsch")) &&
      ref.language === "de"
    ) {
      score += 8;
    }
    if (
      (promptNorm.includes("french") || promptNorm.includes("francais")) &&
      ref.language === "fr"
    ) {
      score += 8;
    }

    const haystack = normalizeSearch(
      [
        ref.citation_key,
        ref.title,
        ref.original_title ?? "",
        ref.authors.join(" "),
        ref.editors.join(" "),
        ref.container_title ?? "",
        ref.edition_note ?? "",
        ref.structural_locator ?? "",
        pt?.core_thesis_established ?? "",
        pt?.interpretive_relevance_note ?? "",
        sl?.methodological_lens ?? "",
        sl?.established_contribution_summary ?? "",
        sl?.critical_assessment_for_project ?? "",
      ].join(" ")
    );

    for (const token of tokens) {
      if (haystack.includes(token)) {
        score += 3;
      }
    }

    return { ref, pt, sl, score };
  });

  scoredRefs.sort((a, b) => b.score - a.score || a.ref.publication_year - b.ref.publication_year);

  let topEntries = scoredRefs.filter((entry) => entry.score > 0).slice(0, 6);
  if (topEntries.length < 3) {
    const coreKeys = [
      "merleau-ponty-1945-php",
      "levi-strauss-1949-efficacite",
      "csordas-1990-embodiment",
      "merleau-ponty-1964-vi",
      "husserl-1952-ideen2",
      "asad-1993-genealogies",
    ];
    const seenIds = new Set(topEntries.map((item) => item.ref.id));
    for (const key of coreKeys) {
      const found = scoredRefs.find((item) => item.ref.citation_key === key);
      if (found && !seenIds.has(found.ref.id)) {
        topEntries.push(found);
        seenIds.add(found.ref.id);
      }
      if (topEntries.length >= 6) break;
    }
  }

  // Ensure both primary editions and peer-reviewed secondary literature are represented.
  if (!topEntries.some((item) => Boolean(item.pt)) && snapshot.primaryTexts.length > 0) {
    const fallbackPrimary = scoredRefs.find((item) => Boolean(item.pt));
    if (fallbackPrimary) topEntries.push(fallbackPrimary);
  }
  if (!topEntries.some((item) => Boolean(item.sl)) && snapshot.secondaryLiterature.length > 0) {
    const fallbackSecondary = scoredRefs.find((item) => Boolean(item.sl));
    if (fallbackSecondary) topEntries.push(fallbackSecondary);
  }

  const matchedRQs = snapshot.researchQuestions
    .map((rq) => {
      let rqScore = 0;
      if (rq.target_philosopher_id && matchedPhilIds.has(rq.target_philosopher_id)) {
        rqScore += 8;
      }
      if (
        rq.focal_concept_id &&
        matchedConcepts.some((c) => c.id === rq.focal_concept_id)
      ) {
        rqScore += 10;
      }
      const rqBlob = normalizeSearch(
        `${rq.code} ${rq.title} ${rq.question_text} ${rq.established_scholarship_baseline} ${rq.student_working_hypothesis}`
      );
      for (const token of tokens) {
        if (rqBlob.includes(token)) rqScore += 2;
      }
      return { rq, rqScore };
    })
    .sort((a, b) => b.rqScore - a.rqScore);

  const selectedRQs =
    matchedRQs.filter((r) => r.rqScore > 0).length > 0
      ? matchedRQs.filter((r) => r.rqScore > 0).slice(0, 2).map((r) => r.rq)
      : snapshot.researchQuestions.slice(0, 2);

  const primaryRecords = topEntries
    .filter((entry) => Boolean(entry.pt))
    .map(({ ref, pt }) => ({
      slug: pt!.slug,
      citationKey: ref.citation_key,
      philosopher: pt!.philosopher_name ?? ref.authors.join(", "),
      titleEn: pt!.canonical_title_en,
      originalTitle: pt!.original_title,
      year: ref.publication_year,
      language: ref.language,
      pageVerificationStatus: ref.page_verification_status,
      locator: formatReferenceLocator(ref),
      structuralDivisions: pt!.structural_divisions,
      coreThesisEstablished: pt!.core_thesis_established,
      interpretiveRelevance: pt!.interpretive_relevance_note,
    }));

  const secondaryRecords = topEntries
    .filter((entry) => Boolean(entry.sl))
    .map(({ ref, sl }) => ({
      slug: sl!.slug,
      citationKey: ref.citation_key,
      authorsDisplay: sl!.authors_display,
      title: ref.title,
      year: sl!.publication_year,
      literatureKind: sl!.literature_kind,
      peerReviewed: sl!.peer_reviewed,
      methodologicalLens: sl!.methodological_lens,
      pageVerificationStatus: ref.page_verification_status,
      locator: formatReferenceLocator(ref),
      pagesVerified: ref.pages_verified,
      establishedContribution: sl!.established_contribution_summary,
      criticalAssessment: sl!.critical_assessment_for_project,
    }));

  const establishedLines: string[] = [
    `Exegetical & Bibliographic Baseline (${topEntries.length} verified corpus records matched):`,
  ];

  for (const { ref, pt, sl } of topEntries) {
    const contributorLabel =
      ref.authors.length > 0 ? ref.authors.join(", ") : ref.editors.join(", ") + " (eds.)";
    const locatorText =
      ref.page_verification_status === "verified_edition" && ref.pages_verified
        ? `verified edition span: pp. ${ref.pages_verified} (${ref.container_title ?? ref.publisher ?? "journal edition"})`
        : `structural edition locator (section_only, pagination omitted across printings): ${ref.structural_locator ?? "standard divisions"}`;

    const summary = pt
      ? pt.core_thesis_established
      : sl
        ? sl.established_contribution_summary
        : ref.edition_note ?? ref.verification_provenance;

    establishedLines.push(
      `- [${ref.citation_key}] ${contributorLabel} (${ref.publication_year}), "${ref.title}" [${ref.language.toUpperCase()}], ${locatorText}. Attested contribution: ${summary}`
    );
  }

  const interpretiveLines: string[] = [
    "Constructive Thesis Alignment (Working Interpretation for LMU Research Program):",
  ];

  for (const { ref, pt, sl } of topEntries.slice(0, 4)) {
    const relevance = pt
      ? pt.interpretive_relevance_note
      : sl
        ? sl.critical_assessment_for_project
        : null;
    if (relevance) {
      interpretiveLines.push(`- Project mobilization of [${ref.citation_key}]: ${relevance}`);
    }
  }

  for (const rq of selectedRQs) {
    interpretiveLines.push(
      `- Connection to ${rq.code} (${rq.lmu_thesis_chapter}, status: ${rq.status}): Baseline scholarship establishes that ${rq.established_scholarship_baseline} Our working hypothesis proposes: ${rq.student_working_hypothesis}`
    );
  }

  return {
    establishedFindings: establishedLines.join("\n"),
    interpretiveAnalysis: interpretiveLines.join("\n"),
    candidateKeys: topEntries.map((item) => item.ref.citation_key),
    structuredPayload: {
      matchedReferences: topEntries.map(({ ref }) => ({
        citationKey: ref.citation_key,
        title: ref.title,
        authors: ref.authors.length > 0 ? ref.authors : ref.editors,
        year: ref.publication_year,
        language: ref.language,
        sourceKind: ref.source_kind ?? "reference_only",
        pageVerificationStatus: ref.page_verification_status,
        locator: formatReferenceLocator(ref),
        doi: ref.doi,
        provenance: ref.verification_provenance,
      })),
      primaryRecords,
      secondaryRecords,
      linkedResearchQuestions: selectedRQs.map((rq) => ({
        code: rq.code,
        title: rq.title,
        chapter: rq.lmu_thesis_chapter,
        status: rq.status,
        workingHypothesis: rq.student_working_hypothesis,
      })),
    },
  };
}

function runConceptualAnalysisAgent(
  input: RunAgentInput,
  snapshot: AtlasSnapshot
): InternalAgentDraft {
  const resolvedConcepts = resolveMatchedConcepts(input, snapshot);
  const focalConcepts = resolvedConcepts.slice(0, 3);
  const focalIds = new Set(focalConcepts.map((c) => c.id));
  const matchedPhilosophers = resolveMatchedPhilosophers(input, snapshot);
  const matchedPhilIds = new Set(matchedPhilosophers.map((p) => p.id));

  const refById = new Map(snapshot.references.map((r) => [r.id, r]));
  const conceptById = new Map(snapshot.concepts.map((c) => [c.id, c]));

  const connectedRelations = snapshot.conceptRelations.filter(
    (rel) => focalIds.has(rel.source_concept_id) || focalIds.has(rel.target_concept_id)
  );

  let relevantPositions = snapshot.positions.filter((pos) => focalIds.has(pos.concept_id));
  if (matchedPhilIds.size > 0) {
    const philFiltered = relevantPositions.filter((pos) =>
      matchedPhilIds.has(pos.philosopher_id)
    );
    const others = relevantPositions.filter(
      (pos) => !matchedPhilIds.has(pos.philosopher_id)
    );
    relevantPositions = [...philFiltered, ...others];
  }

  const candidateKeys: string[] = [];
  const registerKey = (key?: string | null) => {
    if (key && !candidateKeys.includes(key)) {
      candidateKeys.push(key);
    }
  };

  for (const concept of focalConcepts) {
    registerKey(
      concept.primary_citation_key ?? refById.get(concept.primary_anchor_ref_id)?.citation_key
    );
  }
  for (const rel of connectedRelations) {
    registerKey(
      rel.grounding_citation_key ??
        (rel.grounding_ref_id ? refById.get(rel.grounding_ref_id)?.citation_key : null)
    );
  }
  for (const pos of relevantPositions.slice(0, 6)) {
    if (pos.primary_text_id) {
      const pt = snapshot.primaryTexts.find((t) => t.id === pos.primary_text_id);
      registerKey(pt?.citation_key);
    }
    if (pos.secondary_lit_id) {
      const sl = snapshot.secondaryLiterature.find((s) => s.id === pos.secondary_lit_id);
      registerKey(sl?.citation_key);
    }
  }

  // Ensure canonical terminological anchors are registered when referenced in distinctions.
  registerKey("husserl-1952-ideen2");
  registerKey("merleau-ponty-1945-php");
  registerKey("merleau-ponty-1964-vi");
  registerKey("cassirer-1925-psf2");
  registerKey("levi-strauss-1949-efficacite");

  const establishedLines: string[] = [
    "Established Trilingual Definitions & Canonical Terminological Distinctions:",
  ];

  for (const concept of focalConcepts) {
    const anchorRef = refById.get(concept.primary_anchor_ref_id);
    const citeKey = concept.primary_citation_key ?? anchorRef?.citation_key ?? "merleau-ponty-1945-php";
    const safeLocator = anchorRef
      ? formatReferenceLocator(anchorRef)
      : concept.primary_structural_locator;

    establishedLines.push(
      `- ${concept.name_en} (FR: ${concept.term_fr}; DE: ${concept.term_de}) [${citeKey}] (${safeLocator}): ${concept.established_definition}`
    );
  }

  establishedLines.push(
    "- Core Phenomenological Terminological Boundaries: Husserl [husserl-1952-ideen2] (Zweiter Abschnitt, Kap. 3, §§ 35-42) strictly separates Leib (first-person animate lived body featuring localized touch-sensations / Doppelempfindung and kinesthetic Nullpunkt) from Körper (extended physical body partes extra partes). Merleau-Ponty [merleau-ponty-1945-php] (Première partie, Ch. I-VI) transposes this into corps propre / corps phénoménal versus corps-objet, and in late ontology [merleau-ponty-1964-vi] (Ch. 4) radicalizes it into la chair (reversible sensible element marked by écart). In symbol theory, Cassirer [cassirer-1925-psf2] formulates symbolische Prägnanz (immediate perceptual saturation of meaning), whereas Lévi-Strauss [levi-strauss-1949-efficacite] (pp. 5-27) defines efficacité symbolique via formal structural homology."
  );

  for (const pos of relevantPositions.slice(0, 5)) {
    establishedLines.push(
      `- Attested stance of ${pos.philosopher_name ?? "Corpus Thinker"} on ${pos.concept_name ?? "concept"} (${pos.original_terminology_used}): ${pos.established_stance_summary}`
    );
  }

  const interpretiveLines: string[] = [
    "Thesis-Specific Conceptual Synthesis & Relational Architecture (Working Interpretation):",
  ];

  for (const concept of focalConcepts) {
    interpretiveLines.push(
      `- Constructive thesis deployment of ${concept.name_en} (${concept.epistemic_status}): ${concept.project_interpretation}`
    );
  }

  for (const rel of connectedRelations.slice(0, 6)) {
    const srcName = rel.source_name ?? conceptById.get(rel.source_concept_id)?.name_en ?? "Source";
    const tgtName = rel.target_name ?? conceptById.get(rel.target_concept_id)?.name_en ?? "Target";
    const relCite = rel.grounding_citation_key ? ` [${rel.grounding_citation_key}]` : "";
    interpretiveLines.push(
      `- Relational edge (${srcName} -> ${rel.relation_type} -> ${tgtName})${relCite}: ${rel.philosophical_justification}`
    );
  }

  for (const pos of relevantPositions.slice(0, 4)) {
    interpretiveLines.push(
      `- Comparative divergence (${pos.philosopher_name ?? "Thinker"}): ${pos.comparative_divergence_note}`
    );
  }

  const glossaryPoolIds = new Set<number>(focalIds);
  for (const rel of connectedRelations) {
    glossaryPoolIds.add(rel.source_concept_id);
    glossaryPoolIds.add(rel.target_concept_id);
  }
  const glossaryConcepts = snapshot.concepts.filter((c) => glossaryPoolIds.has(c.id));

  const trilingualGlossary = glossaryConcepts.map((concept) => {
    const anchorRef = refById.get(concept.primary_anchor_ref_id);
    return {
      conceptSlug: concept.slug,
      taxonomyNumber: concept.taxonomy_number,
      english: concept.name_en,
      french: concept.term_fr,
      german: concept.term_de,
      domainAxis: concept.domain_axis,
      anchorCitationKey: concept.primary_citation_key ?? anchorRef?.citation_key ?? null,
      locator: anchorRef ? formatReferenceLocator(anchorRef) : concept.primary_structural_locator,
      establishedDefinition: concept.established_definition,
    };
  });

  const relationEdges = connectedRelations.map((rel) => ({
    id: rel.id,
    sourceSlug: rel.source_slug ?? conceptById.get(rel.source_concept_id)?.slug ?? "",
    sourceName: rel.source_name ?? conceptById.get(rel.source_concept_id)?.name_en ?? "",
    relationType: rel.relation_type,
    targetSlug: rel.target_slug ?? conceptById.get(rel.target_concept_id)?.slug ?? "",
    targetName: rel.target_name ?? conceptById.get(rel.target_concept_id)?.name_en ?? "",
    justification: rel.philosophical_justification,
    groundingCitationKey: rel.grounding_citation_key ?? null,
    epistemicStatus: rel.epistemic_status,
  }));

  return {
    establishedFindings: establishedLines.join("\n"),
    interpretiveAnalysis: interpretiveLines.join("\n"),
    candidateKeys,
    structuredPayload: {
      focalConcepts: focalConcepts.map((c) => ({
        slug: c.slug,
        taxonomyNumber: c.taxonomy_number,
        nameEn: c.name_en,
        termFr: c.term_fr,
        termDe: c.term_de,
        domainAxis: c.domain_axis,
        epistemicStatus: c.epistemic_status,
      })),
      trilingualGlossary,
      relationEdges,
      philosopherPositions: relevantPositions.slice(0, 8).map((pos) => ({
        philosopherSlug: pos.philosopher_slug ?? "",
        philosopherName: pos.philosopher_name ?? "",
        conceptSlug: pos.concept_slug ?? "",
        conceptName: pos.concept_name ?? "",
        originalTerminology: pos.original_terminology_used,
        structuralLocator: pos.structural_locator,
        establishedStance: pos.established_stance_summary,
        comparativeDivergence: pos.comparative_divergence_note,
      })),
    },
  };
}

function buildCorpusObjectionCatalog(snapshot: AtlasSnapshot): CriticObjectionEntry[] {
  const catalog: CriticObjectionEntry[] = [
    {
      id: "levi-strauss-vs-merleau-ponty",
      keywords: ["levi-strauss", "structural", "unconscious", "cuna", "muu", "homology", "efficacite", "pain", "healing"],
      philosopherSlugs: ["claude-levi-strauss", "maurice-merleau-ponty", "thomas-j-csordas"],
      conceptSlugs: ["symbolic-efficacy", "motor-intentionality", "lived-body", "ritual"],
      challenger: "Claude Lévi-Strauss (Structuralist Unconscious Account)",
      targetClaim:
        "Ritual symbolic efficacy operates through pre-reflective motor intentionality and lived interoceptive reorganization rather than formal algebraic isomorphism.",
      objectionType: "structuralist_formalism",
      critique:
        "In L'efficacité symbolique [levi-strauss-1949-efficacite] (pp. 5-27), Lévi-Strauss contends that the Cuna shaman's Muu-Igala chant relieves obstructed childbirth because unconscious symbolic structures (la fonction symbolique) are formally homologous to physiological processes, rendering first-person lived consciousness secondary to synchronic mythic syntax.",
      phenomenologicalReply:
        "Following Merleau-Ponty [merleau-ponty-1960-signes] (Ch. IV) and Csordas [csordas-1990-embodiment] (pp. 5-47), formal syntax alone leaves a Cartesian chasm between disembodied myth and anatomical organ (Körper). Mythic structure touches visceral pain only insofar as rhythmic vocal cadence, respiratory pacing, cocoa-smoke atmosphere, and intercorporeal presence re-anchor the sufferer's lived body schema (schéma corporel) [merleau-ponty-1945-php].",
      citationKey: "levi-strauss-1949-efficacite",
      secondaryCitationKeys: ["merleau-ponty-1960-signes", "csordas-1990-embodiment", "merleau-ponty-1945-php"],
    },
    {
      id: "geertz-vs-asad-bourdieu",
      keywords: ["geertz", "asad", "bourdieu", "semiotic", "cognitive", "monastic", "discipline", "power", "belief", "cultural"],
      philosopherSlugs: ["talal-asad", "pierre-bourdieu", "marcel-mauss"],
      conceptSlugs: ["religious-symbol", "ritual", "habit"],
      challenger: "Clifford Geertz vs. Talal Asad (Semiotic Cognitivism vs. Genealogical Discipline)",
      targetClaim:
        "Religious symbols function either as extrinsic vehicles of cognitive worldviews or purely spontaneous perceptual intuitions.",
      objectionType: "genealogical_and_semiotic_tension",
      critique:
        "Geertz [geertz-1966-cultural-system] (pp. 1-46) defines religious symbols as extrinsic vehicles of conceptions inducing inner moods, whereas Asad [asad-1993-genealogies] (Ch. 1-2) objects that separating outward symbol from inward disposition projects modern post-Reformation interiority onto medieval monastic rites (opus Dei) where authoritative discipline forms virtuous bodily aptitudes.",
      phenomenologicalReply:
        "Integrating Mauss's techniques du corps [mauss-1935-techniques] (pp. 271-293) and Bourdieu's croyance par corps [bourdieu-1980-sens-pratique] (Livre 1, Ch. 4) with Merleau-Ponty's habitude [merleau-ponty-1945-php] overcomes both Geertzian cognitivism and purely coercive determinism: institutional pedagogy sediments the motor grammar of ritual, yet symbolic pregnancy stays alive only through attentive enactment (parole parlante) rather than ossified routine (parole parlée).",
      citationKey: "asad-1993-genealogies",
      secondaryCitationKeys: ["geertz-1966-cultural-system", "bourdieu-1980-sens-pratique", "mauss-1935-techniques"],
    },
    {
      id: "husserl-vs-late-flesh",
      keywords: ["husserl", "transcendental", "constitution", "chair", "flesh", "chiasm", "ecart", "metaphysics", "icon", "theological"],
      philosopherSlugs: ["edmund-husserl", "maurice-merleau-ponty"],
      conceptSlugs: ["flesh", "lived-body", "perception", "intersubjectivity"],
      challenger: "Husserlian Transcendental Phenomenology & Theological Transcendence Caution",
      targetClaim:
        "Merleau-Ponty's late ontology of la chair grounds sacred materiality through reversible sensible intertwining.",
      objectionType: "transcendental_and_ontological_caution",
      critique:
        "From the standpoint of Husserl's Ideen II [husserl-1952-ideen2] (§§ 35-42), abandoning transcendental constitution for an ontology of la chair [merleau-ponty-1964-vi] (Ch. 4) risks trading rigorous first-person evidential grounding for speculative metaphysics, while theologians object that carnal reversibility could flatten divine transcendence into natural aesthetics.",
      phenomenologicalReply:
        "Merleau-Ponty's chiasm remains strictly anchored in Husserl's own experiential discovery of Doppelempfindung (one hand touching the other) while removing residual egological solipsism. Crucially, reversibility in [merleau-ponty-1964-vi] is always governed by écart (irreducible non-coincidence), preserving inexhaustible invisible depth within sensible bread, oil, and painted icon [kearney-treanor-2015-carnal].",
      citationKey: "husserl-1952-ideen2",
      secondaryCitationKeys: ["merleau-ponty-1964-vi", "kearney-treanor-2015-carnal"],
    },
    {
      id: "waldenfels-vs-voluntarism",
      keywords: ["waldenfels", "pathic", "widerfahrnis", "anspruch", "voluntarism", "affect", "alien", "fremde", "responsive"],
      philosopherSlugs: ["bernhard-waldenfels", "maurice-merleau-ponty"],
      conceptSlugs: ["affect", "lived-body", "intersubjectivity", "gesture"],
      challenger: "Bernhard Waldenfels (Responsive Phenomenology of Pathic Widerfahrnis)",
      targetClaim:
        "Centering embodiment on the active motor 'I can' (je peux / Ich kann) risks a bodily voluntarism of self-mastery.",
      objectionType: "pathic_asymmetry_critique",
      critique:
        "In Das leibliche Selbst [waldenfels-2000-leibliche-selbst] (Vorlesungen I-III), Waldenfels warns that overemphasizing active motor intentionality obscures pathic affectivity (Widerfahrnis / Pathos): in religious threshold experiences, suffering, and liturgical address, the bodily self is struck (getroffen) by an alien claim (Anspruch) prior to autonomous initiative.",
      phenomenologicalReply:
        "Pairing Merleau-Ponty's motor arc [merleau-ponty-1945-php] with Waldenfels's responsive asymmetry [waldenfels-2000-leibliche-selbst] and Csordas's somatic modes of attention [csordas-1994-sacred-self] shows that ritual postures such as proskynesis, kneeling, and resting under shared touch enact responsive receptivity (leibliche Betroffenheit) rather than voluntarist self-manipulation.",
      citationKey: "waldenfels-2000-leibliche-selbst",
      secondaryCitationKeys: ["merleau-ponty-1945-php", "csordas-1994-sacred-self"],
    },
    {
      id: "cassirer-vs-corporeal-pregnancy",
      keywords: ["cassirer", "pragnanz", "neo-kantian", "geist", "myth", "idealism", "symbol"],
      philosopherSlugs: ["ernst-cassirer", "maurice-merleau-ponty"],
      conceptSlugs: ["religious-symbol", "perception", "gesture"],
      challenger: "Neo-Kantian Philosophy of Symbolic Forms vs. Corporeal Incarnation",
      targetClaim:
        "Symbolic pregnancy is rooted in motor-perceptual corporeality rather than form-giving spiritual synthesis (Geist).",
      objectionType: "neo_kantian_idealism_debate",
      critique:
        "Cassirer [cassirer-1925-psf2] establishes that mythical consciousness fuses image and reality through expressive perception (Ausdruckswahrnehmung), yet frames symbolic form within a neo-Kantian architectonic of spiritual energy (Geist) rising above sensory immediacy.",
      phenomenologicalReply:
        "Merleau-Ponty [merleau-ponty-1945-php] (Part I, Ch. VI; Part II, Ch. I) retains Cassirer's breakthrough against sensation-atomism while corporealizing symbolische Prägnanz: sacred physiognomies grip perception because sensible forms directly solicit postural, vocal, and kinesthetic co-existence.",
      citationKey: "cassirer-1925-psf2",
      secondaryCitationKeys: ["merleau-ponty-1945-php"],
    },
  ];

  // Supplement with any additional corpus argument objections not already covered.
  for (const arg of snapshot.argumentsList) {
    const argKey = resolveArgumentCitationKey(arg, snapshot);
    if (!argKey) continue;
    for (const obj of arg.known_objections) {
      if (obj.source.toLowerCase().includes("placebo")) {
        catalog.push({
          id: `corpus-arg-${arg.slug}`,
          keywords: ["placebo", "skeptic", "expectancy", "charismatic", "csordas", "somatic"],
          philosopherSlugs: ["thomas-j-csordas"],
          conceptSlugs: ["symbolic-efficacy", "embodiment", "intersubjectivity"],
          challenger: obj.source,
          targetClaim: arg.conclusion,
          objectionType: "reductionist_placebo_objection",
          critique: `${obj.claim} (raised against [${argKey}]).`,
          phenomenologicalReply: `${obj.reply} Grounded ethnographically in [${argKey}] (pp. 5-47) and [csordas-1994-sacred-self] (Ch. 1-2).`,
          citationKey: argKey,
          secondaryCitationKeys: ["csordas-1994-sacred-self"],
        });
      }
    }
  }

  return catalog;
}

function runPhilosophicalCriticismAgent(
  input: RunAgentInput,
  snapshot: AtlasSnapshot
): InternalAgentDraft {
  const catalog = buildCorpusObjectionCatalog(snapshot);
  const tokens = tokenizePrompt(input.prompt);
  const matchedPhils = new Set(resolveMatchedPhilosophers(input, snapshot).map((p) => p.slug));
  const matchedConcepts = new Set(
    resolveMatchedConcepts(input, snapshot).slice(0, 3).map((c) => c.slug)
  );
  const promptNorm = normalizeSearch(input.prompt);

  const scored = catalog.map((entry) => {
    let score = 0;
    for (const kw of entry.keywords) {
      if (promptNorm.includes(kw)) score += 8;
    }
    for (const ps of entry.philosopherSlugs) {
      if (matchedPhils.has(ps)) score += 10;
    }
    for (const cs of entry.conceptSlugs) {
      if (matchedConcepts.has(cs)) score += 7;
    }
    const blob = normalizeSearch(
      `${entry.challenger} ${entry.targetClaim} ${entry.critique} ${entry.phenomenologicalReply}`
    );
    for (const token of tokens) {
      if (blob.includes(token)) score += 2;
    }
    return { entry, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const activeEntries =
    scored.filter((s) => s.score > 0).length >= 2
      ? scored.filter((s) => s.score > 0).slice(0, 4).map((s) => s.entry)
      : scored.slice(0, 4).map((s) => s.entry);

  const candidateKeys: string[] = [];
  const addKey = (k: string) => {
    if (k && !candidateKeys.includes(k)) candidateKeys.push(k);
  };
  for (const item of activeEntries) {
    addKey(item.citationKey);
    for (const sk of item.secondaryCitationKeys) addKey(sk);
  }

  const relevantContrasts = snapshot.pathways
    .filter((pw) => matchedConcepts.has(pw.concept_slug))
    .slice(0, 2);

  const establishedLines: string[] = [
    "Attested Dialectical Fault-Lines Across Competing Corpus Traditions:",
  ];
  for (const item of activeEntries) {
    establishedLines.push(
      `- [${item.citationKey}] ${item.challenger} (${item.objectionType}): Targets the claim that "${item.targetClaim}" Objection grounded in corpus literature: ${item.critique}`
    );
  }

  const interpretiveLines: string[] = [
    "Constructive Phenomenological Replies & Methodological Synthesis (Working Interpretation):",
  ];
  for (const item of activeEntries) {
    interpretiveLines.push(
      `- Reply to ${item.challenger}: ${item.phenomenologicalReply}`
    );
  }
  for (const pw of relevantContrasts) {
    interpretiveLines.push(
      `- Ritual contrast in "${pw.title}" (${pw.rq_code}): ${pw.structuralist_or_cognitivist_contrast}`
    );
  }

  return {
    establishedFindings: establishedLines.join("\n"),
    interpretiveAnalysis: interpretiveLines.join("\n"),
    candidateKeys,
    structuredPayload: {
      objections: activeEntries.map((item) => ({
        challenger: item.challenger,
        targetClaim: item.targetClaim,
        objectionType: item.objectionType,
        critique: item.critique,
        phenomenologicalReply: item.phenomenologicalReply,
        citationKey: item.citationKey,
      })),
      contrastedPathways: relevantContrasts.map((pw) => ({
        slug: pw.slug,
        title: pw.title,
        rqCode: pw.rq_code,
        contrast: pw.structuralist_or_cognitivist_contrast,
      })),
    },
  };
}

function runArgumentMappingAgent(
  input: RunAgentInput,
  snapshot: AtlasSnapshot
): InternalAgentDraft {
  const tokens = tokenizePrompt(input.prompt);
  const matchedPhilosophers = resolveMatchedPhilosophers(input, snapshot);
  const matchedPhilIds = new Set(matchedPhilosophers.map((p) => p.id));
  const matchedConcepts = resolveMatchedConcepts(input, snapshot);
  const topConceptIds = new Set(matchedConcepts.slice(0, 3).map((c) => c.id));
  const promptNorm = normalizeSearch(input.prompt);

  const scoredArgs = snapshot.argumentsList.map((arg) => {
    let score = 0;
    if (promptNorm.includes(arg.slug)) score += 25;
    if (matchedPhilIds.has(arg.philosopher_id)) score += 10;

    const linkedPw = snapshot.pathways.find((pw) => pw.supporting_argument_id === arg.id);
    if (linkedPw && topConceptIds.has(linkedPw.mediating_concept_id)) {
      score += 12;
    }

    const blob = normalizeSearch(
      [
        arg.title,
        arg.argument_type,
        arg.conclusion,
        arg.established_exegetical_core,
        arg.project_interpretive_extension,
        arg.premises.map((p) => p.text).join(" "),
        linkedPw?.title ?? "",
        linkedPw?.ritual_name ?? "",
        linkedPw?.symbol_name ?? "",
      ].join(" ")
    );

    for (const token of tokens) {
      if (blob.includes(token)) score += 3;
    }
    return { arg, score };
  });

  scoredArgs.sort((a, b) => b.score - a.score);
  const focalArg = scoredArgs[0]?.arg ?? snapshot.argumentsList[0]!;

  // Select the most relevant symbolic efficacy pathway tied to the focal argument or query tokens.
  const scoredPathways = snapshot.pathways.map((pw) => {
    let pwScore = 0;
    if (pw.supporting_argument_id === focalArg.id) pwScore += 20;
    if (input.focalConceptSlug && pw.concept_slug === input.focalConceptSlug) pwScore += 15;
    const pwBlob = normalizeSearch(
      `${pw.title} ${pw.symbol_name} ${pw.ritual_name} ${pw.practice_name} ${pw.experience_name} ${pw.efficacy_synthesis}`
    );
    for (const token of tokens) {
      if (pwBlob.includes(token)) pwScore += 3;
    }
    return { pw, pwScore };
  });
  scoredPathways.sort((a, b) => b.pwScore - a.pwScore);
  const linkedPathway: SymbolicEfficacyPathway | undefined =
    scoredPathways[0]?.pw ?? snapshot.pathways[0];

  const mediatingConcept =
    (input.focalConceptSlug
      ? snapshot.concepts.find((c) => c.slug === input.focalConceptSlug)
      : undefined) ??
    (linkedPathway
      ? snapshot.concepts.find((c) => c.id === linkedPathway.mediating_concept_id)
      : undefined) ??
    matchedConcepts[0]!;

  const argById = new Map(snapshot.argumentsList.map((a) => [a.id, a]));
  const connectedLinks = snapshot.argumentLinks.filter(
    (link) =>
      link.source_argument_id === focalArg.id || link.target_argument_id === focalArg.id
  );
  const effectiveLinks =
    connectedLinks.length > 0 ? connectedLinks : snapshot.argumentLinks.slice(0, 3);

  const candidateKeys: string[] = [];
  const addKey = (k?: string | null) => {
    if (k && !candidateKeys.includes(k)) candidateKeys.push(k);
  };

  const focalCitationKey = resolveArgumentCitationKey(focalArg, snapshot);
  addKey(focalCitationKey);
  addKey(mediatingConcept?.primary_citation_key);

  if (linkedPathway) {
    const rit = snapshot.rituals.find((r) => r.id === linkedPathway.ritual_id);
    addKey(rit?.citation_key);
  }
  for (const link of effectiveLinks) {
    const srcArg = argById.get(link.source_argument_id);
    const tgtArg = argById.get(link.target_argument_id);
    if (srcArg) addKey(resolveArgumentCitationKey(srcArg, snapshot));
    if (tgtArg) addKey(resolveArgumentCitationKey(tgtArg, snapshot));
  }

  const orderedPremises = [...focalArg.premises].sort((a, b) => a.order - b.order);
  const focalRef = focalCitationKey
    ? snapshot.references.find((r) => r.citation_key === focalCitationKey)
    : undefined;
  const safeFocalLocator = focalRef
    ? formatReferenceLocator(focalRef)
    : focalArg.structural_locator;

  const establishedLines: string[] = [
    `Exegetical Reconstruction: "${focalArg.title}" (${focalArg.philosopher_name ?? "Corpus Philosopher"}, type: ${focalArg.argument_type})${focalCitationKey ? ` [${focalCitationKey}] (${safeFocalLocator})` : ""}:`,
    `- Exegetical Core: ${focalArg.established_exegetical_core}`,
  ];

  for (const premise of orderedPremises) {
    establishedLines.push(`- Premise P${premise.order}: ${premise.text}`);
  }
  establishedLines.push(`- Formal Conclusion (C): ${focalArg.conclusion}`);

  for (const obj of focalArg.known_objections) {
    establishedLines.push(
      `- Attested Objection (${obj.source}): ${obj.claim} Textual/phenomenological reply: ${obj.reply}`
    );
  }

  const interpretiveLines: string[] = [
    "Mediating Concept, Inferential Graph & Ritual Pathway Synthesis (Working Interpretation):",
    `- Constructive Extension: ${focalArg.project_interpretive_extension}`,
  ];

  if (mediatingConcept) {
    interpretiveLines.push(
      `- Mediating Concept: ${mediatingConcept.name_en} (FR: ${mediatingConcept.term_fr}; DE: ${mediatingConcept.term_de}) bridges the premises to embodied ritual transformation: ${mediatingConcept.project_interpretation}`
    );
  }

  for (const link of effectiveLinks) {
    const src = argById.get(link.source_argument_id);
    const tgt = argById.get(link.target_argument_id);
    interpretiveLines.push(
      `- Inferential Link (${src?.title ?? link.source_slug} [${link.link_type}] -> ${tgt?.title ?? link.target_slug}, ${link.epistemic_status}): ${link.rationale}`
    );
  }

  if (linkedPathway) {
    interpretiveLines.push(
      `- Grounded Ritual Pathway (${linkedPathway.title}, ${linkedPathway.rq_code}): Material symbol "${linkedPathway.symbol_name}" enacted in "${linkedPathway.ritual_name}" through bodily practice "${linkedPathway.practice_name}" (${linkedPathway.practice_term_fr_de}) induces "${linkedPathway.experience_name}". Synthesis: ${linkedPathway.efficacy_synthesis}`
    );
  }

  return {
    establishedFindings: establishedLines.join("\n"),
    interpretiveAnalysis: interpretiveLines.join("\n"),
    candidateKeys,
    structuredPayload: {
      focalArgument: {
        slug: focalArg.slug,
        title: focalArg.title,
        philosopher: focalArg.philosopher_name ?? "",
        argumentType: focalArg.argument_type,
        citationKey: focalCitationKey,
        locator: safeFocalLocator,
        epistemicStatus: focalArg.epistemic_status,
      },
      premises: orderedPremises.map((p) => ({
        order: p.order,
        label: `P${p.order}`,
        text: p.text,
      })),
      mediatingConcept: mediatingConcept
        ? {
            slug: mediatingConcept.slug,
            nameEn: mediatingConcept.name_en,
            termFr: mediatingConcept.term_fr,
            termDe: mediatingConcept.term_de,
            domainAxis: mediatingConcept.domain_axis,
          }
        : null,
      conclusion: focalArg.conclusion,
      linkedPathway: linkedPathway
        ? {
            slug: linkedPathway.slug,
            title: linkedPathway.title,
            symbolName: linkedPathway.symbol_name,
            ritualName: linkedPathway.ritual_name,
            practiceName: linkedPathway.practice_name,
            practiceTermFrDe: linkedPathway.practice_term_fr_de,
            experienceName: linkedPathway.experience_name,
            rqCode: linkedPathway.rq_code,
            efficacySynthesis: linkedPathway.efficacy_synthesis,
            contrast: linkedPathway.structuralist_or_cognitivist_contrast,
          }
        : null,
      inferentialLinks: effectiveLinks.map((link) => ({
        id: link.id,
        sourceSlug: link.source_slug ?? argById.get(link.source_argument_id)?.slug ?? "",
        sourceTitle: argById.get(link.source_argument_id)?.title ?? "",
        linkType: link.link_type,
        targetSlug: link.target_slug ?? argById.get(link.target_argument_id)?.slug ?? "",
        targetTitle: argById.get(link.target_argument_id)?.title ?? "",
        rationale: link.rationale,
        epistemicStatus: link.epistemic_status,
      })),
    },
  };
}

function runWritingReviewAgent(
  input: RunAgentInput,
  snapshot: AtlasSnapshot
): InternalAgentDraft {
  const draft = (input.draftText?.trim() || input.prompt.trim());
  const draftNorm = normalizeSearch(draft);
  const draftAudit = auditCitationsAndPages(draft, [], snapshot.references);

  // 1. Trilingual terminology detection and precision diagnostics.
  const detectedConcepts: Array<{
    slug: string;
    nameEn: string;
    termFr: string;
    termDe: string;
    matchedTerms: string[];
  }> = [];

  let hasEn = false;
  let hasFr = false;
  let hasDe = false;

  for (const concept of snapshot.concepts) {
    const matchedTerms: string[] = [];
    if (draftNorm.includes(normalizeSearch(concept.name_en))) {
      matchedTerms.push(concept.name_en);
      hasEn = true;
    }
    for (const frTerm of splitTrilingualTerms(concept.term_fr)) {
      if (draftNorm.includes(normalizeSearch(frTerm))) {
        matchedTerms.push(frTerm);
        hasFr = true;
      }
    }
    for (const deTerm of splitTrilingualTerms(concept.term_de)) {
      if (draftNorm.includes(normalizeSearch(deTerm))) {
        matchedTerms.push(deTerm);
        hasDe = true;
      }
    }
    if (matchedTerms.length > 0) {
      detectedConcepts.push({
        slug: concept.slug,
        nameEn: concept.name_en,
        termFr: concept.term_fr,
        termDe: concept.term_de,
        matchedTerms,
      });
    }
  }

  const terminologyWarnings: string[] = [];

  // Check for Leib / Körper conflation in German or English phrasing.
  const mentionsKorper = /\bkorper\b/.test(draftNorm);
  const mentionsLeib = /\bleib\b|\beigenleib\b|\bleiblichkeit\b/.test(draftNorm);
  if (
    mentionsKorper &&
    (/\bphysical korper\b.*\b(enacts|feels|perceives|lived|intentional|veneration)\b/.test(draftNorm) ||
      /\bequates?\s+leib\s+with\b/.test(draftNorm) ||
      /\bleib\s+(?:and|or)\s+korper\s+interchangeably\b/.test(draftNorm) ||
      (!mentionsLeib && /\b(lived|pre-reflective|phenomenological|motor|veneration|ritual)\b/.test(draftNorm)))
  ) {
    terminologyWarnings.push(
      "Potential Leib / Körper conflation: Körper designates the extended anatomical object partes extra partes, whereas pre-reflective perception, double touch (Doppelempfindung), and ritual enactment belong to Leib [husserl-1952-ideen2]."
    );
  }
  if (
    mentionsLeib &&
    /\bleib\b[^.;]{0,45}\b(anatomical tissue|mechanical organ|cartesian res extensa)\b/.test(draftNorm) &&
    !/\bnot\b|\bversus\b|\bvs\b|\brather than\b|\bcontrasted\b/.test(draftNorm)
  ) {
    terminologyWarnings.push(
      "Terminological inversion: Leib denotes the first-person animate lived body, not anatomical tissue (which Husserl terms Körper) [husserl-1952-ideen2]."
    );
  }

  // Check for corps propre / corps-objet conflation.
  const mentionsCorpsObjet = /\bcorps-objet\b|\bcorps objet\b/.test(draftNorm);
  const mentionsCorpsPropre = /\bcorps propre\b|\bcorps vecu\b|\bcorps phenomenal\b/.test(draftNorm);
  if (mentionsCorpsObjet && !mentionsCorpsPropre) {
    terminologyWarnings.push(
      "Draft invokes corps-objet without contrasting Merleau-Ponty's corps propre / corps phénoménal as the bearer of motor intentionality [merleau-ponty-1945-php]."
    );
  }

  // Generic English "the body" without French/German disambiguation.
  if (
    /\bthe body\b|\bbodily\b/.test(draftNorm) &&
    !mentionsLeib &&
    !mentionsKorper &&
    !mentionsCorpsPropre &&
    !mentionsCorpsObjet
  ) {
    terminologyWarnings.push(
      "Generic English 'body' detected without French or German specification; clarify whether corps propre / Leib (lived body) or corps-objet / Körper (objectified body) is intended."
    );
  }

  if (draft.includes(EM_DASH_CHAR)) {
    terminologyWarnings.push(
      "Draft contains Unicode em dashes; replace with colons, commas, or parentheses to match Atlas editorial style."
    );
  }

  const terminologyStatus: "precise" | "refinement_recommended" | "conflation_flagged" =
    terminologyWarnings.some((w) => w.includes("conflation") || w.includes("inversion"))
      ? "conflation_flagged"
      : terminologyWarnings.length > 0
        ? "refinement_recommended"
        : "precise";

  // 2. Epistemic separation diagnostics (exegesis vs. thesis interpretation).
  const hasExegeticalMarkers =
    /\b(argues|demonstrates|defines|analyzes|establishes|writes|in phenomenologie|in ideen|according to|established scholarship)\b/i.test(
      draft
    ) || draftAudit.verifiedKeys.length > 0;

  const hasInterpretiveMarkers =
    /\b(i propose|i argue|we propose|we argue|working interpretation|working hypothesis|this thesis|by extending|applied to|can be reinterpreted|our phenomenological)\b/i.test(
      draft
    );

  const conflationRisks: string[] = [];
  if (
    /\bmerleau-ponty\s+(?:proves|argues|demonstrates|writes)\s+that\b[^.]{0,80}\b(byzantine|icon veneration|charismatic|cuna|chrismation)\b/i.test(
      draft
    )
  ) {
    conflationRisks.push(
      "Exegetical overreach: Merleau-Ponty does not directly analyze Byzantine icon rites or charismatic healing; mark that extension explicitly as a constructive thesis interpretation building on [merleau-ponty-1945-php] or [merleau-ponty-1964-vi]."
    );
  }
  if (
    /\bhusserl\s+(?:proves|argues|demonstrates)\s+that\b[^.]{0,80}\b(eucharist|liturg|shaman|charismatic)\b/i.test(
      draft
    )
  ) {
    conflationRisks.push(
      "Exegetical overreach: distinguish Husserl's constitutional analysis of Leib in [husserl-1952-ideen2] from the thesis's ritual application."
    );
  }
  if (!hasInterpretiveMarkers && (hasExegeticalMarkers || detectedConcepts.length > 0)) {
    conflationRisks.push(
      "Draft lacks explicit epistemic boundary signposts separating attested textual exegesis from your constructive LMU thesis claim (e.g., 'Whereas Merleau-Ponty establishes X, I propose as a working interpretation that Y')."
    );
  }

  const epistemicStatusCheck: "clear" | "needs_markers" | "conflation_detected" =
    conflationRisks.some((r) => r.startsWith("Exegetical overreach"))
      ? "conflation_detected"
      : !hasExegeticalMarkers || !hasInterpretiveMarkers
        ? "needs_markers"
        : "clear";

  const epistemicAssessment =
    epistemicStatusCheck === "clear"
      ? "Draft explicitly distinguishes textual exegesis from constructive thesis interpretation."
      : epistemicStatusCheck === "conflation_detected"
        ? "Draft attributes thesis-level ritual applications directly to primary phenomenologists without marking the constructive extension."
        : "Add explicit epistemic signposting so readers can distinguish established exegesis from your working thesis hypothesis.";

  // Identify corpus thinkers mentioned without bracketed citation keys.
  const matchedPhilosophers = resolveMatchedPhilosophers(input, snapshot);
  const suggestedReferenceKeys: string[] = [...draftAudit.verifiedKeys];
  const uncitedThinkerNotes: string[] = [];

  for (const phil of matchedPhilosophers) {
    const pt = snapshot.primaryTexts.find((t) => t.philosopher_id === phil.id);
    const key = pt?.citation_key;
    if (key && !draftAudit.verifiedKeys.includes(key)) {
      suggestedReferenceKeys.push(key);
      const ref = snapshot.references.find((r) => r.citation_key === key);
      if (ref) {
        uncitedThinkerNotes.push(
          `Add canonical key [${key}] (${formatReferenceLocator(ref)}) where ${phil.full_name} is discussed.`
        );
      }
    }
  }

  if (suggestedReferenceKeys.length === 0) {
    suggestedReferenceKeys.push("merleau-ponty-1945-php", "husserl-1952-ideen2");
  }

  const revisionSuggestions: string[] = [];
  for (const warning of draftAudit.fabricatedPageWarnings) {
    revisionSuggestions.push(`Page verification fix: ${warning}`);
  }
  for (const badKey of draftAudit.rejectedKeys) {
    revisionSuggestions.push(
      `Remove or replace unverified citation key "${badKey}" with an attested corpus entry.`
    );
  }
  for (const tw of terminologyWarnings) {
    revisionSuggestions.push(`Terminology refinement: ${tw}`);
  }
  for (const risk of conflationRisks) {
    revisionSuggestions.push(`Epistemic boundary fix: ${risk}`);
  }
  for (const note of uncitedThinkerNotes) {
    revisionSuggestions.push(note);
  }
  if (revisionSuggestions.length === 0) {
    revisionSuggestions.push(
      "Draft passes citation, pagination, trilingual terminology, and epistemic boundary checks; ready for thesis chapter integration."
    );
  }

  const verifiedListText =
    draftAudit.verifiedKeys.length > 0
      ? draftAudit.verifiedKeys.map((k) => `[${k}]`).join(", ")
      : "none explicitly bracketed in draft";
  const rejectedListText =
    draftAudit.rejectedKeys.length > 0
      ? draftAudit.rejectedKeys.join(", ")
      : "none";
  const detectedNamesText =
    detectedConcepts.length > 0
      ? detectedConcepts.map((c) => `${c.nameEn} (${c.matchedTerms.join(", ")})`).join("; ")
      : "no taxonomy terms matched directly";

  const proseSafeWarnings = draftAudit.fabricatedPageWarnings.map((w) =>
    w.replace(/\bpp?\.\s*/gi, "page ").replace(/\bSS?\.\s*/g, "Seite ")
  );

  const establishedLines: string[] = [
    `Draft Audit Baseline (Guardrail Status: ${draftAudit.isClean ? "CLEAN" : "ACTION REQUIRED"}):`,
    `- Verified Corpus Citations in Draft: ${verifiedListText}.`,
    `- Rejected Unverified Keys: ${rejectedListText}.`,
    `- Pagination Verification Warnings (${draftAudit.fabricatedPageWarnings.length}): ${proseSafeWarnings.length > 0 ? proseSafeWarnings.join(" | ") : "All page spans conform to verified_edition rules."}`,
    `- Detected 12-Concept Taxonomy Terms (EN=${hasEn}, FR=${hasFr}, DE=${hasDe}): ${detectedNamesText}.`,
  ];

  const interpretiveLines: string[] = [
    "Editorial & Methodological Review for LMU Thesis Draft:",
    `- Terminological Precision (${terminologyStatus}): ${terminologyWarnings.length > 0 ? terminologyWarnings.join(" ") : "French and German phenomenological terms are deployed accurately."}`,
    `- Epistemic Boundary Check (${epistemicStatusCheck}): ${epistemicAssessment}`,
    `- Sanitized Draft Text: ${draftAudit.sanitizedText}`,
  ];

  const mergedCandidateKeys = Array.from(
    new Set([...suggestedReferenceKeys, ...draftAudit.rejectedKeys])
  );

  return {
    establishedFindings: establishedLines.join("\n"),
    interpretiveAnalysis: interpretiveLines.join("\n"),
    candidateKeys: mergedCandidateKeys,
    structuredPayload: {
      diagnostics: {
        terminologyCheck: {
          status: terminologyStatus,
          detectedConcepts,
          trilingualCoverage: { en: hasEn, fr: hasFr, de: hasDe },
          warnings: terminologyWarnings,
        },
        epistemicSeparationCheck: {
          status: epistemicStatusCheck,
          hasExegeticalMarkers,
          hasInterpretiveMarkers,
          conflationRisks,
          assessment: epistemicAssessment,
        },
        citationAudit: draftAudit,
        revisionSuggestions,
      },
      sanitizedDraft: draftAudit.sanitizedText,
    },
  };
}

async function tryGeminiVerifiedSynthesis(
  input: RunAgentInput,
  agentDef: AgentDefinition,
  deterministicDraft: InternalAgentDraft,
  snapshot: AtlasSnapshot
): Promise<{
  establishedFindings: string;
  interpretiveAnalysis: string;
  citedKeys: string[];
} | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
  const allowedRefsCatalog = snapshot.references
    .map((ref) => {
      const locatorDesc =
        ref.page_verification_status === "verified_edition" && ref.pages_verified
          ? `verified_edition: pp. ${ref.pages_verified}`
          : `section_only (NO page numbers permitted): ${ref.structural_locator ?? "structural divisions"}`;
      const people = ref.authors.length > 0 ? ref.authors.join(", ") : ref.editors.join(", ");
      return `[${ref.citation_key}] ${people} (${ref.publication_year}) "${ref.title}" -> ${locatorDesc}`;
    })
    .join("\n");

  const systemPrompt = [
    `You are ${agentDef.title} (${agentDef.germanSubtitle}) for the Phenomenology Research Atlas at LMU Munich.`,
    `Responsibility: ${agentDef.responsibility}`,
    `Epistemic Protocol: ${agentDef.epistemicProtocol}`,
    "Strict Grounding Rules:",
    "1. Cite ONLY bracketed keys from the ALLOWED CORPUS REFERENCES list below (format: [citation-key]). Never invent citation keys.",
    "2. Never invent or guess page numbers. Cite page spans ONLY for entries marked verified_edition; for section_only entries, cite only structural divisions.",
    "3. Keep establishedFindings strictly limited to attested textual exegesis and verified metadata, and put thesis-level synthesis in interpretiveAnalysis.",
    "4. Never output Unicode em dashes; use colons, commas, or parentheses instead.",
    "5. Return valid JSON matching: {\"establishedFindings\": string, \"interpretiveAnalysis\": string, \"citedKeys\": string[]}.",
    "",
    "ALLOWED CORPUS REFERENCES:",
    allowedRefsCatalog,
  ].join("\n");

  const userPrompt = [
    `Agent ID: ${input.agentId}`,
    `Research Query: ${input.prompt}`,
    input.focalConceptSlug ? `Focal Concept Slug: ${input.focalConceptSlug}` : "",
    input.philosopherSlugs?.length
      ? `Philosopher Slugs: ${input.philosopherSlugs.join(", ")}`
      : "",
    input.draftText ? `Draft Excerpt:\n${input.draftText}` : "",
    "",
    "Corpus Context Baseline:",
    deterministicDraft.establishedFindings,
    "",
    deterministicDraft.interpretiveAnalysis,
  ]
    .filter(Boolean)
    .join("\n");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: userPrompt }] }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
        },
      }),
    });

    if (!response.ok) return null;
    const payload = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const rawText = payload.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (!rawText) return null;

    const cleanedJson = rawText
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const parsed = JSON.parse(cleanedJson) as {
      establishedFindings?: unknown;
      interpretiveAnalysis?: unknown;
      citedKeys?: unknown;
    };

    if (
      typeof parsed.establishedFindings !== "string" ||
      !parsed.establishedFindings.trim() ||
      typeof parsed.interpretiveAnalysis !== "string" ||
      !parsed.interpretiveAnalysis.trim()
    ) {
      return null;
    }

    const citedKeys = Array.isArray(parsed.citedKeys)
      ? parsed.citedKeys.filter((k): k is string => typeof k === "string")
      : [];

    return {
      establishedFindings: parsed.establishedFindings.trim(),
      interpretiveAnalysis: parsed.interpretiveAnalysis.trim(),
      citedKeys,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function executeSpecializedAgent(
  input: RunAgentInput,
  snapshot: AtlasSnapshot
): Promise<Omit<AgentAnalysisResponse, "runId" | "createdAt">> {
  const agentDef =
    AGENT_DEFINITIONS.find((def) => def.id === input.agentId) ?? AGENT_DEFINITIONS[0]!;

  let deterministic: InternalAgentDraft;
  switch (input.agentId) {
    case "literature-research":
      deterministic = runLiteratureResearchAgent(input, snapshot);
      break;
    case "conceptual-analysis":
      deterministic = runConceptualAnalysisAgent(input, snapshot);
      break;
    case "philosophical-criticism":
      deterministic = runPhilosophicalCriticismAgent(input, snapshot);
      break;
    case "argument-mapping":
      deterministic = runArgumentMappingAgent(input, snapshot);
      break;
    case "writing-review":
      deterministic = runWritingReviewAgent(input, snapshot);
      break;
  }

  const llmResult = await tryGeminiVerifiedSynthesis(
    input,
    agentDef,
    deterministic,
    snapshot
  );

  const executionMode: "corpus_deterministic" | "llm_verified" = llmResult
    ? "llm_verified"
    : "corpus_deterministic";

  const rawEstablished = llmResult
    ? llmResult.establishedFindings
    : deterministic.establishedFindings;
  const rawInterpretive = llmResult
    ? llmResult.interpretiveAnalysis
    : deterministic.interpretiveAnalysis;
  const rawCandidateKeys = llmResult
    ? Array.from(new Set([...llmResult.citedKeys, ...deterministic.candidateKeys]))
    : deterministic.candidateKeys;

  const establishedAudit = auditCitationsAndPages(
    rawEstablished,
    [],
    snapshot.references
  );
  const interpretiveAudit = auditCitationsAndPages(
    rawInterpretive,
    [],
    snapshot.references
  );
  const combinedAudit = auditCitationsAndPages(
    `${rawEstablished}\n${rawInterpretive}`,
    rawCandidateKeys,
    snapshot.references
  );

  // Strip any bracketed unverified citation keys from output prose while recording them in rejectedUnverifiedKeys.
  let cleanEstablished = establishedAudit.sanitizedText;
  let cleanInterpretive = interpretiveAudit.sanitizedText;
  for (const rejected of combinedAudit.rejectedKeys) {
    const escaped = rejected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const badBracketRegex = new RegExp(`\\s*\\[${escaped}\\]`, "g");
    cleanEstablished = cleanEstablished.replace(badBracketRegex, "");
    cleanInterpretive = cleanInterpretive.replace(badBracketRegex, "");
  }

  const refByKey = new Map<string, BibliographicReference>(
    snapshot.references.map((ref) => [ref.citation_key, ref])
  );

  const verifiedCitations = combinedAudit.verifiedKeys
    .map((key) => refByKey.get(key))
    .filter((ref): ref is BibliographicReference => Boolean(ref))
    .map((ref) => ({
      citationKey: ref.citation_key,
      title: ref.title,
      year: ref.publication_year,
      locator: formatReferenceLocator(ref),
      pageVerificationStatus: ref.page_verification_status,
    }));

  return {
    agentId: input.agentId,
    agentTitle: agentDef.title,
    executionMode,
    queryPrompt: input.prompt,
    establishedFindings: cleanEstablished,
    interpretiveAnalysis: cleanInterpretive,
    verifiedCitations,
    rejectedUnverifiedKeys: combinedAudit.rejectedKeys,
    structuredPayload: deterministic.structuredPayload,
  };
}

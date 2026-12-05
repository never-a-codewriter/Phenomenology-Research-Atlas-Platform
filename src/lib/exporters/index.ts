import type {
  AtlasSnapshot,
  BibliographicReference,
  EpistemicStatus,
  PhilosopherConceptPosition,
  PhilosophicalConcept,
  SymbolicEfficacyPathway,
} from "@/types/atlas";

interface CslNameVariable {
  family?: string;
  given?: string;
  literal?: string;
}

interface CslJsonItem {
  id: string;
  type: "book" | "article-journal" | "chapter";
  title: string;
  "original-title"?: string;
  author?: CslNameVariable[];
  editor?: CslNameVariable[];
  translator?: CslNameVariable[];
  issued: { "date-parts": [[number]] };
  "original-date"?: { "date-parts": [[number]] };
  publisher?: string;
  "publisher-place"?: string;
  "container-title"?: string;
  "collection-title"?: string;
  volume?: string;
  issue?: string;
  page?: string;
  DOI?: string;
  ISBN?: string;
  language?: string;
  note?: string;
}

const UTF8_BOM = "\uFEFF";

const NOBILIARY_PARTICLES = new Set([
  "de",
  "du",
  "des",
  "von",
  "van",
  "der",
  "zu",
  "la",
  "le",
]);

function escapeBibTeXText(value: string): string {
  return value
    .replace(/\\/g, "\\textbackslash{}")
    .replace(/([&%#$])/g, "\\$1")
    .replace(/\s+/g, " ")
    .trim();
}

function formatBibTeXPages(pages: string): string {
  return pages.trim().replace(/\s*[-\u2013]+\s*/g, "--");
}

function hasVerifiedPages(
  ref: BibliographicReference
): ref is BibliographicReference & { pages_verified: string } {
  return (
    ref.page_verification_status === "verified_edition" &&
    typeof ref.pages_verified === "string" &&
    ref.pages_verified.trim().length > 0
  );
}

function buildBibTeXNote(ref: BibliographicReference): string | null {
  const parts: string[] = [];
  if (ref.structural_locator && ref.structural_locator.trim().length > 0) {
    parts.push(`Structural locator: ${ref.structural_locator.trim()}`);
  }
  if (ref.edition_note && ref.edition_note.trim().length > 0) {
    parts.push(ref.edition_note.trim());
  }
  if (ref.page_verification_status !== "verified_edition" && parts.length === 0) {
    parts.push(
      `Pagination unverified (${ref.page_verification_status}); cite by structural section.`
    );
  }
  return parts.length > 0 ? parts.join(". ") : null;
}

function parseCslPersonName(rawName: string): CslNameVariable {
  const trimmed = rawName.trim();
  if (!trimmed) {
    return { literal: "" };
  }

  if (trimmed.includes(",")) {
    const [familyPart, ...rest] = trimmed.split(",");
    const family = familyPart.trim();
    const given = rest.join(",").trim();
    return given ? { family, given } : { literal: family };
  }

  const tokens = trimmed.split(/\s+/);
  if (
    tokens.length === 1 ||
    /\b(Association|Press|University|Institute|Society|Ministry|Committee)\b/i.test(
      trimmed
    )
  ) {
    return { literal: trimmed };
  }

  if (
    tokens.length >= 3 &&
    NOBILIARY_PARTICLES.has(tokens[tokens.length - 2].toLowerCase())
  ) {
    return {
      family: tokens.slice(-2).join(" "),
      given: tokens.slice(0, -2).join(" "),
    };
  }

  return {
    family: tokens[tokens.length - 1],
    given: tokens.slice(0, -1).join(" "),
  };
}

function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  if (value === null || value === undefined) {
    return "";
  }
  const str = String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function buildCsvDocument(
  headers: string[],
  rows: Array<Array<string | number | boolean | null | undefined>>
): string {
  const headerLine = headers.map(escapeCsvCell).join(",");
  const bodyLines = rows.map((row) => row.map(escapeCsvCell).join(","));
  return UTF8_BOM + [headerLine, ...bodyLines].join("\n") + "\n";
}

function formatEpistemicBadge(status: EpistemicStatus): string {
  switch (status) {
    case "established_scholarship":
      return "[Established Scholarship]";
    case "textual_paraphrase":
      return "[Textual Paraphrase]";
    case "working_interpretation":
      return "[Working Interpretation]";
    case "open_hypothesis":
      return "[Open Hypothesis]";
  }
}

function formatDomainAxisLabel(axis: PhilosophicalConcept["domain_axis"]): string {
  switch (axis) {
    case "corporeality":
      return "Corporeality (Embodied Ground)";
    case "intentionality_and_perception":
      return "Intentionality and Perception";
    case "intersubjectivity_and_ontology":
      return "Intersubjectivity and Ontology";
    case "symbol_and_ritual":
      return "Symbol and Ritual";
  }
}

export function exportToBibTeX(references: BibliographicReference[]): string {
  const entries = references.map((ref) => {
    const bibType =
      ref.entry_type === "article"
        ? "@article"
        : ref.entry_type === "incollection"
          ? "@incollection"
          : "@book";

    const fields: Array<[string, string]> = [];

    if (ref.authors.length > 0) {
      fields.push([
        "author",
        ref.authors.map((a) => escapeBibTeXText(a)).join(" and "),
      ]);
    }
    if (ref.editors.length > 0) {
      fields.push([
        "editor",
        ref.editors.map((e) => escapeBibTeXText(e)).join(" and "),
      ]);
    }
    if (ref.translators.length > 0) {
      fields.push([
        "translator",
        ref.translators.map((t) => escapeBibTeXText(t)).join(" and "),
      ]);
    }

    fields.push(["year", String(ref.publication_year)]);
    fields.push(["title", escapeBibTeXText(ref.title)]);

    if (ref.container_title && ref.container_title.trim().length > 0) {
      const containerKey = ref.entry_type === "article" ? "journal" : "booktitle";
      fields.push([containerKey, escapeBibTeXText(ref.container_title)]);
    }

    if (ref.publisher && ref.publisher.trim().length > 0) {
      fields.push(["publisher", escapeBibTeXText(ref.publisher)]);
    }
    if (ref.place && ref.place.trim().length > 0) {
      fields.push(["address", escapeBibTeXText(ref.place)]);
    }
    if (ref.volume && ref.volume.trim().length > 0) {
      fields.push(["volume", escapeBibTeXText(ref.volume)]);
    }
    if (ref.issue && ref.issue.trim().length > 0) {
      fields.push(["number", escapeBibTeXText(ref.issue)]);
    }
    if (ref.series && ref.series.trim().length > 0) {
      fields.push(["series", escapeBibTeXText(ref.series)]);
    }

    // Anti-fabrication rule: emit `pages` strictly for verified editions; otherwise emit `note` with structural locator.
    if (hasVerifiedPages(ref)) {
      fields.push(["pages", formatBibTeXPages(ref.pages_verified)]);
      if (ref.edition_note && ref.edition_note.trim().length > 0) {
        fields.push(["note", escapeBibTeXText(ref.edition_note)]);
      }
    } else {
      const fallbackNote = buildBibTeXNote(ref);
      if (fallbackNote) {
        fields.push(["note", escapeBibTeXText(fallbackNote)]);
      }
    }

    if (ref.doi && ref.doi.trim().length > 0) {
      fields.push(["doi", ref.doi.trim()]);
    }
    if (ref.isbn && ref.isbn.trim().length > 0) {
      fields.push(["isbn", ref.isbn.trim()]);
    }
    fields.push(["langid", ref.language]);

    const serializedFields = fields
      .map(([key, val]) => `  ${key} = {${val}}`)
      .join(",\n");

    return `${bibType}{${ref.citation_key.trim()},\n${serializedFields}\n}`;
  });

  return entries.join("\n\n") + (entries.length > 0 ? "\n" : "");
}

export function exportToCSLJson(references: BibliographicReference[]): string {
  const items: CslJsonItem[] = references.map((ref) => {
    const cslType: CslJsonItem["type"] =
      ref.entry_type === "article"
        ? "article-journal"
        : ref.entry_type === "incollection"
          ? "chapter"
          : "book";

    const noteSegments: string[] = [];
    if (ref.structural_locator && ref.structural_locator.trim().length > 0) {
      noteSegments.push(`Structural locator: ${ref.structural_locator.trim()}`);
    }
    if (ref.edition_note && ref.edition_note.trim().length > 0) {
      noteSegments.push(`Edition note: ${ref.edition_note.trim()}`);
    }
    if (ref.verification_provenance && ref.verification_provenance.trim().length > 0) {
      noteSegments.push(`Provenance: ${ref.verification_provenance.trim()}`);
    }

    const item: CslJsonItem = {
      id: ref.citation_key,
      type: cslType,
      title: ref.title,
      issued: { "date-parts": [[ref.publication_year]] },
    };

    if (
      ref.original_title &&
      ref.original_title.trim().length > 0 &&
      ref.original_title.trim() !== ref.title.trim()
    ) {
      item["original-title"] = ref.original_title.trim();
    }
    if (ref.authors.length > 0) {
      item.author = ref.authors.map(parseCslPersonName);
    }
    if (ref.editors.length > 0) {
      item.editor = ref.editors.map(parseCslPersonName);
    }
    if (ref.translators.length > 0) {
      item.translator = ref.translators.map(parseCslPersonName);
    }
    if (ref.original_year && ref.original_year !== ref.publication_year) {
      item["original-date"] = { "date-parts": [[ref.original_year]] };
    }
    if (ref.publisher && ref.publisher.trim().length > 0) {
      item.publisher = ref.publisher.trim();
    }
    if (ref.place && ref.place.trim().length > 0) {
      item["publisher-place"] = ref.place.trim();
    }
    if (ref.container_title && ref.container_title.trim().length > 0) {
      item["container-title"] = ref.container_title.trim();
    }
    if (ref.series && ref.series.trim().length > 0) {
      item["collection-title"] = ref.series.trim();
    }
    if (ref.volume && ref.volume.trim().length > 0) {
      item.volume = ref.volume.trim();
    }
    if (ref.issue && ref.issue.trim().length > 0) {
      item.issue = ref.issue.trim();
    }

    // Only emit CSL `page` when verified against print pagination.
    if (hasVerifiedPages(ref)) {
      item.page = ref.pages_verified.trim();
    }

    if (ref.doi && ref.doi.trim().length > 0) {
      item.DOI = ref.doi.trim();
    }
    if (ref.isbn && ref.isbn.trim().length > 0) {
      item.ISBN = ref.isbn.trim();
    }
    item.language = ref.language;

    if (noteSegments.length > 0) {
      item.note = noteSegments.join(" | ");
    }

    return item;
  });

  return JSON.stringify(items, null, 2) + "\n";
}

export function exportReferencesToCSV(references: BibliographicReference[]): string {
  const headers = [
    "citation_key",
    "entry_type",
    "title",
    "original_title",
    "authors",
    "editors",
    "translators",
    "publication_year",
    "original_year",
    "publisher",
    "place",
    "container_title",
    "series",
    "volume",
    "issue",
    "pages_verified",
    "structural_locator",
    "page_verification_status",
    "language",
    "doi",
    "openalex_id",
    "isbn",
    "edition_note",
    "verification_provenance",
  ];

  const rows = references.map((ref) => [
    ref.citation_key,
    ref.entry_type,
    ref.title,
    ref.original_title ?? "",
    ref.authors.join("; "),
    ref.editors.join("; "),
    ref.translators.join("; "),
    ref.publication_year,
    ref.original_year ?? "",
    ref.publisher ?? "",
    ref.place ?? "",
    ref.container_title ?? "",
    ref.series ?? "",
    ref.volume ?? "",
    ref.issue ?? "",
    hasVerifiedPages(ref) ? ref.pages_verified.trim() : "",
    ref.structural_locator ?? "",
    ref.page_verification_status,
    ref.language,
    ref.doi ?? "",
    ref.openalex_id ?? "",
    ref.isbn ?? "",
    ref.edition_note ?? "",
    ref.verification_provenance,
  ]);

  return buildCsvDocument(headers, rows);
}

export function exportPathwaysToCSV(pathways: SymbolicEfficacyPathway[]): string {
  const headers = [
    "slug",
    "title",
    "symbol_name",
    "symbol_medium",
    "symbol_modalities",
    "ritual_name",
    "ritual_tradition",
    "ritual_locator",
    "practice_name",
    "practice_term_fr_de",
    "practice_motor_pattern",
    "experience_name",
    "experience_figure_ground",
    "experience_affect",
    "concept_slug",
    "concept_name_en",
    "concept_term_fr",
    "concept_term_de",
    "argument_slug",
    "argument_title",
    "rq_code",
    "rq_title",
    "efficacy_synthesis",
    "structuralist_or_cognitivist_contrast",
    "epistemic_status",
  ];

  const rows = pathways.map((pw) => [
    pw.slug,
    pw.title,
    pw.symbol_name,
    pw.symbol_medium,
    pw.symbol_modalities.join("; "),
    pw.ritual_name,
    pw.ritual_tradition,
    pw.ritual_locator,
    pw.practice_name,
    pw.practice_term_fr_de,
    pw.practice_motor_pattern,
    pw.experience_name,
    pw.experience_figure_ground,
    pw.experience_affect,
    pw.concept_slug,
    pw.concept_name_en,
    pw.concept_term_fr,
    pw.concept_term_de,
    pw.argument_slug,
    pw.argument_title,
    pw.rq_code,
    pw.rq_title,
    pw.efficacy_synthesis,
    pw.structuralist_or_cognitivist_contrast,
    pw.epistemic_status,
  ]);

  return buildCsvDocument(headers, rows);
}

function renderConceptSection(
  concept: PhilosophicalConcept,
  positions: PhilosopherConceptPosition[],
  philosopherNameById: Map<number, string>,
  citationKeyById: Map<number, string>
): string {
  const numberPrefix =
    concept.taxonomy_number !== null ? `${concept.taxonomy_number}. ` : "";
  const philosopherLabel =
    concept.originating_philosopher_name ??
    philosopherNameById.get(concept.originating_philosopher_id) ??
    `Philosopher #${concept.originating_philosopher_id}`;
  const anchorKey =
    concept.primary_citation_key ??
    citationKeyById.get(concept.primary_anchor_ref_id) ??
    `ref-${concept.primary_anchor_ref_id}`;

  const lines: string[] = [
    `### ${numberPrefix}${concept.name_en} (\`${concept.slug}\`)`,
    "",
    `- **Trilingual Terminology (EN / FR / DE):**`,
    `  - **EN:** ${concept.name_en}`,
    `  - **FR:** ${concept.term_fr}`,
    `  - **DE:** ${concept.term_de}`,
    `- **Domain Axis:** ${formatDomainAxisLabel(concept.domain_axis)}`,
    `- **Originating Theorist:** ${philosopherLabel}`,
    `- **Primary Textual Anchor:** \`${anchorKey}\` (${concept.primary_structural_locator})`,
    `- **Record Epistemic Classification:** ${formatEpistemicBadge(concept.epistemic_status)}`,
    "",
    `> **[Established Scholarship]** ${concept.established_definition}`,
    "",
    `> **[Working Interpretation]** ${concept.project_interpretation}`,
  ];

  if (positions.length > 0) {
    lines.push("", "#### Comparative Philosopher Positions", "");
    for (const pos of positions) {
      const posPhil =
        pos.philosopher_name ??
        philosopherNameById.get(pos.philosopher_id) ??
        `Philosopher #${pos.philosopher_id}`;
      lines.push(
        `- **${posPhil}** (\`${pos.original_terminology_used}\`, ${pos.structural_locator}) ${formatEpistemicBadge(pos.epistemic_status)}:`,
        `  - **[Established Scholarship]** ${pos.established_stance_summary}`,
        `  - **[Working Interpretation]** Comparative divergence: ${pos.comparative_divergence_note}`
      );
    }
  }

  return lines.join("\n");
}

function renderBibliographyEntry(ref: BibliographicReference): string {
  const contributors =
    ref.authors.length > 0
      ? ref.authors.join(", ")
      : ref.editors.length > 0
        ? `${ref.editors.join(", ")} (Ed.)`
        : "Unknown Contributor";

  const containerSegment =
    ref.container_title && ref.container_title.trim().length > 0
      ? ` In *${ref.container_title.trim()}*${ref.volume ? `, Vol. ${ref.volume}` : ""}${ref.issue ? `(${ref.issue})` : ""}.`
      : ref.series
        ? ` (${ref.series}).`
        : "";

  const publisherSegment =
    ref.publisher || ref.place
      ? ` ${[ref.place, ref.publisher].filter(Boolean).join(": ")}.`
      : "";

  const paginationSegment = hasVerifiedPages(ref)
    ? ` Verified pagination: pp. ${ref.pages_verified.trim()}.`
    : ` Structural locator (no unverified page numbers emitted): ${ref.structural_locator ?? "See edition note"}.`;

  const identifiers = [
    ref.doi ? `DOI: ${ref.doi}` : null,
    ref.isbn ? `ISBN: ${ref.isbn}` : null,
    `Lang: ${ref.language}`,
  ]
    .filter(Boolean)
    .join(", ");

  return `- \`[${ref.citation_key}]\` **${contributors}** (${ref.publication_year}). *${ref.title}*.${containerSegment}${publisherSegment}${paginationSegment} (${identifiers}; Provenance: ${ref.verification_provenance})`;
}

export function exportAtlasDossierMarkdown(
  snapshot: AtlasSnapshot,
  options?: { filterConceptSlug?: string; includePathways?: boolean }
): string {
  const filterSlug = options?.filterConceptSlug?.trim() || undefined;
  const includePathways = options?.includePathways !== false;

  const philosopherNameById = new Map(
    snapshot.philosophers.map((p) => [p.id, p.full_name])
  );
  const citationKeyById = new Map(
    snapshot.references.map((r) => [r.id, r.citation_key])
  );

  const selectedConcepts = (
    filterSlug
      ? snapshot.concepts.filter((c) => c.slug === filterSlug)
      : [...snapshot.concepts]
  ).sort(
    (a, b) =>
      (a.taxonomy_number ?? Number.MAX_SAFE_INTEGER) -
        (b.taxonomy_number ?? Number.MAX_SAFE_INTEGER) ||
      a.name_en.localeCompare(b.name_en)
  );

  const selectedConceptIds = new Set(selectedConcepts.map((c) => c.id));

  const selectedPathways = includePathways
    ? filterSlug
      ? snapshot.pathways.filter(
          (pw) =>
            pw.concept_slug === filterSlug ||
            selectedConceptIds.has(pw.mediating_concept_id)
        )
      : snapshot.pathways
    : [];

  const selectedQuestions = filterSlug
    ? snapshot.researchQuestions.filter(
        (rq) =>
          (rq.focal_concept_id !== null &&
            selectedConceptIds.has(rq.focal_concept_id)) ||
          selectedPathways.some((pw) => pw.research_question_id === rq.id)
      )
    : snapshot.researchQuestions;

  const sortedReferences = [...snapshot.references].sort(
    (a, b) =>
      a.citation_key.localeCompare(b.citation_key) ||
      a.publication_year - b.publication_year
  );

  const dossierTitle = filterSlug
    ? `Phenomenology Research Atlas Dossier: ${selectedConcepts[0]?.name_en ?? filterSlug}`
    : "Phenomenology Research Atlas: Complete Trilingual Research Dossier";

  const lines: string[] = [
    "---",
    `title: "${dossierTitle.replace(/"/g, '\\"')}"`,
    `academic_context: "LMU Munich (Phenomenology of Embodiment and Philosophy of Religion)"`,
    `backend_mode: "${snapshot.backendMode}"`,
    `concept_scope: "${filterSlug ?? "full_corpus"}"`,
    `include_pathways: ${includePathways}`,
    `counts:`,
    `  concepts: ${selectedConcepts.length}`,
    `  symbolic_efficacy_pathways: ${selectedPathways.length}`,
    `  research_questions: ${selectedQuestions.length}`,
    `  verified_references: ${sortedReferences.length}`,
    "---",
    "",
    `# ${dossierTitle}`,
    "",
    "## Corpus Provenance and Epistemic Protocol",
    "",
    `- **Database Source:** \`${snapshot.backendMode}\` (${snapshot.philosophers.length} theorists, ${snapshot.primaryTexts.length} primary texts, ${snapshot.secondaryLiterature.length} secondary studies).`,
    "- **Epistemic Separation:** Every concept and research question explicitly distinguishes `[Established Scholarship]` (documented exegetical consensus) from `[Working Interpretation]` (project-level phenomenological synthesis and thesis hypotheses).",
    "- **Anti-Fabrication Citation Policy:** Print page spans are emitted exclusively for records with `verified_edition` status verified against archival or OpenAlex metadata. Multi-edition philosophical monographs use canonical part, chapter, and section locators.",
    "",
    "## Trilingual Concept Taxonomy (EN / FR / DE)",
    "",
  ];

  if (selectedConcepts.length === 0) {
    lines.push(
      `No concept matched the requested slug filter (\`${filterSlug ?? ""}\`).`,
      ""
    );
  } else {
    for (const concept of selectedConcepts) {
      const conceptPositions = snapshot.positions.filter(
        (pos) => pos.concept_id === concept.id || pos.concept_slug === concept.slug
      );
      lines.push(
        renderConceptSection(
          concept,
          conceptPositions,
          philosopherNameById,
          citationKeyById
        ),
        ""
      );
    }
  }

  if (includePathways) {
    lines.push("## Symbolic Efficacy Pathways", "");
    if (selectedPathways.length === 0) {
      lines.push("No symbolic efficacy pathways matched the current filter scope.", "");
    } else {
      for (const pw of selectedPathways) {
        lines.push(
          `### ${pw.title} (\`${pw.slug}\`)`,
          "",
          `- **Epistemic Status:** ${formatEpistemicBadge(pw.epistemic_status)}`,
          `- **1. Religious Symbol:** ${pw.symbol_name} (Medium: ${pw.symbol_medium}; Modalities: ${pw.symbol_modalities.join(", ")})`,
          `- **2. Ritual Frame:** ${pw.ritual_name} (${pw.ritual_tradition}; Locator: ${pw.ritual_locator})`,
          `- **3. Bodily Practice:** ${pw.practice_name} (\`${pw.practice_term_fr_de}\`; Motor pattern: ${pw.practice_motor_pattern})`,
          `- **4. Perceptual Experience:** ${pw.experience_name} (Figure-ground shift: ${pw.experience_figure_ground}; Affect: ${pw.experience_affect})`,
          `- **5. Mediating Concept (EN / FR / DE):** ${pw.concept_name_en} / ${pw.concept_term_fr} / ${pw.concept_term_de}`,
          `- **6. Supporting Philosophical Argument:** ${pw.argument_title} (\`${pw.argument_slug}\`)`,
          `- **7. Linked Research Question:** \`${pw.rq_code}\` (${pw.rq_title})`,
          "",
          `> **[Established Scholarship]** Structuralist and cognitivist contrast: ${pw.structuralist_or_cognitivist_contrast}`,
          "",
          `> **[Working Interpretation]** Phenomenological efficacy synthesis: ${pw.efficacy_synthesis}`,
          ""
        );
      }
    }
  }

  lines.push("## Research Questions", "");
  if (selectedQuestions.length === 0) {
    lines.push("No research questions matched the current filter scope.", "");
  } else {
    for (const rq of selectedQuestions) {
      lines.push(
        `### ${rq.code}: ${rq.title}`,
        "",
        `- **Thesis Chapter Allocation:** ${rq.lmu_thesis_chapter}`,
        `- **Investigation Status:** \`${rq.status}\``,
        `- **Core Inquiry:** ${rq.question_text}`,
        "",
        `> **[Established Scholarship]** ${rq.established_scholarship_baseline}`,
        "",
        `> **[Working Interpretation]** ${rq.student_working_hypothesis}`,
        ""
      );
    }
  }

  lines.push("## Verified Bibliography", "");
  for (const ref of sortedReferences) {
    lines.push(renderBibliographyEntry(ref));
  }
  lines.push("");

  return lines.join("\n");
}

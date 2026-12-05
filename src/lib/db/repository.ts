import type { PGlite } from "@electric-sql/pglite";
import {
  getLocalPglite,
  getSupabaseClient,
  isSupabaseConfigured,
} from "@/lib/db/client";
import type {
  AgentAnalysisResponse,
  AgentId,
  ArgumentLink,
  AtlasSnapshot,
  BibliographicReference,
  BodilyPractice,
  ConceptRelation,
  LanguageCode,
  PageVerificationStatus,
  PerceptualExperience,
  Philosopher,
  PhilosopherConceptPosition,
  PhilosophicalArgument,
  PhilosophicalConcept,
  PrimaryText,
  ReligiousSymbol,
  ResearchQuestion,
  Ritual,
  SecondaryLiterature,
  SymbolicEfficacyPathway,
} from "@/types/atlas";

export interface LiteratureFilter {
  query?: string;
  language?: LanguageCode | "all";
  sourceKind?: "all" | "primary" | "secondary";
  pageVerificationStatus?: PageVerificationStatus | "all";
  philosopherSlug?: string;
}

export interface NewBibliographicEntryInput {
  citation_key: string;
  entry_type: "book" | "article" | "incollection" | "edition";
  title: string;
  original_title?: string | null;
  authors: string[];
  publication_year: number;
  publisher?: string | null;
  place?: string | null;
  container_title?: string | null;
  volume?: string | null;
  issue?: string | null;
  pages_verified?: string | null;
  structural_locator?: string | null;
  page_verification_status: PageVerificationStatus;
  language: LanguageCode;
  doi?: string | null;
  isbn?: string | null;
  edition_note?: string | null;
  verification_provenance: string;
}

async function resolveDb(overrideDb?: PGlite): Promise<PGlite> {
  return overrideDb ?? getLocalPglite();
}

export async function getAtlasSnapshot(overrideDb?: PGlite): Promise<AtlasSnapshot> {
  if (!overrideDb && isSupabaseConfigured()) {
    const supa = getSupabaseClient();
    const [
      refsRes,
      philRes,
      primRes,
      secRes,
      concRes,
      relRes,
      posRes,
      argRes,
      argLinkRes,
      symRes,
      pracRes,
      ritRes,
      expRes,
      rqRes,
      pathRes,
      runsRes,
    ] = await Promise.all([
      supa.from("bibliographic_references").select("*").order("publication_year", { ascending: true }),
      supa.from("philosophers").select("*").order("birth_year", { ascending: true }),
      supa.from("primary_texts").select("*").order("first_published_year", { ascending: true }),
      supa.from("secondary_literature").select("*").order("publication_year", { ascending: true }),
      supa.from("philosophical_concepts").select("*").order("taxonomy_number", { ascending: true }),
      supa.from("concept_relations").select("*").order("id", { ascending: true }),
      supa.from("philosopher_concept_positions").select("*").order("id", { ascending: true }),
      supa.from("arguments").select("*").order("id", { ascending: true }),
      supa.from("argument_links").select("*").order("id", { ascending: true }),
      supa.from("religious_symbols").select("*").order("id", { ascending: true }),
      supa.from("bodily_practices").select("*").order("id", { ascending: true }),
      supa.from("rituals").select("*").order("id", { ascending: true }),
      supa.from("perceptual_experiences").select("*").order("id", { ascending: true }),
      supa.from("research_questions").select("*").order("code", { ascending: true }),
      supa.from("symbolic_efficacy_pathways").select("*").order("id", { ascending: true }),
      supa.from("agent_analysis_runs").select("*").order("created_at", { ascending: false }).limit(15),
    ]);

    const references = (refsRes.data ?? []) as BibliographicReference[];
    const philosophers = (philRes.data ?? []) as Philosopher[];
    const primaryTexts = (primRes.data ?? []) as PrimaryText[];
    const secondaryLiterature = (secRes.data ?? []) as SecondaryLiterature[];
    const concepts = (concRes.data ?? []) as PhilosophicalConcept[];
    const conceptRelations = (relRes.data ?? []) as ConceptRelation[];
    const positions = (posRes.data ?? []) as PhilosopherConceptPosition[];
    const argumentsList = (argRes.data ?? []) as PhilosophicalArgument[];
    const argumentLinks = (argLinkRes.data ?? []) as ArgumentLink[];
    const symbols = (symRes.data ?? []) as ReligiousSymbol[];
    const practices = (pracRes.data ?? []) as BodilyPractice[];
    const rituals = (ritRes.data ?? []) as Ritual[];
    const experiences = (expRes.data ?? []) as PerceptualExperience[];
    const researchQuestions = (rqRes.data ?? []) as ResearchQuestion[];
    const rawPathways = (pathRes.data ?? []) as Array<Record<string, unknown>>;

    return hydrateSnapshot(
      "supabase_cloud",
      references,
      philosophers,
      primaryTexts,
      secondaryLiterature,
      concepts,
      conceptRelations,
      positions,
      argumentsList,
      argumentLinks,
      symbols,
      practices,
      rituals,
      experiences,
      researchQuestions,
      rawPathways,
      (runsRes.data ?? []) as Array<Record<string, unknown>>
    );
  }

  const db = await resolveDb(overrideDb);
  const [
    refsRes,
    philRes,
    primRes,
    secRes,
    concRes,
    relRes,
    posRes,
    argRes,
    argLinkRes,
    symRes,
    pracRes,
    ritRes,
    expRes,
    rqRes,
    pathRes,
    runsRes,
  ] = await Promise.all([
    db.query<BibliographicReference>(
      `select id, citation_key, entry_type, title, original_title, authors, editors, translators,
              publication_year, original_year, publisher, place, container_title, series, volume,
              issue, pages_verified, structural_locator, page_verification_status, language, doi,
              openalex_id, isbn, edition_note, verification_provenance
       from bibliographic_references
       order by publication_year asc, citation_key asc;`
    ),
    db.query<Philosopher>(
      `select * from philosophers order by coalesce(birth_year, 9999) asc, full_name asc;`
    ),
    db.query<PrimaryText>(
      `select * from primary_texts order by first_published_year asc, id asc;`
    ),
    db.query<SecondaryLiterature>(
      `select * from secondary_literature order by publication_year asc, id asc;`
    ),
    db.query<PhilosophicalConcept>(
      `select id, slug, taxonomy_number, is_core_taxonomy, name_en, term_fr, term_de,
              domain_axis, parent_concept_id, originating_philosopher_id, primary_anchor_ref_id,
              primary_structural_locator, established_definition, project_interpretation, epistemic_status
       from philosophical_concepts
       order by coalesce(taxonomy_number, 999) asc, name_en asc;`
    ),
    db.query<ConceptRelation>(`select * from concept_relations order by id asc;`),
    db.query<PhilosopherConceptPosition>(
      `select * from philosopher_concept_positions order by id asc;`
    ),
    db.query<PhilosophicalArgument>(
      `select id, slug, title, philosopher_id, primary_text_id, secondary_lit_id,
              structural_locator, argument_type, premises, conclusion, known_objections,
              established_exegetical_core, project_interpretive_extension, epistemic_status
       from arguments order by id asc;`
    ),
    db.query<ArgumentLink>(`select * from argument_links order by id asc;`),
    db.query<ReligiousSymbol>(`select * from religious_symbols order by id asc;`),
    db.query<BodilyPractice>(`select * from bodily_practices order by id asc;`),
    db.query<Ritual>(`select * from rituals order by id asc;`),
    db.query<PerceptualExperience>(
      `select * from perceptual_experiences order by id asc;`
    ),
    db.query<ResearchQuestion>(
      `select * from research_questions order by code asc;`
    ),
    db.query<Record<string, unknown>>(
      `select * from symbolic_efficacy_pathways order by id asc;`
    ),
    db.query<Record<string, unknown>>(
      `select * from agent_analysis_runs order by created_at desc limit 15;`
    ),
  ]);

  return hydrateSnapshot(
    "pglite_local",
    refsRes.rows,
    philRes.rows,
    primRes.rows,
    secRes.rows,
    concRes.rows,
    relRes.rows,
    posRes.rows,
    argRes.rows,
    argLinkRes.rows,
    symRes.rows,
    pracRes.rows,
    ritRes.rows,
    expRes.rows,
    rqRes.rows,
    pathRes.rows,
    runsRes.rows
  );
}

function hydrateSnapshot(
  backendMode: "supabase_cloud" | "pglite_local",
  references: BibliographicReference[],
  philosophers: Philosopher[],
  primaryTexts: PrimaryText[],
  secondaryLiterature: SecondaryLiterature[],
  concepts: PhilosophicalConcept[],
  conceptRelations: ConceptRelation[],
  positions: PhilosopherConceptPosition[],
  argumentsList: PhilosophicalArgument[],
  argumentLinks: ArgumentLink[],
  symbols: ReligiousSymbol[],
  practices: BodilyPractice[],
  rituals: Ritual[],
  experiences: PerceptualExperience[],
  researchQuestions: ResearchQuestion[],
  rawPathways: Array<Record<string, unknown>>,
  rawRuns: Array<Record<string, unknown>>
): AtlasSnapshot {
  const refById = new Map(references.map((r) => [Number(r.id), r]));
  const philById = new Map(philosophers.map((p) => [Number(p.id), p]));
  const conceptById = new Map(concepts.map((c) => [Number(c.id), c]));
  const argById = new Map(argumentsList.map((a) => [Number(a.id), a]));
  const symById = new Map(symbols.map((s) => [Number(s.id), s]));
  const pracById = new Map(practices.map((p) => [Number(p.id), p]));
  const ritById = new Map(rituals.map((r) => [Number(r.id), r]));
  const expById = new Map(experiences.map((e) => [Number(e.id), e]));
  const rqById = new Map(researchQuestions.map((q) => [Number(q.id), q]));

  const primaryRefIds = new Set(primaryTexts.map((t) => Number(t.bibliographic_ref_id)));
  const secondaryRefIds = new Set(
    secondaryLiterature.map((s) => Number(s.bibliographic_ref_id))
  );
  const philByPrimaryRef = new Map<number, string>();
  for (const pt of primaryTexts) {
    const phil = philById.get(Number(pt.philosopher_id));
    if (phil) philByPrimaryRef.set(Number(pt.bibliographic_ref_id), phil.full_name);
  }

  const enrichedReferences: BibliographicReference[] = references.map((r) => ({
    ...r,
    id: Number(r.id),
    source_kind: primaryRefIds.has(Number(r.id))
      ? "primary"
      : secondaryRefIds.has(Number(r.id))
        ? "secondary"
        : "reference_only",
    philosopher_name: philByPrimaryRef.get(Number(r.id)) ?? null,
  }));

  const enrichedPrimary: PrimaryText[] = primaryTexts.map((pt) => ({
    ...pt,
    id: Number(pt.id),
    philosopher_id: Number(pt.philosopher_id),
    bibliographic_ref_id: Number(pt.bibliographic_ref_id),
    philosopher_name: philById.get(Number(pt.philosopher_id))?.full_name,
    citation_key: refById.get(Number(pt.bibliographic_ref_id))?.citation_key,
  }));

  const enrichedSecondary: SecondaryLiterature[] = secondaryLiterature.map((sl) => {
    const ref = refById.get(Number(sl.bibliographic_ref_id));
    return {
      ...sl,
      id: Number(sl.id),
      bibliographic_ref_id: Number(sl.bibliographic_ref_id),
      citation_key: ref?.citation_key,
      doi: ref?.doi ?? null,
      pages_verified: ref?.pages_verified ?? null,
      container_title: ref?.container_title ?? null,
    };
  });

  const enrichedConcepts: PhilosophicalConcept[] = concepts.map((c) => ({
    ...c,
    id: Number(c.id),
    parent_concept_id: c.parent_concept_id ? Number(c.parent_concept_id) : null,
    originating_philosopher_id: Number(c.originating_philosopher_id),
    primary_anchor_ref_id: Number(c.primary_anchor_ref_id),
    originating_philosopher_name: philById.get(Number(c.originating_philosopher_id))
      ?.full_name,
    primary_citation_key: refById.get(Number(c.primary_anchor_ref_id))?.citation_key,
  }));

  const enrichedRelations: ConceptRelation[] = conceptRelations.map((rel) => {
    const src = conceptById.get(Number(rel.source_concept_id));
    const tgt = conceptById.get(Number(rel.target_concept_id));
    return {
      ...rel,
      id: Number(rel.id),
      source_concept_id: Number(rel.source_concept_id),
      target_concept_id: Number(rel.target_concept_id),
      grounding_ref_id: rel.grounding_ref_id ? Number(rel.grounding_ref_id) : null,
      source_slug: src?.slug,
      source_name: src?.name_en,
      target_slug: tgt?.slug,
      target_name: tgt?.name_en,
      grounding_citation_key: rel.grounding_ref_id
        ? refById.get(Number(rel.grounding_ref_id))?.citation_key ?? null
        : null,
    };
  });

  const enrichedPositions: PhilosopherConceptPosition[] = positions.map((pos) => {
    const phil = philById.get(Number(pos.philosopher_id));
    const conc = conceptById.get(Number(pos.concept_id));
    return {
      ...pos,
      id: Number(pos.id),
      philosopher_id: Number(pos.philosopher_id),
      concept_id: Number(pos.concept_id),
      philosopher_slug: phil?.slug,
      philosopher_name: phil?.full_name,
      concept_slug: conc?.slug,
      concept_name: conc?.name_en,
    };
  });

  const enrichedArguments: PhilosophicalArgument[] = argumentsList.map((a) => ({
    ...a,
    id: Number(a.id),
    philosopher_id: Number(a.philosopher_id),
    primary_text_id: a.primary_text_id ? Number(a.primary_text_id) : null,
    secondary_lit_id: a.secondary_lit_id ? Number(a.secondary_lit_id) : null,
    philosopher_name: philById.get(Number(a.philosopher_id))?.full_name,
  }));

  const enrichedArgLinks: ArgumentLink[] = argumentLinks.map((l) => ({
    ...l,
    id: Number(l.id),
    source_argument_id: Number(l.source_argument_id),
    target_argument_id: Number(l.target_argument_id),
    source_slug: argById.get(Number(l.source_argument_id))?.slug,
    target_slug: argById.get(Number(l.target_argument_id))?.slug,
  }));

  const enrichedSymbols: ReligiousSymbol[] = symbols.map((s) => ({
    ...s,
    id: Number(s.id),
    grounding_ref_id: s.grounding_ref_id ? Number(s.grounding_ref_id) : null,
    citation_key: s.grounding_ref_id
      ? refById.get(Number(s.grounding_ref_id))?.citation_key ?? null
      : null,
  }));

  const enrichedPractices: BodilyPractice[] = practices.map((p) => ({
    ...p,
    id: Number(p.id),
    primary_concept_id: Number(p.primary_concept_id),
    grounding_ref_id: p.grounding_ref_id ? Number(p.grounding_ref_id) : null,
    concept_name: conceptById.get(Number(p.primary_concept_id))?.name_en,
  }));

  const enrichedRituals: Ritual[] = rituals.map((r) => ({
    ...r,
    id: Number(r.id),
    grounding_ref_id: Number(r.grounding_ref_id),
    citation_key: refById.get(Number(r.grounding_ref_id))?.citation_key,
  }));

  const enrichedQuestions: ResearchQuestion[] = researchQuestions.map((q) => ({
    ...q,
    id: Number(q.id),
    target_philosopher_id: q.target_philosopher_id
      ? Number(q.target_philosopher_id)
      : null,
    focal_concept_id: q.focal_concept_id ? Number(q.focal_concept_id) : null,
    target_philosopher_name: q.target_philosopher_id
      ? philById.get(Number(q.target_philosopher_id))?.full_name ?? null
      : null,
    focal_concept_name: q.focal_concept_id
      ? conceptById.get(Number(q.focal_concept_id))?.name_en ?? null
      : null,
  }));

  const pathways: SymbolicEfficacyPathway[] = rawPathways.map((row) => {
    const sym = symById.get(Number(row.religious_symbol_id))!;
    const rit = ritById.get(Number(row.ritual_id))!;
    const prac = pracById.get(Number(row.bodily_practice_id))!;
    const exp = expById.get(Number(row.perceptual_experience_id))!;
    const conc = conceptById.get(Number(row.mediating_concept_id))!;
    const arg = argById.get(Number(row.supporting_argument_id))!;
    const rq = rqById.get(Number(row.research_question_id))!;

    return {
      id: Number(row.id),
      slug: String(row.slug),
      title: String(row.title),
      religious_symbol_id: Number(row.religious_symbol_id),
      symbol_name: sym.name,
      symbol_medium: sym.material_medium,
      symbol_modalities: sym.sensory_modalities,
      ritual_id: Number(row.ritual_id),
      ritual_name: rit.name,
      ritual_tradition: rit.tradition,
      ritual_locator: rit.structural_locator,
      bodily_practice_id: Number(row.bodily_practice_id),
      practice_name: prac.name,
      practice_term_fr_de: prac.term_fr_de,
      practice_motor_pattern: prac.postural_motor_pattern,
      perceptual_experience_id: Number(row.perceptual_experience_id),
      experience_name: exp.name,
      experience_figure_ground: exp.figure_ground_shift,
      experience_affect: exp.affective_atmosphere,
      mediating_concept_id: Number(row.mediating_concept_id),
      concept_slug: conc.slug,
      concept_name_en: conc.name_en,
      concept_term_fr: conc.term_fr,
      concept_term_de: conc.term_de,
      supporting_argument_id: Number(row.supporting_argument_id),
      argument_slug: arg.slug,
      argument_title: arg.title,
      research_question_id: Number(row.research_question_id),
      rq_code: rq.code,
      rq_title: rq.title,
      efficacy_synthesis: String(row.efficacy_synthesis),
      structuralist_or_cognitivist_contrast: String(
        row.structuralist_or_cognitivist_contrast
      ),
      epistemic_status: row.epistemic_status as SymbolicEfficacyPathway["epistemic_status"],
    };
  });

  const refByKey = new Map(enrichedReferences.map((r) => [r.citation_key, r]));
  const recentAgentRuns: AgentAnalysisResponse[] = rawRuns.map((r) => {
    const keys = (r.verified_citation_keys as string[]) ?? [];
    return {
      runId: Number(r.id),
      agentId: r.agent_id as AgentId,
      agentTitle: String(r.agent_id),
      executionMode: r.execution_mode as "corpus_deterministic" | "llm_verified",
      queryPrompt: String(r.query_prompt),
      establishedFindings: String(r.established_findings),
      interpretiveAnalysis: String(r.interpretive_analysis),
      verifiedCitations: keys
        .map((k) => refByKey.get(k))
        .filter((item): item is BibliographicReference => Boolean(item))
        .map((item) => ({
          citationKey: item.citation_key,
          title: item.title,
          year: item.publication_year,
          locator: item.pages_verified
            ? `pp. ${item.pages_verified}`
            : item.structural_locator ?? "Structural edition locator",
          pageVerificationStatus: item.page_verification_status,
        })),
      rejectedUnverifiedKeys: (r.rejected_unverified_keys as string[]) ?? [],
      structuredPayload: (r.structured_payload as Record<string, unknown>) ?? {},
      createdAt: String(r.created_at),
    };
  });

  return {
    backendMode,
    references: enrichedReferences,
    philosophers: philosophers.map((p) => ({ ...p, id: Number(p.id) })),
    primaryTexts: enrichedPrimary,
    secondaryLiterature: enrichedSecondary,
    concepts: enrichedConcepts,
    conceptRelations: enrichedRelations,
    positions: enrichedPositions,
    argumentsList: enrichedArguments,
    argumentLinks: enrichedArgLinks,
    symbols: enrichedSymbols,
    practices: enrichedPractices,
    rituals: enrichedRituals,
    experiences: experiences.map((e) => ({ ...e, id: Number(e.id) })),
    researchQuestions: enrichedQuestions,
    pathways,
    recentAgentRuns,
  };
}

export async function searchLiterature(
  filter: LiteratureFilter,
  overrideDb?: PGlite
): Promise<BibliographicReference[]> {
  const snapshot = await getAtlasSnapshot(overrideDb);
  const q = filter.query?.trim().toLowerCase() ?? "";

  let matchedIds: Set<number> | null = null;
  if (q && (overrideDb || !isSupabaseConfigured())) {
    const db = await resolveDb(overrideDb);
    const terms = q
      .split(/\s+/)
      .map((w) => w.replace(/[^\p{L}\p{N}-]/gu, ""))
      .filter(Boolean);
    if (terms.length > 0) {
      const tsQuery = terms.map((t) => `${t}:*`).join(" & ");
      const ftsRes = await db.query<{ id: number }>(
        `select id from bibliographic_references
         where search_vector @@ to_tsquery('simple', $1)
            or lower(title) like $2
            or lower(coalesce(original_title, '')) like $2
            or lower(authors::text) like $2;`,
        [tsQuery, `%${q}%`]
      );
      matchedIds = new Set(ftsRes.rows.map((r) => Number(r.id)));
    }
  }

  return snapshot.references.filter((ref) => {
    if (matchedIds && !matchedIds.has(ref.id)) {
      return false;
    }
    if (!matchedIds && q) {
      const hay = [
        ref.citation_key,
        ref.title,
        ref.original_title ?? "",
        ref.authors.join(" "),
        ref.container_title ?? "",
        ref.publisher ?? "",
        ref.edition_note ?? "",
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (filter.language && filter.language !== "all" && ref.language !== filter.language) {
      return false;
    }
    if (
      filter.sourceKind &&
      filter.sourceKind !== "all" &&
      ref.source_kind !== filter.sourceKind
    ) {
      return false;
    }
    if (
      filter.pageVerificationStatus &&
      filter.pageVerificationStatus !== "all" &&
      ref.page_verification_status !== filter.pageVerificationStatus
    ) {
      return false;
    }
    if (filter.philosopherSlug && filter.philosopherSlug !== "all") {
      const phil = snapshot.philosophers.find((p) => p.slug === filter.philosopherSlug);
      if (!phil) return false;
      const linkedPrimary = snapshot.primaryTexts.some(
        (pt) => pt.bibliographic_ref_id === ref.id && pt.philosopher_id === phil.id
      );
      const surname = phil.full_name.split(" ").slice(-1)[0].toLowerCase();
      const authorMatch = ref.authors.some((a) => a.toLowerCase().includes(surname));
      if (!linkedPrimary && !authorMatch) return false;
    }
    return true;
  });
}

export async function createBibliographicEntry(
  input: NewBibliographicEntryInput,
  overrideDb?: PGlite
): Promise<BibliographicReference> {
  const key = input.citation_key.trim();
  if (!/^[a-z0-9-]{4,80}$/.test(key)) {
    throw new Error(
      "Citation key must use lowercase letters, digits, and hyphens (4-80 characters)."
    );
  }
  if (!input.title.trim()) {
    throw new Error("Title is required.");
  }
  if (!input.authors.length || !input.authors[0]?.trim()) {
    throw new Error("At least one author is required.");
  }
  if (!input.verification_provenance.trim()) {
    throw new Error(
      "Verification provenance is required (e.g., DOI, library catalog, or physical edition inspected)."
    );
  }
  if (
    input.page_verification_status === "verified_edition" &&
    !input.pages_verified?.trim()
  ) {
    throw new Error(
      "Verified edition status requires an explicit verified page span (never guess pages; choose section_only if unverified)."
    );
  }
  if (
    input.page_verification_status !== "verified_edition" &&
    input.pages_verified?.trim()
  ) {
    throw new Error(
      "Page numbers must be omitted unless page_verification_status is explicitly verified_edition."
    );
  }

  if (!overrideDb && isSupabaseConfigured()) {
    const supa = getSupabaseClient();
    const { data, error } = await supa
      .from("bibliographic_references")
      .insert({
        citation_key: key,
        entry_type: input.entry_type,
        title: input.title.trim(),
        original_title: input.original_title?.trim() || null,
        authors: input.authors.map((a) => a.trim()).filter(Boolean),
        publication_year: input.publication_year,
        publisher: input.publisher?.trim() || null,
        place: input.place?.trim() || null,
        container_title: input.container_title?.trim() || null,
        volume: input.volume?.trim() || null,
        issue: input.issue?.trim() || null,
        pages_verified:
          input.page_verification_status === "verified_edition"
            ? input.pages_verified!.trim()
            : null,
        structural_locator: input.structural_locator?.trim() || null,
        page_verification_status: input.page_verification_status,
        language: input.language,
        doi: input.doi?.trim() || null,
        isbn: input.isbn?.trim() || null,
        edition_note: input.edition_note?.trim() || null,
        verification_provenance: input.verification_provenance.trim(),
      })
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return data as BibliographicReference;
  }

  const db = await resolveDb(overrideDb);
  const res = await db.query<BibliographicReference>(
    `insert into bibliographic_references (
       citation_key, entry_type, title, original_title, authors, publication_year,
       publisher, place, container_title, volume, issue, pages_verified,
       structural_locator, page_verification_status, language, doi, isbn,
       edition_note, verification_provenance
     ) values (
       $1, $2, $3, $4, $5::jsonb, $6,
       $7, $8, $9, $10, $11, $12,
       $13, $14, $15, $16, $17,
       $18, $19
     )
     returning id, citation_key, entry_type, title, original_title, authors, editors, translators,
               publication_year, original_year, publisher, place, container_title, series, volume,
               issue, pages_verified, structural_locator, page_verification_status, language, doi,
               openalex_id, isbn, edition_note, verification_provenance;`,
    [
      key,
      input.entry_type,
      input.title.trim(),
      input.original_title?.trim() || null,
      JSON.stringify(input.authors.map((a) => a.trim()).filter(Boolean)),
      input.publication_year,
      input.publisher?.trim() || null,
      input.place?.trim() || null,
      input.container_title?.trim() || null,
      input.volume?.trim() || null,
      input.issue?.trim() || null,
      input.page_verification_status === "verified_edition"
        ? input.pages_verified!.trim()
        : null,
      input.structural_locator?.trim() || null,
      input.page_verification_status,
      input.language,
      input.doi?.trim() || null,
      input.isbn?.trim() || null,
      input.edition_note?.trim() || null,
      input.verification_provenance.trim(),
    ]
  );
  return res.rows[0]!;
}

export async function updateResearchQuestionHypothesis(
  code: string,
  studentWorkingHypothesis: string,
  status: ResearchQuestion["status"],
  overrideDb?: PGlite
): Promise<ResearchQuestion> {
  const cleanHypothesis = studentWorkingHypothesis.trim();
  if (cleanHypothesis.length < 15) {
    throw new Error("Working hypothesis must be at least 15 characters.");
  }

  if (!overrideDb && isSupabaseConfigured()) {
    const supa = getSupabaseClient();
    const { data, error } = await supa
      .from("research_questions")
      .update({
        student_working_hypothesis: cleanHypothesis,
        status,
      })
      .eq("code", code)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return data as ResearchQuestion;
  }

  const db = await resolveDb(overrideDb);
  const res = await db.query<ResearchQuestion>(
    `update research_questions
     set student_working_hypothesis = $2, status = $3
     where code = $1
     returning *;`,
    [code, cleanHypothesis, status]
  );
  if (!res.rows[0]) {
    throw new Error(`Research question ${code} not found.`);
  }
  return res.rows[0];
}

export async function recordAgentAnalysisRun(
  entry: {
    agentId: AgentId;
    queryPrompt: string;
    executionMode: "corpus_deterministic" | "llm_verified";
    verifiedCitationKeys: string[];
    rejectedUnverifiedKeys: string[];
    establishedFindings: string;
    interpretiveAnalysis: string;
    structuredPayload: Record<string, unknown>;
  },
  overrideDb?: PGlite
): Promise<{ id: number; created_at: string }> {
  if (!overrideDb && isSupabaseConfigured()) {
    const supa = getSupabaseClient();
    const { data, error } = await supa
      .from("agent_analysis_runs")
      .insert({
        agent_id: entry.agentId,
        query_prompt: entry.queryPrompt,
        execution_mode: entry.executionMode,
        verified_citation_keys: entry.verifiedCitationKeys,
        rejected_unverified_keys: entry.rejectedUnverifiedKeys,
        established_findings: entry.establishedFindings,
        interpretive_analysis: entry.interpretiveAnalysis,
        structured_payload: entry.structuredPayload,
      })
      .select("id, created_at")
      .single();
    if (error) throw new Error(error.message);
    return { id: Number(data.id), created_at: String(data.created_at) };
  }

  const db = await resolveDb(overrideDb);
  const res = await db.query<{ id: number; created_at: string }>(
    `insert into agent_analysis_runs (
       agent_id, query_prompt, execution_mode, verified_citation_keys,
       rejected_unverified_keys, established_findings, interpretive_analysis, structured_payload
     ) values ($1, $2, $3, $4, $5, $6, $7, $8::jsonb)
     returning id, created_at::text as created_at;`,
    [
      entry.agentId,
      entry.queryPrompt,
      entry.executionMode,
      entry.verifiedCitationKeys,
      entry.rejectedUnverifiedKeys,
      entry.establishedFindings,
      entry.interpretiveAnalysis,
      JSON.stringify(entry.structuredPayload),
    ]
  );
  return { id: Number(res.rows[0]!.id), created_at: res.rows[0]!.created_at };
}

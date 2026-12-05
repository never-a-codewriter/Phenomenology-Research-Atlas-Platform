export type EpistemicStatus =
  | "established_scholarship"
  | "textual_paraphrase"
  | "working_interpretation"
  | "open_hypothesis";

export type PageVerificationStatus =
  | "verified_edition"
  | "section_only"
  | "unverified_omitted";

export type LanguageCode = "fr" | "de" | "en" | "la" | "grc" | "multi";

export type DomainAxis =
  | "corporeality"
  | "intentionality_and_perception"
  | "intersubjectivity_and_ontology"
  | "symbol_and_ritual";

export type ConceptRelationType =
  | "presupposes"
  | "constitutes"
  | "mediates"
  | "radicalizes"
  | "contrasts_with"
  | "exemplifies";

export type AgentId =
  | "literature-research"
  | "conceptual-analysis"
  | "philosophical-criticism"
  | "argument-mapping"
  | "writing-review";

export interface BibliographicReference {
  id: number;
  citation_key: string;
  entry_type: "book" | "article" | "incollection" | "edition";
  title: string;
  original_title: string | null;
  authors: string[];
  editors: string[];
  translators: string[];
  publication_year: number;
  original_year: number | null;
  publisher: string | null;
  place: string | null;
  container_title: string | null;
  series: string | null;
  volume: string | null;
  issue: string | null;
  pages_verified: string | null;
  structural_locator: string | null;
  page_verification_status: PageVerificationStatus;
  language: LanguageCode;
  doi: string | null;
  openalex_id: string | null;
  isbn: string | null;
  edition_note: string | null;
  verification_provenance: string;
  source_kind?: "primary" | "secondary" | "reference_only";
  philosopher_name?: string | null;
}

export interface Philosopher {
  id: number;
  slug: string;
  full_name: string;
  birth_year: number | null;
  death_year: number | null;
  era: string;
  tradition: string;
  institutional_context: string;
  primary_languages: string[];
  intellectual_biography: string;
  embodiment_stance_summary: string;
  symbolic_theory_stance: string;
  epistemic_status: EpistemicStatus;
}

export interface PrimaryText {
  id: number;
  slug: string;
  philosopher_id: number;
  philosopher_name?: string;
  bibliographic_ref_id: number;
  citation_key?: string;
  canonical_title_en: string;
  original_title: string;
  original_language: LanguageCode;
  first_published_year: number;
  standard_editions: Array<{ label: string; lang: string }>;
  structural_divisions: string[];
  core_thesis_established: string;
  interpretive_relevance_note: string;
  epistemic_status: EpistemicStatus;
}

export interface SecondaryLiterature {
  id: number;
  slug: string;
  bibliographic_ref_id: number;
  citation_key?: string;
  authors_display: string;
  publication_year: number;
  literature_kind: "monograph" | "journal_article" | "edited_volume" | "book_chapter";
  peer_reviewed: boolean;
  methodological_lens: string;
  established_contribution_summary: string;
  critical_assessment_for_project: string;
  epistemic_status: EpistemicStatus;
  doi?: string | null;
  pages_verified?: string | null;
  container_title?: string | null;
}

export interface PhilosophicalConcept {
  id: number;
  slug: string;
  taxonomy_number: number | null;
  is_core_taxonomy: boolean;
  name_en: string;
  term_fr: string;
  term_de: string;
  domain_axis: DomainAxis;
  parent_concept_id: number | null;
  originating_philosopher_id: number;
  originating_philosopher_name?: string;
  primary_anchor_ref_id: number;
  primary_citation_key?: string;
  primary_structural_locator: string;
  established_definition: string;
  project_interpretation: string;
  epistemic_status: EpistemicStatus;
}

export interface ConceptRelation {
  id: number;
  source_concept_id: number;
  source_slug?: string;
  source_name?: string;
  target_concept_id: number;
  target_slug?: string;
  target_name?: string;
  relation_type: ConceptRelationType;
  philosophical_justification: string;
  grounding_ref_id: number | null;
  grounding_citation_key?: string | null;
  epistemic_status: EpistemicStatus;
}

export interface PhilosopherConceptPosition {
  id: number;
  philosopher_id: number;
  philosopher_slug?: string;
  philosopher_name?: string;
  concept_id: number;
  concept_slug?: string;
  concept_name?: string;
  primary_text_id: number | null;
  secondary_lit_id: number | null;
  structural_locator: string;
  original_terminology_used: string;
  established_stance_summary: string;
  comparative_divergence_note: string;
  epistemic_status: EpistemicStatus;
}

export interface ArgumentPremise {
  order: number;
  text: string;
}

export interface ArgumentObjection {
  source: string;
  claim: string;
  reply: string;
}

export interface PhilosophicalArgument {
  id: number;
  slug: string;
  title: string;
  philosopher_id: number;
  philosopher_name?: string;
  primary_text_id: number | null;
  secondary_lit_id: number | null;
  structural_locator: string;
  argument_type: string;
  premises: ArgumentPremise[];
  conclusion: string;
  known_objections: ArgumentObjection[];
  established_exegetical_core: string;
  project_interpretive_extension: string;
  epistemic_status: EpistemicStatus;
}

export interface ArgumentLink {
  id: number;
  source_argument_id: number;
  source_slug?: string;
  target_argument_id: number;
  target_slug?: string;
  link_type: "supports" | "rebuts" | "undercuts" | "reframes_via_embodiment";
  rationale: string;
  epistemic_status: EpistemicStatus;
}

export interface ReligiousSymbol {
  id: number;
  slug: string;
  name: string;
  tradition: string;
  material_medium: string;
  sensory_modalities: string[];
  representational_reading: string;
  embodied_pregnancy_analysis: string;
  grounding_ref_id: number | null;
  citation_key?: string | null;
  epistemic_status: EpistemicStatus;
}

export interface BodilyPractice {
  id: number;
  slug: string;
  name: string;
  term_fr_de: string;
  postural_motor_pattern: string;
  kinesthetic_engagement: string;
  habit_sedimentation_mechanism: string;
  primary_concept_id: number;
  concept_name?: string;
  grounding_ref_id: number | null;
  epistemic_status: EpistemicStatus;
}

export interface Ritual {
  id: number;
  slug: string;
  name: string;
  tradition: string;
  spatial_temporal_frame: string;
  ritual_sequence_summary: string;
  transformative_efficacy_claim: string;
  grounding_ref_id: number;
  citation_key?: string;
  structural_locator: string;
  epistemic_status: EpistemicStatus;
}

export interface PerceptualExperience {
  id: number;
  slug: string;
  name: string;
  primary_modalities: string[];
  figure_ground_shift: string;
  affective_atmosphere: string;
  intersubjective_synchrony: string;
  phenomenological_description: string;
  epistemic_status: EpistemicStatus;
}

export interface ResearchQuestion {
  id: number;
  code: string;
  title: string;
  question_text: string;
  lmu_thesis_chapter: string;
  status: "open" | "investigating" | "drafting" | "synthesized";
  established_scholarship_baseline: string;
  student_working_hypothesis: string;
  target_philosopher_id: number | null;
  target_philosopher_name?: string | null;
  focal_concept_id: number | null;
  focal_concept_name?: string | null;
}

export interface SymbolicEfficacyPathway {
  id: number;
  slug: string;
  title: string;
  religious_symbol_id: number;
  symbol_name: string;
  symbol_medium: string;
  symbol_modalities: string[];
  ritual_id: number;
  ritual_name: string;
  ritual_tradition: string;
  ritual_locator: string;
  bodily_practice_id: number;
  practice_name: string;
  practice_term_fr_de: string;
  practice_motor_pattern: string;
  perceptual_experience_id: number;
  experience_name: string;
  experience_figure_ground: string;
  experience_affect: string;
  mediating_concept_id: number;
  concept_slug: string;
  concept_name_en: string;
  concept_term_fr: string;
  concept_term_de: string;
  supporting_argument_id: number;
  argument_slug: string;
  argument_title: string;
  research_question_id: number;
  rq_code: string;
  rq_title: string;
  efficacy_synthesis: string;
  structuralist_or_cognitivist_contrast: string;
  epistemic_status: EpistemicStatus;
}

export interface AgentAnalysisResponse {
  runId?: number;
  agentId: AgentId;
  agentTitle: string;
  executionMode: "corpus_deterministic" | "llm_verified";
  queryPrompt: string;
  establishedFindings: string;
  interpretiveAnalysis: string;
  verifiedCitations: Array<{
    citationKey: string;
    title: string;
    year: number;
    locator: string;
    pageVerificationStatus: PageVerificationStatus;
  }>;
  rejectedUnverifiedKeys: string[];
  structuredPayload: Record<string, unknown>;
  createdAt: string;
}

export interface AtlasSnapshot {
  backendMode: "supabase_cloud" | "pglite_local";
  references: BibliographicReference[];
  philosophers: Philosopher[];
  primaryTexts: PrimaryText[];
  secondaryLiterature: SecondaryLiterature[];
  concepts: PhilosophicalConcept[];
  conceptRelations: ConceptRelation[];
  positions: PhilosopherConceptPosition[];
  argumentsList: PhilosophicalArgument[];
  argumentLinks: ArgumentLink[];
  symbols: ReligiousSymbol[];
  practices: BodilyPractice[];
  rituals: Ritual[];
  experiences: PerceptualExperience[];
  researchQuestions: ResearchQuestion[];
  pathways: SymbolicEfficacyPathway[];
  recentAgentRuns: AgentAnalysisResponse[];
}

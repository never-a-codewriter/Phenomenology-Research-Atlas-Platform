-- Phenomenology Research Atlas: Core Relational Schema (PostgreSQL 15+ / Supabase / PGlite)
-- Covers all 11 required research entities plus relational graph junctions and agent audit logs.

create table if not exists bibliographic_references (
  id bigint generated always as identity primary key,
  citation_key text not null unique,
  entry_type text not null check (entry_type in ('book', 'article', 'incollection', 'edition')),
  title text not null,
  original_title text,
  authors jsonb not null default '[]'::jsonb,
  editors jsonb not null default '[]'::jsonb,
  translators jsonb not null default '[]'::jsonb,
  publication_year integer not null check (publication_year between 1600 and 2100),
  original_year integer check (original_year is null or original_year between 1600 and 2100),
  publisher text,
  place text,
  container_title text,
  series text,
  volume text,
  issue text,
  pages_verified text,
  structural_locator text,
  page_verification_status text not null check (
    page_verification_status in ('verified_edition', 'section_only', 'unverified_omitted')
  ),
  language text not null check (language in ('fr', 'de', 'en', 'la', 'grc', 'multi')),
  doi text unique,
  openalex_id text unique,
  isbn text,
  edition_note text,
  verification_provenance text not null,
  search_vector tsvector generated always as (
    to_tsvector(
      'simple',
      coalesce(citation_key, '') || ' ' ||
      coalesce(title, '') || ' ' ||
      coalesce(original_title, '') || ' ' ||
      coalesce(container_title, '') || ' ' ||
      coalesce(publisher, '') || ' ' ||
      coalesce(edition_note, '')
    )
  ) stored,
  created_at timestamptz not null default now(),
  constraint bibliographic_pages_verification_chk check (
    (page_verification_status = 'verified_edition' and pages_verified is not null) or
    (page_verification_status in ('section_only', 'unverified_omitted') and pages_verified is null)
  )
);

create index if not exists bibliographic_references_search_idx
  on bibliographic_references using gin (search_vector);
create index if not exists bibliographic_references_year_idx
  on bibliographic_references (publication_year);
create index if not exists bibliographic_references_lang_idx
  on bibliographic_references (language);

create table if not exists philosophers (
  id bigint generated always as identity primary key,
  slug text not null unique,
  full_name text not null,
  birth_year integer,
  death_year integer,
  era text not null,
  tradition text not null,
  institutional_context text not null,
  primary_languages text[] not null default '{}',
  intellectual_biography text not null,
  embodiment_stance_summary text not null,
  symbolic_theory_stance text not null,
  epistemic_status text not null check (
    epistemic_status in ('established_scholarship', 'textual_paraphrase', 'working_interpretation', 'open_hypothesis')
  ),
  created_at timestamptz not null default now(),
  constraint philosophers_years_chk check (
    birth_year is null or death_year is null or death_year >= birth_year
  )
);

create table if not exists primary_texts (
  id bigint generated always as identity primary key,
  slug text not null unique,
  philosopher_id bigint not null references philosophers(id) on delete restrict,
  bibliographic_ref_id bigint not null references bibliographic_references(id) on delete restrict,
  canonical_title_en text not null,
  original_title text not null,
  original_language text not null check (original_language in ('fr', 'de', 'en', 'la', 'grc')),
  first_published_year integer not null,
  standard_editions jsonb not null default '[]'::jsonb,
  structural_divisions jsonb not null default '[]'::jsonb,
  core_thesis_established text not null,
  interpretive_relevance_note text not null,
  epistemic_status text not null check (
    epistemic_status in ('established_scholarship', 'textual_paraphrase', 'working_interpretation', 'open_hypothesis')
  ),
  created_at timestamptz not null default now()
);

create index if not exists primary_texts_philosopher_id_idx on primary_texts (philosopher_id);
create index if not exists primary_texts_bibliographic_ref_id_idx on primary_texts (bibliographic_ref_id);

create table if not exists secondary_literature (
  id bigint generated always as identity primary key,
  slug text not null unique,
  bibliographic_ref_id bigint not null references bibliographic_references(id) on delete restrict,
  authors_display text not null,
  publication_year integer not null,
  literature_kind text not null check (
    literature_kind in ('monograph', 'journal_article', 'edited_volume', 'book_chapter')
  ),
  peer_reviewed boolean not null default true,
  methodological_lens text not null,
  established_contribution_summary text not null,
  critical_assessment_for_project text not null,
  epistemic_status text not null check (
    epistemic_status in ('established_scholarship', 'textual_paraphrase', 'working_interpretation', 'open_hypothesis')
  ),
  created_at timestamptz not null default now()
);

create index if not exists secondary_literature_bibliographic_ref_id_idx
  on secondary_literature (bibliographic_ref_id);

create table if not exists secondary_lit_philosophers (
  secondary_lit_id bigint not null references secondary_literature(id) on delete cascade,
  philosopher_id bigint not null references philosophers(id) on delete cascade,
  engagement_mode text not null check (
    engagement_mode in ('exegesis', 'extension', 'critique', 'comparative_dialogue')
  ),
  primary key (secondary_lit_id, philosopher_id)
);

create index if not exists secondary_lit_philosophers_philosopher_id_idx
  on secondary_lit_philosophers (philosopher_id);

create table if not exists philosophical_concepts (
  id bigint generated always as identity primary key,
  slug text not null unique,
  taxonomy_number integer unique check (taxonomy_number is null or taxonomy_number between 1 and 50),
  is_core_taxonomy boolean not null default true,
  name_en text not null,
  term_fr text not null,
  term_de text not null,
  domain_axis text not null check (
    domain_axis in ('corporeality', 'intentionality_and_perception', 'intersubjectivity_and_ontology', 'symbol_and_ritual')
  ),
  parent_concept_id bigint references philosophical_concepts(id) on delete set null,
  originating_philosopher_id bigint not null references philosophers(id) on delete restrict,
  primary_anchor_ref_id bigint not null references bibliographic_references(id) on delete restrict,
  primary_structural_locator text not null,
  established_definition text not null,
  project_interpretation text not null,
  epistemic_status text not null check (
    epistemic_status in ('established_scholarship', 'textual_paraphrase', 'working_interpretation', 'open_hypothesis')
  ),
  search_vector tsvector generated always as (
    to_tsvector(
      'simple',
      coalesce(name_en, '') || ' ' ||
      coalesce(term_fr, '') || ' ' ||
      coalesce(term_de, '') || ' ' ||
      coalesce(established_definition, '') || ' ' ||
      coalesce(project_interpretation, '')
    )
  ) stored,
  created_at timestamptz not null default now()
);

create index if not exists philosophical_concepts_parent_concept_id_idx
  on philosophical_concepts (parent_concept_id);
create index if not exists philosophical_concepts_originating_philosopher_id_idx
  on philosophical_concepts (originating_philosopher_id);
create index if not exists philosophical_concepts_primary_anchor_ref_id_idx
  on philosophical_concepts (primary_anchor_ref_id);
create index if not exists philosophical_concepts_search_idx
  on philosophical_concepts using gin (search_vector);

create table if not exists concept_relations (
  id bigint generated always as identity primary key,
  source_concept_id bigint not null references philosophical_concepts(id) on delete cascade,
  target_concept_id bigint not null references philosophical_concepts(id) on delete cascade,
  relation_type text not null check (
    relation_type in ('presupposes', 'constitutes', 'mediates', 'radicalizes', 'contrasts_with', 'exemplifies')
  ),
  philosophical_justification text not null,
  grounding_ref_id bigint references bibliographic_references(id) on delete set null,
  epistemic_status text not null check (
    epistemic_status in ('established_scholarship', 'textual_paraphrase', 'working_interpretation', 'open_hypothesis')
  ),
  constraint concept_relations_distinct_nodes_chk check (source_concept_id <> target_concept_id),
  unique (source_concept_id, target_concept_id, relation_type)
);

create index if not exists concept_relations_source_concept_id_idx on concept_relations (source_concept_id);
create index if not exists concept_relations_target_concept_id_idx on concept_relations (target_concept_id);
create index if not exists concept_relations_grounding_ref_id_idx on concept_relations (grounding_ref_id);

create table if not exists philosopher_concept_positions (
  id bigint generated always as identity primary key,
  philosopher_id bigint not null references philosophers(id) on delete cascade,
  concept_id bigint not null references philosophical_concepts(id) on delete cascade,
  primary_text_id bigint references primary_texts(id) on delete set null,
  secondary_lit_id bigint references secondary_literature(id) on delete set null,
  structural_locator text not null,
  original_terminology_used text not null,
  established_stance_summary text not null,
  comparative_divergence_note text not null,
  epistemic_status text not null check (
    epistemic_status in ('established_scholarship', 'textual_paraphrase', 'working_interpretation', 'open_hypothesis')
  ),
  unique (philosopher_id, concept_id)
);

create index if not exists philosopher_concept_positions_philosopher_id_idx
  on philosopher_concept_positions (philosopher_id);
create index if not exists philosopher_concept_positions_concept_id_idx
  on philosopher_concept_positions (concept_id);
create index if not exists philosopher_concept_positions_primary_text_id_idx
  on philosopher_concept_positions (primary_text_id);
create index if not exists philosopher_concept_positions_secondary_lit_id_idx
  on philosopher_concept_positions (secondary_lit_id);

create table if not exists arguments (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null,
  philosopher_id bigint not null references philosophers(id) on delete restrict,
  primary_text_id bigint references primary_texts(id) on delete set null,
  secondary_lit_id bigint references secondary_literature(id) on delete set null,
  structural_locator text not null,
  argument_type text not null check (
    argument_type in (
      'phenomenological_description',
      'critique_of_intellectualism',
      'critique_of_empiricism',
      'structural_anthropological',
      'genealogical_critique',
      'ontological_chiasm',
      'constructive_bridge'
    )
  ),
  premises jsonb not null default '[]'::jsonb,
  conclusion text not null,
  known_objections jsonb not null default '[]'::jsonb,
  established_exegetical_core text not null,
  project_interpretive_extension text not null,
  epistemic_status text not null check (
    epistemic_status in ('established_scholarship', 'textual_paraphrase', 'working_interpretation', 'open_hypothesis')
  ),
  search_vector tsvector generated always as (
    to_tsvector(
      'simple',
      coalesce(title, '') || ' ' ||
      coalesce(conclusion, '') || ' ' ||
      coalesce(established_exegetical_core, '') || ' ' ||
      coalesce(project_interpretive_extension, '')
    )
  ) stored,
  created_at timestamptz not null default now(),
  constraint arguments_source_traceability_chk check (
    primary_text_id is not null or
    secondary_lit_id is not null or
    epistemic_status in ('working_interpretation', 'open_hypothesis')
  )
);

create index if not exists arguments_philosopher_id_idx on arguments (philosopher_id);
create index if not exists arguments_primary_text_id_idx on arguments (primary_text_id);
create index if not exists arguments_secondary_lit_id_idx on arguments (secondary_lit_id);
create index if not exists arguments_search_idx on arguments using gin (search_vector);

create table if not exists argument_concepts (
  argument_id bigint not null references arguments(id) on delete cascade,
  concept_id bigint not null references philosophical_concepts(id) on delete cascade,
  role_in_argument text not null check (role_in_argument in ('premise_term', 'mediating_operator', 'target_conclusion')),
  primary key (argument_id, concept_id)
);

create index if not exists argument_concepts_concept_id_idx on argument_concepts (concept_id);

create table if not exists argument_links (
  id bigint generated always as identity primary key,
  source_argument_id bigint not null references arguments(id) on delete cascade,
  target_argument_id bigint not null references arguments(id) on delete cascade,
  link_type text not null check (
    link_type in ('supports', 'rebuts', 'undercuts', 'reframes_via_embodiment')
  ),
  rationale text not null,
  epistemic_status text not null check (
    epistemic_status in ('established_scholarship', 'textual_paraphrase', 'working_interpretation', 'open_hypothesis')
  ),
  constraint argument_links_distinct_chk check (source_argument_id <> target_argument_id),
  unique (source_argument_id, target_argument_id, link_type)
);

create index if not exists argument_links_source_argument_id_idx on argument_links (source_argument_id);
create index if not exists argument_links_target_argument_id_idx on argument_links (target_argument_id);

create table if not exists religious_symbols (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  tradition text not null,
  material_medium text not null,
  sensory_modalities text[] not null default '{}',
  representational_reading text not null,
  embodied_pregnancy_analysis text not null,
  grounding_ref_id bigint references bibliographic_references(id) on delete set null,
  epistemic_status text not null check (
    epistemic_status in ('established_scholarship', 'textual_paraphrase', 'working_interpretation', 'open_hypothesis')
  ),
  created_at timestamptz not null default now()
);

create index if not exists religious_symbols_grounding_ref_id_idx on religious_symbols (grounding_ref_id);

create table if not exists bodily_practices (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  term_fr_de text not null,
  postural_motor_pattern text not null,
  kinesthetic_engagement text not null,
  habit_sedimentation_mechanism text not null,
  primary_concept_id bigint not null references philosophical_concepts(id) on delete restrict,
  grounding_ref_id bigint references bibliographic_references(id) on delete set null,
  epistemic_status text not null check (
    epistemic_status in ('established_scholarship', 'textual_paraphrase', 'working_interpretation', 'open_hypothesis')
  ),
  created_at timestamptz not null default now()
);

create index if not exists bodily_practices_primary_concept_id_idx on bodily_practices (primary_concept_id);
create index if not exists bodily_practices_grounding_ref_id_idx on bodily_practices (grounding_ref_id);

create table if not exists rituals (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  tradition text not null,
  spatial_temporal_frame text not null,
  ritual_sequence_summary text not null,
  transformative_efficacy_claim text not null,
  grounding_ref_id bigint not null references bibliographic_references(id) on delete restrict,
  structural_locator text not null,
  epistemic_status text not null check (
    epistemic_status in ('established_scholarship', 'textual_paraphrase', 'working_interpretation', 'open_hypothesis')
  ),
  created_at timestamptz not null default now()
);

create index if not exists rituals_grounding_ref_id_idx on rituals (grounding_ref_id);

create table if not exists perceptual_experiences (
  id bigint generated always as identity primary key,
  slug text not null unique,
  name text not null,
  primary_modalities text[] not null default '{}',
  figure_ground_shift text not null,
  affective_atmosphere text not null,
  intersubjective_synchrony text not null,
  phenomenological_description text not null,
  epistemic_status text not null check (
    epistemic_status in ('established_scholarship', 'textual_paraphrase', 'working_interpretation', 'open_hypothesis')
  ),
  created_at timestamptz not null default now()
);

create table if not exists research_questions (
  id bigint generated always as identity primary key,
  code text not null unique,
  title text not null,
  question_text text not null,
  lmu_thesis_chapter text not null,
  status text not null check (status in ('open', 'investigating', 'drafting', 'synthesized')),
  established_scholarship_baseline text not null,
  student_working_hypothesis text not null,
  target_philosopher_id bigint references philosophers(id) on delete set null,
  focal_concept_id bigint references philosophical_concepts(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists research_questions_target_philosopher_id_idx
  on research_questions (target_philosopher_id);
create index if not exists research_questions_focal_concept_id_idx
  on research_questions (focal_concept_id);

create table if not exists symbolic_efficacy_pathways (
  id bigint generated always as identity primary key,
  slug text not null unique,
  title text not null,
  religious_symbol_id bigint not null references religious_symbols(id) on delete restrict,
  ritual_id bigint not null references rituals(id) on delete restrict,
  bodily_practice_id bigint not null references bodily_practices(id) on delete restrict,
  perceptual_experience_id bigint not null references perceptual_experiences(id) on delete restrict,
  mediating_concept_id bigint not null references philosophical_concepts(id) on delete restrict,
  supporting_argument_id bigint not null references arguments(id) on delete restrict,
  research_question_id bigint not null references research_questions(id) on delete restrict,
  efficacy_synthesis text not null,
  structuralist_or_cognitivist_contrast text not null,
  epistemic_status text not null check (
    epistemic_status in ('established_scholarship', 'textual_paraphrase', 'working_interpretation', 'open_hypothesis')
  ),
  created_at timestamptz not null default now()
);

create index if not exists symbolic_efficacy_pathways_symbol_id_idx
  on symbolic_efficacy_pathways (religious_symbol_id);
create index if not exists symbolic_efficacy_pathways_ritual_id_idx
  on symbolic_efficacy_pathways (ritual_id);
create index if not exists symbolic_efficacy_pathways_practice_id_idx
  on symbolic_efficacy_pathways (bodily_practice_id);
create index if not exists symbolic_efficacy_pathways_experience_id_idx
  on symbolic_efficacy_pathways (perceptual_experience_id);
create index if not exists symbolic_efficacy_pathways_concept_id_idx
  on symbolic_efficacy_pathways (mediating_concept_id);
create index if not exists symbolic_efficacy_pathways_argument_id_idx
  on symbolic_efficacy_pathways (supporting_argument_id);
create index if not exists symbolic_efficacy_pathways_rq_id_idx
  on symbolic_efficacy_pathways (research_question_id);

create table if not exists agent_analysis_runs (
  id bigint generated always as identity primary key,
  agent_id text not null check (
    agent_id in (
      'literature-research',
      'conceptual-analysis',
      'philosophical-criticism',
      'argument-mapping',
      'writing-review'
    )
  ),
  query_prompt text not null,
  execution_mode text not null check (execution_mode in ('corpus_deterministic', 'llm_verified')),
  verified_citation_keys text[] not null default '{}',
  rejected_unverified_keys text[] not null default '{}',
  established_findings text not null,
  interpretive_analysis text not null,
  structured_payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists agent_analysis_runs_agent_id_idx on agent_analysis_runs (agent_id);

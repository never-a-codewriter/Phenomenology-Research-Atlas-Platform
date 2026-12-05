# Database Schema Dictionary (18 Tables)

All tables reside in the `public` PostgreSQL schema (`supabase/migrations/001_initial_schema.sql`), use SQL-standard `bigint generated always as identity` primary keys, enforce `Row-Level Security` (`002_rls_policies.sql`), and index 100% of foreign key columns.

| # | Table | Primary Key | Foreign Keys (All Indexed) | Key Integrity Constraints |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `bibliographic_references` | `id` (`citation_key` unique) | None (root provenance table) | `bibliographic_pages_verification_chk`, `GIN(search_vector)` |
| 2 | `philosophers` | `id` (`slug` unique) | None | `philosophers_years_chk`, `epistemic_status` check |
| 3 | `primary_texts` | `id` (`slug` unique) | `philosopher_id`, `bibliographic_ref_id` | `ON DELETE RESTRICT`, `original_language` check |
| 4 | `secondary_literature` | `id` (`slug` unique) | `bibliographic_ref_id` | `literature_kind` check, `peer_reviewed` boolean |
| 5 | `secondary_lit_philosophers` | `(secondary_lit_id, philosopher_id)` | `secondary_lit_id`, `philosopher_id` | `engagement_mode` check (`exegesis`, `extension`, `critique`, `comparative_dialogue`) |
| 6 | `philosophical_concepts` | `id` (`slug` unique) | `parent_concept_id`, `originating_philosopher_id`, `primary_anchor_ref_id` | Unique `taxonomy_number`, `GIN(search_vector)` |
| 7 | `concept_relations` | `id` | `source_concept_id`, `target_concept_id`, `grounding_ref_id` | `source_concept_id <> target_concept_id`, unique `(source, target, type)` |
| 8 | `philosopher_concept_positions` | `id` | `philosopher_id`, `concept_id`, `primary_text_id`, `secondary_lit_id` | Unique `(philosopher_id, concept_id)` |
| 9 | `arguments` | `id` (`slug` unique) | `philosopher_id`, `primary_text_id`, `secondary_lit_id` | `arguments_source_traceability_chk`, `GIN(search_vector)` |
| 10 | `argument_concepts` | `(argument_id, concept_id)` | `argument_id`, `concept_id` | `role_in_argument` check |
| 11 | `argument_links` | `id` | `source_argument_id`, `target_argument_id` | `source_argument_id <> target_argument_id` |
| 12 | `religious_symbols` | `id` (`slug` unique) | `grounding_ref_id` | `sensory_modalities text[]`, `epistemic_status` check |
| 13 | `bodily_practices` | `id` (`slug` unique) | `primary_concept_id`, `grounding_ref_id` | Links every bodily technique to a core phenomenological concept |
| 14 | `rituals` | `id` (`slug` unique) | `grounding_ref_id` | Mandatory verified bibliographic source FK |
| 15 | `perceptual_experiences` | `id` (`slug` unique) | None | Captures `figure_ground_shift`, `affective_atmosphere`, `intersubjective_synchrony` |
| 16 | `research_questions` | `id` (`code` unique) | `target_philosopher_id`, `focal_concept_id` | Separates `established_scholarship_baseline` and `student_working_hypothesis` |
| 17 | `symbolic_efficacy_pathways` | `id` (`slug` unique) | `religious_symbol_id`, `ritual_id`, `bodily_practice_id`, `perceptual_experience_id`, `mediating_concept_id`, `supporting_argument_id`, `research_question_id` | 7 mandatory `ON DELETE RESTRICT` foreign keys |
| 18 | `agent_analysis_runs` | `id` | None | Audits `verified_citation_keys` and `rejected_unverified_keys` per agent run |

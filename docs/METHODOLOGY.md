# Scholarly Methodology & Epistemic Provenance Protocol

## 1. Separation of Established Scholarship and Philosophical Interpretation

In philosophical digital humanities, conflating canonical exegesis (*Textauslegung*) with a researcher's constructive thesis (*systematische Weiterführung*) undermines scholarly reliability. The Phenomenology Research Atlas enforces epistemic separation at three levels:

1. **Database Column Separation**:
   - `philosophical_concepts` stores `established_definition` separately from `project_interpretation`.
   - `primary_texts` stores `core_thesis_established` separately from `interpretive_relevance_note`.
   - `secondary_literature` stores `established_contribution_summary` separately from `critical_assessment_for_project`.
   - `arguments` stores `established_exegetical_core` separately from `project_interpretive_extension`.
   - `research_questions` stores `established_scholarship_baseline` separately from `student_working_hypothesis`.
2. **Explicit Epistemic Status Classification**:
   - Every analytical row carries a constrained `epistemic_status`:
     - `established_scholarship` (`§` badge)
     - `textual_paraphrase` (`§` badge)
     - `working_interpretation` (`Δ` badge)
     - `open_hypothesis` (`Δ` badge)
3. **AI Agent Dual-Block Output**:
   - All five specialized AI agents emit separate `establishedFindings` and `interpretiveAnalysis` blocks audited by `src/lib/guardrails/citationGuard.ts`.

---

## 2. Anti-Fabrication Policy for Citations and Page Numbers

### Why Monograph Page Numbers Vary Across Editions
Core continental works such as Maurice Merleau-Ponty's *Phénoménologie de la perception* exist across multiple French printings (Gallimard *Bibliothèque des Idées* 1945, *Collection Tel* 1976, *Quarto* 2010), English translations (Colin Smith 1962, Routledge Classics 2002, Donald A. Landes 2012), and German editions (Rudolf Boehm, De Gruyter 1966). Inventing or guessing page numbers across editions is strictly forbidden.

### Three-Tier Page Verification Rule (`bibliographic_pages_verification_chk`)
PostgreSQL enforces the following `CHECK` constraint on `bibliographic_references`:
- `verified_edition`: Allowed **only** when exact journal or collection page spans have been verified against archival/DOI records (`pages_verified IS NOT NULL`):
  - Claude Lévi-Strauss, *"L'efficacité symbolique"*, *Revue de l'histoire des religions* 135:1 (1949), `pp. 5-27` (`DOI: 10.3406/rhr.1949.5632`, `https://openalex.org/W2075222556`).
  - Marcel Mauss, *"Les techniques du corps"*, *Journal de psychologie normale et pathologique* 32:3-4 (1935), `pp. 271-293`.
  - Clifford Geertz, *"Religion as a Cultural System"*, in *Anthropological Approaches to the Study of Religion* (1966), `pp. 1-46`.
  - Thomas J. Csordas, *"Embodiment as a Paradigm for Anthropology"*, *Ethos* 18:1 (1990), `pp. 5-47` (`DOI: 10.1525/eth.1990.18.1.02a00010`, `https://openalex.org/W2074477189`).
- `section_only`: Used for monographs where exact edition-independent structural locators (`Première partie, Ch. III`, `Zweiter Abschnitt, Kap. 3, §§ 35-42`, `Livre 1, Ch. 4`) are recorded while `pages_verified` MUST be `NULL`.
- `unverified_omitted`: Used when neither exact pagination nor structural section has been verified yet (`pages_verified` MUST be `NULL`).

When exporting to **BibTeX** or **CSL-JSON**, `pages` / `page` fields are emitted **exclusively** for `verified_edition` items.

---

## 3. Trilingual Terminological Precision (EN / FR / DE)

Key non-substitutable distinctions preserved across the platform:

- **`Leib` vs. `Körper` (DE) / `corps propre` vs. `corps-objet` (FR)**: Distinguishes the first-person animate, feeling, kinesthetic lived body from the third-person extended anatomical object.
- **`Intentionalité motrice` / `je peux` (FR) / `motorische Intentionalität` / `Ich kann` (DE)**: Pre-reflective bodily grip on practical and ritual tasks prior to propositional representation (`je pense que`).
- **`Parole parlante` vs. `parole parlée` (FR)**: Distinguishes nascent, living gestural/liturgical expression from sedimented, routine formulas.
- **`La chair` / `chiasme` / `écart` (FR) / `Fleisch` / `Chiasmus` (DE)**: Late Merleau-Ponty's reversible ontology of the sensible, preserving non-coincidence (`écart`) between sentient and sensible.
- **`Symbolische Prägnanz` (DE, Cassirer) & `Efficacité symbolique` (FR, Lévi-Strauss)**: Re-grounded phenomenologically through habit sedimentation, intercorporeality (`Zwischenleiblichkeit`), and pathic affect (`Widerfahrnis` / `leibliche Betroffenheit`).

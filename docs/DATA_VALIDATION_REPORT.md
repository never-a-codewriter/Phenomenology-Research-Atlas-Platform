# Relational Data Integrity & Epistemic Provenance Validation Report

- **Generated Timestamp:** 2026-12-05T08:58:47.608Z
- **Database Engine:** Embedded PostgreSQL (PGlite / Supabase-compatible DDL)
- **Overall Verdict:** PASS (0 violations)

## Automated Check Results

| Check ID | Validation Rule | Verdict | Evidence |
| :--- | :--- | :---: | :--- |
| `REL-01` | All PostgreSQL foreign key columns are indexed | **PASS** | 0 unindexed foreign keys across all 18 public tables. |
| `REL-02` | All 11 core domain tables + efficacy pathway junction contain verified records | **PASS** | {"bibliographic_references":17,"philosophers":9,"primary_texts":9,"secondary_literature":7,"philosophical_concepts":12,"arguments":6,"religious_symbols":5,"bodily_practices":5,"rituals":5,"perceptual_experiences":5,"research_questions":5,"symbolic_efficacy_pathways":5} |
| `TAX-01` | Complete 12-concept taxonomy populated in English, French, and German | **PASS** | All 12 core concepts carry non-empty EN, FR, and DE philosophical terminology. |
| `EPI-01` | Strict separation between established scholarship and researcher interpretation | **PASS** | Distinct scholarship vs. interpretation fields verified across 12 concepts and 5 research questions. |
| `CIT-01` | Zero unverified page numbers disguised as verified print pagination | **PASS** | 4 verified-page journal/chapter items; 13 structural-locator monographs with NULL pages. |
| `MAP-01` | All Symbolic Efficacy Pathways resolve 7-stage relational chains | **PASS** | 5 complete 7-stage pathways verified (Symbol -> Ritual -> Bodily Practice -> Perceptual Experience -> Concept -> Argument -> Research Question). |
| `SEC-01` | Row-Level Security (RLS) enabled on every public table | **PASS** | RLS active on 100% of public schema tables. |

## OpenAlex & Archival Provenance Summary

- `cassirer-1925-psf2` (1925, `de`): *Philosophie der symbolischen Formen. Zweiter Teil: Das mythische Denken* [section_only: Zweiter Abschnitt (Das mythische Denken als Anschauungsform: Raum, Zeit und Zahl); Vierter Abschnitt (Die Dialektik des mythischen Bewußtseins)]. Provenance: German national library / Felix Meiner critical edition metadata
- `mauss-1935-techniques` (1935, `fr`): *Les techniques du corps* [verified_edition: pp. 271-293]. Provenance: Verified via Éditions de la Sorbonne / Journal de psychologie archival record (Vol. 32, Nos. 3-4, pp. 271-293)
- `merleau-ponty-1945-php` (1945, `fr`): *Phénoménologie de la perception* [section_only: Avant-propos; Première partie (Le Corps, Ch. I-VI); Deuxième partie (Le Monde perçu, Ch. I-IV); Troisième partie]. Provenance: Gallimard catalog record; cross-checked with Landes 2012 concordance
- `levi-strauss-1949-efficacite` (1949, `fr`): *L'efficacité symbolique* [verified_edition: pp. 5-27]. Provenance: OpenAlex W2075222556 and Persée DOI 10.3406/rhr.1949.5632 (https://openalex.org/W2075222556)
- `husserl-1952-ideen2` (1952, `de`): *Ideen zu einer reinen Phänomenologie und phänomenologischen Philosophie. Zweites Buch: Phänomenologische Untersuchungen zur Konstitution* [section_only: Zweiter Abschnitt (Die Konstitution der animalischen Natur), Kap. 3 (Die Konstitution der seelischen Realität durch den Leib, §§ 35-42)]. Provenance: Husserliana Martinus Nijhoff catalog record
- `eliade-1957-heilige` (1957, `de`): *Das Heilige und das Profane: Vom Wesen des Religiösen* [section_only: Einleitung; Kap. I (Der heilige Raum und die Sakralisierung der Welt); Kap. II (Die heilige Zeit und die Mythen)]. Provenance: Rowohlt rde Bd. 31 bibliographic record
- `merleau-ponty-1960-signes` (1960, `fr`): *Signes* [section_only: Ch. II (Sur la phénoménologie du langage); Ch. IV (De Mauss à Claude Lévi-Strauss); Ch. V (Le philosophe et son ombre)]. Provenance: Gallimard bibliographic record
- `merleau-ponty-1964-oeil` (1964, `fr`): *L'Œil et l'Esprit* [section_only: Sections I-V]. Provenance: Gallimard publication record
- `merleau-ponty-1964-vi` (1964, `fr`): *Le Visible et l'invisible, suivi de Notes de travail* [section_only: Ch. 1 (Réflexion et interrogation); Ch. 4 (L'entrelacs - le chiasme); Notes de travail (1959-1961)]. Provenance: Gallimard / Northwestern University Press catalog metadata
- `geertz-1966-cultural-system` (1966, `en`): *Religion as a Cultural System* [verified_edition: pp. 1-46]. Provenance: Tavistock ASA Monographs No. 3 bibliographic record (pp. 1-46)
- `bourdieu-1980-sens-pratique` (1980, `fr`): *Le Sens pratique* [section_only: Livre 1, Ch. 3 (Structures, habitus, pratiques); Livre 1, Ch. 4 (La croyance et le corps)]. Provenance: Éditions de Minuit catalog record
- `csordas-1990-embodiment` (1990, `en`): *Embodiment as a Paradigm for Anthropology* [verified_edition: pp. 5-47]. Provenance: OpenAlex W2074477189 and DOI 10.1525/eth.1990.18.1.02a00010 (https://openalex.org/W2074477189)
- `asad-1993-genealogies` (1993, `en`): *Genealogies of Religion: Discipline and Reasons of Power in Christianity and Islam* [section_only: Ch. 1 (The Construction of Religion as an Anthropological Category); Ch. 2 (Toward a Genealogy of the Concept of Ritual)]. Provenance: Johns Hopkins University Press catalog metadata
- `csordas-1994-sacred-self` (1994, `en`): *The Sacred Self: A Cultural Phenomenology of Charismatic Healing* [section_only: Ch. 1 (Introduction: Embodiment and Cultural Phenomenology); Ch. 2 (Healing Genres and Somatic Modes of Attention)]. Provenance: University of California Press catalog metadata
- `waldenfels-2000-leibliche-selbst` (2000, `de`): *Das leibliche Selbst: Vorlesungen zur Phänomenologie des Leibes* [section_only: Vorlesungen I-III (Leib und Körper, Eigenleib und Fremdleib, Responsivität)]. Provenance: Suhrkamp stw 1472 bibliographic record
- `merleau-ponty-2012-landes` (2012, `en`): *Phenomenology of Perception* [section_only: Preface; Part One (The Body, Ch. 1-6); Part Two (The Perceived World, Ch. 1-4); Part Three (Being-for-Itself and Being-in-the-World)]. Provenance: OpenAlex W4299517288 and DOI 10.4324/9780203720714 (https://openalex.org/W4299517288)
- `kearney-treanor-2015-carnal` (2015, `en`): *Carnal Hermeneutics* [section_only: Part I (Carnal Hermeneutics: From Touch to Text); Kearney, "What Is Carnal Hermeneutics?"]. Provenance: Fordham University Press catalog metadata

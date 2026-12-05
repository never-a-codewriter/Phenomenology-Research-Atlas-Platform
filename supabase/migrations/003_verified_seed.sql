-- Phenomenology Research Atlas: Verified Trilingual (EN / FR / DE) Seed Corpus
-- All bibliographic references verified via OpenAlex and primary catalog records.
-- Strict rule: Only verified journal/collection page spans are populated; monograph editions use structural locators with NULL pages.

insert into bibliographic_references (
  citation_key, entry_type, title, original_title, authors, editors, translators,
  publication_year, original_year, publisher, place, container_title, series,
  volume, issue, pages_verified, structural_locator, page_verification_status,
  language, doi, openalex_id, isbn, edition_note, verification_provenance
) values
(
  'merleau-ponty-1945-php',
  'book',
  'Phénoménologie de la perception',
  'Phénoménologie de la perception',
  '["Maurice Merleau-Ponty"]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  1945, 1945, 'Gallimard', 'Paris', null, 'Bibliothèque des Idées',
  null, null, null, 'Avant-propos; Première partie (Le Corps, Ch. I-VI); Deuxième partie (Le Monde perçu, Ch. I-IV); Troisième partie',
  'section_only', 'fr', null, null, '9782070293377',
  'Original French edition (Gallimard, 1945; reprinted in Collection Tel, 1976). Cited by structural part and chapter to avoid pagination drift across printings.',
  'Gallimard catalog record; cross-checked with Landes 2012 concordance'
),
(
  'merleau-ponty-2012-landes',
  'edition',
  'Phenomenology of Perception',
  'Phénoménologie de la perception',
  '["Maurice Merleau-Ponty"]'::jsonb,
  '[]'::jsonb,
  '["Donald A. Landes"]'::jsonb,
  2012, 1945, 'Routledge', 'London / New York', null, null,
  null, null, null, 'Preface; Part One (The Body, Ch. 1-6); Part Two (The Perceived World, Ch. 1-4); Part Three (Being-for-Itself and Being-in-the-World)',
  'section_only', 'en', '10.4324/9780203720714', 'https://openalex.org/W4299517288', '9780415834339',
  'Standard critical English translation by Donald A. Landes (print 2012; Routledge eBook 2013). Includes marginal pagination keyed to the Gallimard edition.',
  'OpenAlex W4299517288 and DOI 10.4324/9780203720714'
),
(
  'merleau-ponty-1964-vi',
  'book',
  'Le Visible et l''invisible, suivi de Notes de travail',
  'Le Visible et l''invisible',
  '["Maurice Merleau-Ponty"]'::jsonb,
  '["Claude Lefort"]'::jsonb,
  '[]'::jsonb,
  1964, 1964, 'Gallimard', 'Paris', null, 'Bibliothèque des Idées',
  null, null, null, 'Ch. 1 (Réflexion et interrogation); Ch. 4 (L''entrelacs - le chiasme); Notes de travail (1959-1961)',
  'section_only', 'fr', null, null, '9782070286256',
  'Posthumous manuscript edited by Claude Lefort; English translation by Alphonso Lingis (Northwestern University Press, 1968).',
  'Gallimard / Northwestern University Press catalog metadata'
),
(
  'merleau-ponty-1960-signes',
  'book',
  'Signes',
  'Signes',
  '["Maurice Merleau-Ponty"]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  1960, 1960, 'Gallimard', 'Paris', null, null,
  null, null, null, 'Ch. II (Sur la phénoménologie du langage); Ch. IV (De Mauss à Claude Lévi-Strauss); Ch. V (Le philosophe et son ombre)',
  'section_only', 'fr', null, null, '9782070417407',
  'Collected philosophical essays engaging Saussurean diacritical linguistics, Mauss, Lévi-Strauss, and Husserl''s Ideen II.',
  'Gallimard bibliographic record'
),
(
  'merleau-ponty-1964-oeil',
  'book',
  'L''Œil et l''Esprit',
  'L''Œil et l''Esprit',
  '["Maurice Merleau-Ponty"]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  1964, 1961, 'Gallimard', 'Paris', null, null,
  null, null, null, 'Sections I-V',
  'section_only', 'fr', null, null, '9782070322909',
  'First published in Art de France, No. 1 (January 1961); book edition published by Gallimard in 1964.',
  'Gallimard publication record'
),
(
  'husserl-1952-ideen2',
  'book',
  'Ideen zu einer reinen Phänomenologie und phänomenologischen Philosophie. Zweites Buch: Phänomenologische Untersuchungen zur Konstitution',
  'Ideen zu einer reinen Phänomenologie und phänomenologischen Philosophie. Zweites Buch',
  '["Edmund Husserl"]'::jsonb,
  '["Marly Biemel"]'::jsonb,
  '[]'::jsonb,
  1952, 1952, 'Martinus Nijhoff', 'Den Haag', null, 'Husserliana Bd. IV',
  'IV', null, null, 'Zweiter Abschnitt (Die Konstitution der animalischen Natur), Kap. 3 (Die Konstitution der seelischen Realität durch den Leib, §§ 35-42)',
  'section_only', 'de', null, null, '9789024702176',
  'Critical Husserliana Vol. IV edition establishing the phenomenological distinction between Leib (lived body) and Körper (physical body) that Merleau-Ponty consulted in the Husserl Archives at Leuven in 1939.',
  'Husserliana Martinus Nijhoff catalog record'
),
(
  'cassirer-1925-psf2',
  'book',
  'Philosophie der symbolischen Formen. Zweiter Teil: Das mythische Denken',
  'Philosophie der symbolischen Formen. Zweiter Teil: Das mythische Denken',
  '["Ernst Cassirer"]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  1925, 1925, 'Bruno Cassirer Verlag', 'Berlin', null, 'Philosophie der symbolischen Formen',
  'II', null, null, 'Zweiter Abschnitt (Das mythische Denken als Anschauungsform: Raum, Zeit und Zahl); Vierter Abschnitt (Die Dialektik des mythischen Bewußtseins)',
  'section_only', 'de', null, null, null,
  'Paired conceptually with Dritter Teil: Phänomenologie der Erkenntnis (1929, Teil II, Kap. 5 on symbolische Prägnanz).',
  'German national library / Felix Meiner critical edition metadata'
),
(
  'levi-strauss-1949-efficacite',
  'article',
  'L''efficacité symbolique',
  'L''efficacité symbolique',
  '["Claude Lévi-Strauss"]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  1949, 1949, 'Presses Universitaires de France', 'Paris', 'Revue de l''histoire des religions', null,
  '135', '1', '5-27', 'Full article (pp. 5-27); later reprinted in Anthropologie structurale (Plon, 1958, Ch. X)',
  'verified_edition', 'fr', '10.3406/rhr.1949.5632', 'https://openalex.org/W2075222556', null,
  'Foundational anthropological analysis of the Cuna shamanic Muu-Igala song for difficult childbirth, coining the technical term efficacité symbolique.',
  'OpenAlex W2075222556 and Persée DOI 10.3406/rhr.1949.5632'
),
(
  'mauss-1935-techniques',
  'article',
  'Les techniques du corps',
  'Les techniques du corps',
  '["Marcel Mauss"]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  1935, 1934, 'Librairie Félix Alcan', 'Paris', 'Journal de psychologie normale et pathologique', null,
  '32', '3-4', '271-293', 'Ch. I (Notion de technique du corps); Ch. IV (Les techniques du corps et l''homme total)',
  'verified_edition', 'fr', null, null, null,
  'Originally delivered as a lecture to the Société de Psychologie on May 17, 1934; published in the 15 March - 15 April 1935 issue.',
  'Verified via Éditions de la Sorbonne / Journal de psychologie archival record (Vol. 32, Nos. 3-4, pp. 271-293)'
),
(
  'eliade-1957-heilige',
  'book',
  'Das Heilige und das Profane: Vom Wesen des Religiösen',
  'Das Heilige und das Profane: Vom Wesen des Religiösen',
  '["Mircea Eliade"]'::jsonb,
  '["Ernesto Grassi"]'::jsonb,
  '[]'::jsonb,
  1957, 1957, 'Rowohlt Verlag', 'Hamburg', null, 'rowohlts deutsche enzyklopädie, Bd. 31',
  '31', null, null, 'Einleitung; Kap. I (Der heilige Raum und die Sakralisierung der Welt); Kap. II (Die heilige Zeit und die Mythen)',
  'section_only', 'de', null, null, null,
  'First published worldwide in German for Ernesto Grassi''s series (Grassi taught at LMU Munich from 1948); French edition Le Sacré et le profane followed in 1965.',
  'Rowohlt rde Bd. 31 bibliographic record'
),
(
  'geertz-1966-cultural-system',
  'incollection',
  'Religion as a Cultural System',
  'Religion as a Cultural System',
  '["Clifford Geertz"]'::jsonb,
  '["Michael Banton"]'::jsonb,
  '[]'::jsonb,
  1966, 1966, 'Tavistock Publications', 'London', 'Anthropological Approaches to the Study of Religion', 'ASA Monographs 3',
  '3', null, '1-46', 'Full chapter (pp. 1-46); reprinted in The Interpretation of Cultures (Basic Books, 1973, Ch. 4)',
  'verified_edition', 'en', null, null, null,
  'Classic interpretive-semiotic definition of religion as a system of symbols establishing moods and motivations via models of and models for reality.',
  'Tavistock ASA Monographs No. 3 bibliographic record (pp. 1-46)'
),
(
  'bourdieu-1980-sens-pratique',
  'book',
  'Le Sens pratique',
  'Le Sens pratique',
  '["Pierre Bourdieu"]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  1980, 1980, 'Éditions de Minuit', 'Paris', null, 'Le sens commun',
  null, null, null, 'Livre 1, Ch. 3 (Structures, habitus, pratiques); Livre 1, Ch. 4 (La croyance et le corps)',
  'section_only', 'fr', null, null, '9782707302984',
  'Develops hexis corporelle and croyance par corps (practical bodily belief enacted prior to propositional dogma).',
  'Éditions de Minuit catalog record'
),
(
  'csordas-1990-embodiment',
  'article',
  'Embodiment as a Paradigm for Anthropology',
  'Embodiment as a Paradigm for Anthropology',
  '["Thomas J. Csordas"]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  1990, 1990, 'American Anthropological Association / Wiley', 'Arlington', 'Ethos', null,
  '18', '1', '5-47', 'Full article (pp. 5-47)',
  'verified_edition', 'en', '10.1525/eth.1990.18.1.02a00010', 'https://openalex.org/W2074477189', null,
  'Synthesizes Merleau-Ponty''s pre-objective lived body with Bourdieu''s habitus to analyze Catholic charismatic ritual healing and glossolalia.',
  'OpenAlex W2074477189 and DOI 10.1525/eth.1990.18.1.02a00010'
),
(
  'csordas-1994-sacred-self',
  'book',
  'The Sacred Self: A Cultural Phenomenology of Charismatic Healing',
  'The Sacred Self: A Cultural Phenomenology of Charismatic Healing',
  '["Thomas J. Csordas"]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  1994, 1994, 'University of California Press', 'Berkeley', null, null,
  null, null, null, 'Ch. 1 (Introduction: Embodiment and Cultural Phenomenology); Ch. 2 (Healing Genres and Somatic Modes of Attention)',
  'section_only', 'en', null, null, '9780520083110',
  'Book-length cultural phenomenology of ritual healing gestures, imagery, and somatic modes of attention.',
  'University of California Press catalog metadata'
),
(
  'asad-1993-genealogies',
  'book',
  'Genealogies of Religion: Discipline and Reasons of Power in Christianity and Islam',
  'Genealogies of Religion: Discipline and Reasons of Power in Christianity and Islam',
  '["Talal Asad"]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  1993, 1993, 'Johns Hopkins University Press', 'Baltimore', null, null,
  null, null, null, 'Ch. 1 (The Construction of Religion as an Anthropological Category); Ch. 2 (Toward a Genealogy of the Concept of Ritual)',
  'section_only', 'en', null, null, '9780801846328',
  'Critiques Geertz''s privatized cognitive-semiotic concept of religious symbols, recovering medieval monastic bodily discipline (aptitudes and virtues formed through rite).',
  'Johns Hopkins University Press catalog metadata'
),
(
  'waldenfels-2000-leibliche-selbst',
  'book',
  'Das leibliche Selbst: Vorlesungen zur Phänomenologie des Leibes',
  'Das leibliche Selbst: Vorlesungen zur Phänomenologie des Leibes',
  '["Bernhard Waldenfels"]'::jsonb,
  '["Regula Giuliani"]'::jsonb,
  '[]'::jsonb,
  2000, 2000, 'Suhrkamp Verlag', 'Frankfurt am Main', null, 'suhrkamp taschenbuch wissenschaft 1472',
  '1472', null, null, 'Vorlesungen I-III (Leib und Körper, Eigenleib und Fremdleib, Responsivität)',
  'section_only', 'de', null, null, '9783518290729',
  'Major contemporary German phenomenology of the body linking Husserl and Merleau-Ponty to responsive phenomenology (taught across Munich and Bochum traditions).',
  'Suhrkamp stw 1472 bibliographic record'
),
(
  'kearney-treanor-2015-carnal',
  'book',
  'Carnal Hermeneutics',
  'Carnal Hermeneutics',
  '[]'::jsonb,
  '["Richard Kearney", "Brian Treanor"]'::jsonb,
  '[]'::jsonb,
  2015, 2015, 'Fordham University Press', 'New York', null, 'Perspectives in Continental Philosophy',
  null, null, null, 'Part I (Carnal Hermeneutics: From Touch to Text); Kearney, "What Is Carnal Hermeneutics?"',
  'section_only', 'en', null, null, '9780823265893',
  'Edited collection bridging Ricoeurian hermeneutics of symbols with Merleau-Pontian flesh, touch, and liturgical sensibility.',
  'Fordham University Press catalog metadata'
)
on conflict (citation_key) do nothing;

insert into philosophers (
  slug, full_name, birth_year, death_year, era, tradition, institutional_context,
  primary_languages, intellectual_biography, embodiment_stance_summary, symbolic_theory_stance, epistemic_status
) values
(
  'maurice-merleau-ponty',
  'Maurice Merleau-Ponty', 1908, 1961, '20th-Century Continental Philosophy',
  'Existential & Ontological Phenomenology',
  'Université de Lyon, Sorbonne, Collège de France (Chair of Philosophy, 1952-1961)',
  array['fr', 'de'],
  'Central French phenomenologist who overcame Cartesian dualism, empiricist mechanism, and intellectualist idealism by grounding consciousness in the lived body (corps propre) and later in the reversible ontology of the flesh (la chair).',
  'Consciousness is originally an embodied "I can" (je peux) rather than an intellectual "I think that" (je pense que). Perception, habit, and expression arise from the body schema''s pre-reflective grip on the world.',
  'Rejects treating symbols as arbitrary external labels for pre-formed thoughts; gestures, speech (parole parlante), and cultural objects carry immanent existential and perceptual pregnancy.',
  'established_scholarship'
),
(
  'edmund-husserl',
  'Edmund Husserl', 1859, 1938, 'Late 19th / Early 20th Century',
  'Transcendental Phenomenology',
  'Halle, Göttingen, Freiburg im Breisgau (with formative Munich Circle reception at LMU Munich)',
  array['de'],
  'Founder of phenomenology whose unpublished Ideen II manuscripts (studied by Merleau-Ponty in Leuven in 1939) analyzed the lived body as the zero-point (Nullpunkt) of orientation and kinesthetic constitution.',
  'Distinguishes strictly between Körper (the extended physical body studied by natural science) and Leib (the animate, feeling, kinesthetic lived body featuring double touch / Doppelempfindung).',
  'Analyzes signs (Anzeichen vs. Ausdruck) through intentional acts of meaning-bestowal (Sinngebung), though Ideen II opens passive synthesis and bodily pairing (Paarung).',
  'established_scholarship'
),
(
  'claude-levi-strauss',
  'Claude Lévi-Strauss', 1908, 2009, '20th-Century French Thought',
  'Structural Anthropology',
  'École Pratique des Hautes Études, Collège de France (Chair of Social Anthropology; close interlocutor of Merleau-Ponty)',
  array['fr', 'en'],
  'Founder of structural anthropology who dedicated La Pensée sauvage (1962) to Merleau-Ponty''s memory and coined the concept of efficacité symbolique in his 1949 study of Cuna shamanic healing.',
  'Treats physiological transformation in ritual healing as induced through structural homologies between mythic narrative structure, unconscious psychic structure, and organic processes.',
  'Symbolic efficacy operates through the structuralist unconscious (la fonction symbolique) reorganizing chaotic somatic pain into an intelligible mythic syntax.',
  'established_scholarship'
),
(
  'ernst-cassirer',
  'Ernst Cassirer', 1874, 1945, 'Early 20th Century',
  'Neo-Kantian Philosophy of Symbolic Forms',
  'Berlin, Universität Hamburg, Gothenburg, Yale, Columbia',
  array['de', 'en'],
  'Philosopher of culture whose Philosophy of Symbolic Forms (myth, language, science) and concept of symbolische Prägnanz were critically appropriated and corporealized by Merleau-Ponty in Phenomenology of Perception.',
  'Critiques sensation-atomism by showing that perceptual experience is always already articulated, though Merleau-Ponty argues Cassirer retains residual neo-Kantian intellectualism.',
  'Coins symbolische Prägnanz: the way a sensory perceptual experience immediately contains and radiates a non-intuitive meaning without external associative inference.',
  'established_scholarship'
),
(
  'marcel-mauss',
  'Marcel Mauss', 1872, 1950, 'Early 20th Century',
  'French Sociological & Ethnological School',
  'École Pratique des Hautes Études, Collège de France',
  array['fr'],
  'Sociologist and ethnologist who inaugurated the anthropology of bodily techniques (les techniques du corps) and insisted on studying the "total human being" (l''homme total: biological, psychological, sociological).',
  'The human body is personhood''s first and most natural technical instrument; walking, kneeling, breathing, and ritual postures are socially transmitted, efficacious montaje of physio-psycho-sociological actions.',
  'Defines a technique (including ritual action) as an action that is both traditional and efficacious (acte traditionnel efficace), inseparable from bodily apprenticeship.',
  'established_scholarship'
),
(
  'pierre-bourdieu',
  'Pierre Bourdieu', 1930, 2002, 'Late 20th Century',
  'Practice Theory & Reflexive Sociology',
  'EHESS, Collège de France',
  array['fr'],
  'Sociologist trained in French phenomenology (reading Husserl and Merleau-Ponty deeply in his early work) who developed habitus, hexis corporelle, and practical belief.',
  'Social and cosmological order is inscribed directly into bodily postures, dispositions, and motor schemes (hexis corporelle) below the threshold of conscious representation.',
  'Articulates croyance par corps (belief by the body): ritual efficacy works not by persuading an intellect of propositions, but by instituting practical dispositions through bodily gymnastics.',
  'established_scholarship'
),
(
  'thomas-j-csordas',
  'Thomas J. Csordas', 1952, null, 'Contemporary',
  'Cultural Phenomenology & Psychological/Medical Anthropology',
  'Case Western Reserve University, University of California San Diego',
  array['en'],
  'Anthropologist of religion and healing who explicitly united Merleau-Ponty''s pre-objective lived body with Bourdieu''s habitus to establish cultural phenomenology.',
  'Treats the body not as a passive object upon which culture writes, but as the existential ground of culture and selfhood, analyzed through "somatic modes of attention."',
  'Reinterprets ritual symbolic efficacy via pre-objective embodied imagery, postural yielding, and intersubjective bodily attention in religious healing.',
  'established_scholarship'
),
(
  'talal-asad',
  'Talal Asad', 1932, null, 'Contemporary',
  'Genealogical Anthropology of Secularism & Religion',
  'University of Hull, New School for Social Research, CUNY Graduate Center',
  array['en'],
  'Anthropologist whose Genealogies of Religion challenged Clifford Geertz''s universalist, cognitive-semiotic definition of religious symbols by tracing Christian monastic ritual discipline.',
  'Emphasizes how disciplined bodily practices (fasting, chanting, manual labor, liturgical liturgy) actively form moral-religious affects and capacities rather than merely expressing prior inner beliefs.',
  'Rejects separating "outward symbol/ritual" (decoded for hidden meaning) from "inward disposition"; in pre-modern liturgy, the bodily rite is the technical formation of religious truth.',
  'established_scholarship'
),
(
  'bernhard-waldenfels',
  'Bernhard Waldenfels', 1934, null, 'Contemporary German Phenomenology',
  'Responsive Phenomenology & Phenomenology of the Body',
  'Studied in Munich (LMU), Freiburg, Paris (under Merleau-Ponty); Professor Emeritus at Ruhr-Universität Bochum',
  array['de', 'fr'],
  'Leading German mediator of Merleau-Ponty who studied at LMU Munich and in Paris, developing a phenomenology of the bodily self (Das leibliche Selbst) and responsiveness to the alien (das Fremde).',
  'Highlights the internal split and chiasm within bodily selfhood between Leibsein (being a lived body) and Körperhaben (having a physical body), sensitized to pathic affect (Widerfahrnis).',
  'Symbolic and ritual acts respond to an irreducible claim or pathos (Anspruch) that precedes autonomous intentional mastery.',
  'established_scholarship'
)
on conflict (slug) do nothing;

insert into primary_texts (
  slug, philosopher_id, bibliographic_ref_id, canonical_title_en, original_title,
  original_language, first_published_year, standard_editions, structural_divisions,
  core_thesis_established, interpretive_relevance_note, epistemic_status
) values
(
  'phenomenologie-de-la-perception',
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'Phenomenology of Perception',
  'Phénoménologie de la perception',
  'fr', 1945,
  '[{"label": "Gallimard (Paris, 1945 / Tel 1976)", "lang": "fr"}, {"label": "Routledge trans. Donald A. Landes (2012)", "lang": "en"}, {"label": "De Gruyter trans. Rudolf Boehm (1966)", "lang": "de"}]'::jsonb,
  '["Avant-propos", "Première partie: Le Corps (Ch. I-VI)", "Deuxième partie: Le Monde perçu (Ch. I-IV)", "Troisième partie: L''Être-pour-soi et l''être-au-monde"]'::jsonb,
  'Demonstrates that perception is neither passive sensory reception (empiricism) nor rational judgment (intellectualism), but the pre-reflective motor-intentional engagement of the corps propre with a meaningful world.',
  'Primary textual foundation for our thesis: Merleau-Ponty''s explicit comparison between acquiring a habit, understanding a gesture, and sacramental communion in Part I, Ch. 6 and Part II, Ch. 1 directly illuminates how religious symbols act on the body schema.',
  'established_scholarship'
),
(
  'le-visible-et-linvisible',
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1964-vi'),
  'The Visible and the Invisible',
  'Le Visible et l''invisible',
  'fr', 1964,
  '[{"label": "Gallimard ed. Claude Lefort (1964)", "lang": "fr"}, {"label": "Northwestern UP trans. Alphonso Lingis (1968)", "lang": "en"}, {"label": "Wilhelm Fink Verlag (1986)", "lang": "de"}]'::jsonb,
  '["Réflexion et interrogation", "Interrogation et dialectique", "Interrogation et intuition", "L''entrelacs - le chiasme", "Notes de travail"]'::jsonb,
  'Moves beyond residual consciousness-object dualism in Phenomenology of Perception toward an ontology of la chair (flesh): the reversible, chiasmic tissue shared by the sensing body and the sensible world.',
  'Provides the ontological horizon for explaining why material liturgical media (bread, oil, icon, chant) are not dead objects onto which subjective meaning is projected, but sensible reversibilities.',
  'established_scholarship'
),
(
  'signes-1960',
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1960-signes'),
  'Signs',
  'Signes',
  'fr', 1960,
  '[{"label": "Gallimard (1960)", "lang": "fr"}, {"label": "Northwestern UP trans. Richard C. McCleary (1964)", "lang": "en"}]'::jsonb,
  '["Sur la phénoménologie du langage", "De Mauss à Claude Lévi-Strauss", "Le philosophe et son ombre"]'::jsonb,
  'Integrates Husserl''s intercorporeal pairing (Einfühlung / Paarung), Saussurean diacritical signification, and direct engagement with Mauss and Lévi-Strauss''s social anthropology.',
  'Crucial textual bridge where Merleau-Ponty directly evaluates Lévi-Strauss''s structuralism and insists that structure must remain anchored in lived, incarnate praxis.',
  'established_scholarship'
),
(
  'loeil-et-lesprit',
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1964-oeil'),
  'Eye and Mind',
  'L''Œil et l''Esprit',
  'fr', 1961,
  '[{"label": "Art de France (1961) / Gallimard (1964)", "lang": "fr"}, {"label": "Felix Meiner Verlag Das Auge und der Geist", "lang": "de"}]'::jsonb,
  '["Sections I-V"]'::jsonb,
  'Contrasts operational cybernetic/Cartesian models of space with the painter''s embodied vision, where the visible icon/image is seen "with" rather than merely looked "at."',
  'Directly informs our phenomenological account of religious icon veneration: one sees according to or with the icon rather than decoding it as an external sign.',
  'established_scholarship'
),
(
  'ideen-zweites-buch',
  (select id from philosophers where slug = 'edmund-husserl'),
  (select id from bibliographic_references where citation_key = 'husserl-1952-ideen2'),
  'Ideas Pertaining to a Pure Phenomenology, Book II',
  'Ideen zu einer reinen Phänomenologie und phänomenologischen Philosophie. Zweites Buch',
  'de', 1952,
  '[{"label": "Husserliana Bd. IV, Martinus Nijhoff (1952)", "lang": "de"}, {"label": "Kluwer trans. Rojcewicz & Schuwer (1989)", "lang": "en"}]'::jsonb,
  '["Erster Abschnitt: Die Idee der Natur", "Zweiter Abschnitt: Die Konstitution der animalischen Natur", "Dritter Abschnitt: Die Konstitution der geistigen Welt"]'::jsonb,
  'Analyzes the lived body (Leib) as bearer of localized sensations (Empfindnisse), kinesthetic "I can" capabilities, and the touching-touched reflexivity.',
  'Establishes the German conceptual grammar (Leib vs. Körper, Kinästhese, Motivation) from which Merleau-Ponty departs and radicalizes.',
  'established_scholarship'
),
(
  'philosophie-symbolischen-formen-2',
  (select id from philosophers where slug = 'ernst-cassirer'),
  (select id from bibliographic_references where citation_key = 'cassirer-1925-psf2'),
  'The Philosophy of Symbolic Forms, Vol. 2: Mythical Thought',
  'Philosophie der symbolischen Formen. Zweiter Teil: Das mythische Denken',
  'de', 1925,
  '[{"label": "Bruno Cassirer (1925) / Felix Meiner ECW Bd. 12", "lang": "de"}, {"label": "Yale UP trans. Ralph Manheim (1955)", "lang": "en"}]'::jsonb,
  '["Das mythische Denken als Denkform", "Das mythische Denken als Anschauungsform", "Das mythische Denken als Lebensform", "Die Dialektik des mythischen Bewußtseins"]'::jsonb,
  'Shows that in mythical and ritual consciousness, the symbol does not merely represent a distant referent allegorically; rather, image and reality coalesce in expressive presence.',
  'Provides the German concept of expressive perception and symbolische Prägnanz that Merleau-Ponty strips of neo-Kantian idealism by rooting it in motor intentionality.',
  'established_scholarship'
),
(
  'lefficacite-symbolique-1949',
  (select id from philosophers where slug = 'claude-levi-strauss'),
  (select id from bibliographic_references where citation_key = 'levi-strauss-1949-efficacite'),
  'The Effectiveness of Symbols',
  'L''efficacité symbolique',
  'fr', 1949,
  '[{"label": "Revue de l''histoire des religions 135:1 (1949), pp. 5-27", "lang": "fr"}, {"label": "Anthropologie structurale, Plon (1958), Ch. X", "lang": "fr"}]'::jsonb,
  '["Ethnographic presentation of Cuna Muu-Igala chant", "Comparison with psychoanalysis", "Theory of structural induction and symbolic function"]'::jsonb,
  'Argues that the Cuna shaman''s song alleviates obstructed labor because mythic monsters and landscapes furnish a formal language homologous to physiological reproductive organs and sensations.',
  'Serves as the primary foil and point of departure for our project: where Lévi-Strauss credits formal-structural homology in the unconscious, embodiment phenomenology highlights rhythmic breath, vocal gesture, and interoceptive body-schema reorganization.',
  'established_scholarship'
),
(
  'les-techniques-du-corps-1935',
  (select id from philosophers where slug = 'marcel-mauss'),
  (select id from bibliographic_references where citation_key = 'mauss-1935-techniques'),
  'Techniques of the Body',
  'Les techniques du corps',
  'fr', 1935,
  '[{"label": "Journal de psychologie 32:3-4 (1935), pp. 271-293", "lang": "fr"}, {"label": "Sociologie et anthropologie, PUF (1950)", "lang": "fr"}]'::jsonb,
  '["Ch. I: Notion de technique du corps", "Ch. II: Principes de classification", "Ch. III: Énumération biographique", "Ch. IV: Considérations générales"]'::jsonb,
  'Demonstrates that bodily postures, breathing, movement, and ascetic rites are socially acquired techniques uniting biological mechanics, psychological expectation, and collective authority.',
  'Anchors ritual action in concrete motor apprenticeship and breath-posture coordination (including Mauss''s closing remarks on Taoist and yogic respiratory techniques).',
  'established_scholarship'
),
(
  'le-sens-pratique-1980',
  (select id from philosophers where slug = 'pierre-bourdieu'),
  (select id from bibliographic_references where citation_key = 'bourdieu-1980-sens-pratique'),
  'The Logic of Practice',
  'Le Sens pratique',
  'fr', 1980,
  '[{"label": "Éditions de Minuit (1980)", "lang": "fr"}, {"label": "Stanford UP trans. Richard Nice (1990)", "lang": "en"}]'::jsonb,
  '["Livre 1: Critique de la raison théorique (Ch. 1-9)", "Livre 2: Logiques pratiques"]'::jsonb,
  'Critiques both objectivist structuralism and subjectivist voluntarism via habitus and hexis corporelle: durable dispositions through which the body "believes in what it plays at."',
  'Explains how repeated kneeling, fasting, and spatial orientation sediment cosmological distinctions directly into motor habits without requiring explicit theological syllogisms.',
  'established_scholarship'
)
on conflict (slug) do nothing;

insert into secondary_literature (
  slug, bibliographic_ref_id, authors_display, publication_year, literature_kind,
  peer_reviewed, methodological_lens, established_contribution_summary, critical_assessment_for_project, epistemic_status
) values
(
  'csordas-1990-paradigm',
  (select id from bibliographic_references where citation_key = 'csordas-1990-embodiment'),
  'Thomas J. Csordas', 1990, 'journal_article', true,
  'Cultural Phenomenology (Merleau-Ponty + Bourdieu)',
  'Establishes embodiment as a methodological paradigm in anthropology by pairing Merleau-Ponty''s pre-objective perceptual process with Bourdieu''s socially structured habitus, applied to Catholic Pentecostal healing and glossolalia.',
  'Directly bridges continental phenomenology of perception with empirical study of religious ritual; our project sharpens Csordas''s account by incorporating Merleau-Ponty''s late ontology of la chair.',
  'established_scholarship'
),
(
  'csordas-1994-sacred-self',
  (select id from bibliographic_references where citation_key = 'csordas-1994-sacred-self'),
  'Thomas J. Csordas', 1994, 'monograph', true,
  'Ethnographic Phenomenology of Ritual Healing',
  'Develops "somatic modes of attention" (culturally elaborated ways of attending to and with one''s body in surroundings that include the embodied presence of others) across charismatic laying-on of hands and imaginal prayer.',
  'Offers verified ethnographic descriptions of bodily warmth, postural heaviness ("resting in the Spirit"), and intercorporeal touch without reducing efficacy to placebo suggestion.',
  'established_scholarship'
),
(
  'asad-1993-genealogies',
  (select id from bibliographic_references where citation_key = 'asad-1993-genealogies'),
  'Talal Asad', 1993, 'monograph', true,
  'Foucauldian Genealogy & Historical Anthropology',
  'Demonstrates that treating religious symbols as cognitive representations awaiting decoding (as in Geertz) projects modern post-Reformation interiority onto traditions where liturgical discipline forms virtuous bodily capacities.',
  'Provides an indispensable historical-genealogical check ensuring our phenomenological analysis does not universalize private aesthetic experience at the expense of institutional discipline and power.',
  'established_scholarship'
),
(
  'geertz-1966-religion-cultural-system',
  (select id from bibliographic_references where citation_key = 'geertz-1966-cultural-system'),
  'Clifford Geertz', 1966, 'book_chapter', true,
  'Interpretive / Semiotic Anthropology',
  'Defines religion as a system of symbols acting to establish powerful, pervasive, and long-lasting moods and motivations by formulating conceptions of a general order of existence.',
  'Crucial foil in debates over symbolic efficacy: Geertz recognizes moods and ritual fusion of ethos and worldview, yet treats symbols primarily as extrinsic vehicles of conceptions rather than incarnate perceptual structures.',
  'established_scholarship'
),
(
  'eliade-1957-heilige-profane',
  (select id from bibliographic_references where citation_key = 'eliade-1957-heilige'),
  'Mircea Eliade', 1957, 'monograph', true,
  'Classical Phenomenology / History of Religions',
  'Analyzes hierophany (the manifestation of the sacred in material objects, thresholds, axis mundi spaces, and liturgical cyclical time) as founding existential orientation against homogeneous profane space.',
  'Eliade''s analysis of sacred thresholds and spatial orientation resonates strongly with Merleau-Ponty''s lived space (espace vécu), though Merleau-Ponty avoids Eliade''s ahistorical essentialism of "the Sacred."',
  'established_scholarship'
),
(
  'waldenfels-2000-leibliche-selbst',
  (select id from bibliographic_references where citation_key = 'waldenfels-2000-leibliche-selbst'),
  'Bernhard Waldenfels', 2000, 'monograph', true,
  'German Responsive Phenomenology of the Body',
  'Synthesizes Husserl, Merleau-Ponty, Goldstein, and Plessner to show how the lived body is structured by responsive asymmetry: being affected by an alien demand (Widerfahrnis / Anspruch) prior to active initiative.',
  'Enriches the German phenomenological vocabulary of our LMU framework by clarifying why ritual efficacy involves pathic receptivity (leibliche Betroffenheit) rather than voluntarist self-manipulation.',
  'established_scholarship'
),
(
  'kearney-treanor-2015-carnal-hermeneutics',
  (select id from bibliographic_references where citation_key = 'kearney-treanor-2015-carnal'),
  'Richard Kearney & Brian Treanor (eds.)', 2015, 'edited_volume', true,
  'Carnal Hermeneutics (Phenomenology + Hermeneutics)',
  'Reconciles the hermeneutic turn (Ricoeur''s reading of religious symbols) with Merleau-Ponty''s phenomenology of touch, taste, and flesh, arguing that sense (sens) is simultaneously carnal sensation, bodily direction, and symbolic meaning.',
  'Directly supports overcoming the false dichotomy between "reading a religious symbol" and "living it bodily" via the French polysemy of sens.',
  'established_scholarship'
)
on conflict (slug) do nothing;

insert into secondary_lit_philosophers (secondary_lit_id, philosopher_id, engagement_mode) values
((select id from secondary_literature where slug = 'csordas-1990-paradigm'), (select id from philosophers where slug = 'maurice-merleau-ponty'), 'extension'),
((select id from secondary_literature where slug = 'csordas-1990-paradigm'), (select id from philosophers where slug = 'pierre-bourdieu'), 'comparative_dialogue'),
((select id from secondary_literature where slug = 'csordas-1994-sacred-self'), (select id from philosophers where slug = 'maurice-merleau-ponty'), 'extension'),
((select id from secondary_literature where slug = 'asad-1993-genealogies'), (select id from philosophers where slug = 'marcel-mauss'), 'extension'),
((select id from secondary_literature where slug = 'waldenfels-2000-leibliche-selbst'), (select id from philosophers where slug = 'maurice-merleau-ponty'), 'exegesis'),
((select id from secondary_literature where slug = 'waldenfels-2000-leibliche-selbst'), (select id from philosophers where slug = 'edmund-husserl'), 'exegesis'),
((select id from secondary_literature where slug = 'kearney-treanor-2015-carnal-hermeneutics'), (select id from philosophers where slug = 'maurice-merleau-ponty'), 'extension')
on conflict do nothing;

-- PART 2: 12 Core Trilingual Taxonomy Concepts
insert into philosophical_concepts (
  slug, taxonomy_number, is_core_taxonomy, name_en, term_fr, term_de, domain_axis,
  parent_concept_id, originating_philosopher_id, primary_anchor_ref_id, primary_structural_locator,
  established_definition, project_interpretation, epistemic_status
) values
(
  'embodiment', 1, true, 'Embodiment',
  'incarnation · corporéité · être-au-monde incarné',
  'Leiblichkeit · Verkörperung',
  'corporeality', null,
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'Première partie (Le Corps); Csordas 1990, pp. 5-47',
  'The existential condition in which subjectivity, perception, and cultural praxis are constitutively situated in bodily inherence in the world rather than housed in a disembodied mind.',
  'Functions as the overarching methodological horizon of the project: religious symbols are encountered not by an acosmic intellect decoding propositions, but by an incarnate subject already solicited by sensible matter.',
  'established_scholarship'
),
(
  'lived-body', 2, true, 'Lived Body',
  'corps propre · corps vécu · corps phénoménal (vs. corps-objet)',
  'Leib · Eigenleib (vs. Körper)',
  'corporeality', null,
  (select id from philosophers where slug = 'edmund-husserl'),
  (select id from bibliographic_references where citation_key = 'husserl-1952-ideen2'),
  'Ideen II, Zweiter Abschnitt, Kap. 3; Merleau-Ponty 1945, Part I, Ch. 1-3',
  'The first-person animate body experienced from within as the zero-point of orientation, kinesthetic capability, and double sensation, contrasted with Körper / corps-objet (the body treated as an external anatomical object partes extra partes).',
  'Clarifies why biomedical or purely causal reductions miss ritual efficacy (which addresses the Leib) just as purely intellectualist theology misses it by bypassing bodily inherence.',
  'established_scholarship'
),
(
  'perception', 3, true, 'Perception',
  'perception · primat de la perception · foi perceptive',
  'Wahrnehmung · Wahrnehmungsglaube',
  'intentionality_and_perception', null,
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'Avant-propos & Deuxième partie (Le Monde perçu)',
  'Our primordial, pre-predicative opening onto a figure-ground world laden with physiognomic and practical solicitation prior to thematic scientific objectification.',
  'In liturgical settings, incense, candlelight, chant acoustics, and architectural verticality reorganize the perceptual field''s figure-ground structure before doctrinal reflection begins.',
  'established_scholarship'
),
(
  'habit', 4, true, 'Habit',
  'habitude · schéma corporel · sédimentation',
  'Gewohnheit · Habitualität · Körperschema · Sedimentierung',
  'corporeality', null,
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'Première partie, Ch. III (La spatialité du corps propre et la motricité)',
  'Neither mechanical reflex nor intellectual calculation, habit is the rearrangement and renewal of the body schema (schéma corporel): the motor grasping of a motor signification, exemplified by the blind person''s cane or the organist''s keyboard.',
  'Repeated ritual actions (crossing oneself, prostration, liturgical responses) dilate the body schema so sacred objects and gestures become inhabited extensions of one''s practical world.',
  'established_scholarship'
),
(
  'gesture', 5, true, 'Gesture',
  'geste · parole parlante · sens gestuel',
  'Gebärde · Geste · Ausdrucksbewegung',
  'intentionality_and_perception', null,
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'Première partie, Ch. VI (Le corps comme expression et la parole)',
  'Expressive bodily movement in which meaning is not hidden behind the movement as a separate mental cause, but inhabits the gesture itself just as anger inhabits a threatening face or musical sense inhabits a sonata.',
  'Provides the decisive critique of representational theories of ritual: kneeling or elevating the chalice does not "translate" an already-complete internal reverence; it accomplishes reverence in visible act.',
  'established_scholarship'
),
(
  'motor-intentionality', 6, true, 'Motor Intentionality',
  'intentionalité motrice · je peux · arc intentionnel',
  'motorische Intentionalität · Bewegungsintentionalität · Ich kann',
  'intentionality_and_perception', null,
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'Première partie, Ch. III (analysis of Gelb and Goldstein''s patient Schneider)',
  'Pre-reflective directedness toward a task or world-situation through bodily movement ("I can"), sustained by the intentional arc that projects past history, present milieu, and virtual possibilities around the agent.',
  'Explains how ritual symbols solicit specific motor responses (approaching, kissing, bowing, receiving on the tongue) that transform the participant''s existential orientation.',
  'established_scholarship'
),
(
  'affect', 7, true, 'Affect',
  'affectivité · tonalité affective · milieu affectif',
  'Affektivität · Befindlichkeit · Stimmung · leibliche Betroffenheit',
  'intentionality_and_perception', null,
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'Première partie, Ch. V (Le corps comme être sexué); Waldenfels 2000',
  'The existential power by which objects, persons, and atmospheres polarize our lived situation with attraction, dread, solemnity, or consolation, coloring perception as a whole.',
  'Religious symbols achieve affective efficacy when sensory materiality (solemn minor chant, warmth of touch, architectural penumbra) shifts the lived body''s affective tonality from isolation or distress toward shared orientation.',
  'working_interpretation'
),
(
  'intersubjectivity', 8, true, 'Intersubjectivity',
  'intersubjectivité · intercorporéité · accouplement',
  'Intersubjektivität · Zwischenleiblichkeit · Paarung · Einfühlung',
  'intersubjectivity_and_ontology', null,
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1960-signes'),
  'Signes, Ch. V (Le philosophe et son ombre); PhP Part II, Ch. 4',
  'Primordial bodily reciprocity (intercorporéité / Zwischenleiblichkeit) whereby another''s gestures, gaze, and voice immediately couple with my own motor possibilities prior to analogical inference between isolated minds.',
  'Communal liturgy amplifies symbolic efficacy through rhythmic intercorporeal synchrony: singing, standing, and kneeling together entrain individual body schemas into a shared ritual we-subject.',
  'established_scholarship'
),
(
  'flesh', 9, true, 'Flesh',
  'chair · chair du monde · chiasme · réversibilité',
  'Fleisch · Chiasmus · Reversibilität · Verflechtung',
  'intersubjectivity_and_ontology', null,
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1964-vi'),
  'Le Visible et l''invisible, Ch. 4 (L''entrelacs - le chiasme)',
  'Neither matter, nor mind, nor substance, la chair designates an "element" of Being characterized by chiasmic reversibility: the seer is caught up in the visible, the touching hand belongs to the tangible world, always with a non-coincidence (écart).',
  'Offers a non-reductionist ontology of religious materiality: bread, water, oil, and painted wood can mediate transcendence-in-immanence precisely because sensible matter and carnal sense share one reversible element.',
  'established_scholarship'
),
(
  'religious-symbol', 10, true, 'Religious Symbol',
  'symbole religieux · prégnance symbolique',
  'religiöses Symbol · symbolische Prägnanz · Hierophanie',
  'symbol_and_ritual', null,
  (select id from philosophers where slug = 'ernst-cassirer'),
  (select id from bibliographic_references where citation_key = 'cassirer-1925-psf2'),
  'Cassirer 1925/1929; Eliade 1957, Kap. I; Geertz 1966, pp. 1-46; Merleau-Ponty 1945, Part II, Ch. 1',
  'A sensible object, image, gesture, or mythic figure in which sacred or ultimate existential orientation becomes perceptually present rather than merely denoted by arbitrary convention.',
  'By wedding Cassirer''s symbolische Prägnanz to Merleau-Ponty''s motor intentionality, we define a religious symbol as a dense material-perceptual solicitation that reorganizes how the lived body inhabits world and community.',
  'working_interpretation'
),
(
  'ritual', 11, true, 'Ritual',
  'rituel · rite · croyance par corps · techniques du corps',
  'Ritual · Ritus · leibliche Praxis',
  'symbol_and_ritual', null,
  (select id from philosophers where slug = 'marcel-mauss'),
  (select id from bibliographic_references where citation_key = 'mauss-1935-techniques'),
  'Mauss 1935, pp. 271-293; Bourdieu 1980, Livre 1, Ch. 4; Asad 1993, Ch. 2',
  'Structured, socially transmitted sequences of bodily, vocal, and material actions executed within demarcated spatial-temporal frames to form dispositions, sustain cosmic/communal order, or enact passage and healing.',
  'Ritual is the indispensable performative matrix of religious symbols: outside ritual enactment and sedimented habit, a religious symbol risks degenerating into a museum artifact or dead sign (parole parlée).',
  'established_scholarship'
),
(
  'symbolic-efficacy', 12, true, 'Symbolic Efficacy',
  'efficacité symbolique · induction incarnée',
  'symbolische Wirksamkeit',
  'symbol_and_ritual', null,
  (select id from philosophers where slug = 'claude-levi-strauss'),
  (select id from bibliographic_references where citation_key = 'levi-strauss-1949-efficacite'),
  'Lévi-Strauss 1949, pp. 5-27; Merleau-Ponty 1960, Ch. IV; Csordas 1990, pp. 5-47',
  'Originally formulated by Lévi-Strauss to explain how shamanic mythic speech induces real physiological and affective transformation in a sufferer by supplying an intelligible structural homology.',
  'Core thesis of the Atlas: symbolic efficacy does not jump magically from disembodied "mythic mind" to "anatomical organ" (Körper); it operates within the pre-objective lived body (corps propre / Leib) via motor intentionality, rhythmic intercorporeality, habit sedimentation, and affective re-patterning.',
  'working_interpretation'
)
on conflict (slug) do nothing;

-- Update taxonomic parent hierarchy
update philosophical_concepts set parent_concept_id = (select id from philosophical_concepts where slug = 'embodiment')
  where slug in ('lived-body', 'perception', 'flesh');
update philosophical_concepts set parent_concept_id = (select id from philosophical_concepts where slug = 'lived-body')
  where slug in ('habit', 'motor-intentionality', 'intersubjectivity');
update philosophical_concepts set parent_concept_id = (select id from philosophical_concepts where slug = 'perception')
  where slug in ('gesture', 'affect', 'religious-symbol');
update philosophical_concepts set parent_concept_id = (select id from philosophical_concepts where slug = 'ritual')
  where slug in ('symbolic-efficacy');
update philosophical_concepts set parent_concept_id = (select id from philosophical_concepts where slug = 'habit')
  where slug = 'ritual';

insert into concept_relations (
  source_concept_id, target_concept_id, relation_type, philosophical_justification, grounding_ref_id, epistemic_status
) values
(
  (select id from philosophical_concepts where slug = 'embodiment'),
  (select id from philosophical_concepts where slug = 'lived-body'),
  'constitutes',
  'Embodiment is phenomenologically disclosed first through the first-person lived body (corps propre / Leib) as zero-point of orientation.',
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'established_scholarship'
),
(
  (select id from philosophical_concepts where slug = 'lived-body'),
  (select id from philosophical_concepts where slug = 'motor-intentionality'),
  'constitutes',
  'The lived body relates to its milieu through a practical "I can" (je peux / Ich kann) prior to reflective representation.',
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'established_scholarship'
),
(
  (select id from philosophical_concepts where slug = 'motor-intentionality'),
  (select id from philosophical_concepts where slug = 'habit'),
  'mediates',
  'Motor intentionality sediments repeated practical engagements into durable reorganizations of the body schema (habitude).',
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'established_scholarship'
),
(
  (select id from philosophical_concepts where slug = 'lived-body'),
  (select id from philosophical_concepts where slug = 'perception'),
  'presupposes',
  'Every perceptual perspective, figure-ground articulation, and depth cue presupposes the postural normativity of the lived body.',
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'established_scholarship'
),
(
  (select id from philosophical_concepts where slug = 'motor-intentionality'),
  (select id from philosophical_concepts where slug = 'gesture'),
  'constitutes',
  'Expressive gesture extends motor intentionality into communicative and cultural space where meaning is immanent to movement.',
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'established_scholarship'
),
(
  (select id from philosophical_concepts where slug = 'gesture'),
  (select id from philosophical_concepts where slug = 'intersubjectivity'),
  'mediates',
  'I comprehend the other''s gesture not by mental analogy, but because the gesture reciprocally couples with my own motor possibilities (intercorporéité).',
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1960-signes'),
  'established_scholarship'
),
(
  (select id from philosophical_concepts where slug = 'flesh'),
  (select id from philosophical_concepts where slug = 'lived-body'),
  'radicalizes',
  'Merleau-Ponty''s late concept of la chair radicalizes corps propre into an ontological reversibility encompassing both sentient body and sensible world.',
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1964-vi'),
  'established_scholarship'
),
(
  (select id from philosophical_concepts where slug = 'flesh'),
  (select id from philosophical_concepts where slug = 'intersubjectivity'),
  'constitutes',
  'Chiasmic reversibility grounds intercorporeality: my hand touching another''s hand belongs to one shared sensible tissue.',
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1964-vi'),
  'established_scholarship'
),
(
  (select id from philosophical_concepts where slug = 'perception'),
  (select id from philosophical_concepts where slug = 'affect'),
  'mediates',
  'Perceptual physiognomies immediately carry affective solicitation (Stimmung / tonalité affective) rather than receiving emotion as a secondary projection.',
  (select id from bibliographic_references where citation_key = 'waldenfels-2000-leibliche-selbst'),
  'established_scholarship'
),
(
  (select id from philosophical_concepts where slug = 'perception'),
  (select id from philosophical_concepts where slug = 'religious-symbol'),
  'constitutes',
  'Through symbolic pregnancy (symbolische Prägnanz), a material-perceptual configuration directly radiates sacred meaning within perception.',
  (select id from bibliographic_references where citation_key = 'cassirer-1925-psf2'),
  'established_scholarship'
),
(
  (select id from philosophical_concepts where slug = 'flesh'),
  (select id from philosophical_concepts where slug = 'religious-symbol'),
  'mediates',
  'Carnal reversibility allows material media (bread, oil, wood, voice) to become sensible bearers of sacred depth rather than arbitrary tokens.',
  (select id from bibliographic_references where citation_key = 'kearney-treanor-2015-carnal'),
  'working_interpretation'
),
(
  (select id from philosophical_concepts where slug = 'habit'),
  (select id from philosophical_concepts where slug = 'ritual'),
  'constitutes',
  'Ritual operates through socially transmitted techniques of the body and practical belief (croyance par corps) sedimented into habit.',
  (select id from bibliographic_references where citation_key = 'bourdieu-1980-sens-pratique'),
  'established_scholarship'
),
(
  (select id from philosophical_concepts where slug = 'gesture'),
  (select id from philosophical_concepts where slug = 'ritual'),
  'exemplifies',
  'Liturgical gestures exemplify speaking expression (parole parlante) when enacted attentively, and risk sedimented routine when severed from bodily presence.',
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'working_interpretation'
),
(
  (select id from philosophical_concepts where slug = 'religious-symbol'),
  (select id from philosophical_concepts where slug = 'symbolic-efficacy'),
  'presupposes',
  'Symbolic efficacy requires religious symbols whose sensible form can grip somatic, affective, and intersubjective experience.',
  (select id from bibliographic_references where citation_key = 'levi-strauss-1949-efficacite'),
  'established_scholarship'
),
(
  (select id from philosophical_concepts where slug = 'ritual'),
  (select id from philosophical_concepts where slug = 'symbolic-efficacy'),
  'mediates',
  'Ritual performance is the concrete enactment channel through which symbolic structures reorganize lived bodily distress or orientation.',
  (select id from bibliographic_references where citation_key = 'csordas-1990-embodiment'),
  'established_scholarship'
),
(
  (select id from philosophical_concepts where slug = 'motor-intentionality'),
  (select id from philosophical_concepts where slug = 'symbolic-efficacy'),
  'mediates',
  'Rather than acting via disembodied formal homology alone, ritual symbols achieve efficacy by redirecting the intentional arc and motor capacities of the lived body.',
  (select id from bibliographic_references where citation_key = 'csordas-1990-embodiment'),
  'working_interpretation'
),
(
  (select id from philosophical_concepts where slug = 'affect'),
  (select id from philosophical_concepts where slug = 'symbolic-efficacy'),
  'mediates',
  'Transformative efficacy involves a shift in pathic affective tonality (leibliche Betroffenheit) induced by shared rhythm, posture, and sensory atmosphere.',
  (select id from bibliographic_references where citation_key = 'csordas-1994-sacred-self'),
  'working_interpretation'
),
(
  (select id from philosophical_concepts where slug = 'intersubjectivity'),
  (select id from philosophical_concepts where slug = 'symbolic-efficacy'),
  'mediates',
  'Intercorporeal attention (healer-sufferer or liturgical assembly) co-constitutes the somatic transformation attributed to the symbol.',
  (select id from bibliographic_references where citation_key = 'csordas-1994-sacred-self'),
  'established_scholarship'
)
on conflict (source_concept_id, target_concept_id, relation_type) do nothing;

-- Philosopher Comparison Positions Matrix
insert into philosopher_concept_positions (
  philosopher_id, concept_id, primary_text_id, secondary_lit_id, structural_locator,
  original_terminology_used, established_stance_summary, comparative_divergence_note, epistemic_status
) values
-- Merleau-Ponty
(
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from philosophical_concepts where slug = 'lived-body'),
  (select id from primary_texts where slug = 'phenomenologie-de-la-perception'), null,
  'PhP, Première partie, Ch. I-III',
  'corps propre · corps phénoménal',
  'The lived body is our general medium for having a world, neither an assemblage of mechanical organs nor a transparent object for a transcendental ego.',
  'Radicalizes Husserl by denying that bodily constitution can ultimately be led back to a pure transcendental consciousness.',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from philosophical_concepts where slug = 'motor-intentionality'),
  (select id from primary_texts where slug = 'phenomenologie-de-la-perception'), null,
  'PhP, Première partie, Ch. III',
  'intentionalité motrice · je peux · arc intentionnel',
  'Demonstrates through Schneider''s pathology that normal bodily action projects virtual motor space directly without needing symbolic-intellectual mediation.',
  'Provides the missing somatic link absent in both Geertz''s cognitive symbolism and Lévi-Strauss''s formal unconscious.',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from philosophical_concepts where slug = 'habit'),
  (select id from primary_texts where slug = 'phenomenologie-de-la-perception'), null,
  'PhP, Première partie, Ch. III',
  'habitude · schéma corporel',
  'Habit is knowledge in the hands (savoir dans les mains) that incorporates instruments and cultural spaces into the dynamic body schema.',
  'More attentive to perceptual openness and creative improvisation than Bourdieu''s more deterministic sociological habitus.',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from philosophical_concepts where slug = 'gesture'),
  (select id from primary_texts where slug = 'phenomenologie-de-la-perception'), null,
  'PhP, Première partie, Ch. VI',
  'geste · parole parlante · sens gestuel',
  'Compares linguistic and cultural expression explicitly to sacramental communion: the sacrament does not merely signify grace externally but embodies an operation.',
  'Explicit textual bridge in PhP Part I Ch. 6 / Part II Ch. 1 connecting phenomenology of perception to liturgical sacramentality.',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from philosophical_concepts where slug = 'flesh'),
  (select id from primary_texts where slug = 'le-visible-et-linvisible'), null,
  'VI, Ch. 4 (L''entrelacs - le chiasme)',
  'la chair · chiasme · réversibilité · écart',
  'Replaces subject-object vocabulary with reversible intertwining between sentient flesh and sensible world across an irreducible gap (écart).',
  'Moves beyond Husserlian egology and anthropological constructivism toward an ontology of sensible depth.',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from philosophical_concepts where slug = 'symbolic-efficacy'),
  (select id from primary_texts where slug = 'signes-1960'), null,
  'Signes, Ch. IV (De Mauss à Claude Lévi-Strauss)',
  'structure vécue · échange symbolique incarné',
  'Praises Lévi-Strauss''s concept of structure while insisting that symbolic structures have efficacy only insofar as subjects live them as embodied situations.',
  'Transforms Lévi-Strauss''s formal isomorphism into lived perceptual-motor induction.',
  'established_scholarship'
),
-- Husserl
(
  (select id from philosophers where slug = 'edmund-husserl'),
  (select id from philosophical_concepts where slug = 'lived-body'),
  (select id from primary_texts where slug = 'ideen-zweites-buch'), null,
  'Ideen II (Hua IV), §§ 36-42',
  'Leib vs. Körper · Doppelempfindung · Nullpunkt',
  'Establishes the lived body as the organ of will and bearer of localized touch-sensations (Empfindnisse) when one hand touches the other.',
  'Unlike late Merleau-Ponty, Husserl still frames Leib constitution within transcendental subjectivity.',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'edmund-husserl'),
  (select id from philosophical_concepts where slug = 'intersubjectivity'),
  (select id from primary_texts where slug = 'ideen-zweites-buch'), null,
  'Ideen II, Dritter Abschnitt & Cartesianische Meditationen V',
  'Einfühlung · Paarung · Fremderfahrung',
  'Accounts for experiencing the other as another lived body (Fremdleib) through passive associative pairing (Paarung) of bodily comportment.',
  'Merleau-Ponty reworks Husserl''s Einfühlung into primordial intercorporeality without starting from a solipsistic sphere of ownness.',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'edmund-husserl'),
  (select id from philosophical_concepts where slug = 'habit'),
  (select id from primary_texts where slug = 'ideen-zweites-buch'), null,
  'Ideen II, § 59 (Das Ich als Subjekt der Vermögen)',
  'Habitualität · Sedimentierung · Ich kann',
  'Describes how past acts sediment into enduring habitualities and practical "I can" capabilities of the personal ego.',
  'Focuses primarily on egoic and kinesthetic sedimentation rather than collective liturgical discipline.',
  'established_scholarship'
),
-- Lévi-Strauss
(
  (select id from philosophers where slug = 'claude-levi-strauss'),
  (select id from philosophical_concepts where slug = 'symbolic-efficacy'),
  (select id from primary_texts where slug = 'lefficacite-symbolique-1949'), null,
  'RHR 135:1 (1949), pp. 5-27',
  'efficacité symbolique · induction · fonction symbolique',
  'Explains the Cuna shaman''s song as inducing organic childbirth relief because mythic narrative structure is formally homologous to psychic and physiological levels.',
  'Bypasses first-person lived corporeality (Leib) by leaping directly from unconscious formal syntax to physiological organ (Körper).',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'claude-levi-strauss'),
  (select id from philosophical_concepts where slug = 'religious-symbol'),
  (select id from primary_texts where slug = 'lefficacite-symbolique-1949'), null,
  'RHR 135:1 (1949), pp. 18-27',
  'système mythique · homologie structurale',
  'Treats mythic-religious symbols as differential elements in a synchronic relational code rather than carriers of intrinsic sensory pregnancy.',
  'Contrasts sharply with Cassirer''s symbolische Prägnanz and Merleau-Ponty''s immanent gestural sense.',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'claude-levi-strauss'),
  (select id from philosophical_concepts where slug = 'ritual'),
  (select id from primary_texts where slug = 'lefficacite-symbolique-1949'), null,
  'RHR 135:1 (1949), pp. 5-15',
  'chant chamanique · abréaction',
  'Analyzes shamanic chanting alongside psychoanalytic abreaction, where the shaman supplies the language while the patient supplies the somatic state.',
  'Underplays rhythmic breathing, smoke, acoustic resonance, and tactile presence in Cuna ritual performance.',
  'established_scholarship'
),
-- Cassirer
(
  (select id from philosophers where slug = 'ernst-cassirer'),
  (select id from philosophical_concepts where slug = 'religious-symbol'),
  (select id from primary_texts where slug = 'philosophie-symbolischen-formen-2'), null,
  'PSF II (1925), Zweiter Abschnitt & PSF III (1929), Teil II, Kap. 5',
  'symbolische Prägnanz · mythische Ausdruckswahrnehmung',
  'In mythical-religious consciousness, image and thing are fused; perception itself is already saturated with expressive and symbolic pregnancy.',
  'Merleau-Ponty adopts symbolische Prägnanz while criticizing Cassirer for attributing form-giving synthesis to spirit (Geist) rather than the lived body.',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'ernst-cassirer'),
  (select id from philosophical_concepts where slug = 'perception'),
  (select id from primary_texts where slug = 'philosophie-symbolischen-formen-2'), null,
  'PSF II, Einleitung & PSF III, Teil I',
  'Ausdrucksfunktion (expressive function of perception)',
  'Identifies expressive perception (Ausdruckswahrnehmung) of friendly, threatening, or sacred physiognomies as genetically prior to neutral thing-perception.',
  'Converges closely with Merleau-Ponty''s account of affective and physiognomic perception.',
  'established_scholarship'
),
-- Bourdieu
(
  (select id from philosophers where slug = 'pierre-bourdieu'),
  (select id from philosophical_concepts where slug = 'habit'),
  (select id from primary_texts where slug = 'le-sens-pratique-1980'), null,
  'Le Sens pratique, Livre 1, Ch. 3-4',
  'habitus · hexis corporelle',
  'Defines habitus as structured, structuring dispositions inscribed in bodily posture, gait, and gesture that generate regulated practices without conscious rules.',
  'Translates phenomenological habit into sociological analysis of power and social reproduction.',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'pierre-bourdieu'),
  (select id from philosophical_concepts where slug = 'ritual'),
  (select id from primary_texts where slug = 'le-sens-pratique-1980'), null,
  'Le Sens pratique, Livre 1, Ch. 4 (La croyance et le corps)',
  'croyance par corps · gymnastique spirituelle',
  'Pascalian-phenomenological insight that liturgy instills practical belief directly in the body ("kneel, move your lips in prayer") prior to doctrinal assent.',
  'Risks treating the lived body primarily as a mnemotechnic surface of social domination rather than a site of perceptual openness.',
  'established_scholarship'
),
-- Csordas
(
  (select id from philosophers where slug = 'thomas-j-csordas'),
  (select id from philosophical_concepts where slug = 'embodiment'),
  null, (select id from secondary_literature where slug = 'csordas-1990-paradigm'),
  'Ethos 18:1 (1990), pp. 5-47',
  'pre-objective embodiment · somatic modes of attention',
  'Positions the body as the existential ground of culture rather than a biological substrate onto which cultural meanings are pasted.',
  'Operationalizes Merleau-Ponty directly for ethnographic study of religious ritual and symbolic healing.',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'thomas-j-csordas'),
  (select id from philosophical_concepts where slug = 'symbolic-efficacy'),
  null, (select id from secondary_literature where slug = 'csordas-1994-sacred-self'),
  'The Sacred Self (1994), Ch. 1-2',
  'transformative imagery · embodied rhetoric of healing',
  'Shows that ritual healing efficacy lies not in miraculous symptom removal alone, but in reorienting somatic modes of attention and self-world engagement.',
  'Directly corroborates our thesis with empirical cases from Catholic charismatic healing.',
  'established_scholarship'
),
-- Asad
(
  (select id from philosophers where slug = 'talal-asad'),
  (select id from philosophical_concepts where slug = 'religious-symbol'),
  null, (select id from secondary_literature where slug = 'asad-1993-genealogies'),
  'Genealogies of Religion (1993), Ch. 1',
  'authoritative discourse · disciplinary formation vs. semiotic symbol',
  'Argues against Geertz that symbols have no autonomous cognitive efficacy apart from authoritative social practices and disciplines that train subjects to respond.',
  'Challenges phenomenology to account for historical authority and institutional pedagogy alongside lived perception.',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'talal-asad'),
  (select id from philosophical_concepts where slug = 'ritual'),
  null, (select id from secondary_literature where slug = 'asad-1993-genealogies'),
  'Genealogies of Religion (1993), Ch. 2',
  'aptitudinal rite · monastic disciplina',
  'Recovers the Benedictine understanding of ritual (opus Dei) not as symbolic theater to be interpreted, but as practical training forming Christian virtues.',
  'Aligns with Mauss''s techniques du corps while historicizing modern symbolic anthropology.',
  'established_scholarship'
),
-- Waldenfels
(
  (select id from philosophers where slug = 'bernhard-waldenfels'),
  (select id from philosophical_concepts where slug = 'lived-body'),
  null, (select id from secondary_literature where slug = 'waldenfels-2000-leibliche-selbst'),
  'Das leibliche Selbst (2000), Vorlesung I-II',
  'leibliches Selbst · Leibsein und Körperhaben',
  'Analyzes the lived body as a responsive medium continuously traversed by alienness (Fremdheit) within one''s own flesh.',
  'Refines Husserl and Merleau-Ponty by foregrounding pathic vulnerability alongside active motor "I can."',
  'established_scholarship'
),
(
  (select id from philosophers where slug = 'bernhard-waldenfels'),
  (select id from philosophical_concepts where slug = 'affect'),
  null, (select id from secondary_literature where slug = 'waldenfels-2000-leibliche-selbst'),
  'Das leibliche Selbst (2000), Vorlesung III',
  'Widerfahrnis · Pathos · Antwortlichkeit (responsivity)',
  'Before the ego intends an object, the lived body is struck (getroffen) by pathic events to which every gesture is already a response.',
  'Crucial for religious experience: sacred symbols operate first as a pathic claim (Anspruch) rather than a product of subjective projection.',
  'established_scholarship'
)
on conflict (philosopher_id, concept_id) do nothing;

-- Arguments
insert into arguments (
  slug, title, philosopher_id, primary_text_id, secondary_lit_id, structural_locator,
  argument_type, premises, conclusion, known_objections,
  established_exegetical_core, project_interpretive_extension, epistemic_status
) values
(
  'merleau-ponty-motor-intentionality-irreducibility',
  'Irreducibility of Motor Intentionality to Representation or Reflex',
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from primary_texts where slug = 'phenomenologie-de-la-perception'), null,
  'PhP, Première partie, Ch. III',
  'critique_of_intellectualism',
  '[
    {"order": 1, "text": "Cerebellar/visual-agnosic patient Schneider can perform concrete habitual tasks (blowing his nose, cutting leather) fluently without first locating his limbs in objective coordinates."},
    {"order": 2, "text": "Conversely, Schneider cannot perform abstract pointing movements on command except by watching his limbs or executing preparatory whole-body deductions."},
    {"order": 3, "text": "If normal bodily action were either blind physiological reflex or intellectual representation of spatial coordinates, concrete and abstract movement would stand or fall together."}
  ]'::jsonb,
  'Normal human action is governed by pre-reflective motor intentionality (je peux) in which the lived body grasps practical significations directly.',
  '[
    {"source": "Intellectualist / Cognitivist Objection", "claim": "Concrete habits still rely on implicit mental representations compiled into sub-personal routines.", "reply": "Sub-personal computational representations still presuppose an already-meaningful task horizon structured by the body schema."}
  ]'::jsonb,
  'Standard exegetical reconstruction of Merleau-Ponty''s Gelb-Goldstein argument establishing a third term between physiological empiricism and neo-Kantian intellectualism.',
  'Applied to religious ritual: liturgical competence (making the sign of the cross, prostrating, handling sacred vessels) operates via concrete motor intentionality rather than conscious decoding of theological propositions.',
  'established_scholarship'
),
(
  'merleau-ponty-sacramental-expression',
  'Immanence of Meaning in Gesture and Sacramental Analogy',
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from primary_texts where slug = 'phenomenologie-de-la-perception'), null,
  'PhP, Première partie, Ch. VI & Deuxième partie, Ch. I',
  'phenomenological_description',
  '[
    {"order": 1, "text": "In genuine expression (an angry gesture, a musical phrase, parole parlante), the sense does not exist beforehand as a pure thought looking for an arbitrary external garment."},
    {"order": 2, "text": "The spectator understands the gesture by taking it up within their own motor schema rather than inferring an invisible mental state behind it."},
    {"order": 3, "text": "Merleau-Ponty explicitly compares sensible perception and expression to sacramental communion: sensible qualities offer a real presence that solicits bodily co-existence."}
  ]'::jsonb,
  'Expressive gestures and sensible symbols accomplish and incarnate their meaning rather than merely pointing away to a disembodied idea.',
  '[
    {"source": "Theological Transcendence Objection", "claim": "Equating sacramental presence with perceptual/gestural immanence risks collapsing divine transcendence into natural aesthetics.", "reply": "Merleau-Ponty''s later concept of écart (non-coincidence within la chair) preserves irreducible depth and invisibility within the sensible."}
  ]'::jsonb,
  'Merleau-Ponty explicitly invokes sacramental efficacy in PhP to overturn empiricist sign-association and intellectualist judgment.',
  'Reversing Merleau-Ponty''s analogy allows us to use his phenomenology of expression to explain how liturgical gestures actually generate religious presence.',
  'established_scholarship'
),
(
  'levi-strauss-structural-induction-cuna',
  'Structural Homology Account of Symbolic Efficacy in Cuna Healing',
  (select id from philosophers where slug = 'claude-levi-strauss'),
  (select id from primary_texts where slug = 'lefficacite-symbolique-1949'), null,
  'Revue de l''histoire des religions 135:1 (1949), pp. 18-27',
  'structural_anthropological',
  '[
    {"order": 1, "text": "In difficult childbirth, the Cuna woman suffers chaotic, inexpressible somatic pain that resists voluntary control."},
    {"order": 2, "text": "The shaman chants the Muu-Igala journey, mapping internal anatomical pathways onto mythic tutelary spirits and contested terrain."},
    {"order": 3, "text": "Because the unconscious symbolic function shares a formal structural homology with physiological processes, naming and ordering the conflict mythically induces real organic release."}
  ]'::jsonb,
  'Symbolic efficacy consists in the formal inductive property by which homologous structures across mythic, psychic, and organic levels reorganize physiological experience.',
  '[
    {"source": "Embodiment Phenomenology Critique (Merleau-Ponty / Csordas)", "claim": "Lévi-Strauss leaves a Cartesian gap between pure formal syntax and anatomical tissue, ignoring the lived body (Leib), breath rhythm, acoustic cadence, and intercorporeal presence.", "reply": "Structural homology operates effectively only when enacted through lived interoceptive and rhythmic bodily mediation."}
  ]'::jsonb,
  'Canonical structuralist explanation of ritual healing through formal isomorphism and the unconscious symbolic function.',
  'Demonstrates precisely why phenomenology of embodiment is needed: without corps propre / Leib as mediator, structuralism cannot explain how a mythic structure touches lived pain.',
  'established_scholarship'
),
(
  'asad-critique-of-representational-symbolism',
  'Genealogical Critique of Privatized Cognitive-Semiotic Symbol Theory',
  (select id from philosophers where slug = 'talal-asad'),
  null, (select id from secondary_literature where slug = 'asad-1993-genealogies'),
  'Genealogies of Religion (1993), Ch. 1-2',
  'genealogical_critique',
  '[
    {"order": 1, "text": "Modern symbolic anthropology (exemplified by Geertz 1966) defines religious symbols as external vehicles of conceptions that induce inner moods and motivations."},
    {"order": 2, "text": "Historical analysis of medieval Christian monasticism (Hugh of St. Victor, Benedictine Rule) shows that liturgy (rite) was practiced as bodily discipline forming moral aptitudes, not as coded theater awaiting hermeneutic translation."},
    {"order": 3, "text": "Separating outward bodily rite from inward belief reflects post-Reformation and secular-modern politics rather than a universal essence of religion."}
  ]'::jsonb,
  'The efficacy of religious symbols cannot be understood apart from historically authorized bodily disciplines and pedagogical practices that form capable religious subjects.',
  '[
    {"source": "Phenomenological Counter-Question", "claim": "If bodily discipline completely determines subjectivity through institutional power, how do spontaneous perceptual shifts and pathic surprises occur?", "reply": "Pairing Asad''s genealogy with Waldenfels''s responsive phenomenology balances institutional habit formation with lived perceptual openness."}
  ]'::jsonb,
  'Influential critique in religious studies shifting focus from symbolic decoding to embodied disciplinary practice.',
  'Protects our Merleau-Pontian thesis against individualist subjectivism by situating body-schema sedimentation within communal liturgical pedagogy.',
  'established_scholarship'
),
(
  'merleau-ponty-chiasmic-flesh-materiality',
  'Chiasmic Reversibility of Sensible Matter and Sacred Presence',
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from primary_texts where slug = 'le-visible-et-linvisible'), null,
  'VI, Ch. 4 (L''entrelacs - le chiasme)',
  'ontological_chiasm',
  '[
    {"order": 1, "text": "To touch or see any sensible thing requires that the perceiver itself be tangible and visible, belonging to the same flesh (chair) as the world."},
    {"order": 2, "text": "Every sensible quality harbors an \"invisible of this world\" (lining and depth, membrures) rather than pointing to a second, detached suprasensible realm."},
    {"order": 3, "text": "Reversibility is always imminent yet never collapses into flat identity because of an irreducible divergence (écart)."}
  ]'::jsonb,
  'Material ritual elements (bread, oil, icon, water) can disclose invisible existential and sacred depth within sensible experience itself without dualistic supernaturalism or flat materialism.',
  '[
    {"source": "Husserlian Methodological Caution", "claim": "Does late ontology of la chair abandon rigorous first-person phenomenological evidence for poetic metaphysics?", "reply": "Reversibility remains anchored in concrete experiential phenomena such as double touch, vocal resonance, and reciprocal gaze."}
  ]'::jsonb,
  'Core ontological argument of Merleau-Ponty''s final period overcoming consciousness-object dualism.',
  'Supplies the ontological ground for carnal hermeneutics of religious symbols in Stage 2 of our research framework.',
  'established_scholarship'
),
(
  'csordas-somatic-modes-symbolic-efficacy',
  'Somatic Modes of Attention as Mechanism of Ritual Efficacy',
  (select id from philosophers where slug = 'thomas-j-csordas'),
  null, (select id from secondary_literature where slug = 'csordas-1990-paradigm'),
  'Ethos 18:1 (1990), pp. 5-47 & The Sacred Self (1994), Ch. 2',
  'constructive_bridge',
  '[
    {"order": 1, "text": "Participants in ritual healing report involuntary bodily phenomena (warmth, trembling, postural release, vivid multisensory imagery) prior to reflective theological explanation."},
    {"order": 2, "text": "These phenomena arise within culturally cultivated somatic modes of attention: attending to and with one''s body in the intercorporeal presence of ritual practitioners."},
    {"order": 3, "text": "Symbolic imagery and liturgical gestures reorganize the pre-objective synthesis of self, distress, and community."}
  ]'::jsonb,
  'Symbolic efficacy is accomplished through culturally patterned, pre-objective somatic modes of attention that transform the sufferer''s embodied being-in-the-world.',
  '[
    {"source": "Skeptical Placebo Reduction", "claim": "Are somatic modes of attention merely expectancy effects under religious framing?", "reply": "Expectancy itself is not a disembodied proposition; phenomenology specifies the concrete motor, postural, and intercorporeal pathways through which expectation becomes lived transformation."}
  ]'::jsonb,
  'Foundational cultural-phenomenological synthesis uniting Merleau-Ponty and Bourdieu in the study of ritual healing.',
  'Serves as the empirical-ethnographic bridge linking Merleau-Ponty''s philosophical concepts to concrete religious rituals in our Symbolic Efficacy Map.',
  'established_scholarship'
)
on conflict (slug) do nothing;

insert into argument_concepts (argument_id, concept_id, role_in_argument) values
((select id from arguments where slug = 'merleau-ponty-motor-intentionality-irreducibility'), (select id from philosophical_concepts where slug = 'lived-body'), 'premise_term'),
((select id from arguments where slug = 'merleau-ponty-motor-intentionality-irreducibility'), (select id from philosophical_concepts where slug = 'motor-intentionality'), 'target_conclusion'),
((select id from arguments where slug = 'merleau-ponty-motor-intentionality-irreducibility'), (select id from philosophical_concepts where slug = 'habit'), 'mediating_operator'),
((select id from arguments where slug = 'merleau-ponty-sacramental-expression'), (select id from philosophical_concepts where slug = 'gesture'), 'mediating_operator'),
((select id from arguments where slug = 'merleau-ponty-sacramental-expression'), (select id from philosophical_concepts where slug = 'religious-symbol'), 'target_conclusion'),
((select id from arguments where slug = 'levi-strauss-structural-induction-cuna'), (select id from philosophical_concepts where slug = 'symbolic-efficacy'), 'target_conclusion'),
((select id from arguments where slug = 'levi-strauss-structural-induction-cuna'), (select id from philosophical_concepts where slug = 'ritual'), 'premise_term'),
((select id from arguments where slug = 'asad-critique-of-representational-symbolism'), (select id from philosophical_concepts where slug = 'ritual'), 'mediating_operator'),
((select id from arguments where slug = 'asad-critique-of-representational-symbolism'), (select id from philosophical_concepts where slug = 'habit'), 'target_conclusion'),
((select id from arguments where slug = 'merleau-ponty-chiasmic-flesh-materiality'), (select id from philosophical_concepts where slug = 'flesh'), 'mediating_operator'),
((select id from arguments where slug = 'merleau-ponty-chiasmic-flesh-materiality'), (select id from philosophical_concepts where slug = 'perception'), 'premise_term'),
((select id from arguments where slug = 'csordas-somatic-modes-symbolic-efficacy'), (select id from philosophical_concepts where slug = 'embodiment'), 'premise_term'),
((select id from arguments where slug = 'csordas-somatic-modes-symbolic-efficacy'), (select id from philosophical_concepts where slug = 'intersubjectivity'), 'mediating_operator'),
((select id from arguments where slug = 'csordas-somatic-modes-symbolic-efficacy'), (select id from philosophical_concepts where slug = 'symbolic-efficacy'), 'target_conclusion')
on conflict do nothing;

insert into argument_links (source_argument_id, target_argument_id, link_type, rationale, epistemic_status) values
(
  (select id from arguments where slug = 'merleau-ponty-motor-intentionality-irreducibility'),
  (select id from arguments where slug = 'levi-strauss-structural-induction-cuna'),
  'reframes_via_embodiment',
  'Supplies the lived motor-interoceptive body schema missing between Lévi-Strauss''s unconscious mythic syntax and organic physiology.',
  'working_interpretation'
),
(
  (select id from arguments where slug = 'csordas-somatic-modes-symbolic-efficacy'),
  (select id from arguments where slug = 'levi-strauss-structural-induction-cuna'),
  'reframes_via_embodiment',
  'Replaces structuralist disembodied homology with intercorporeal somatic modes of attention.',
  'established_scholarship'
),
(
  (select id from arguments where slug = 'asad-critique-of-representational-symbolism'),
  (select id from arguments where slug = 'merleau-ponty-sacramental-expression'),
  'supports',
  'Both reject dualistic models where outward rite merely illustrates a prior, private mental proposition.',
  'working_interpretation'
),
(
  (select id from arguments where slug = 'merleau-ponty-chiasmic-flesh-materiality'),
  (select id from arguments where slug = 'merleau-ponty-sacramental-expression'),
  'supports',
  'Grounds PhP''s gestural-sacramental analogy in the late ontology of reversible flesh (la chair).',
  'working_interpretation'
)
on conflict (source_argument_id, target_argument_id, link_type) do nothing;

-- Religious Symbols
insert into religious_symbols (
  slug, name, tradition, material_medium, sensory_modalities,
  representational_reading, embodied_pregnancy_analysis, grounding_ref_id, epistemic_status
) values
(
  'eucharistic-bread-and-cup',
  'Eucharistic Bread and Shared Cup',
  'Christian Liturgical Tradition (Catholic / Orthodox / Protestant)',
  'Fractured wheat bread / unleavened host and fermented grape wine in shared vessel',
  array['gustatory', 'tactile', 'visual', 'olfactory', 'kinesthetic'],
  'Treated in purely semiotic theories as a commemorative token representing historical sacrifice or doctrinal covenant.',
  'Operates through carnal incorporation (eating, drinking, approaching the altar rail): Merleau-Ponty explicitly notes in PhP that sacramental elements solicit bodily communion rather than detached contemplation.',
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'established_scholarship'
),
(
  'cuna-muu-igala-mythic-landscape',
  'Muu-Igala Shamanic Chant Figures & Smoked Cocoa Nibs',
  'Guna (Cuna) Indigenous Tradition (Panama)',
  'Rhythmic chanted narrative, carved wooden nuchu spirit figures, and aromatic burning cocoa-bean smoke',
  array['auditory', 'olfactory', 'interoceptive', 'visual'],
  'Read in classical structuralism primarily as an abstract algebraic code mapping mythic monsters onto uterine anatomy.',
  'Rhythmic vocal repetition, aromatic smoke inhalation, and vivid spatial-motor imagery pace respiration and give concrete figure-ground orientation to overwhelming visceral pain.',
  (select id from bibliographic_references where citation_key = 'levi-strauss-1949-efficacite'),
  'working_interpretation'
),
(
  'byzantine-venerated-icon',
  'Venerated Liturgical Icon (Eikon)',
  'Eastern Orthodox & Byzantine Christian Tradition',
  'Egg tempera and gold leaf on gessoed wooden panel with inverse perspective, illuminated by oil lamps',
  array['visual', 'tactile', 'kinesthetic', 'olfactory'],
  'Reduced in iconoclastic or purely didactic accounts to an illustrated book for the unlettered.',
  'Inverse perspective addresses the viewer as the focal point of an incoming gaze; kissing the panel (proskynesis) and crossing oneself enact reversible chiasmic touch and vision ("seeing with" the icon, cf. L''Œil et l''Esprit).',
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1964-oeil'),
  'working_interpretation'
),
(
  'liturgical-incense-and-chrism',
  'Liturgical Incense (Thymiama) & Sacred Chrism Oil',
  'Mediterranean, Jewish, Christian, and Eastern Liturgical Traditions',
  'Resinous frankincense/myrrh smoke and olive oil perfumed with balsam applied to skin',
  array['olfactory', 'tactile', 'thermoceptive', 'visual'],
  'Often dismissed as atmospheric ornament or metaphorical emblem of rising prayer.',
  'Breath inhales incense directly into the interior of the Leib, erasing sharp outer/inner boundaries, while warm oil leaves a lingering cutaneous trace that marks bodily skin as consecrated.',
  (select id from bibliographic_references where citation_key = 'kearney-treanor-2015-carnal'),
  'working_interpretation'
),
(
  'charismatic-anointing-hands',
  'Laying-on of Hands (Impositio Manuum)',
  'Early Christian & Contemporary Charismatic Healing Practice',
  'Direct palmar contact on head or shoulders accompanied by spoken or glossolalic prayer',
  array['tactile', 'thermoceptive', 'proprioceptive', 'auditory'],
  'Interpreted representationally as a juridical sign of delegation or verbal suggestion.',
  'Exemplifies Husserlian-Merleau-Pontian intercorporeality (Zwischenleiblichkeit): palmar warmth, gentle counter-pressure, and vocal vibration create a shared somatic field reorganizing bodily distress.',
  (select id from bibliographic_references where citation_key = 'csordas-1994-sacred-self'),
  'established_scholarship'
)
on conflict (slug) do nothing;

-- Bodily Practices
insert into bodily_practices (
  slug, name, term_fr_de, postural_motor_pattern, kinesthetic_engagement,
  habit_sedimentation_mechanism, primary_concept_id, grounding_ref_id, epistemic_status
) values
(
  'eucharistic-procession-reception',
  'Liturgical Procession, Genuflection, and Oral Reception',
  'génuflexion et manducation · Kniebeuge und Kommunionempfang',
  'Walking forward in communal file, dropping one knee to the floor, extending cupped hands or opening the mouth to ingest bread and wine.',
  'Vertical descent-and-ascent alters gravitational equilibrium and postural pride, coupling receptivity with oral incorporation.',
  'Repeated weekly across years, genuflection and reception sediment asymmetry and receptivity directly into the body schema (croyance par corps).',
  (select id from philosophical_concepts where slug = 'habit'),
  (select id from bibliographic_references where citation_key = 'bourdieu-1980-sens-pratique'),
  'established_scholarship'
),
(
  'rhythmic-chant-respiratory-entrainment',
  'Rhythmic Chanting and Respiratory Entrainment',
  'scansion respiratoire · rhythmische Atem- und Gesangspraxis',
  'Sustained, metrically regular vocalization synchronized with diaphragmatic exhalation between healer and sufferer or assembly.',
  'Couples auditory cadence directly to autonomic respiratory rhythm and muscular tension release.',
  'Cultivates a Maussian respiratory technique of the body capable of down-regulating panic and stabilizing interoceptive attention.',
  (select id from philosophical_concepts where slug = 'motor-intentionality'),
  (select id from bibliographic_references where citation_key = 'mauss-1935-techniques'),
  'established_scholarship'
),
(
  'proskynesis-icon-veneration',
  'Proskynesis (Deep Bow, Sign of the Cross, and Tactile Kiss)',
  'proskynèse et geste cruciforme · Proskynese und Kreuzzeichen',
  'Threefold thumb-and-finger gesture touching forehead, chest, and shoulders, deep waist bow (metanoia), and pressing lips/forehead to the wooden icon.',
  'Integrates bilateral upper-body spatial mapping with forward vestibular flexion and intimate facial touch.',
  'Inscribes cardinal bodily axes (above/below, left/right, heart/brow) with liturgical orientation so sacred space travels with the practitioner''s own schema.',
  (select id from philosophical_concepts where slug = 'gesture'),
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'working_interpretation'
),
(
  'incense-breathing-and-anointing',
  'Olfactory Inspiration and Cutaneous Signing',
  'inspiration olfactive et onction · Einatmen und Salbung',
  'Slow nasal inhalation within incense-filled sanctuary space paired with thumb tracing oil across forehead and palms.',
  'Heightens mucosal, respiratory, and cutaneous proprioception, marking the boundary of skin and breath.',
  'Anchors memory and sacred threshold transitions in involuntary olfactory-affective recall.',
  (select id from philosophical_concepts where slug = 'perception'),
  (select id from bibliographic_references where citation_key = 'kearney-treanor-2015-carnal'),
  'working_interpretation'
),
(
  'intercorporeal-laying-on-of-hands',
  'Intercorporeal Touch and Postural Yielding ("Resting in the Spirit")',
  'imposition des mains · Handauflegung und leibliches Nachgeben',
  'Standing or seated recipient relaxes postural tonus under the prayer team''s hands, sometimes yielding backward into supported rest.',
  'Suspends defensive muscular bracing and shifts attention to subtle visceral warmth, tingling, and shared equilibrium.',
  'Trains a culturally specific "somatic mode of attention" (Csordas) in which bodily sensations become intelligible communicative events.',
  (select id from philosophical_concepts where slug = 'intersubjectivity'),
  (select id from bibliographic_references where citation_key = 'csordas-1994-sacred-self'),
  'established_scholarship'
)
on conflict (slug) do nothing;

-- Rituals
insert into rituals (
  slug, name, tradition, spatial_temporal_frame, ritual_sequence_summary,
  transformative_efficacy_claim, grounding_ref_id, structural_locator, epistemic_status
) values
(
  'christian-eucharistic-liturgy',
  'Eucharistic Liturgy (Synaxis and Anaphora)',
  'Christian Liturgical Tradition',
  'Oriented sanctuary space structured around ambo (Word) and altar-table (Meal) on the recurring liturgical cycle.',
  'Gathering, scriptural proclamation, presentation of bread and wine, Eucharistic prayer and epiclesis, fraction, shared Peace, and bodily communion.',
  'Reconstitutes dispersed individuals into one intercorporeal assembly ("body") through shared gesture, voice, and gustatory incorporation.',
  (select id from bibliographic_references where citation_key = 'merleau-ponty-1945-php'),
  'PhP, Première partie, Ch. VI & Deuxième partie, Ch. I',
  'established_scholarship'
),
(
  'cuna-muu-igala-healing-rite',
  'Muu-Igala Shamanic Childbirth Healing Rite',
  'Guna (Cuna) Tradition',
  'Enclosed birth hammock space accompanied by burning cocoa nibs, carved nuchu figures, and multi-hour nocturnal chanting.',
  'Midwife summons shaman (nele); fumigation with cocoa smoke; rhythmic chanting narrating the nuchu spirits'' entry into Muu''s abode to free the woman''s purba (vital double) and open the birth passage.',
  'Transforms chaotic, terrifying visceral pain into an articulated spatial-motor trajectory, facilitating physiological relaxation and delivery.',
  (select id from bibliographic_references where citation_key = 'levi-strauss-1949-efficacite'),
  'RHR 135:1 (1949), pp. 5-27',
  'established_scholarship'
),
(
  'orthodox-icon-veneration-rite',
  'Threshold Icon Veneration upon Entering the Nave',
  'Eastern Orthodox Liturgical Practice',
  'Transition across the narthex threshold into the candle- and lamp-lit nave before the analogion stand.',
  'Crossing the threshold, lighting a beeswax taper, executing two metanoiai with the sign of the cross, kissing the icon''s feet or hand, and making a third bow.',
  'Marks an immediate perceptual-postural break from mundane street tempo into responsive liturgical presence (Hierophanie / sacred space).',
  (select id from bibliographic_references where citation_key = 'eliade-1957-heilige'),
  'Das Heilige und das Profane (1957), Kap. I',
  'established_scholarship'
),
(
  'vespers-incensation-and-chrismation',
  'Solemn Vespers Incensation and Post-Baptismal Chrismation',
  'Ancient & Contemporary Liturgical Rites',
  'Twilight transition (lucernarium) and initiation threshold marked by swinging thurible and anointing.',
  'Deacon/priest censes altar, icons, and assembly (who bow in response as smoke envelops them); in initiation, warm perfumed chrism seals forehead, eyes, nostrils, lips, chest, hands, and feet.',
  'Consecrates the sensory orifices of perception itself, transforming how the initiate perceives and inhabits the material world.',
  (select id from bibliographic_references where citation_key = 'asad-1993-genealogies'),
  'Genealogies of Religion (1993), Ch. 2 & Kearney/Treanor (2015)',
  'working_interpretation'
),
(
  'charismatic-healing-prayer-service',
  'Charismatic Laying-on of Hands Healing Service',
  'Catholic Charismatic Renewal (Ethnography: Csordas)',
  'Communal prayer hall after collective praise singing, organized around dyadic or small-group prayer teams.',
  'Supplicant names distress; ministers place hands on shoulders/head, praying quietly in speech and glossolalia while attending to shared somatic cues and postural release.',
  'Reframes chronic emotional or bodily suffering by embedding the isolated individual within responsive intercorporeal touch and imaginal narrative.',
  (select id from bibliographic_references where citation_key = 'csordas-1990-embodiment'),
  'Ethos 18:1 (1990), pp. 5-47',
  'established_scholarship'
)
on conflict (slug) do nothing;

-- Perceptual Experiences
insert into perceptual_experiences (
  slug, name, primary_modalities, figure_ground_shift, affective_atmosphere,
  intersubjective_synchrony, phenomenological_description, epistemic_status
) values
(
  'gustatory-incorporation-communion',
  'Gustatory-Tactile Incorporation at the Shared Altar',
  array['gustatory', 'tactile', 'kinesthetic'],
  'The host/wine shifts from a distant visual focal object on the altar to an intimate tangible substance dissolving into one''s own flesh.',
  'Quiet solemnity, bodily vulnerability, and gathered belonging.',
  'Synchronized procession pace, shared cup, and unison spoken "Amen."',
  'Dissolves the spectator-spectacle distance: what is perceived visually from afar is tactilely received and metabolically united with the lived body.',
  'working_interpretation'
),
(
  'interoceptive-remapping-in-pain',
  'Interoceptive Pain Re-mapping into Navigable Mythic Space',
  array['interoceptive', 'auditory', 'olfactory'],
  'Diffuse, unlocalized visceral agony (which collapses the world onto the hurting organ) is re-articulated as a structured journey with named thresholds and allies.',
  'Transition from claustrophobic panic toward rhythmic containment and expectant resolve.',
  'Acoustic coupling between the shaman''s steady chant cadence, the midwife''s presence, and the laboring woman''s breathing.',
  'Demonstrates how vocal rhythm and spatialized metaphor restore an intentional arc that acute pain had shattered.',
  'established_scholarship'
),
(
  'reversible-gaze-and-touch-icon',
  'Reversible Gaze and Tactile Proximity Before the Icon',
  array['visual', 'tactile', 'vestibular'],
  'Instead of vanishing lines converging behind the panel as an illusory window, inverse perspective converges upon the beholder''s own bodily stance.',
  'Reverent stillness, pathic address (Anspruch), and contemplative concentration.',
  'Shared choreography of bowing and candle-lighting alongside preceding and succeeding venerators.',
  'Enacts Merleau-Ponty''s chiasm: in kissing the wood and meeting the painted gaze, seeing and being-seen intertwine across a reverent écart.',
  'working_interpretation'
),
(
  'atmospheric-olfactory-envelopment',
  'Atmospheric Olfactory-Acoustic Sanctuary Envelopment',
  array['olfactory', 'auditory', 'thermoceptive', 'visual'],
  'Shafts of light become visible in rising incense smoke while resonant stone acoustics lengthen vocal decay, turning "empty air" into a dense enveloping medium.',
  'Liminal awe and suspension of hurried utilitarian temporality (Stimmung).',
  'Simultaneous bowing of the congregation as the thurible swings toward them and collective inhalation of the same scented air.',
  'Reveals space not as isotropic Euclidean container, but as an affective, breathable medium uniting participants.',
  'working_interpretation'
),
(
  'intercorporeal-warmth-postural-release',
  'Somatic Warmth and Postural Release Under Shared Touch',
  array['tactile', 'thermoceptive', 'proprioceptive', 'interoceptive'],
  'Chronic tension or emotional heaviness shifts from background numbness into foreground somatic sensation (warmth, lightness, tears) held safely by others.',
  'Consolation, surrender of hyper-vigilant self-control, and felt accompaniment.',
  'Micro-adjustments of balance, breathing, and hand pressure between supplicant and prayer ministers.',
  'Illustrates Husserl''s Doppelempfindung expanded into intercorporeality: being touched awakens dormant self-sensing and affective reorganization.',
  'established_scholarship'
)
on conflict (slug) do nothing;

-- Research Questions (LMU Munich Thesis Program)
insert into research_questions (
  code, title, question_text, lmu_thesis_chapter, status,
  established_scholarship_baseline, student_working_hypothesis,
  target_philosopher_id, focal_concept_id
) values
(
  'RQ-01',
  'Beyond Structuralist Homology: How Does Symbolic Efficacy Touch the Lived Body?',
  'How can Merleau-Ponty''s distinction between corps propre (Leib) and corps-objet (Körper) resolve the explanatory gap in Lévi-Strauss''s 1949 account of symbolic efficacy?',
  'Chapter 1: Problemstellung & Critique of Structuralist/Cognitivist Dualisms',
  'synthesized',
  'Lévi-Strauss (1949, pp. 5-27) explains ritual healing via formal homology between mythic structure and organic physiology; Csordas (1990) notes this leaves pre-objective bodily experience under-theorized.',
  'Symbolic efficacy requires no mysterious leap from disembodied mental code to anatomical tissue once we recognize that ritual symbols address the lived body schema (schéma corporel), where breath, posture, affect, and meaning are already undivided.',
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from philosophical_concepts where slug = 'symbolic-efficacy')
),
(
  'RQ-02',
  'Motor Intentionality, Habit, and Liturgical Competence',
  'In what precise sense do repeated religious gestures (kneeling, crossing oneself, prostration, chanting) dilate the body schema rather than merely expressing pre-existing doctrinal beliefs?',
  'Chapter 2: Intentionalité Motrice, Habitude, and Techniques of the Ritual Body',
  'investigating',
  'Merleau-Ponty (PhP Part I, Ch. 3 & 6) establishes motor intentionality and immanent gestural meaning; Mauss (1935), Bourdieu (1980), and Asad (1993) show ritual as bodily apprenticeship.',
  'Liturgical symbols function analogously to the organist''s instrument in PhP: through habitual sedimentation, material symbols rearrange the intentional arc so sacred orientation becomes an immediate motor "I can."',
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from philosophical_concepts where slug = 'motor-intentionality')
),
(
  'RQ-03',
  'Symbolic Pregnancy and the Reversibility of Flesh (La Chair)',
  'How does Merleau-Ponty''s late ontology of la chair and chiasmic reversibility transform Ernst Cassirer''s concept of symbolische Prägnanz for material religious symbols?',
  'Chapter 3: From Symbolic Pregnancy to Carnal Reversibility',
  'drafting',
  'Cassirer (1925/1929) coins symbolische Prägnanz; Merleau-Ponty (PhP; VI Ch. 4) critiques neo-Kantian intellectualism and develops reversible flesh with irreducible écart.',
  'La chair grounds symbolic pregnancy ontologically without collapsing transcendence into flat immanence: écart (non-coincidence) explains why a religious symbol makes the invisible palpably felt precisely as inexhaustible.',
  (select id from philosophers where slug = 'maurice-merleau-ponty'),
  (select id from philosophical_concepts where slug = 'flesh')
),
(
  'RQ-04',
  'Intercorporeality (Zwischenleiblichkeit) and Affective Atmosphere in Communal Rite',
  'Why do religious symbols frequently lose efficacy in isolated private inspection yet regain transformative force within rhythmic intercorporeal assemblies?',
  'Chapter 4: Zwischenleiblichkeit, Pathic Affect, and Collective Ritual Synchrony',
  'investigating',
  'Husserl (Ideen II), Merleau-Ponty (Signes), Waldenfels (2000), and Csordas (1994) establish intercorporeal pairing, pathic affect (Widerfahrnis), and somatic modes of attention.',
  'Intercorporeal synchrony (shared chant cadence, mutual bowing, palmar touch) creates a shared perceptual-affective field that lowers individual defensive hyper-reflection and amplifies perceptual pregnancy.',
  (select id from philosophers where slug = 'bernhard-waldenfels'),
  (select id from philosophical_concepts where slug = 'intersubjectivity')
),
(
  'RQ-05',
  'Disciplined Power vs. Perceptual Openness in Ritual Efficacy',
  'How can a phenomenology of symbolic efficacy incorporate Talal Asad''s genealogical critique of institutional discipline without reducing lived religious experience to mechanical conditioning?',
  'Chapter 5: Critical Synthesis & Methodological Boundaries',
  'open',
  'Asad (1993) and Bourdieu (1980) highlight authoritative discipline and habitus; Merleau-Ponty distinguishes creative parole parlante from ossified parole parlée.',
  'Ritual efficacy oscillates between sedimented discipline (which supplies essential motor grammar) and living perceptual renewal; when coercion eclipses responsive openness, symbolic pregnancy hardens into dead routine.',
  (select id from philosophers where slug = 'talal-asad'),
  (select id from philosophical_concepts where slug = 'ritual')
)
on conflict (code) do nothing;

-- Symbolic Efficacy Pathways (Part 4 Research Map)
insert into symbolic_efficacy_pathways (
  slug, title, religious_symbol_id, ritual_id, bodily_practice_id,
  perceptual_experience_id, mediating_concept_id, supporting_argument_id, research_question_id,
  efficacy_synthesis, structuralist_or_cognitivist_contrast, epistemic_status
) values
(
  'eucharistic-incorporation-pathway',
  'Eucharistic Communion: From External Sign to Carnal Incorporation',
  (select id from religious_symbols where slug = 'eucharistic-bread-and-cup'),
  (select id from rituals where slug = 'christian-eucharistic-liturgy'),
  (select id from bodily_practices where slug = 'eucharistic-procession-reception'),
  (select id from perceptual_experiences where slug = 'gustatory-incorporation-communion'),
  (select id from philosophical_concepts where slug = 'gesture'),
  (select id from arguments where slug = 'merleau-ponty-sacramental-expression'),
  (select id from research_questions where code = 'RQ-02'),
  'Walking together, kneeling, and ingesting bread and wine overcome spectator detachment; meaning is enacted directly through postural humility and metabolic incorporation into communal life.',
  'Cognitivist/Zwinglian-style semiotic theories reduce the elements to mnemonic pointers toward an absent historical proposition, missing oral-motor and intercorporeal transformation.',
  'working_interpretation'
),
(
  'cuna-chant-interoceptive-pathway',
  'Cuna Muu-Igala Healing: Rhythmic & Spatial Re-patterning of Pain',
  (select id from religious_symbols where slug = 'cuna-muu-igala-mythic-landscape'),
  (select id from rituals where slug = 'cuna-muu-igala-healing-rite'),
  (select id from bodily_practices where slug = 'rhythmic-chant-respiratory-entrainment'),
  (select id from perceptual_experiences where slug = 'interoceptive-remapping-in-pain'),
  (select id from philosophical_concepts where slug = 'symbolic-efficacy'),
  (select id from arguments where slug = 'levi-strauss-structural-induction-cuna'),
  (select id from research_questions where code = 'RQ-01'),
  'Chanted mythic topography, cocoa smoke, and steady vocal cadence entrain the laboring woman''s breath and reorganize chaotic visceral pain into a navigable intentional arc.',
  'Lévi-Strauss''s 1949 formalist reading credits unconscious algebraic isomorphism alone, overlooking acoustic rhythm, respiratory pacing, and lived interoception.',
  'working_interpretation'
),
(
  'icon-chiasmic-gaze-pathway',
  'Byzantine Icon Veneration: Chiasmic Gaze and Tactile Reversibility',
  (select id from religious_symbols where slug = 'byzantine-venerated-icon'),
  (select id from rituals where slug = 'orthodox-icon-veneration-rite'),
  (select id from bodily_practices where slug = 'proskynesis-icon-veneration'),
  (select id from perceptual_experiences where slug = 'reversible-gaze-and-touch-icon'),
  (select id from philosophical_concepts where slug = 'flesh'),
  (select id from arguments where slug = 'merleau-ponty-chiasmic-flesh-materiality'),
  (select id from research_questions where code = 'RQ-03'),
  'Inverse perspective, proskynesis bowing, and kissing the painted panel shift the practitioner from inspecting an art object to standing addressed within reversible flesh (la chair).',
  'Didactic art-historical models treat the icon as a flat visual text encoding theological concepts for intellectual decoding.',
  'working_interpretation'
),
(
  'incense-chrism-atmospheric-pathway',
  'Incense & Chrismation: Atmospheric Envelopment and Consecrated Skin',
  (select id from religious_symbols where slug = 'liturgical-incense-and-chrism'),
  (select id from rituals where slug = 'vespers-incensation-and-chrismation'),
  (select id from bodily_practices where slug = 'incense-breathing-and-anointing'),
  (select id from perceptual_experiences where slug = 'atmospheric-olfactory-envelopment'),
  (select id from philosophical_concepts where slug = 'affect'),
  (select id from arguments where slug = 'asad-critique-of-representational-symbolism'),
  (select id from research_questions where code = 'RQ-05'),
  'Inhaled resinous smoke and warm perfumed oil directly alter affective tonality (Stimmung) and seal sensory thresholds through historically transmitted liturgical discipline.',
  'Representational semiology treats incense and oil as arbitrary emblems ("smoke equals rising prayer") detachable from olfactory-cutaneous physiology.',
  'working_interpretation'
),
(
  'charismatic-touch-somatic-attention-pathway',
  'Charismatic Laying-on of Hands: Intercorporeal Somatic Attention',
  (select id from religious_symbols where slug = 'charismatic-anointing-hands'),
  (select id from rituals where slug = 'charismatic-healing-prayer-service'),
  (select id from bodily_practices where slug = 'intercorporeal-laying-on-of-hands'),
  (select id from perceptual_experiences where slug = 'intercorporeal-warmth-postural-release'),
  (select id from philosophical_concepts where slug = 'intersubjectivity'),
  (select id from arguments where slug = 'csordas-somatic-modes-symbolic-efficacy'),
  (select id from research_questions where code = 'RQ-04'),
  'Shared palmar contact, vocal resonance, and postural yielding cultivate somatic modes of attention that reorganize embodied selfhood and alleviate isolation.',
  'Purely verbal-placebo accounts ignore double touch (Doppelempfindung), postural tonus release, and intercorporeal synchrony.',
  'established_scholarship'
)
on conflict (slug) do nothing;

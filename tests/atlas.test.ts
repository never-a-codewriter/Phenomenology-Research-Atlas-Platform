import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { PGlite } from "@electric-sql/pglite";
import { executeSpecializedAgent, AGENT_DEFINITIONS } from "@/lib/agents";
import { createIsolatedTestPglite } from "@/lib/db/client";
import {
  createBibliographicEntry,
  getAtlasSnapshot,
  recordAgentAnalysisRun,
  searchLiterature,
  updateResearchQuestionHypothesis,
} from "@/lib/db/repository";
import {
  exportAtlasDossierMarkdown,
  exportPathwaysToCSV,
  exportReferencesToCSV,
  exportToBibTeX,
  exportToCSLJson,
} from "@/lib/exporters";
import {
  computeConceptGraphLayout,
  findShortestConceptPath,
} from "@/lib/graph/layout";
import { auditCitationsAndPages } from "@/lib/guardrails/citationGuard";
import type { AtlasSnapshot } from "@/types/atlas";

describe("Phenomenology Research Atlas Integration Suite", () => {
  let db: PGlite;
  let snapshot: AtlasSnapshot;

  beforeAll(async () => {
    db = await createIsolatedTestPglite();
    snapshot = await getAtlasSnapshot(db);
  });

  afterAll(async () => {
    if (db) {
      await db.close();
    }
  });

  it("populates all 11 core research entities and 7-stage symbolic efficacy pathways", () => {
    expect(snapshot.references.length).toBeGreaterThanOrEqual(17);
    expect(snapshot.philosophers.length).toBeGreaterThanOrEqual(9);
    expect(snapshot.primaryTexts.length).toBeGreaterThanOrEqual(9);
    expect(snapshot.secondaryLiterature.length).toBeGreaterThanOrEqual(7);
    expect(snapshot.concepts.length).toBe(12);
    expect(snapshot.conceptRelations.length).toBeGreaterThanOrEqual(18);
    expect(snapshot.positions.length).toBeGreaterThanOrEqual(20);
    expect(snapshot.argumentsList.length).toBeGreaterThanOrEqual(6);
    expect(snapshot.symbols.length).toBeGreaterThanOrEqual(5);
    expect(snapshot.practices.length).toBeGreaterThanOrEqual(5);
    expect(snapshot.rituals.length).toBeGreaterThanOrEqual(5);
    expect(snapshot.experiences.length).toBeGreaterThanOrEqual(5);
    expect(snapshot.researchQuestions.length).toBe(5);
    expect(snapshot.pathways.length).toBe(5);
  });

  it("preserves exact English, French, and German terminology across all 12 core concepts", () => {
    const numbers = snapshot.concepts.map((c) => c.taxonomy_number);
    expect(numbers).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);

    const livedBody = snapshot.concepts.find((c) => c.slug === "lived-body");
    expect(livedBody).toBeDefined();
    expect(livedBody!.term_fr).toContain("corps propre");
    expect(livedBody!.term_de).toContain("Leib");

    const efficacy = snapshot.concepts.find((c) => c.slug === "symbolic-efficacy");
    expect(efficacy).toBeDefined();
    expect(efficacy!.term_fr).toContain("efficacité symbolique");
    expect(efficacy!.term_de).toContain("symbolische Wirksamkeit");

    for (const concept of snapshot.concepts) {
      expect(concept.established_definition.length).toBeGreaterThan(30);
      expect(concept.project_interpretation.length).toBeGreaterThan(30);
      expect(concept.established_definition).not.toBe(concept.project_interpretation);
    }
  });

  it("enforces PostgreSQL anti-fabricated-pagination constraints at both repo and SQL levels", async () => {
    await expect(
      createBibliographicEntry(
        {
          citation_key: "invalid-guessed-pages-2024",
          entry_type: "book",
          title: "Unverified Monograph",
          authors: ["Test Author"],
          publication_year: 2024,
          page_verification_status: "section_only",
          pages_verified: "112-145",
          language: "en",
          verification_provenance: "Unit test check",
        },
        db
      )
    ).rejects.toThrow();

    await expect(
      db.query(
        `insert into bibliographic_references (
           citation_key, entry_type, title, authors, publication_year,
           pages_verified, page_verification_status, language, verification_provenance
         ) values (
           'sql-bypass-attempt', 'book', 'Bypass Test', '["Author"]'::jsonb, 2020,
           '99-105', 'section_only', 'en', 'Direct SQL test'
         );`
      )
    ).rejects.toThrow();
  });

  it("supports trilingual full-text search, reference creation, and hypothesis updates", async () => {
    const frenchHits = await searchLiterature(
      { query: "efficacité", language: "fr" },
      db
    );
    expect(
      frenchHits.some((r) => r.citation_key === "levi-strauss-1949-efficacite")
    ).toBe(true);

    const germanHits = await searchLiterature({ language: "de" }, db);
    expect(germanHits.some((r) => r.citation_key === "husserl-1952-ideen2")).toBe(
      true
    );

    const created = await createBibliographicEntry(
      {
        citation_key: "barbaras-2004-being-phenomenon",
        entry_type: "book",
        title: "The Being of the Phenomenon: Merleau-Ponty's Ontology",
        original_title: "De l'être du phénomène",
        authors: ["Renaud Barbaras"],
        publication_year: 2004,
        publisher: "Indiana University Press",
        page_verification_status: "section_only",
        structural_locator: "Part II, Ch. 8",
        language: "en",
        verification_provenance: "Indiana UP catalog metadata",
      },
      db
    );
    expect(created.pages_verified).toBeNull();
    expect(created.structural_locator).toBe("Part II, Ch. 8");

    const updatedRq = await updateResearchQuestionHypothesis(
      "RQ-01",
      "Symbolic efficacy operates through the pre-objective body schema and rhythmic breath entrainment rather than disembodied structural isomorphism.",
      "synthesized",
      db
    );
    expect(updatedRq.status).toBe("synthesized");
    expect(updatedRq.student_working_hypothesis).toContain("rhythmic breath");
  });

  it("flags fabricated citation keys and unverified page claims in Citation Guardrail", () => {
    const audit = auditCitationsAndPages(
      "Merleau-Ponty [merleau-ponty-1945-php, p. 312] and [invented-author-2099-fake] discuss embodiment — alongside Lévi-Strauss [levi-strauss-1949-efficacite].",
      ["merleau-ponty-1945-php", "invented-author-2099-fake", "levi-strauss-1949-efficacite"],
      snapshot.references
    );

    expect(audit.verifiedKeys).toContain("merleau-ponty-1945-php");
    expect(audit.verifiedKeys).toContain("levi-strauss-1949-efficacite");
    expect(audit.rejectedKeys).toContain("invented-author-2099-fake");
    expect(audit.fabricatedPageWarnings.length).toBeGreaterThan(0);
    expect(audit.sanitizedText).not.toContain("\u2014");
    expect(audit.isClean).toBe(false);
  });

  it("executes all 5 specialized AI agents with citation traceability and epistemic separation", async () => {
    expect(AGENT_DEFINITIONS.length).toBe(5);

    for (const def of AGENT_DEFINITIONS) {
      const res = await executeSpecializedAgent(
        {
          agentId: def.id,
          prompt:
            def.samplePrompts[0] ||
            "Analyze how motor intentionality and habit mediate symbolic efficacy in Merleau-Ponty and Lévi-Strauss.",
          focalConceptSlug: "symbolic-efficacy",
          draftText:
            def.id === "writing-review"
              ? "In Phenomenology of Perception [merleau-ponty-1945-php], Merleau-Ponty contrasts corps propre with Körper, whereas [fake-ref-2088] invents a claim."
              : undefined,
        },
        snapshot
      );

      expect(res.agentId).toBe(def.id);
      expect(res.establishedFindings.length).toBeGreaterThan(30);
      expect(res.interpretiveAnalysis.length).toBeGreaterThan(30);
      expect(res.establishedFindings).not.toContain("\u2014");
      expect(res.interpretiveAnalysis).not.toContain("\u2014");

      if (def.id === "writing-review") {
        expect(res.rejectedUnverifiedKeys).toContain("fake-ref-2088");
      } else {
        expect(res.verifiedCitations.length).toBeGreaterThan(0);
      }

      const persisted = await recordAgentAnalysisRun(
        {
          agentId: res.agentId,
          queryPrompt: res.queryPrompt,
          executionMode: res.executionMode,
          verifiedCitationKeys: res.verifiedCitations.map((c) => c.citationKey),
          rejectedUnverifiedKeys: res.rejectedUnverifiedKeys,
          establishedFindings: res.establishedFindings,
          interpretiveAnalysis: res.interpretiveAnalysis,
          structuredPayload: res.structuredPayload,
        },
        db
      );
      expect(persisted.id).toBeGreaterThan(0);
    }
  });

  it("computes deterministic concept graph layouts and shortest conceptual mediation paths", () => {
    const net = computeConceptGraphLayout(
      snapshot.concepts,
      snapshot.conceptRelations,
      "network",
      960,
      580
    );
    expect(net.nodes.length).toBe(12);
    expect(net.edges.length).toBe(snapshot.conceptRelations.length);
    for (const node of net.nodes) {
      expect(node.x).toBeGreaterThanOrEqual(60);
      expect(node.x).toBeLessThanOrEqual(900);
      expect(node.y).toBeGreaterThanOrEqual(40);
      expect(node.y).toBeLessThanOrEqual(540);
    }

    const tax = computeConceptGraphLayout(
      snapshot.concepts,
      snapshot.conceptRelations,
      "taxonomy",
      960,
      580
    );
    expect(tax.nodes.length).toBe(12);

    const path = findShortestConceptPath(
      "lived-body",
      "symbolic-efficacy",
      snapshot.concepts,
      snapshot.conceptRelations
    );
    expect(path.nodeSlugs[0]).toBe("lived-body");
    expect(path.nodeSlugs[path.nodeSlugs.length - 1]).toBe("symbolic-efficacy");
    expect(path.nodeSlugs.length).toBeGreaterThanOrEqual(2);
  });

  it("exports BibTeX, CSL-JSON, UTF-8 CSV, and Markdown without fabricating page fields", () => {
    const bib = exportToBibTeX(snapshot.references);
    expect(bib).toContain("@article{levi-strauss-1949-efficacite");
    expect(bib).toContain("pages = {5--27}");
    const phpBlock = bib.split("@book{merleau-ponty-1945-php")[1]?.split("\n}\n")[0] ?? "";
    expect(phpBlock).not.toMatch(/\bpages\s*=/);

    const csl = JSON.parse(exportToCSLJson(snapshot.references)) as Array<
      Record<string, unknown>
    >;
    const leviCsl = csl.find((i) => i.id === "levi-strauss-1949-efficacite");
    const phpCsl = csl.find((i) => i.id === "merleau-ponty-1945-php");
    expect(leviCsl?.page).toBe("5-27");
    expect(phpCsl?.page).toBeUndefined();

    const csvRefs = exportReferencesToCSV(snapshot.references);
    expect(csvRefs.startsWith("\uFEFF")).toBe(true);
    expect(csvRefs).toContain("Phénoménologie de la perception");
    expect(csvRefs).toContain("Vom Wesen des Religiösen");

    const csvPathways = exportPathwaysToCSV(snapshot.pathways);
    expect(csvPathways.startsWith("\uFEFF")).toBe(true);
    expect(csvPathways).toContain("Eucharistic Communion");

    const md = exportAtlasDossierMarkdown(snapshot);
    expect(md).toContain("corps propre");
    expect(md).toContain("Zwischenleiblichkeit");
    expect(md).not.toContain("\u2014");
  });
});

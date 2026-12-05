import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { GET as getAtlas } from "@/app/api/atlas/route";
import { GET as getAgents, POST as postAgent } from "@/app/api/agents/route";
import { GET as getExport } from "@/app/api/export/route";
import { GET as getLiterature, POST as postLiterature } from "@/app/api/literature/route";
import { PATCH as patchQuestion } from "@/app/api/research-questions/route";

describe("Next.js Route Handlers End-to-End", () => {
  it("serves full relational snapshot via GET /api/atlas", async () => {
    const res = await getAtlas();
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.concepts).toHaveLength(12);
    expect(body.pathways).toHaveLength(5);
  });

  it("filters literature and rejects fabricated pagination via /api/literature", async () => {
    const searchReq = new NextRequest(
      "http://localhost:3000/api/literature?q=Merleau-Ponty&lang=fr"
    );
    const searchRes = await getLiterature(searchReq);
    expect(searchRes.status).toBe(200);
    const searchData = await searchRes.json();
    expect(searchData.count).toBeGreaterThanOrEqual(4);

    const badPostReq = new NextRequest("http://localhost:3000/api/literature", {
      method: "POST",
      body: JSON.stringify({
        citation_key: "bad-page-entry-2025",
        entry_type: "book",
        title: "Unverified Book",
        authors: ["Test Researcher"],
        publication_year: 2025,
        page_verification_status: "section_only",
        pages_verified: "50-60",
        language: "de",
        verification_provenance: "Test suite",
      }),
    });
    const badRes = await postLiterature(badPostReq);
    expect(badRes.status).toBe(400);
  });

  it("updates research question hypothesis via PATCH /api/research-questions", async () => {
    const req = new NextRequest("http://localhost:3000/api/research-questions", {
      method: "PATCH",
      body: JSON.stringify({
        code: "RQ-02",
        student_working_hypothesis:
          "Repeated liturgical gestures dilate the body schema so sacred orientation operates as pre-reflective motor intentionality.",
        status: "drafting",
      }),
    });
    const res = await patchQuestion(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.question.status).toBe("drafting");
  });

  it("runs specialized agents and persists audit logs via /api/agents", async () => {
    const listRes = await getAgents();
    expect(listRes.status).toBe(200);
    const listBody = await listRes.json();
    expect(listBody.agents).toHaveLength(5);

    const runReq = new NextRequest("http://localhost:3000/api/agents", {
      method: "POST",
      body: JSON.stringify({
        agentId: "philosophical-criticism",
        prompt:
          "Evaluate Lévi-Strauss's structuralist account of symbolic efficacy against Merleau-Ponty's corps propre.",
        focalConceptSlug: "symbolic-efficacy",
      }),
    });
    const runRes = await postAgent(runReq);
    expect(runRes.status).toBe(200);
    const runData = await runRes.json();
    expect(runData.runId).toBeGreaterThan(0);
    expect(runData.verifiedCitations.length).toBeGreaterThan(0);
  });

  it("streams BibTeX, CSL-JSON, CSV, and Markdown downloads via /api/export", async () => {
    for (const fmt of ["bibtex", "csl-json", "csv", "markdown"]) {
      const req = new NextRequest(
        `http://localhost:3000/api/export?format=${fmt}&scope=references`
      );
      const res = await getExport(req);
      expect(res.status).toBe(200);
      const text = await res.text();
      expect(text.length).toBeGreaterThan(100);
    }
  });
});

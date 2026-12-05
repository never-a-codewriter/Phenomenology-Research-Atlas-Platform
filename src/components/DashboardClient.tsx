"use client";

import Link from "next/link";
import { useState } from "react";
import { EpistemicBadge } from "@/components/EpistemicBadge";
import type { AtlasSnapshot, ResearchQuestion } from "@/types/atlas";

export function DashboardClient({ initialSnapshot }: { initialSnapshot: AtlasSnapshot }) {
  const [questions, setQuestions] = useState<ResearchQuestion[]>(
    initialSnapshot.researchQuestions
  );
  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [draftHypothesis, setDraftHypothesis] = useState("");
  const [draftStatus, setDraftStatus] = useState<ResearchQuestion["status"]>("investigating");
  const [saveState, setSaveState] = useState<{
    kind: "idle" | "saving" | "saved" | "error";
    message?: string;
  }>({ kind: "idle" });

  const verifiedPageCount = initialSnapshot.references.filter(
    (r) => r.page_verification_status === "verified_edition"
  ).length;
  const structuralLocatorCount = initialSnapshot.references.filter(
    (r) => r.page_verification_status === "section_only"
  ).length;

  function beginEditing(q: ResearchQuestion) {
    setEditingCode(q.code);
    setDraftHypothesis(q.student_working_hypothesis);
    setDraftStatus(q.status);
    setSaveState({ kind: "idle" });
  }

  async function saveQuestion(e: React.FormEvent, code: string) {
    e.preventDefault();
    setSaveState({ kind: "saving" });
    try {
      const res = await fetch("/api/research-questions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          student_working_hypothesis: draftHypothesis,
          status: draftStatus,
        }),
      });
      const data = (await res.json()) as { question?: ResearchQuestion; error?: string };
      if (!res.ok || !data.question) {
        throw new Error(data.error || "Failed to update research question.");
      }
      setQuestions((prev) =>
        prev.map((item) =>
          item.code === code
            ? {
                ...item,
                student_working_hypothesis: data.question!.student_working_hypothesis,
                status: data.question!.status,
              }
            : item
        )
      );
      setEditingCode(null);
      setSaveState({
        kind: "saved",
        message: `Saved updated working hypothesis for ${code} to PostgreSQL.`,
      });
    } catch (err) {
      setSaveState({
        kind: "error",
        message: err instanceof Error ? err.message : "Could not persist changes.",
      });
    }
  }

  return (
    <div className="space-y-10">
      {/* Editorial Title Folio */}
      <header
        className="pb-6 border-b space-y-3"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span
            className="font-citation text-xs font-semibold"
            style={{ color: "var(--accent-rubric)" }}
          >
            § 01 · LMU München · Master Research Workbench
          </span>
          <span
            className="font-citation text-xs px-2.5 py-1 rounded-[3px] border"
            style={{
              backgroundColor: "var(--bg-surface)",
              borderColor: "var(--border-strong)",
              color: "var(--ink-secondary)",
            }}
          >
            Engine:{" "}
            {initialSnapshot.backendMode === "supabase_cloud"
              ? "Supabase Cloud PostgreSQL"
              : "Local Embedded PostgreSQL (PGlite)"}
          </span>
        </div>

        <h1
          className="font-editorial font-semibold tracking-tight m-0"
          style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", lineHeight: 1.2 }}
        >
          The Efficacy of Religious Symbols from the Perspective of Phenomenology of
          Embodiment
        </h1>

        <p
          className="max-w-4xl text-base m-0"
          style={{ color: "var(--ink-secondary)" }}
        >
          Centered on Maurice Merleau-Ponty (
          <em lang="fr">corps propre, intentionalité motrice, habitude, chair</em>) in
          dialogue with Edmund Husserl (<em lang="de">Leib / Körper</em>), Ernst Cassirer
          (<em lang="de">symbolische Prägnanz</em>), Claude Lévi-Strauss (
          <em lang="fr">efficacité symbolique</em>), Bernhard Waldenfels, Talal Asad, and
          Thomas J. Csordas.
        </p>
      </header>

      {saveState.kind === "saved" && (
        <div
          role="status"
          className="folio-panel px-4 py-3 text-sm border"
          style={{ borderColor: "var(--border-strong)" }}
        >
          ✓ {saveState.message}
        </div>
      )}

      {saveState.kind === "error" && (
        <div
          role="alert"
          className="folio-panel px-4 py-3 text-sm border-2"
          style={{ borderColor: "var(--accent-rubric)" }}
        >
          Error saving hypothesis: {saveState.message}
        </div>
      )}

      {/* Asymmetric Split Layout (RHYTHM 2): Thesis Inquiry Program (2/3) + Relational Provenance Ledger (1/3) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        <section
          aria-labelledby="rq-heading"
          className="xl:col-span-8 space-y-5"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="rq-heading" className="font-editorial text-2xl m-0">
              Thesis Research Questions &amp; Epistemic Ledger
            </h2>
            <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
              Click any question to refine your working hypothesis in PostgreSQL
            </span>
          </div>

          <div className="space-y-4">
            {questions.map((rq) => {
              const isEditing = editingCode === rq.code;
              return (
                <article
                  key={rq.code}
                  className="folio-elevated p-5 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="font-citation text-xs font-bold px-2 py-0.5 rounded-[3px]"
                          style={{
                            backgroundColor: "var(--accent-rubric-soft)",
                            color: "var(--accent-rubric)",
                          }}
                        >
                          {rq.code}
                        </span>
                        <span
                          className="font-citation text-xs px-2 py-0.5 rounded-[3px] border"
                          style={{
                            borderColor: "var(--border-strong)",
                            color: "var(--ink-secondary)",
                          }}
                        >
                          Status: {rq.status}
                        </span>
                        {rq.focal_concept_name && (
                          <span
                            className="text-xs"
                            style={{ color: "var(--ink-muted)" }}
                          >
                            Focal concept: <strong>{rq.focal_concept_name}</strong>
                          </span>
                        )}
                      </div>
                      <h3 className="font-editorial text-lg font-semibold m-0 pt-1">
                        {rq.title}
                      </h3>
                      <p
                        className="text-xs m-0"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        {rq.lmu_thesis_chapter}
                      </p>
                    </div>

                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => beginEditing(rq)}
                        className="btn-outline text-xs"
                      >
                        Edit Hypothesis
                      </button>
                    )}
                  </div>

                  <p className="text-sm m-0 font-medium">{rq.question_text}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                    <div className="folio-panel p-3.5 space-y-2">
                      <EpistemicBadge status="established_scholarship" />
                      <p
                        className="text-xs leading-relaxed m-0"
                        style={{ color: "var(--ink-secondary)" }}
                      >
                        {rq.established_scholarship_baseline}
                      </p>
                    </div>

                    <div className="folio-panel p-3.5 space-y-2">
                      <EpistemicBadge status="working_interpretation" />
                      {isEditing ? (
                        <form
                          onSubmit={(e) => saveQuestion(e, rq.code)}
                          className="space-y-3 pt-1"
                        >
                          <label className="block text-xs font-semibold">
                            Chapter Status
                            <select
                              value={draftStatus}
                              onChange={(e) =>
                                setDraftStatus(
                                  e.target.value as ResearchQuestion["status"]
                                )
                              }
                              className="control-input w-full mt-1"
                            >
                              <option value="open">open</option>
                              <option value="investigating">investigating</option>
                              <option value="drafting">drafting</option>
                              <option value="synthesized">synthesized</option>
                            </select>
                          </label>
                          <label className="block text-xs font-semibold">
                            Working Phenomenological Hypothesis
                            <textarea
                              rows={4}
                              value={draftHypothesis}
                              onChange={(e) => setDraftHypothesis(e.target.value)}
                              className="control-input w-full mt-1 text-xs leading-relaxed"
                              required
                            />
                          </label>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="submit"
                              disabled={saveState.kind === "saving"}
                              className="btn-rubric text-xs"
                            >
                              {saveState.kind === "saving"
                                ? "Saving..."
                                : "Save to Database"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingCode(null)}
                              className="btn-outline text-xs"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      ) : (
                        <p
                          className="text-xs leading-relaxed m-0"
                          style={{ color: "var(--ink-secondary)" }}
                        >
                          {rq.student_working_hypothesis}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Right Column: Live Corpus Provenance & Direct Workspaces */}
        <aside className="xl:col-span-4 space-y-6">
          <section
            aria-labelledby="corpus-ledger-heading"
            className="folio-panel p-5 space-y-4"
          >
            <h2 id="corpus-ledger-heading" className="font-editorial text-xl m-0">
              Verified Corpus &amp; Relational Ledger
            </h2>
            <p className="text-xs m-0" style={{ color: "var(--ink-secondary)" }}>
              Live counts queried from PostgreSQL tables with source-traceability
              constraints enforced:
            </p>

            <dl className="divide-y text-sm m-0" style={{ borderColor: "var(--border-subtle)" }}>
              <div className="py-2 flex justify-between gap-2">
                <dt style={{ color: "var(--ink-secondary)" }}>
                  Bibliographic References
                </dt>
                <dd className="font-citation font-semibold m-0">
                  {initialSnapshot.references.length} ({verifiedPageCount} exact pp. /{" "}
                  {structuralLocatorCount} section-keyed)
                </dd>
              </div>
              <div className="py-2 flex justify-between gap-2">
                <dt style={{ color: "var(--ink-secondary)" }}>
                  Philosophers &amp; Theorists
                </dt>
                <dd className="font-citation font-semibold m-0">
                  {initialSnapshot.philosophers.length}
                </dd>
              </div>
              <div className="py-2 flex justify-between gap-2">
                <dt style={{ color: "var(--ink-secondary)" }}>
                  Primary Works / Secondary Studies
                </dt>
                <dd className="font-citation font-semibold m-0">
                  {initialSnapshot.primaryTexts.length} /{" "}
                  {initialSnapshot.secondaryLiterature.length}
                </dd>
              </div>
              <div className="py-2 flex justify-between gap-2">
                <dt style={{ color: "var(--ink-secondary)" }}>
                  Trilingual Taxonomy Concepts (EN·FR·DE)
                </dt>
                <dd className="font-citation font-semibold m-0">
                  {initialSnapshot.concepts.length} nodes ·{" "}
                  {initialSnapshot.conceptRelations.length} edges
                </dd>
              </div>
              <div className="py-2 flex justify-between gap-2">
                <dt style={{ color: "var(--ink-secondary)" }}>
                  Reconstructed Philosophical Arguments
                </dt>
                <dd className="font-citation font-semibold m-0">
                  {initialSnapshot.argumentsList.length}
                </dd>
              </div>
              <div className="py-2 flex justify-between gap-2">
                <dt style={{ color: "var(--ink-secondary)" }}>
                  Symbols · Practices · Rituals · Experiences
                </dt>
                <dd className="font-citation font-semibold m-0">
                  {initialSnapshot.symbols.length} · {initialSnapshot.practices.length} ·{" "}
                  {initialSnapshot.rituals.length} · {initialSnapshot.experiences.length}
                </dd>
              </div>
              <div className="py-2 flex justify-between gap-2">
                <dt style={{ color: "var(--ink-secondary)" }}>
                  7-Stage Symbolic Efficacy Pathways
                </dt>
                <dd className="font-citation font-semibold m-0">
                  {initialSnapshot.pathways.length}
                </dd>
              </div>
            </dl>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2.5 pt-2">
              <Link
                href="/efficacy-map"
                className="btn-rubric text-center no-underline block"
              >
                Inspect Symbolic Efficacy Pathways
              </Link>
              <Link
                href="/concepts"
                className="btn-outline text-center no-underline block"
              >
                Open Trilingual Concept Graph
              </Link>
              <Link
                href="/compare"
                className="btn-outline text-center no-underline block"
              >
                Compare Philosophers Side by Side
              </Link>
              <Link
                href="/agents"
                className="btn-outline text-center no-underline block"
              >
                Launch Citation-Guarded AI Agents
              </Link>
            </div>
          </section>

          {/* Recent Audited Agent Runs */}
          <section
            aria-labelledby="recent-runs-heading"
            className="folio-panel p-5 space-y-3"
          >
            <h2 id="recent-runs-heading" className="font-editorial text-lg m-0">
              Recent Audited AI Agent Analyses
            </h2>
            {initialSnapshot.recentAgentRuns.length === 0 ? (
              <div className="space-y-2.5 text-xs" style={{ color: "var(--ink-secondary)" }}>
                <p className="m-0">
                  No AI agent analyses have been executed in this database yet.
                </p>
                <Link href="/agents" className="btn-outline inline-block no-underline">
                  Run First Citation-Verified Analysis
                </Link>
              </div>
            ) : (
              <ul className="space-y-2.5 list-none p-0 m-0">
                {initialSnapshot.recentAgentRuns.slice(0, 4).map((run) => (
                  <li
                    key={run.runId}
                    className="folio-elevated p-3 text-xs space-y-1"
                  >
                    <div className="flex justify-between gap-2">
                      <span
                        className="font-citation font-semibold"
                        style={{ color: "var(--accent-rubric)" }}
                      >
                        {run.agentId}
                      </span>
                      <span style={{ color: "var(--ink-muted)" }}>
                        {run.verifiedCitations.length} verified refs
                      </span>
                    </div>
                    <p className="m-0 line-clamp-2">{run.queryPrompt}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { EpistemicBadge, PageVerificationBadge } from "@/components/EpistemicBadge";
import type { AgentDefinition } from "@/lib/agents";
import type { AgentAnalysisResponse, AgentId, AtlasSnapshot } from "@/types/atlas";

export function AgentStudioWorkspace({
  initialSnapshot,
  agentDefinitions,
}: {
  initialSnapshot: AtlasSnapshot;
  agentDefinitions: AgentDefinition[];
}) {
  const [selectedAgentId, setSelectedAgentId] = useState<AgentId>(
    agentDefinitions[0]?.id ?? "literature-research"
  );
  const [prompt, setPrompt] = useState<string>(
    agentDefinitions[0]?.samplePrompts[0] ?? ""
  );
  const [focalConceptSlug, setFocalConceptSlug] = useState<string>("symbolic-efficacy");
  const [runState, setRunState] = useState<"idle" | "running" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [activeResult, setActiveResult] = useState<AgentAnalysisResponse | null>(
    initialSnapshot.recentAgentRuns[0] ?? null
  );
  const [history, setHistory] = useState<AgentAnalysisResponse[]>(
    initialSnapshot.recentAgentRuns
  );

  const activeDef =
    agentDefinitions.find((d) => d.id === selectedAgentId) ?? agentDefinitions[0]!;

  function selectAgent(id: AgentId) {
    setSelectedAgentId(id);
    const def = agentDefinitions.find((d) => d.id === id);
    if (def?.samplePrompts[0]) {
      setPrompt(def.samplePrompts[0]);
    }
    setErrorMessage(null);
  }

  async function runAgent(e: React.FormEvent) {
    e.preventDefault();
    setRunState("running");
    setErrorMessage(null);
    try {
      const res = await fetch("/api/agents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          agentId: selectedAgentId,
          prompt,
          focalConceptSlug: focalConceptSlug || undefined,
          draftText: selectedAgentId === "writing-review" ? prompt : undefined,
        }),
      });
      const payload = (await res.json()) as AgentAnalysisResponse & { error?: string };
      if (!res.ok || payload.error) {
        throw new Error(payload.error || "Agent analysis failed.");
      }
      setActiveResult(payload);
      setHistory((prev) => [payload, ...prev]);
      setRunState("idle");
    } catch (err) {
      setRunState("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Could not execute research agent."
      );
    }
  }

  return (
    <div className="space-y-8">
      <header
        className="pb-5 border-b space-y-2"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <span
          className="font-citation text-xs font-semibold"
          style={{ color: "var(--accent-rubric)" }}
        >
          § 06 · Part 3 Specialized AI Research Agents (Citation-Audited)
        </span>
        <h1 className="font-editorial text-3xl font-semibold m-0">
          Specialized Phenomenological AI Agent Studio
        </h1>
        <p
          className="text-sm max-w-3xl m-0"
          style={{ color: "var(--ink-secondary)" }}
        >
          Five distinct scholarly agents bound by an application-level Citation &amp;
          Pagination Guardrail: unknown reference keys and unverified page numbers are
          automatically flagged and never passed off as established scholarship.
        </p>
      </header>

      {/* 5 Agent Selector Tabs */}
      <div
        role="tablist"
        aria-label="Select specialized research agent"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5"
      >
        {agentDefinitions.map((agent) => {
          const active = agent.id === selectedAgentId;
          return (
            <button
              key={agent.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectAgent(agent.id)}
              className={
                active
                  ? "btn-rubric text-left flex flex-col justify-between gap-1 p-3.5"
                  : "btn-outline text-left flex flex-col justify-between gap-1 p-3.5"
              }
            >
              <span className="font-citation text-xs opacity-90">{agent.code}</span>
              <span className="font-editorial font-semibold text-sm leading-snug">
                {agent.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Agent Responsibility + Input Form */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <section className="xl:col-span-5 folio-panel p-5 space-y-4">
          <div className="border-b pb-3 space-y-1" style={{ borderColor: "var(--border-subtle)" }}>
            <div
              className="font-citation text-xs font-semibold"
              style={{ color: "var(--accent-rubric)" }}
            >
              {activeDef.code} · {activeDef.germanSubtitle}
            </div>
            <h2 className="font-editorial text-xl font-semibold m-0">
              {activeDef.title}
            </h2>
            <p className="text-xs m-0" style={{ color: "var(--ink-secondary)" }}>
              {activeDef.responsibility}
            </p>
            <p
              className="text-xs pt-1 m-0 font-medium"
              style={{ color: "var(--ink-muted)" }}
            >
              Guardrail: {activeDef.epistemicProtocol}
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold block">
              Load Example Research Query / Draft:
            </span>
            <div className="flex flex-col gap-1.5">
              {activeDef.samplePrompts.map((sample, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setPrompt(sample)}
                  className="btn-outline text-left text-xs py-2"
                >
                  Sample {idx + 1}:{" "}
                  {sample.length > 88 ? `${sample.slice(0, 86)}...` : sample}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={runAgent} className="space-y-3">
            <label className="block text-xs font-semibold">
              Focal Concept Anchor
              <select
                value={focalConceptSlug}
                onChange={(e) => setFocalConceptSlug(e.target.value)}
                className="control-input w-full mt-1"
              >
                {initialSnapshot.concepts.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.taxonomy_number}. {c.name_en} ({c.term_fr.split("·")[0]?.trim()})
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs font-semibold">
              {selectedAgentId === "writing-review"
                ? "Seminar / Thesis Paragraph for Review (EN, DE, or FR)"
                : "Research Inquiry or Philosophical Claim"}
              <textarea
                rows={6}
                required
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter your phenomenological research question, thesis claim, or seminar draft..."
                className="control-input w-full mt-1 text-xs leading-relaxed"
              />
            </label>

            <button
              type="submit"
              disabled={runState === "running"}
              className="btn-rubric w-full"
            >
              {runState === "running"
                ? "Running Citation-Audited Analysis..."
                : `Execute ${activeDef.title}`}
            </button>
          </form>
        </section>

        {/* Agent Output Dossier */}
        <section
          aria-live="polite"
          className="xl:col-span-7 space-y-5"
        >
          {runState === "running" && (
            <div role="status" className="folio-panel p-6 space-y-2">
              <p
                className="font-citation text-xs font-semibold m-0"
                style={{ color: "var(--accent-rubric)" }}
              >
                Executing {activeDef.title}
              </p>
              <p className="text-sm m-0">
                Cross-referencing PostgreSQL corpus, trilingual concept edges, and
                running the Citation &amp; Pagination Guardrail...
              </p>
            </div>
          )}

          {runState === "error" && (
            <div
              role="alert"
              className="folio-panel p-6 border-2 space-y-3"
              style={{ borderColor: "var(--accent-rubric)" }}
            >
              <p className="font-semibold text-sm m-0">
                Agent execution failed: {errorMessage}
              </p>
              <button
                type="button"
                onClick={(e) => runAgent(e as unknown as React.FormEvent)}
                className="btn-outline"
              >
                Retry Agent Analysis
              </button>
            </div>
          )}

          {!activeResult && runState === "idle" && (
            <div className="folio-panel p-8 space-y-2">
              <h2 className="font-editorial text-xl m-0">
                Ready for Citation-Verified Philosophical Inquiry
              </h2>
              <p className="text-sm m-0" style={{ color: "var(--ink-secondary)" }}>
                Choose one of the five specialized agents on the left and click Execute
                to generate an audited report persisted in `agent_analysis_runs`.
              </p>
            </div>
          )}

          {activeResult && runState !== "running" && (
            <article className="folio-elevated p-5 sm:p-6 space-y-5">
              <div
                className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div>
                  <span
                    className="font-citation text-xs font-semibold"
                    style={{ color: "var(--accent-rubric)" }}
                  >
                    Run #{activeResult.runId ?? "live"} · Mode:{" "}
                    {activeResult.executionMode}
                  </span>
                  <h2 className="font-editorial text-xl font-semibold m-0">
                    {activeResult.agentTitle}
                  </h2>
                </div>
                <span
                  className="font-citation text-xs px-2.5 py-1 rounded-[3px] border"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--bg-surface)",
                  }}
                >
                  {activeResult.verifiedCitations.length} Verified Citations ·{" "}
                  {activeResult.rejectedUnverifiedKeys.length} Flagged Keys
                </span>
              </div>

              {/* Layer 1: Established Scholarship */}
              <div className="folio-panel p-4 space-y-2">
                <EpistemicBadge status="established_scholarship" />
                <div className="text-xs leading-relaxed whitespace-pre-line">
                  {activeResult.establishedFindings}
                </div>
              </div>

              {/* Layer 2: Phenomenological Interpretation */}
              <div className="folio-panel p-4 space-y-2">
                <EpistemicBadge status="working_interpretation" />
                <div className="text-xs leading-relaxed whitespace-pre-line">
                  {activeResult.interpretiveAnalysis}
                </div>
              </div>

              {/* Layer 3: Guardrail Citation Audit */}
              <div className="space-y-2.5">
                <h3 className="font-editorial text-base font-semibold m-0">
                  Source Traceability &amp; Citation Guardrail Audit
                </h3>

                {activeResult.rejectedUnverifiedKeys.length > 0 && (
                  <div
                    role="alert"
                    className="folio-panel p-3 text-xs border-2"
                    style={{ borderColor: "var(--accent-rubric)" }}
                  >
                    <strong>Blocked / Unverified Citation Keys Detected: </strong>
                    {activeResult.rejectedUnverifiedKeys.join(", ")} (Not present in
                    verified corpus; verify physical edition or DOI before citing.)
                  </div>
                )}

                {activeResult.verifiedCitations.length === 0 ? (
                  <p className="text-xs m-0" style={{ color: "var(--ink-muted)" }}>
                    No corpus citation keys referenced in this output.
                  </p>
                ) : (
                  <ul className="space-y-2 list-none p-0 m-0 text-xs">
                    {activeResult.verifiedCitations.map((cit) => (
                      <li
                        key={cit.citationKey}
                        className="folio-panel p-3 flex flex-wrap items-center justify-between gap-2"
                      >
                        <div>
                          <span
                            className="font-citation font-semibold"
                            style={{ color: "var(--accent-rubric)" }}
                          >
                            [{cit.citationKey}]
                          </span>{" "}
                          <strong>{cit.title}</strong> ({cit.year}) · {cit.locator}
                        </div>
                        <PageVerificationBadge
                          status={cit.pageVerificationStatus}
                          pages={
                            cit.pageVerificationStatus === "verified_edition"
                              ? cit.locator.replace(/^pp\.\s*/, "")
                              : null
                          }
                        />
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Layer 4: Structured Agent Payload Summary */}
              <details className="folio-panel p-3.5 text-xs">
                <summary className="font-semibold cursor-pointer">
                  Inspect Structured Analytical Payload (JSON)
                </summary>
                <pre className="mt-3 p-3 overflow-x-auto text-[11px] folio-elevated">
                  {JSON.stringify(activeResult.structuredPayload, null, 2)}
                </pre>
              </details>
            </article>
          )}

          {history.length > 1 && (
            <div className="folio-panel p-4 space-y-2">
              <h3 className="font-editorial text-sm font-semibold m-0">
                Session &amp; Database Audit History ({history.length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {history.slice(0, 6).map((item, idx) => (
                  <button
                    key={`${item.runId ?? idx}-${idx}`}
                    type="button"
                    onClick={() => setActiveResult(item)}
                    className="btn-outline text-xs py-1.5"
                  >
                    #{item.runId ?? idx + 1} · {item.agentId}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

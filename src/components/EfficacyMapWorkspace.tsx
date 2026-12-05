"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { EpistemicBadge } from "@/components/EpistemicBadge";
import type { AtlasSnapshot } from "@/types/atlas";

const SENSORY_FILTERS = [
  "all",
  "tactile",
  "kinesthetic",
  "auditory",
  "olfactory",
  "visual",
  "gustatory",
  "interoceptive",
];

export function EfficacyMapWorkspace({
  initialSnapshot,
}: {
  initialSnapshot: AtlasSnapshot;
}) {
  const [modalityFilter, setModalityFilter] = useState<string>("all");
  const [rqFilter, setRqFilter] = useState<string>("all");

  const filteredPathways = useMemo(() => {
    return initialSnapshot.pathways.filter((pw) => {
      if (
        modalityFilter !== "all" &&
        !pw.symbol_modalities.includes(modalityFilter)
      ) {
        return false;
      }
      if (rqFilter !== "all" && pw.rq_code !== rqFilter) {
        return false;
      }
      return true;
    });
  }, [initialSnapshot.pathways, modalityFilter, rqFilter]);

  return (
    <div className="space-y-8">
      <header
        className="pb-5 border-b flex flex-wrap items-end justify-between gap-4"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <div className="space-y-2">
          <span
            className="font-citation text-xs font-semibold"
            style={{ color: "var(--accent-rubric)" }}
          >
            § 05 · Core Research Map: Material Symbol to Embodied Transformation
          </span>
          <h1 className="font-editorial text-3xl font-semibold m-0">
            Symbolic Efficacy Research Map
          </h1>
          <p
            className="text-sm max-w-3xl m-0"
            style={{ color: "var(--ink-secondary)" }}
          >
            Traces each religious symbol across six relational stages: Material Symbol
            -&gt; Ritual Context -&gt; Bodily Practice -&gt; Perceptual &amp; Affective
            Shift -&gt; Phenomenological Concept Mediator -&gt; Philosophical Argument
            &amp; Thesis Question.
          </p>
        </div>

        <a
          href="/api/export?format=csv&scope=pathways"
          className="btn-outline inline-flex items-center no-underline"
        >
          Export Pathways CSV (.csv)
        </a>
      </header>

      {/* Filter Controls */}
      <section className="folio-panel p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
        <label className="block text-xs font-semibold">
          Sensory Modality Channel
          <select
            value={modalityFilter}
            onChange={(e) => setModalityFilter(e.target.value)}
            className="control-input w-full mt-1"
          >
            {SENSORY_FILTERS.map((m) => (
              <option key={m} value={m}>
                {m === "all" ? "All Sensory Modalities" : m}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs font-semibold">
          LMU Research Question
          <select
            value={rqFilter}
            onChange={(e) => setRqFilter(e.target.value)}
            className="control-input w-full mt-1"
          >
            <option value="all">All Research Questions (RQ-01 to RQ-05)</option>
            {initialSnapshot.researchQuestions.map((rq) => (
              <option key={rq.code} value={rq.code}>
                {rq.code}: {rq.title}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={() => {
            setModalityFilter("all");
            setRqFilter("all");
          }}
          className="btn-outline"
        >
          Reset Map Filters
        </button>
      </section>

      {filteredPathways.length === 0 ? (
        <div className="folio-panel p-8 space-y-3">
          <h2 className="font-editorial text-xl m-0">
            No efficacy pathways match the selected modality and question combination.
          </h2>
          <p className="text-sm m-0" style={{ color: "var(--ink-secondary)" }}>
            Reset the filters above to view all 5 relational efficacy chains.
          </p>
          <button
            type="button"
            onClick={() => {
              setModalityFilter("all");
              setRqFilter("all");
            }}
            className="btn-rubric"
          >
            Show All Pathways
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredPathways.map((pw, idx) => (
            <article key={pw.slug} className="folio-elevated p-5 sm:p-6 space-y-5">
              <div
                className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                <div className="space-y-1">
                  <span
                    className="font-citation text-xs font-semibold"
                    style={{ color: "var(--accent-rubric)" }}
                  >
                    Pathway 0{idx + 1} · Linked to {pw.rq_code}
                  </span>
                  <h2 className="font-editorial text-xl font-semibold m-0">
                    {pw.title}
                  </h2>
                </div>
                <EpistemicBadge status={pw.epistemic_status} />
              </div>

              {/* 6-Stage Responsive Pathway Grid (1 col mobile -> 2 col tablet -> 3 col laptop -> 6 col wide) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-3 text-xs">
                <div className="folio-panel p-3.5 space-y-1.5">
                  <div
                    className="font-citation font-bold"
                    style={{ color: "var(--accent-rubric)" }}
                  >
                    1. Religious Symbol
                  </div>
                  <div className="font-semibold text-sm font-editorial">
                    {pw.symbol_name}
                  </div>
                  <p className="m-0" style={{ color: "var(--ink-secondary)" }}>
                    {pw.symbol_medium}
                  </p>
                  <div className="font-citation text-[11px]" style={{ color: "var(--ink-muted)" }}>
                    Modalities: {pw.symbol_modalities.join(", ")}
                  </div>
                </div>

                <div className="folio-panel p-3.5 space-y-1.5">
                  <div
                    className="font-citation font-bold"
                    style={{ color: "var(--accent-rubric)" }}
                  >
                    2. Ritual Frame
                  </div>
                  <div className="font-semibold text-sm font-editorial">
                    {pw.ritual_name}
                  </div>
                  <p className="m-0" style={{ color: "var(--ink-secondary)" }}>
                    {pw.ritual_tradition}
                  </p>
                  <div className="font-citation text-[11px]" style={{ color: "var(--ink-muted)" }}>
                    Source: {pw.ritual_locator}
                  </div>
                </div>

                <div className="folio-panel p-3.5 space-y-1.5">
                  <div
                    className="font-citation font-bold"
                    style={{ color: "var(--accent-rubric)" }}
                  >
                    3. Bodily Practice
                  </div>
                  <div className="font-semibold text-sm font-editorial">
                    {pw.practice_name}
                  </div>
                  <div className="italic" style={{ color: "var(--ink-muted)" }}>
                    {pw.practice_term_fr_de}
                  </div>
                  <p className="m-0" style={{ color: "var(--ink-secondary)" }}>
                    {pw.practice_motor_pattern}
                  </p>
                </div>

                <div className="folio-panel p-3.5 space-y-1.5">
                  <div
                    className="font-citation font-bold"
                    style={{ color: "var(--accent-rubric)" }}
                  >
                    4. Perceptual Shift
                  </div>
                  <div className="font-semibold text-sm font-editorial">
                    {pw.experience_name}
                  </div>
                  <p className="m-0" style={{ color: "var(--ink-secondary)" }}>
                    {pw.experience_figure_ground}
                  </p>
                  <div style={{ color: "var(--ink-muted)" }}>
                    Affect: {pw.experience_affect}
                  </div>
                </div>

                <div className="folio-panel p-3.5 space-y-1.5">
                  <div
                    className="font-citation font-bold"
                    style={{ color: "var(--accent-rubric)" }}
                  >
                    5. Concept Mediator
                  </div>
                  <div className="font-semibold text-sm font-editorial">
                    {pw.concept_name_en}
                  </div>
                  <div className="italic" style={{ color: "var(--ink-secondary)" }}>
                    FR: {pw.concept_term_fr}
                  </div>
                  <div className="italic" style={{ color: "var(--ink-secondary)" }}>
                    DE: {pw.concept_term_de}
                  </div>
                </div>

                <div className="folio-panel p-3.5 space-y-1.5">
                  <div
                    className="font-citation font-bold"
                    style={{ color: "var(--accent-rubric)" }}
                  >
                    6. Argument &amp; Thesis
                  </div>
                  <div className="font-semibold text-sm font-editorial">
                    {pw.argument_title}
                  </div>
                  <p className="m-0" style={{ color: "var(--ink-muted)" }}>
                    Addresses <strong>{pw.rq_code}</strong>: {pw.rq_title}
                  </p>
                  <Link
                    href="/concepts"
                    className="inline-block pt-1 font-semibold underline"
                    style={{ color: "var(--accent-rubric)" }}
                  >
                    Inspect in Concept Graph
                  </Link>
                </div>
              </div>

              {/* Comparative Theoretical Resolution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="folio-panel p-3.5 space-y-1">
                  <strong>Phenomenology of Embodiment Account:</strong>
                  <p className="m-0 leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    {pw.efficacy_synthesis}
                  </p>
                </div>
                <div className="folio-panel p-3.5 space-y-1">
                  <strong>Contrast with Disembodied Semiotic / Structuralist Readings:</strong>
                  <p className="m-0 leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                    {pw.structuralist_or_cognitivist_contrast}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

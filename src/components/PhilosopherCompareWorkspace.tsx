"use client";

import { useMemo, useState } from "react";
import { EpistemicBadge } from "@/components/EpistemicBadge";
import type { AtlasSnapshot } from "@/types/atlas";

const COMPARISON_PRESETS = [
  {
    label: "Symbolic Efficacy Debate (Merleau-Ponty · Lévi-Strauss · Csordas)",
    slugs: ["maurice-merleau-ponty", "claude-levi-strauss", "thomas-j-csordas"],
  },
  {
    label: "Leib & Responsivity (Husserl · Merleau-Ponty · Waldenfels)",
    slugs: ["edmund-husserl", "maurice-merleau-ponty", "bernhard-waldenfels"],
  },
  {
    label: "Symbol, Habit & Discipline (Merleau-Ponty · Cassirer · Asad)",
    slugs: ["maurice-merleau-ponty", "ernst-cassirer", "talal-asad"],
  },
];

export function PhilosopherCompareWorkspace({
  initialSnapshot,
}: {
  initialSnapshot: AtlasSnapshot;
}) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    "maurice-merleau-ponty",
    "claude-levi-strauss",
    "edmund-husserl",
  ]);
  const [onlySharedConcepts, setOnlySharedConcepts] = useState(false);

  const selectedPhilosophers = useMemo(
    () =>
      selectedSlugs
        .map((slug) => initialSnapshot.philosophers.find((p) => p.slug === slug))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [initialSnapshot.philosophers, selectedSlugs]
  );

  function updateSlot(index: number, newSlug: string) {
    setSelectedSlugs((prev) => {
      const next = [...prev];
      next[index] = newSlug;
      return next;
    });
  }

  const visibleConcepts = useMemo(() => {
    if (!onlySharedConcepts) return initialSnapshot.concepts;
    return initialSnapshot.concepts.filter((concept) =>
      selectedPhilosophers.some((phil) =>
        initialSnapshot.positions.some(
          (pos) => pos.philosopher_id === phil.id && pos.concept_id === concept.id
        )
      )
    );
  }, [
    initialSnapshot.concepts,
    initialSnapshot.positions,
    onlySharedConcepts,
    selectedPhilosophers,
  ]);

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
          § 04 · Comparative Phenomenology &amp; Anthropology Matrix
        </span>
        <h1 className="font-editorial text-3xl font-semibold m-0">
          Philosopher Comparison Interface
        </h1>
        <p
          className="text-sm max-w-3xl m-0"
          style={{ color: "var(--ink-secondary)" }}
        >
          Compare ontological commitments on embodiment, original terminology, and
          accounts of symbolic/ritual efficacy across three thinkers simultaneously.
        </p>
      </header>

      {/* Preset Selector & Slot Pickers */}
      <section className="folio-panel p-4 space-y-4">
        <div className="flex flex-wrap gap-2">
          {COMPARISON_PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setSelectedSlugs(preset.slugs)}
              className="btn-outline text-xs"
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
          {[0, 1, 2].map((slot) => (
            <label key={slot} className="block text-xs font-semibold">
              Thinker Column {slot + 1}
              <select
                value={selectedSlugs[slot] ?? ""}
                onChange={(e) => updateSlot(slot, e.target.value)}
                className="control-input w-full mt-1"
              >
                {initialSnapshot.philosophers.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.full_name} ({p.birth_year}
                    {p.death_year ? `-${p.death_year}` : "-present"})
                  </option>
                ))}
              </select>
            </label>
          ))}

          <label className="flex items-center gap-2 text-xs font-semibold min-h-[44px] cursor-pointer">
            <input
              type="checkbox"
              checked={onlySharedConcepts}
              onChange={(e) => setOnlySharedConcepts(e.target.checked)}
              className="w-4 h-4"
            />
            <span>Show only concepts with recorded textual stances</span>
          </label>
        </div>
      </section>

      {/* Top-Level Thinker Profiles (Responsive 1 -> 3 Columns) */}
      <section
        aria-label="Overarching philosophical commitments"
        className="grid grid-cols-1 lg:grid-cols-3 gap-5"
      >
        {selectedPhilosophers.map((phil) => (
          <article key={phil.slug} className="folio-elevated p-5 space-y-3">
            <div className="border-b pb-3 space-y-1" style={{ borderColor: "var(--border-subtle)" }}>
              <span
                className="font-citation text-xs"
                style={{ color: "var(--accent-rubric)" }}
              >
                {phil.tradition}
              </span>
              <h2 className="font-editorial text-xl font-semibold m-0">
                {phil.full_name}
              </h2>
              <p className="text-xs m-0" style={{ color: "var(--ink-muted)" }}>
                {phil.institutional_context}
              </p>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="font-semibold">Stance on Embodiment:</div>
              <p className="m-0 leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                {phil.embodiment_stance_summary}
              </p>
            </div>

            <div className="space-y-1.5 text-xs">
              <div className="font-semibold">Account of Symbols &amp; Ritual:</div>
              <p className="m-0 leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                {phil.symbolic_theory_stance}
              </p>
            </div>
          </article>
        ))}
      </section>

      {/* Concept-by-Concept Comparative Ledger */}
      <section aria-labelledby="concept-matrix-heading" className="space-y-4">
        <h2 id="concept-matrix-heading" className="font-editorial text-2xl m-0">
          Concept-by-Concept Textual Stance Comparison ({visibleConcepts.length})
        </h2>

        {visibleConcepts.length === 0 ? (
          <div className="folio-panel p-6 text-sm space-y-2">
            <p className="m-0">
              No concepts match the active filter for the selected thinkers.
            </p>
            <button
              type="button"
              onClick={() => setOnlySharedConcepts(false)}
              className="btn-outline"
            >
              Show All 12 Taxonomy Concepts
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {visibleConcepts.map((concept) => (
              <article key={concept.slug} className="folio-panel p-4 sm:p-5 space-y-3">
                <div
                  className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-2.5"
                  style={{ borderColor: "var(--border-subtle)" }}
                >
                  <div>
                    <h3 className="font-editorial text-lg font-semibold m-0 inline">
                      {concept.taxonomy_number}. {concept.name_en}
                    </h3>
                    <span
                      className="text-xs ml-3 italic"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      FR: {concept.term_fr} · DE: {concept.term_de}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  {selectedPhilosophers.map((phil) => {
                    const pos = initialSnapshot.positions.find(
                      (p) =>
                        p.philosopher_id === phil.id && p.concept_id === concept.id
                    );

                    return (
                      <div
                        key={`${concept.slug}-${phil.slug}`}
                        className="folio-elevated p-3.5 space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <strong className="text-sm font-editorial">
                            {phil.full_name}
                          </strong>
                          {pos && <EpistemicBadge status={pos.epistemic_status} />}
                        </div>

                        {pos ? (
                          <>
                            <div
                              className="font-citation"
                              style={{ color: "var(--accent-rubric)" }}
                            >
                              Terms: {pos.original_terminology_used}
                            </div>
                            <div style={{ color: "var(--ink-muted)" }}>
                              Locator: {pos.structural_locator}
                            </div>
                            <p className="m-0 leading-relaxed">
                              {pos.established_stance_summary}
                            </p>
                            <p
                              className="m-0 pt-1.5 border-t leading-relaxed"
                              style={{
                                borderColor: "var(--border-subtle)",
                                color: "var(--ink-secondary)",
                              }}
                            >
                              <strong>Comparative Note:</strong>{" "}
                              {pos.comparative_divergence_note}
                            </p>
                          </>
                        ) : (
                          <p
                            className="m-0 italic leading-relaxed"
                            style={{ color: "var(--ink-muted)" }}
                          >
                            No dedicated textual locus indexed for {phil.full_name} under{" "}
                            {concept.name_en} in the current seed table. Refer to
                            overarching embodiment/symbolic profile above.
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { EpistemicBadge } from "@/components/EpistemicBadge";
import {
  computeConceptGraphLayout,
  findShortestConceptPath,
} from "@/lib/graph/layout";
import type { AtlasSnapshot, ConceptRelationType } from "@/types/atlas";

const AXIS_LABELS: Record<string, string> = {
  corporeality: "I. Corporeality (Leib / Corps propre)",
  intentionality_and_perception: "II. Perception, Gesture & Affect",
  intersubjectivity_and_ontology: "III. Intercorporeality & Flesh (La Chair)",
  symbol_and_ritual: "IV. Symbol, Ritual & Efficacy",
};

export function ConceptGraphWorkspace({
  initialSnapshot,
}: {
  initialSnapshot: AtlasSnapshot;
}) {
  const [layoutMode, setLayoutMode] = useState<"network" | "taxonomy">("network");
  const [relationFilter, setRelationFilter] = useState<ConceptRelationType | "all">(
    "all"
  );
  const [selectedSlug, setSelectedSlug] = useState<string>("symbolic-efficacy");
  const [pathOrigin, setPathOrigin] = useState<string>("lived-body");
  const [pathTarget, setPathTarget] = useState<string>("symbolic-efficacy");
  const [showPathHighlight, setShowPathHighlight] = useState<boolean>(true);

  const filteredRelations = useMemo(
    () =>
      relationFilter === "all"
        ? initialSnapshot.conceptRelations
        : initialSnapshot.conceptRelations.filter(
            (r) => r.relation_type === relationFilter
          ),
    [initialSnapshot.conceptRelations, relationFilter]
  );

  const graph = useMemo(
    () =>
      computeConceptGraphLayout(
        initialSnapshot.concepts,
        filteredRelations,
        layoutMode,
        960,
        580
      ),
    [filteredRelations, initialSnapshot.concepts, layoutMode]
  );

  const activePath = useMemo(() => {
    if (!showPathHighlight || !pathOrigin || !pathTarget) {
      return { nodeSlugs: [] as string[], relationIds: [] as number[] };
    }
    return findShortestConceptPath(
      pathOrigin,
      pathTarget,
      initialSnapshot.concepts,
      filteredRelations
    );
  }, [filteredRelations, initialSnapshot.concepts, pathOrigin, pathTarget, showPathHighlight]);

  const highlightedSlugs = useMemo(
    () => new Set(activePath.nodeSlugs),
    [activePath.nodeSlugs]
  );
  const highlightedRelIds = useMemo(
    () => new Set(activePath.relationIds),
    [activePath.relationIds]
  );

  const selectedConcept = useMemo(
    () =>
      initialSnapshot.concepts.find((c) => c.slug === selectedSlug) ??
      initialSnapshot.concepts[0] ??
      null,
    [initialSnapshot.concepts, selectedSlug]
  );

  const connectedRelations = useMemo(() => {
    if (!selectedConcept) return [];
    return initialSnapshot.conceptRelations.filter(
      (r) =>
        r.source_concept_id === selectedConcept.id ||
        r.target_concept_id === selectedConcept.id
    );
  }, [initialSnapshot.conceptRelations, selectedConcept]);

  const thinkerStances = useMemo(() => {
    if (!selectedConcept) return [];
    return initialSnapshot.positions.filter(
      (p) => p.concept_id === selectedConcept.id
    );
  }, [initialSnapshot.positions, selectedConcept]);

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
          § 03 · Part 2 Conceptual Framework (12 Canonical Nodes · EN / FR / DE)
        </span>
        <h1 className="font-editorial text-3xl font-semibold m-0">
          Interactive Trilingual Concept Graph
        </h1>
        <p
          className="text-sm max-w-3xl m-0"
          style={{ color: "var(--ink-secondary)" }}
        >
          Explore structural dependencies across French (
          <em lang="fr">corps propre, chair, efficacité symbolique</em>) and German (
          <em lang="de">Leib, Zwischenleiblichkeit, symbolische Prägnanz</em>)
          terminology. Every graph node is keyboard-selectable via Tab and Enter.
        </p>
      </header>

      {/* Graph Controls & Conceptual Pathfinder */}
      <section
        aria-label="Concept graph controls"
        className="folio-panel p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
      >
        <label className="block text-xs font-semibold">
          Diagram Projection
          <select
            value={layoutMode}
            onChange={(e) =>
              setLayoutMode(e.target.value as "network" | "taxonomy")
            }
            className="control-input w-full mt-1"
          >
            <option value="network">Phenomenological Relation Network</option>
            <option value="taxonomy">Taxonomic Parent-Child Hierarchy</option>
          </select>
        </label>

        <label className="block text-xs font-semibold">
          Relation Edge Filter
          <select
            value={relationFilter}
            onChange={(e) =>
              setRelationFilter(e.target.value as ConceptRelationType | "all")
            }
            className="control-input w-full mt-1"
          >
            <option value="all">All Relation Types</option>
            <option value="constitutes">constitutes</option>
            <option value="mediates">mediates</option>
            <option value="presupposes">presupposes</option>
            <option value="radicalizes">radicalizes</option>
            <option value="exemplifies">exemplifies</option>
          </select>
        </label>

        <label className="block text-xs font-semibold">
          Pathfinder: Origin Concept
          <select
            value={pathOrigin}
            onChange={(e) => setPathOrigin(e.target.value)}
            className="control-input w-full mt-1"
          >
            {initialSnapshot.concepts.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.taxonomy_number}. {c.name_en}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-xs font-semibold">
          Pathfinder: Target Concept
          <select
            value={pathTarget}
            onChange={(e) => setPathTarget(e.target.value)}
            className="control-input w-full mt-1"
          >
            {initialSnapshot.concepts.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.taxonomy_number}. {c.name_en}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={() => setShowPathHighlight((prev) => !prev)}
          className={showPathHighlight ? "btn-rubric" : "btn-outline"}
        >
          {showPathHighlight ? "Path Highlight: Active" : "Highlight Path"}
        </button>
      </section>

      {showPathHighlight && (
        <div className="folio-panel px-4 py-3 text-xs flex flex-wrap items-center justify-between gap-2">
          {activePath.nodeSlugs.length > 0 ? (
            <div>
              <strong>Mediation Chain: </strong>
              {activePath.nodeSlugs
                .map(
                  (slug) =>
                    initialSnapshot.concepts.find((c) => c.slug === slug)?.name_en ??
                    slug
                )
                .join(" -> ")}
            </div>
          ) : (
            <span>
              No connected path under the currently selected edge filter. Switch Relation
              Edge Filter to &quot;All Relation Types&quot; to restore full connectivity.
            </span>
          )}
        </div>
      )}

      {/* Main Graph + Inspector Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 space-y-4">
          <div className="folio-elevated p-3 overflow-x-auto">
            <svg
              viewBox="0 0 960 580"
              role="img"
              aria-label="Interactive network of the twelve phenomenological and religious symbol concepts"
              className="w-full h-auto min-w-[620px]"
            >
              <defs>
                <marker
                  id="arrow-standard"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--border-strong)" />
                </marker>
                <marker
                  id="arrow-rubric"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-rubric)" />
                </marker>
              </defs>

              {/* Edges */}
              {graph.edges.map((edge) => {
                const inPath = highlightedRelIds.has(edge.relation.id);
                const touchesSelected =
                  selectedConcept &&
                  (edge.relation.source_concept_id === selectedConcept.id ||
                    edge.relation.target_concept_id === selectedConcept.id);
                const emphasized = inPath || touchesSelected;
                const d = `M ${edge.x1} ${edge.y1} Q ${edge.controlX} ${edge.controlY} ${edge.x2} ${edge.y2}`;

                return (
                  <g key={edge.relation.id}>
                    <path
                      d={d}
                      fill="none"
                      stroke={
                        emphasized ? "var(--accent-rubric)" : "var(--border-strong)"
                      }
                      strokeWidth={inPath ? 2.8 : touchesSelected ? 2 : 1.2}
                      strokeOpacity={emphasized ? 0.95 : 0.48}
                      markerEnd={
                        emphasized ? "url(#arrow-rubric)" : "url(#arrow-standard)"
                      }
                    />
                    {emphasized && (
                      <text
                        x={edge.controlX}
                        y={edge.controlY - 6}
                        textAnchor="middle"
                        fontSize="10"
                        fill="var(--ink-secondary)"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {edge.relation.relation_type}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {graph.nodes.map((node) => {
                const isSelected = selectedConcept?.slug === node.concept.slug;
                const isPathMember = highlightedSlugs.has(node.concept.slug);
                const shortFr = node.concept.term_fr.split("·")[0]?.trim() ?? "";

                return (
                  <g
                    key={node.concept.slug}
                    role="button"
                    tabIndex={0}
                    aria-label={`${node.concept.taxonomy_number}. ${node.concept.name_en} (${shortFr})`}
                    aria-pressed={isSelected}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setSelectedSlug(node.concept.slug)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedSlug(node.concept.slug);
                      }
                    }}
                    className="cursor-pointer"
                  >
                    <rect
                      x={-84}
                      y={-28}
                      width={168}
                      height={56}
                      rx={4}
                      fill={
                        isSelected
                          ? "var(--accent-rubric)"
                          : isPathMember
                            ? "var(--accent-rubric-soft)"
                            : "var(--bg-elevated)"
                      }
                      stroke={
                        isSelected || isPathMember
                          ? "var(--accent-rubric)"
                          : "var(--border-strong)"
                      }
                      strokeWidth={isSelected ? 2.5 : isPathMember ? 2 : 1.25}
                    />
                    <text
                      x={0}
                      y={-5}
                      textAnchor="middle"
                      fontSize="12.5"
                      fontWeight="700"
                      fill={isSelected ? "var(--bg-paper)" : "var(--ink-primary)"}
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      {node.concept.taxonomy_number}. {node.concept.name_en}
                    </text>
                    <text
                      x={0}
                      y={13}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontStyle="italic"
                      fill={
                        isSelected ? "var(--bg-paper)" : "var(--ink-secondary)"
                      }
                    >
                      {shortFr.length > 24 ? `${shortFr.slice(0, 22)}...` : shortFr}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Mobile-Friendly & Screen-Reader Quick Selector Grid */}
          <div
            aria-label="Taxonomy concept selector buttons"
            className="grid grid-cols-2 sm:grid-cols-3 gap-2"
          >
            {initialSnapshot.concepts.map((c) => {
              const active = selectedConcept?.slug === c.slug;
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => setSelectedSlug(c.slug)}
                  className={
                    active
                      ? "btn-rubric text-left text-xs"
                      : "btn-outline text-left text-xs"
                  }
                >
                  <span className="font-citation">{c.taxonomy_number}.</span>{" "}
                  {c.name_en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Trilingual Concept Dossier Inspector */}
        {selectedConcept && (
          <aside
            aria-label="Selected concept dossier"
            className="xl:col-span-5 folio-panel p-5 space-y-4"
          >
            <div
              className="pb-3 border-b space-y-1.5"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-citation text-xs font-semibold"
                  style={{ color: "var(--accent-rubric)" }}
                >
                  Taxonomy #{selectedConcept.taxonomy_number} ·{" "}
                  {AXIS_LABELS[selectedConcept.domain_axis] ??
                    selectedConcept.domain_axis}
                </span>
                <EpistemicBadge status={selectedConcept.epistemic_status} />
              </div>

              <h2 className="font-editorial text-2xl font-semibold m-0">
                {selectedConcept.name_en}
              </h2>

              <div className="space-y-1 pt-1 text-xs">
                <div>
                  <strong className="font-citation">FR: </strong>
                  <em lang="fr">{selectedConcept.term_fr}</em>
                </div>
                <div>
                  <strong className="font-citation">DE: </strong>
                  <em lang="de">{selectedConcept.term_de}</em>
                </div>
                <div style={{ color: "var(--ink-muted)" }}>
                  Primary anchor: [{selectedConcept.primary_citation_key}] (
                  {selectedConcept.primary_structural_locator})
                </div>
              </div>
            </div>

            <div className="folio-elevated p-3.5 space-y-1.5">
              <EpistemicBadge status="established_scholarship" />
              <p className="text-xs leading-relaxed m-0">
                {selectedConcept.established_definition}
              </p>
            </div>

            <div className="folio-elevated p-3.5 space-y-1.5">
              <EpistemicBadge status="working_interpretation" />
              <p className="text-xs leading-relaxed m-0">
                {selectedConcept.project_interpretation}
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
              <h3 className="font-editorial text-sm font-semibold m-0">
                Phenomenological Relations ({connectedRelations.length})
              </h3>
              <ul className="space-y-1.5 list-none p-0 m-0 text-xs">
                {connectedRelations.map((rel) => (
                  <li key={rel.id} className="folio-elevated p-2.5 space-y-1">
                    <div className="font-citation font-semibold">
                      {rel.source_name} [{rel.relation_type}] -&gt; {rel.target_name}
                    </div>
                    <p
                      className="m-0 leading-relaxed"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      {rel.philosophical_justification}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {thinkerStances.length > 0 && (
              <div className="space-y-2 pt-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                <h3 className="font-editorial text-sm font-semibold m-0">
                  Recorded Philosopher Positions ({thinkerStances.length})
                </h3>
                <ul className="space-y-1.5 list-none p-0 m-0 text-xs">
                  {thinkerStances.map((pos) => (
                    <li key={pos.id} className="folio-elevated p-2.5 space-y-0.5">
                      <strong>{pos.philosopher_name}</strong>{" "}
                      <span style={{ color: "var(--ink-muted)" }}>
                        ({pos.structural_locator})
                      </span>
                      <p
                        className="m-0"
                        style={{ color: "var(--ink-secondary)" }}
                      >
                        {pos.established_stance_summary}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        )}
      </div>
    </div>
  );
}

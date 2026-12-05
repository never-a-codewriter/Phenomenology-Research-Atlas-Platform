import type {
  ConceptRelation,
  DomainAxis,
  PhilosophicalConcept,
} from "@/types/atlas";

export interface PositionedConceptNode {
  concept: PhilosophicalConcept;
  x: number;
  y: number;
  tier: number;
  column: number;
  degree: number;
}

export interface PositionedConceptEdge {
  relation: ConceptRelation;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  controlX: number;
  controlY: number;
}

const DOMAIN_AXIS_ORDER: readonly DomainAxis[] = [
  "corporeality",
  "intentionality_and_perception",
  "intersubjectivity_and_ontology",
  "symbol_and_ritual",
];

function roundCoord(value: number): number {
  return Math.round(value * 100) / 100;
}

function clamp(value: number, min: number, max: number): number {
  if (min > max) {
    return (min + max) / 2;
  }
  return Math.min(max, Math.max(min, value));
}

function compareConceptsDeterministically(
  a: PhilosophicalConcept,
  b: PhilosophicalConcept
): number {
  const numA = a.taxonomy_number ?? Number.MAX_SAFE_INTEGER;
  const numB = b.taxonomy_number ?? Number.MAX_SAFE_INTEGER;
  if (numA !== numB) {
    return numA - numB;
  }
  return a.slug.localeCompare(b.slug);
}

function computeTopologicalDepth(
  concept: PhilosophicalConcept,
  conceptById: Map<number, PhilosophicalConcept>,
  memo: Map<number, number>
): number {
  const cached = memo.get(concept.id);
  if (cached !== undefined) {
    return cached;
  }

  let depth = 0;
  let cursor = concept.parent_concept_id;
  const visited = new Set<number>([concept.id]);

  while (cursor !== null && !visited.has(cursor)) {
    const parent = conceptById.get(cursor);
    if (!parent) {
      break;
    }
    visited.add(cursor);
    depth += 1;
    cursor = parent.parent_concept_id;
  }

  memo.set(concept.id, depth);
  return depth;
}

function computeCurvedEdge(
  relation: ConceptRelation,
  sourceNode: PositionedConceptNode,
  targetNode: PositionedConceptNode,
  pairIndex: number,
  pairCount: number,
  mode: "network" | "taxonomy",
  width: number,
  height: number
): PositionedConceptEdge {
  const { x: x1, y: y1 } = sourceNode;
  const { x: x2, y: y2 } = targetNode;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = -dy / dist;
  const ny = dx / dist;

  let offset = 0;

  if (pairCount > 1) {
    const centeredSlot = pairIndex - (pairCount - 1) / 2;
    offset = centeredSlot * 34;
    if (Math.abs(offset) < 8) {
      offset = centeredSlot >= 0 ? 18 : -18;
    }
  } else if (mode === "taxonomy") {
    // Subtle curvature proportional to horizontal displacement keeps hierarchical links legible.
    offset = clamp(dx * 0.08, -26, 26);
  } else {
    // Reverse-flow arrows (right-to-left) receive extra clearance so they do not cut across forward constitutive arcs.
    const isReverseFlow = dx < -10;
    const baseMagnitude = isReverseFlow
      ? clamp(dist * 0.14, 28, 52)
      : clamp(dist * 0.09, 14, 34);
    const sign =
      (sourceNode.concept.id + targetNode.concept.id) % 2 === 0 ? 1 : -1;
    offset = baseMagnitude * (isReverseFlow ? -1 : sign);
  }

  const controlX = roundCoord(clamp(mx + nx * offset, 24, width - 24));
  const controlY = roundCoord(clamp(my + ny * offset, 24, height - 24));

  return {
    relation,
    x1: roundCoord(x1),
    y1: roundCoord(y1),
    x2: roundCoord(x2),
    y2: roundCoord(y2),
    controlX,
    controlY,
  };
}

export function computeConceptGraphLayout(
  concepts: PhilosophicalConcept[],
  relations: ConceptRelation[],
  mode: "network" | "taxonomy",
  width = 960,
  height = 600
): { nodes: PositionedConceptNode[]; edges: PositionedConceptEdge[] } {
  if (concepts.length === 0) {
    return { nodes: [], edges: [] };
  }

  const safeWidth = Math.max(width, 320);
  const safeHeight = Math.max(height, 260);
  const padX = Math.max(96, Math.round(safeWidth * 0.11));
  const padY = Math.max(78, Math.round(safeHeight * 0.135));

  const conceptById = new Map<number, PhilosophicalConcept>(
    concepts.map((c) => [c.id, c])
  );

  const validNetworkRelations = relations
    .filter(
      (r) =>
        conceptById.has(r.source_concept_id) &&
        conceptById.has(r.target_concept_id)
    )
    .sort((a, b) => a.id - b.id);

  let effectiveRelations: ConceptRelation[] = validNetworkRelations;

  if (mode === "taxonomy") {
    const parentChildRelations: ConceptRelation[] = [];
    const sortedForTree = [...concepts].sort(compareConceptsDeterministically);

    for (const child of sortedForTree) {
      if (child.parent_concept_id === null) {
        continue;
      }
      const parent = conceptById.get(child.parent_concept_id);
      if (!parent) {
        continue;
      }
      const matchingExisting = validNetworkRelations.find(
        (r) =>
          r.source_concept_id === parent.id && r.target_concept_id === child.id
      );

      if (matchingExisting) {
        parentChildRelations.push(matchingExisting);
      } else {
        parentChildRelations.push({
          id: -child.id,
          source_concept_id: parent.id,
          source_slug: parent.slug,
          source_name: parent.name_en,
          target_concept_id: child.id,
          target_slug: child.slug,
          target_name: child.name_en,
          relation_type: "constitutes",
          philosophical_justification:
            "Taxonomic parent-child derivation in the trilingual concept hierarchy.",
          grounding_ref_id: child.primary_anchor_ref_id,
          grounding_citation_key: child.primary_citation_key ?? null,
          epistemic_status: child.epistemic_status,
        });
      }
    }

    if (parentChildRelations.length > 0) {
      effectiveRelations = parentChildRelations;
    }
  }

  const degreeById = new Map<number, number>();
  for (const c of concepts) {
    degreeById.set(c.id, 0);
  }
  for (const rel of effectiveRelations) {
    degreeById.set(
      rel.source_concept_id,
      (degreeById.get(rel.source_concept_id) ?? 0) + 1
    );
    if (rel.target_concept_id !== rel.source_concept_id) {
      degreeById.set(
        rel.target_concept_id,
        (degreeById.get(rel.target_concept_id) ?? 0) + 1
      );
    }
  }

  const positionedNodes: PositionedConceptNode[] = [];

  if (mode === "network") {
    const buckets = new Map<number, PhilosophicalConcept[]>();
    for (let i = 0; i < DOMAIN_AXIS_ORDER.length; i += 1) {
      buckets.set(i, []);
    }

    for (const concept of concepts) {
      const colIndex = Math.max(
        0,
        DOMAIN_AXIS_ORDER.indexOf(concept.domain_axis)
      );
      buckets.get(colIndex)?.push(concept);
    }

    const activeColumns = Array.from(buckets.entries())
      .filter(([, list]) => list.length > 0)
      .sort(([a], [b]) => a - b);

    const innerPadX = Math.min(padX + 18, Math.floor(safeWidth / 2) - 12);
    const usableW = Math.max(0, safeWidth - 2 * innerPadX);
    const usableH = Math.max(0, safeHeight - 2 * padY);
    const centerY = safeHeight / 2;

    activeColumns.forEach(([semanticColumn, colConcepts], slotIdx) => {
      colConcepts.sort(compareConceptsDeterministically);

      const baseX =
        activeColumns.length === 1
          ? safeWidth / 2
          : innerPadX + (slotIdx / (activeColumns.length - 1)) * usableW;

      const count = colConcepts.length;
      const spanFactor = count === 2 ? 0.56 : count === 3 ? 0.82 : 1.0;
      const colSpanH = usableH * spanFactor;
      const topY = centerY - colSpanH / 2;
      const staggerY =
        count > 1 && count <= 3 ? (slotIdx % 2 === 0 ? -12 : 12) : 0;
      const arcSign =
        activeColumns.length > 1 && slotIdx < (activeColumns.length - 1) / 2
          ? -1
          : 1;

      colConcepts.forEach((concept, rowIdx) => {
        const rawY =
          count === 1
            ? centerY
            : topY + (rowIdx / (count - 1)) * colSpanH + staggerY;
        const y = roundCoord(clamp(rawY, padY, safeHeight - padY));

        const normY = usableH > 0 ? (y - centerY) / (usableH / 2) : 0;
        const arcOffset =
          activeColumns.length > 1
            ? (1 - Math.min(1, normY * normY)) * 16 * arcSign
            : 0;
        const x = roundCoord(
          clamp(baseX + arcOffset, padX, safeWidth - padX)
        );

        positionedNodes.push({
          concept,
          x,
          y,
          tier: rowIdx,
          column: semanticColumn,
          degree: degreeById.get(concept.id) ?? 0,
        });
      });
    });
  } else {
    const depthMemo = new Map<number, number>();
    const tierBuckets = new Map<number, PhilosophicalConcept[]>();

    for (const concept of concepts) {
      const depth = computeTopologicalDepth(concept, conceptById, depthMemo);
      const existing = tierBuckets.get(depth);
      if (existing) {
        existing.push(concept);
      } else {
        tierBuckets.set(depth, [concept]);
      }
    }

    const sortedTiers = Array.from(tierBuckets.keys()).sort((a, b) => a - b);
    const usableW = Math.max(0, safeWidth - 2 * padX);
    const usableH = Math.max(0, safeHeight - 2 * padY);
    const parentColumnOrder = new Map<number, number>();

    sortedTiers.forEach((tierValue, tierSlot) => {
      const tierConcepts = tierBuckets.get(tierValue) ?? [];
      tierConcepts.sort((a, b) => {
        const parentRankA =
          a.parent_concept_id !== null
            ? (parentColumnOrder.get(a.parent_concept_id) ??
              Number.MAX_SAFE_INTEGER)
            : Number.MAX_SAFE_INTEGER;
        const parentRankB =
          b.parent_concept_id !== null
            ? (parentColumnOrder.get(b.parent_concept_id) ??
              Number.MAX_SAFE_INTEGER)
            : Number.MAX_SAFE_INTEGER;
        if (parentRankA !== parentRankB) {
          return parentRankA - parentRankB;
        }
        return compareConceptsDeterministically(a, b);
      });

      const y = roundCoord(
        sortedTiers.length === 1
          ? safeHeight / 2
          : clamp(
              padY + (tierSlot / (sortedTiers.length - 1)) * usableH,
              padY,
              safeHeight - padY
            )
      );

      const count = tierConcepts.length;
      const tierSpanW =
        count <= 1 ? 0 : usableW * Math.min(1, 0.35 + count * 0.13);
      const startX = safeWidth / 2 - tierSpanW / 2;

      tierConcepts.forEach((concept, colIdx) => {
        parentColumnOrder.set(concept.id, colIdx);
        const rawX =
          count === 1
            ? safeWidth / 2
            : startX + (colIdx / (count - 1)) * tierSpanW;
        const x = roundCoord(clamp(rawX, padX, safeWidth - padX));

        positionedNodes.push({
          concept,
          x,
          y,
          tier: tierValue,
          column: colIdx,
          degree: degreeById.get(concept.id) ?? 0,
        });
      });
    });
  }

  positionedNodes.sort((a, b) =>
    compareConceptsDeterministically(a.concept, b.concept)
  );

  const nodeById = new Map<number, PositionedConceptNode>(
    positionedNodes.map((n) => [n.concept.id, n])
  );

  const pairGroups = new Map<string, ConceptRelation[]>();
  for (const rel of effectiveRelations) {
    const minId = Math.min(rel.source_concept_id, rel.target_concept_id);
    const maxId = Math.max(rel.source_concept_id, rel.target_concept_id);
    const key = `${minId}:${maxId}`;
    const list = pairGroups.get(key);
    if (list) {
      list.push(rel);
    } else {
      pairGroups.set(key, [rel]);
    }
  }

  const positionedEdges: PositionedConceptEdge[] = [];
  for (const rel of effectiveRelations) {
    const sourceNode = nodeById.get(rel.source_concept_id);
    const targetNode = nodeById.get(rel.target_concept_id);
    if (!sourceNode || !targetNode) {
      continue;
    }

    const minId = Math.min(rel.source_concept_id, rel.target_concept_id);
    const maxId = Math.max(rel.source_concept_id, rel.target_concept_id);
    const siblings = pairGroups.get(`${minId}:${maxId}`) ?? [rel];
    const pairIndex = siblings.indexOf(rel);

    positionedEdges.push(
      computeCurvedEdge(
        rel,
        sourceNode,
        targetNode,
        pairIndex >= 0 ? pairIndex : 0,
        siblings.length,
        mode,
        safeWidth,
        safeHeight
      )
    );
  }

  return {
    nodes: positionedNodes,
    edges: positionedEdges,
  };
}

export function findShortestConceptPath(
  sourceSlug: string,
  targetSlug: string,
  concepts: PhilosophicalConcept[],
  relations: ConceptRelation[]
): { nodeSlugs: string[]; relationIds: number[] } {
  const source = concepts.find((c) => c.slug === sourceSlug);
  const target = concepts.find((c) => c.slug === targetSlug);

  if (!source || !target) {
    return { nodeSlugs: [], relationIds: [] };
  }

  if (source.id === target.id) {
    return { nodeSlugs: [source.slug], relationIds: [] };
  }

  const conceptById = new Map<number, PhilosophicalConcept>(
    concepts.map((c) => [c.id, c])
  );

  const validRelations = relations
    .filter(
      (r) =>
        conceptById.has(r.source_concept_id) &&
        conceptById.has(r.target_concept_id)
    )
    .sort((a, b) => a.id - b.id);

  const runBfs = (
    undirectedFallback: boolean
  ): { nodeSlugs: string[]; relationIds: number[] } | null => {
    const adjacency = new Map<
      number,
      Array<{ nextId: number; relationId: number }>
    >();
    for (const c of concepts) {
      adjacency.set(c.id, []);
    }

    for (const rel of validRelations) {
      adjacency.get(rel.source_concept_id)?.push({
        nextId: rel.target_concept_id,
        relationId: rel.id,
      });
      if (undirectedFallback && rel.source_concept_id !== rel.target_concept_id) {
        adjacency.get(rel.target_concept_id)?.push({
          nextId: rel.source_concept_id,
          relationId: rel.id,
        });
      }
    }

    const visited = new Set<number>([source.id]);
    const previous = new Map<
      number,
      { prevNodeId: number; relationId: number }
    >();
    const queue: number[] = [source.id];

    while (queue.length > 0) {
      const currentId = queue.shift()!;
      const neighbors = adjacency.get(currentId) ?? [];

      for (const edge of neighbors) {
        if (visited.has(edge.nextId)) {
          continue;
        }
        visited.add(edge.nextId);
        previous.set(edge.nextId, {
          prevNodeId: currentId,
          relationId: edge.relationId,
        });

        if (edge.nextId === target.id) {
          const nodeSlugs: string[] = [];
          const relationIds: number[] = [];
          let walkId = target.id;

          while (walkId !== source.id) {
            const concept = conceptById.get(walkId);
            const step = previous.get(walkId);
            if (!concept || !step) {
              return null;
            }
            nodeSlugs.push(concept.slug);
            relationIds.push(step.relationId);
            walkId = step.prevNodeId;
          }

          nodeSlugs.push(source.slug);
          nodeSlugs.reverse();
          relationIds.reverse();
          return { nodeSlugs, relationIds };
        }

        queue.push(edge.nextId);
      }
    }

    return null;
  };

  return (
    runBfs(false) ??
    runBfs(true) ?? {
      nodeSlugs: [],
      relationIds: [],
    }
  );
}

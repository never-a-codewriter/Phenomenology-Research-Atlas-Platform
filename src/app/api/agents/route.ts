import { NextRequest, NextResponse } from "next/server";
import { AGENT_DEFINITIONS, executeSpecializedAgent } from "@/lib/agents";
import { getAtlasSnapshot, recordAgentAnalysisRun } from "@/lib/db/repository";
import type { AgentId } from "@/types/atlas";

const VALID_AGENTS = new Set<AgentId>([
  "literature-research",
  "conceptual-analysis",
  "philosophical-criticism",
  "argument-mapping",
  "writing-review",
]);

export async function GET() {
  return NextResponse.json({ agents: AGENT_DEFINITIONS }, { status: 200 });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      agentId?: AgentId;
      prompt?: string;
      focalConceptSlug?: string;
      philosopherSlugs?: string[];
      draftText?: string;
    };

    if (!body.agentId || !VALID_AGENTS.has(body.agentId)) {
      return NextResponse.json(
        { error: "Select one of the five specialized research agents." },
        { status: 400 }
      );
    }

    const effectivePrompt = (body.prompt || body.draftText || "").trim();
    if (effectivePrompt.length < 5) {
      return NextResponse.json(
        { error: "Enter a research query or draft excerpt of at least 5 characters." },
        { status: 400 }
      );
    }

    const snapshot = await getAtlasSnapshot();
    const analysis = await executeSpecializedAgent(
      {
        agentId: body.agentId,
        prompt: effectivePrompt,
        focalConceptSlug: body.focalConceptSlug,
        philosopherSlugs: body.philosopherSlugs,
        draftText: body.draftText,
      },
      snapshot
    );

    const saved = await recordAgentAnalysisRun({
      agentId: analysis.agentId,
      queryPrompt: analysis.queryPrompt,
      executionMode: analysis.executionMode,
      verifiedCitationKeys: analysis.verifiedCitations.map((c) => c.citationKey),
      rejectedUnverifiedKeys: analysis.rejectedUnverifiedKeys,
      establishedFindings: analysis.establishedFindings,
      interpretiveAnalysis: analysis.interpretiveAnalysis,
      structuredPayload: analysis.structuredPayload,
    });

    return NextResponse.json(
      {
        ...analysis,
        runId: saved.id,
        createdAt: saved.created_at,
      },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Specialized agent execution failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

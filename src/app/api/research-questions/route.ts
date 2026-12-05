import { NextRequest, NextResponse } from "next/server";
import { updateResearchQuestionHypothesis } from "@/lib/db/repository";
import type { ResearchQuestion } from "@/types/atlas";

const VALID_STATUSES = new Set<ResearchQuestion["status"]>([
  "open",
  "investigating",
  "drafting",
  "synthesized",
]);

export async function PATCH(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      code?: string;
      student_working_hypothesis?: string;
      status?: ResearchQuestion["status"];
    };

    if (
      !body.code ||
      typeof body.student_working_hypothesis !== "string" ||
      !body.status ||
      !VALID_STATUSES.has(body.status)
    ) {
      return NextResponse.json(
        { error: "Provide valid code, student_working_hypothesis, and status." },
        { status: 400 }
      );
    }

    const updated = await updateResearchQuestionHypothesis(
      body.code,
      body.student_working_hypothesis,
      body.status
    );
    return NextResponse.json({ question: updated }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not update research question.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

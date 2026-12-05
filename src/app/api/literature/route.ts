import { NextRequest, NextResponse } from "next/server";
import {
  createBibliographicEntry,
  searchLiterature,
  type LiteratureFilter,
  type NewBibliographicEntryInput,
} from "@/lib/db/repository";
import type { LanguageCode, PageVerificationStatus } from "@/types/atlas";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const filter: LiteratureFilter = {
      query: searchParams.get("q") ?? undefined,
      language: (searchParams.get("lang") as LanguageCode | "all" | null) ?? "all",
      sourceKind:
        (searchParams.get("kind") as "all" | "primary" | "secondary" | null) ?? "all",
      pageVerificationStatus:
        (searchParams.get("verification") as PageVerificationStatus | "all" | null) ??
        "all",
      philosopherSlug: searchParams.get("philosopher") ?? "all",
    };

    const results = await searchLiterature(filter);
    return NextResponse.json({ count: results.length, results }, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Literature search failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<NewBibliographicEntryInput>;
    if (
      !body.citation_key ||
      !body.entry_type ||
      !body.title ||
      !Array.isArray(body.authors) ||
      typeof body.publication_year !== "number" ||
      !body.page_verification_status ||
      !body.language ||
      !body.verification_provenance
    ) {
      return NextResponse.json(
        {
          error:
            "Missing required bibliographic fields (citation_key, entry_type, title, authors, publication_year, page_verification_status, language, verification_provenance).",
        },
        { status: 400 }
      );
    }

    const created = await createBibliographicEntry(body as NewBibliographicEntryInput);
    return NextResponse.json({ entry: created }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not create bibliographic reference.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

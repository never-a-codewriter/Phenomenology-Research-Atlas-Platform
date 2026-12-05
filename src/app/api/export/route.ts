import { NextRequest, NextResponse } from "next/server";
import { getAtlasSnapshot, searchLiterature } from "@/lib/db/repository";
import {
  exportAtlasDossierMarkdown,
  exportPathwaysToCSV,
  exportReferencesToCSV,
  exportToBibTeX,
  exportToCSLJson,
} from "@/lib/exporters";
import type { LanguageCode } from "@/types/atlas";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const format = searchParams.get("format") ?? "bibtex";
    const scope = searchParams.get("scope") ?? "references";
    const query = searchParams.get("q") ?? undefined;
    const lang = (searchParams.get("lang") as LanguageCode | "all" | null) ?? "all";
    const conceptSlug = searchParams.get("concept") ?? undefined;

    const snapshot = await getAtlasSnapshot();
    const filteredRefs =
      query || lang !== "all"
        ? await searchLiterature({ query, language: lang })
        : snapshot.references;

    if (format === "bibtex") {
      const content = exportToBibTeX(filteredRefs);
      return new NextResponse(content, {
        status: 200,
        headers: {
          "Content-Type": "application/x-bibtex; charset=utf-8",
          "Content-Disposition": 'attachment; filename="phenomenology-atlas-references.bib"',
        },
      });
    }

    if (format === "csl-json") {
      const content = exportToCSLJson(filteredRefs);
      return new NextResponse(content, {
        status: 200,
        headers: {
          "Content-Type": "application/json; charset=utf-8",
          "Content-Disposition":
            'attachment; filename="phenomenology-atlas-csl.json"',
        },
      });
    }

    if (format === "csv") {
      const content =
        scope === "pathways"
          ? exportPathwaysToCSV(snapshot.pathways)
          : exportReferencesToCSV(filteredRefs);
      const filename =
        scope === "pathways"
          ? "symbolic-efficacy-pathways.csv"
          : "phenomenology-atlas-literature.csv";
      return new NextResponse(content, {
        status: 200,
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="${filename}"`,
        },
      });
    }

    if (format === "markdown") {
      const content = exportAtlasDossierMarkdown(snapshot, {
        filterConceptSlug: conceptSlug,
        includePathways: true,
      });
      return new NextResponse(content, {
        status: 200,
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Content-Disposition": 'attachment; filename="phenomenology-research-dossier.md"',
        },
      });
    }

    return NextResponse.json(
      { error: `Unsupported export format: ${format}. Use bibtex, csl-json, csv, or markdown.` },
      { status: 400 }
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Export failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

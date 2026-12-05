"use client";

import { useMemo, useState } from "react";
import {
  exportAtlasDossierMarkdown,
  exportPathwaysToCSV,
  exportReferencesToCSV,
  exportToBibTeX,
  exportToCSLJson,
} from "@/lib/exporters";
import type { AtlasSnapshot, LanguageCode } from "@/types/atlas";

type ExportFormat = "bibtex" | "csl-json" | "markdown" | "csv-literature" | "csv-pathways";

export function ExportWorkspace({
  initialSnapshot,
}: {
  initialSnapshot: AtlasSnapshot;
}) {
  const [format, setFormat] = useState<ExportFormat>("bibtex");
  const [languageFilter, setLanguageFilter] = useState<LanguageCode | "all">("all");
  const [conceptFilter, setConceptFilter] = useState<string>("all");
  const [copied, setCopied] = useState(false);

  const filteredRefs = useMemo(
    () =>
      languageFilter === "all"
        ? initialSnapshot.references
        : initialSnapshot.references.filter((r) => r.language === languageFilter),
    [initialSnapshot.references, languageFilter]
  );

  const previewText = useMemo(() => {
    switch (format) {
      case "bibtex":
        return exportToBibTeX(filteredRefs);
      case "csl-json":
        return exportToCSLJson(filteredRefs);
      case "csv-literature":
        return exportReferencesToCSV(filteredRefs);
      case "csv-pathways":
        return exportPathwaysToCSV(initialSnapshot.pathways);
      case "markdown":
        return exportAtlasDossierMarkdown(initialSnapshot, {
          filterConceptSlug: conceptFilter === "all" ? undefined : conceptFilter,
          includePathways: true,
        });
    }
  }, [conceptFilter, filteredRefs, format, initialSnapshot]);

  const downloadHref = useMemo(() => {
    const params = new URLSearchParams();
    if (format === "csv-literature") {
      params.set("format", "csv");
      params.set("scope", "references");
    } else if (format === "csv-pathways") {
      params.set("format", "csv");
      params.set("scope", "pathways");
    } else {
      params.set("format", format);
    }
    if (languageFilter !== "all") {
      params.set("lang", languageFilter);
    }
    if (format === "markdown" && conceptFilter !== "all") {
      params.set("concept", conceptFilter);
    }
    return `/api/export?${params.toString()}`;
  }, [conceptFilter, format, languageFilter]);

  async function copyPreview() {
    await navigator.clipboard.writeText(previewText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
          § 07 · Citavi, Zotero, LaTeX/BibLaTeX, Markdown &amp; CSV Interoperability
        </span>
        <h1 className="font-editorial text-3xl font-semibold m-0">
          Bibliographic &amp; Research Data Export Center
        </h1>
        <p
          className="text-sm max-w-3xl m-0"
          style={{ color: "var(--ink-secondary)" }}
        >
          Generate standards-compliant bibliographic files and structured research
          dossiers. BibTeX and CSL-JSON exports omit unverified page fields automatically
          and preserve structural chapter locators in notes.
        </p>
      </header>

      <section className="folio-panel p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
        <label className="block text-xs font-semibold">
          Export Format
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value as ExportFormat)}
            className="control-input w-full mt-1"
          >
            <option value="bibtex">BibTeX (.bib) for LaTeX / Citavi / Zotero</option>
            <option value="csl-json">CSL-JSON (.json) for Zotero / Pandoc</option>
            <option value="markdown">Research Dossier Markdown (.md)</option>
            <option value="csv-literature">Literature Table CSV (.csv, UTF-8 BOM)</option>
            <option value="csv-pathways">
              Symbolic Efficacy Pathways CSV (.csv, UTF-8 BOM)
            </option>
          </select>
        </label>

        <label className="block text-xs font-semibold">
          Bibliography Language Scope
          <select
            value={languageFilter}
            onChange={(e) =>
              setLanguageFilter(e.target.value as LanguageCode | "all")
            }
            className="control-input w-full mt-1"
          >
            <option value="all">All Languages (FR · DE · EN)</option>
            <option value="fr">French Primary &amp; Secondary Only</option>
            <option value="de">German Primary &amp; Secondary Only</option>
            <option value="en">English Scholarship Only</option>
          </select>
        </label>

        <label className="block text-xs font-semibold">
          Markdown Concept Focus
          <select
            value={conceptFilter}
            onChange={(e) => setConceptFilter(e.target.value)}
            disabled={format !== "markdown"}
            className="control-input w-full mt-1"
          >
            <option value="all">All 12 Core Concepts</option>
            {initialSnapshot.concepts.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.taxonomy_number}. {c.name_en}
              </option>
            ))}
          </select>
        </label>

        <div className="flex gap-2">
          <a
            href={downloadHref}
            className="btn-rubric flex-1 text-center no-underline inline-flex items-center justify-center"
          >
            Download File
          </a>
          <button type="button" onClick={copyPreview} className="btn-outline">
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>
      </section>

      <section aria-labelledby="export-preview-heading" className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 id="export-preview-heading" className="font-editorial text-lg m-0">
            Live Export Output Preview ({previewText.split("\n").length} lines)
          </h2>
          <span className="font-citation text-xs" style={{ color: "var(--ink-muted)" }}>
            UTF-8 Diacritic Safe (é, è, ê, œ, ä, ö, ü, ß)
          </span>
        </div>

        <pre
          tabIndex={0}
          className="folio-elevated p-4 text-xs overflow-x-auto max-h-[540px] leading-relaxed m-0"
        >
          {previewText}
        </pre>
      </section>
    </div>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import { EpistemicBadge, PageVerificationBadge } from "@/components/EpistemicBadge";
import type {
  AtlasSnapshot,
  BibliographicReference,
  LanguageCode,
  PageVerificationStatus,
} from "@/types/atlas";

export function LiteratureWorkspace({
  initialSnapshot,
}: {
  initialSnapshot: AtlasSnapshot;
}) {
  const [references, setReferences] = useState<BibliographicReference[]>(
    initialSnapshot.references
  );
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<LanguageCode | "all">("all");
  const [sourceKind, setSourceKind] = useState<"all" | "primary" | "secondary">("all");
  const [verificationFilter, setVerificationFilter] = useState<
    PageVerificationStatus | "all"
  >("all");
  const [philosopherSlug, setPhilosopherSlug] = useState<string>("all");
  const [selectedRefId, setSelectedRefId] = useState<number | null>(
    initialSnapshot.references[0]?.id ?? null
  );

  const [searchState, setSearchState] = useState<"idle" | "loading" | "error">("idle");
  const [searchError, setSearchError] = useState<string | null>(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [formState, setFormState] = useState({
    citation_key: "",
    entry_type: "book" as "book" | "article" | "incollection" | "edition",
    title: "",
    original_title: "",
    authors_raw: "",
    publication_year: 2020,
    publisher: "",
    place: "",
    container_title: "",
    volume: "",
    issue: "",
    page_verification_status: "section_only" as PageVerificationStatus,
    pages_verified: "",
    structural_locator: "",
    language: "de" as LanguageCode,
    doi: "",
    isbn: "",
    verification_provenance: "",
  });
  const [submitStatus, setSubmitStatus] = useState<{
    kind: "idle" | "submitting" | "success" | "error";
    message?: string;
  }>({ kind: "idle" });

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && drawerOpen) {
        setDrawerOpen(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  async function runServerSearch(e?: React.FormEvent) {
    if (e) e.preventDefault();
    setSearchState("loading");
    setSearchError(null);
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (language !== "all") params.set("lang", language);
      if (sourceKind !== "all") params.set("kind", sourceKind);
      if (verificationFilter !== "all") params.set("verification", verificationFilter);
      if (philosopherSlug !== "all") params.set("philosopher", philosopherSlug);

      const res = await fetch(`/api/literature?${params.toString()}`);
      const payload = (await res.json()) as {
        results?: BibliographicReference[];
        error?: string;
      };
      if (!res.ok || !payload.results) {
        throw new Error(payload.error || "Literature query failed.");
      }
      setReferences(payload.results);
      setSelectedRefId(payload.results[0]?.id ?? null);
      setSearchState("idle");
    } catch (err) {
      setSearchState("error");
      setSearchError(
        err instanceof Error ? err.message : "Could not query literature database."
      );
    }
  }

  function resetFilters() {
    setQuery("");
    setLanguage("all");
    setSourceKind("all");
    setVerificationFilter("all");
    setPhilosopherSlug("all");
    setReferences(initialSnapshot.references);
    setSelectedRefId(initialSnapshot.references[0]?.id ?? null);
    setSearchState("idle");
    setSearchError(null);
  }

  const selectedRef = useMemo(
    () => references.find((r) => r.id === selectedRefId) ?? references[0] ?? null,
    [references, selectedRefId]
  );

  const linkedPrimary = useMemo(
    () =>
      selectedRef
        ? initialSnapshot.primaryTexts.find(
            (pt) => pt.bibliographic_ref_id === selectedRef.id
          ) ?? null
        : null,
    [initialSnapshot.primaryTexts, selectedRef]
  );

  const linkedSecondary = useMemo(
    () =>
      selectedRef
        ? initialSnapshot.secondaryLiterature.find(
            (sl) => sl.bibliographic_ref_id === selectedRef.id
          ) ?? null
        : null,
    [initialSnapshot.secondaryLiterature, selectedRef]
  );

  const linkedArguments = useMemo(() => {
    if (!selectedRef) return [];
    return initialSnapshot.argumentsList.filter(
      (arg) =>
        (linkedPrimary && arg.primary_text_id === linkedPrimary.id) ||
        (linkedSecondary && arg.secondary_lit_id === linkedSecondary.id)
    );
  }, [initialSnapshot.argumentsList, linkedPrimary, linkedSecondary, selectedRef]);

  async function handleAddReference(e: React.FormEvent) {
    e.preventDefault();
    setSubmitStatus({ kind: "submitting" });
    try {
      const authors = formState.authors_raw
        .split(";")
        .map((a) => a.trim())
        .filter(Boolean);

      const res = await fetch("/api/literature", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          citation_key: formState.citation_key,
          entry_type: formState.entry_type,
          title: formState.title,
          original_title: formState.original_title || null,
          authors,
          publication_year: Number(formState.publication_year),
          publisher: formState.publisher || null,
          place: formState.place || null,
          container_title: formState.container_title || null,
          volume: formState.volume || null,
          issue: formState.issue || null,
          page_verification_status: formState.page_verification_status,
          pages_verified:
            formState.page_verification_status === "verified_edition"
              ? formState.pages_verified
              : null,
          structural_locator: formState.structural_locator || null,
          language: formState.language,
          doi: formState.doi || null,
          isbn: formState.isbn || null,
          verification_provenance: formState.verification_provenance,
        }),
      });
      const data = (await res.json()) as {
        entry?: BibliographicReference;
        error?: string;
      };
      if (!res.ok || !data.entry) {
        throw new Error(data.error || "Reference validation failed.");
      }

      const nextList = [...references, data.entry].sort(
        (a, b) => a.publication_year - b.publication_year
      );
      setReferences(nextList);
      setSelectedRefId(data.entry.id);
      setDrawerOpen(false);
      setSubmitStatus({
        kind: "success",
        message: `Added verified reference [${data.entry.citation_key}] to PostgreSQL.`,
      });
    } catch (err) {
      setSubmitStatus({
        kind: "error",
        message: err instanceof Error ? err.message : "Could not save reference.",
      });
    }
  }

  const exportQuerySuffix = useMemo(() => {
    const p = new URLSearchParams();
    if (query.trim()) p.set("q", query.trim());
    if (language !== "all") p.set("lang", language);
    const s = p.toString();
    return s ? `&${s}` : "";
  }, [query, language]);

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
            § 02 · Primary Texts, Secondary Scholarship &amp; Citation Registry
          </span>
          <h1 className="font-editorial text-3xl font-semibold m-0">
            Searchable Literature &amp; Critical Editions
          </h1>
          <p
            className="text-sm max-w-3xl m-0"
            style={{ color: "var(--ink-secondary)" }}
          >
            Full-text PostgreSQL search across French, German, and English works.
            Monographs with edition-variable pagination record exact structural chapters
            rather than fabricated page numbers.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setSubmitStatus({ kind: "idle" });
              setDrawerOpen(true);
            }}
            className="btn-rubric"
          >
            Register Verified Source
          </button>
          <a
            href={`/api/export?format=bibtex${exportQuerySuffix}`}
            className="btn-outline inline-flex items-center no-underline"
          >
            Export BibTeX (.bib)
          </a>
        </div>
      </header>

      {submitStatus.kind === "success" && (
        <div
          role="status"
          className="folio-panel px-4 py-3 text-sm border"
          style={{ borderColor: "var(--border-strong)" }}
        >
          ✓ {submitStatus.message}
        </div>
      )}

      {/* Search & Facet Bar */}
      <form
        onSubmit={runServerSearch}
        className="folio-panel p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end"
      >
        <label className="sm:col-span-2 block text-xs font-semibold">
          Full-Text Query (Title, Author, Term, Key)
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g., Phénoménologie, Leib, Csordas, efficacité"
            className="control-input w-full mt-1"
          />
        </label>

        <label className="block text-xs font-semibold">
          Language
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as LanguageCode | "all")}
            className="control-input w-full mt-1"
          >
            <option value="all">All Languages</option>
            <option value="fr">French (fr)</option>
            <option value="de">German (de)</option>
            <option value="en">English (en)</option>
          </select>
        </label>

        <label className="block text-xs font-semibold">
          Corpus Tier
          <select
            value={sourceKind}
            onChange={(e) =>
              setSourceKind(e.target.value as "all" | "primary" | "secondary")
            }
            className="control-input w-full mt-1"
          >
            <option value="all">All Sources</option>
            <option value="primary">Primary Philosophical Works</option>
            <option value="secondary">Secondary Scholarship</option>
          </select>
        </label>

        <label className="block text-xs font-semibold">
          Thinker
          <select
            value={philosopherSlug}
            onChange={(e) => setPhilosopherSlug(e.target.value)}
            className="control-input w-full mt-1"
          >
            <option value="all">All Thinkers</option>
            {initialSnapshot.philosophers.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.full_name}
              </option>
            ))}
          </select>
        </label>

        <div className="flex gap-2">
          <button type="submit" className="btn-rubric flex-1">
            Filter
          </button>
          <button type="button" onClick={resetFilters} className="btn-outline">
            Reset
          </button>
        </div>
      </form>

      {/* States: Loading / Error / Empty / Data Split-View */}
      {searchState === "loading" && (
        <div role="status" className="folio-panel p-6 text-sm">
          Searching PostgreSQL full-text `tsvector` index...
        </div>
      )}

      {searchState === "error" && (
        <div
          role="alert"
          className="folio-panel p-6 border-2 space-y-3"
          style={{ borderColor: "var(--accent-rubric)" }}
        >
          <p className="font-semibold m-0">Literature search failed: {searchError}</p>
          <button type="button" onClick={() => runServerSearch()} className="btn-outline">
            Retry Search
          </button>
        </div>
      )}

      {searchState === "idle" && references.length === 0 && (
        <div className="folio-panel p-8 space-y-3">
          <h2 className="font-editorial text-xl m-0">
            No bibliographic records match the active filters.
          </h2>
          <p className="text-sm m-0" style={{ color: "var(--ink-secondary)" }}>
            Clear the active language, thinker, or keyword filters, or register a newly
            verified primary/secondary work into the corpus.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button type="button" onClick={resetFilters} className="btn-rubric">
              Clear All Filters
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="btn-outline"
            >
              Register Verified Source
            </button>
          </div>
        </div>
      )}

      {references.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Reference List Table */}
          <div className="lg:col-span-7 folio-elevated overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr
                  className="border-b text-xs uppercase tracking-wider"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-subtle)",
                    color: "var(--ink-muted)",
                  }}
                >
                  <th className="py-3 px-3.5">Year / Lang</th>
                  <th className="py-3 px-3.5">Work &amp; Authors</th>
                  <th className="py-3 px-3.5">Locator Verification</th>
                </tr>
              </thead>
              <tbody
                className="divide-y"
                style={{ borderColor: "var(--border-subtle)" }}
              >
                {references.map((ref) => {
                  const selected = selectedRef?.id === ref.id;
                  const creators =
                    ref.authors.length > 0
                      ? ref.authors.join(", ")
                      : ref.editors.join(", ") + " (eds.)";
                  return (
                    <tr
                      key={ref.id}
                      onClick={() => setSelectedRefId(ref.id)}
                      className="cursor-pointer transition-colors"
                      style={{
                        backgroundColor: selected
                          ? "var(--accent-rubric-soft)"
                          : "transparent",
                      }}
                    >
                      <td className="py-3 px-3.5 align-top whitespace-nowrap">
                        <div className="font-citation font-semibold">
                          {ref.publication_year}
                        </div>
                        <span
                          className="font-citation text-xs uppercase"
                          style={{ color: "var(--ink-muted)" }}
                        >
                          {ref.language} · {ref.source_kind ?? ref.entry_type}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 align-top space-y-1">
                        <button
                          type="button"
                          onClick={() => setSelectedRefId(ref.id)}
                          className="text-left font-editorial font-semibold text-base bg-transparent border-0 p-0 cursor-pointer underline-offset-2 hover:underline"
                          style={{ color: "var(--ink-primary)" }}
                        >
                          {ref.title}
                        </button>
                        <div
                          className="text-xs"
                          style={{ color: "var(--ink-secondary)" }}
                        >
                          {creators}
                          {ref.container_title ? ` · In ${ref.container_title}` : ""}
                          {ref.publisher ? ` · ${ref.publisher}` : ""}
                        </div>
                        <div
                          className="font-citation text-xs"
                          style={{ color: "var(--accent-rubric)" }}
                        >
                          [{ref.citation_key}]
                        </div>
                      </td>
                      <td className="py-3 px-3.5 align-top">
                        <PageVerificationBadge
                          status={ref.page_verification_status}
                          pages={ref.pages_verified}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Critical Edition & Source Traceability Inspector */}
          {selectedRef && (
            <aside
              aria-label="Selected source dossier"
              className="lg:col-span-5 folio-panel p-5 space-y-4"
            >
              <div className="space-y-1.5 pb-3 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                <span
                  className="font-citation text-xs font-semibold"
                  style={{ color: "var(--accent-rubric)" }}
                >
                  [{selectedRef.citation_key}] · {selectedRef.entry_type.toUpperCase()}
                </span>
                <h2 className="font-editorial text-xl font-semibold m-0">
                  {selectedRef.title}
                </h2>
                {selectedRef.original_title &&
                  selectedRef.original_title !== selectedRef.title && (
                    <p
                      className="text-xs italic m-0"
                      style={{ color: "var(--ink-secondary)" }}
                    >
                      Original title: {selectedRef.original_title}
                    </p>
                  )}
              </div>

              <dl className="space-y-2 text-xs m-0">
                <div>
                  <dt className="font-semibold">Locator &amp; Pagination Rule</dt>
                  <dd className="m-0 pt-0.5" style={{ color: "var(--ink-secondary)" }}>
                    {selectedRef.pages_verified
                      ? `Verified print pages: pp. ${selectedRef.pages_verified}`
                      : `Structural locator: ${selectedRef.structural_locator ?? "Complete work"}`}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold">Provenance &amp; Catalog Verification</dt>
                  <dd className="m-0 pt-0.5" style={{ color: "var(--ink-secondary)" }}>
                    {selectedRef.verification_provenance}
                    {selectedRef.doi && (
                      <>
                        {" · "}
                        <a
                          href={`https://doi.org/${selectedRef.doi}`}
                          target="_blank"
                          rel="noreferrer"
                          style={{ color: "var(--accent-rubric)" }}
                        >
                          DOI: {selectedRef.doi}
                        </a>
                      </>
                    )}
                    {selectedRef.openalex_id && (
                      <>
                        {" · "}
                        <a
                          href={selectedRef.openalex_id}
                          target="_blank"
                          rel="noreferrer"
                          style={{ color: "var(--accent-rubric)" }}
                        >
                          OpenAlex Record
                        </a>
                      </>
                    )}
                  </dd>
                </div>
                {selectedRef.edition_note && (
                  <div>
                    <dt className="font-semibold">Critical Edition Note</dt>
                    <dd className="m-0 pt-0.5" style={{ color: "var(--ink-secondary)" }}>
                      {selectedRef.edition_note}
                    </dd>
                  </div>
                )}
              </dl>

              {linkedPrimary && (
                <div className="space-y-3 pt-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                  <div className="folio-elevated p-3.5 space-y-1.5">
                    <EpistemicBadge status="established_scholarship" />
                    <p className="text-xs leading-relaxed m-0">
                      {linkedPrimary.core_thesis_established}
                    </p>
                  </div>
                  <div className="folio-elevated p-3.5 space-y-1.5">
                    <EpistemicBadge status="working_interpretation" />
                    <p className="text-xs leading-relaxed m-0">
                      {linkedPrimary.interpretive_relevance_note}
                    </p>
                  </div>
                </div>
              )}

              {linkedSecondary && (
                <div className="space-y-3 pt-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                  <p className="text-xs font-semibold m-0">
                    Methodological Lens: {linkedSecondary.methodological_lens}
                  </p>
                  <div className="folio-elevated p-3.5 space-y-1.5">
                    <EpistemicBadge status="established_scholarship" />
                    <p className="text-xs leading-relaxed m-0">
                      {linkedSecondary.established_contribution_summary}
                    </p>
                  </div>
                  <div className="folio-elevated p-3.5 space-y-1.5">
                    <EpistemicBadge status="working_interpretation" />
                    <p className="text-xs leading-relaxed m-0">
                      {linkedSecondary.critical_assessment_for_project}
                    </p>
                  </div>
                </div>
              )}

              {linkedArguments.length > 0 && (
                <div className="pt-2 border-t space-y-2" style={{ borderColor: "var(--border-subtle)" }}>
                  <h3 className="font-editorial text-sm font-semibold m-0">
                    Grounded Philosophical Arguments ({linkedArguments.length})
                  </h3>
                  <ul className="space-y-1.5 list-none p-0 m-0 text-xs">
                    {linkedArguments.map((arg) => (
                      <li key={arg.id} className="folio-elevated p-2.5">
                        <strong>{arg.title}</strong> ({arg.structural_locator})
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          )}
        </div>
      )}

      {/* Modal Dialog for Adding a Verified Reference (Closable via Escape) */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="register-ref-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(22, 21, 20, 0.65)" }}
        >
          <div className="folio-elevated w-full max-w-2xl max-h-[90dvh] overflow-y-auto p-6 space-y-4">
            <div className="flex items-center justify-between gap-3 border-b pb-3" style={{ borderColor: "var(--border-subtle)" }}>
              <h2 id="register-ref-title" className="font-editorial text-xl m-0">
                Register Verified Bibliographic Source
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="btn-outline text-xs"
              >
                Close (Esc)
              </button>
            </div>

            {submitStatus.kind === "error" && (
              <div
                role="alert"
                className="folio-panel p-3 text-xs border-2"
                style={{ borderColor: "var(--accent-rubric)" }}
              >
                {submitStatus.message}
              </div>
            )}

            <form onSubmit={handleAddReference} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <label className="block font-semibold">
                Citation Key (lowercase-hyphen)
                <input
                  type="text"
                  required
                  placeholder="e.g., barbaras-2004-being"
                  value={formState.citation_key}
                  onChange={(e) =>
                    setFormState({ ...formState, citation_key: e.target.value })
                  }
                  className="control-input w-full mt-1"
                />
              </label>

              <label className="block font-semibold">
                Entry Type
                <select
                  value={formState.entry_type}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      entry_type: e.target.value as
                        | "book"
                        | "article"
                        | "incollection"
                        | "edition",
                    })
                  }
                  className="control-input w-full mt-1"
                >
                  <option value="book">Book / Monograph</option>
                  <option value="article">Journal Article</option>
                  <option value="incollection">Book Chapter</option>
                  <option value="edition">Critical Translation / Edition</option>
                </select>
              </label>

              <label className="sm:col-span-2 block font-semibold">
                Work Title
                <input
                  type="text"
                  required
                  placeholder="Enter exact title from title page or DOI record"
                  value={formState.title}
                  onChange={(e) =>
                    setFormState({ ...formState, title: e.target.value })
                  }
                  className="control-input w-full mt-1"
                />
              </label>

              <label className="block font-semibold">
                Authors (semicolon-separated)
                <input
                  type="text"
                  required
                  placeholder="e.g., Renaud Barbaras"
                  value={formState.authors_raw}
                  onChange={(e) =>
                    setFormState({ ...formState, authors_raw: e.target.value })
                  }
                  className="control-input w-full mt-1"
                />
              </label>

              <div className="grid grid-cols-2 gap-2">
                <label className="block font-semibold">
                  Year
                  <input
                    type="number"
                    required
                    min={1600}
                    max={2100}
                    value={formState.publication_year}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        publication_year: Number(e.target.value),
                      })
                    }
                    className="control-input w-full mt-1"
                  />
                </label>

                <label className="block font-semibold">
                  Language
                  <select
                    value={formState.language}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        language: e.target.value as LanguageCode,
                      })
                    }
                    className="control-input w-full mt-1"
                  >
                    <option value="fr">fr</option>
                    <option value="de">de</option>
                    <option value="en">en</option>
                  </select>
                </label>
              </div>

              <label className="block font-semibold">
                Page Verification Status
                <select
                  value={formState.page_verification_status}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      page_verification_status: e.target
                        .value as PageVerificationStatus,
                    })
                  }
                  className="control-input w-full mt-1"
                >
                  <option value="section_only">
                    section_only (Structural chapter locator, omit pages)
                  </option>
                  <option value="verified_edition">
                    verified_edition (Exact pages verified in hand/DOI)
                  </option>
                  <option value="unverified_omitted">
                    unverified_omitted (No pagination stored)
                  </option>
                </select>
              </label>

              {formState.page_verification_status === "verified_edition" ? (
                <label className="block font-semibold">
                  Verified Page Span
                  <input
                    type="text"
                    required
                    placeholder="e.g., 14-39"
                    value={formState.pages_verified}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        pages_verified: e.target.value,
                      })
                    }
                    className="control-input w-full mt-1"
                  />
                </label>
              ) : (
                <label className="block font-semibold">
                  Structural Locator (Part / Chapter / §)
                  <input
                    type="text"
                    placeholder="e.g., Part I, Ch. 2"
                    value={formState.structural_locator}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        structural_locator: e.target.value,
                      })
                    }
                    className="control-input w-full mt-1"
                  />
                </label>
              )}

              <label className="block font-semibold">
                Publisher or Journal Title
                <input
                  type="text"
                  placeholder="e.g., Vrin / Northwestern University Press"
                  value={formState.publisher}
                  onChange={(e) =>
                    setFormState({ ...formState, publisher: e.target.value })
                  }
                  className="control-input w-full mt-1"
                />
              </label>

              <label className="block font-semibold">
                DOI (optional, verified only)
                <input
                  type="text"
                  placeholder="e.g., 10.3406/rhr.1949.5632"
                  value={formState.doi}
                  onChange={(e) =>
                    setFormState({ ...formState, doi: e.target.value })
                  }
                  className="control-input w-full mt-1"
                />
              </label>

              <label className="sm:col-span-2 block font-semibold">
                Verification Provenance (Required)
                <input
                  type="text"
                  required
                  placeholder="e.g., UB München OPAC record or verified Crossref DOI"
                  value={formState.verification_provenance}
                  onChange={(e) =>
                    setFormState({
                      ...formState,
                      verification_provenance: e.target.value,
                    })
                  }
                  className="control-input w-full mt-1"
                />
              </label>

              <div className="sm:col-span-2 flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitStatus.kind === "submitting"}
                  className="btn-rubric"
                >
                  {submitStatus.kind === "submitting"
                    ? "Validating & Saving..."
                    : "Save Verified Reference"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

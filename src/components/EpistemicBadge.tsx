import type { EpistemicStatus, PageVerificationStatus } from "@/types/atlas";

const EPISTEMIC_LABELS: Record<
  EpistemicStatus,
  { label: string; kind: "established" | "interpretive" }
> = {
  established_scholarship: {
    label: "Established Scholarship",
    kind: "established",
  },
  textual_paraphrase: {
    label: "Textual Exegesis",
    kind: "established",
  },
  working_interpretation: {
    label: "Working Interpretation",
    kind: "interpretive",
  },
  open_hypothesis: {
    label: "Open Hypothesis",
    kind: "interpretive",
  },
};

export function EpistemicBadge({ status }: { status: EpistemicStatus }) {
  const meta = EPISTEMIC_LABELS[status] ?? EPISTEMIC_LABELS.working_interpretation;
  const isEstablished = meta.kind === "established";

  return (
    <span
      className="inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-semibold rounded-[3px] border"
      style={{
        backgroundColor: isEstablished
          ? "var(--badge-established-bg)"
          : "var(--badge-interp-bg)",
        color: isEstablished
          ? "var(--badge-established-ink)"
          : "var(--badge-interp-ink)",
        borderColor: "var(--border-strong)",
      }}
    >
      <span aria-hidden="true">{isEstablished ? "§" : "Δ"}</span>
      <span>{meta.label}</span>
    </span>
  );
}

export function PageVerificationBadge({
  status,
  pages,
}: {
  status: PageVerificationStatus;
  pages?: string | null;
}) {
  if (status === "verified_edition" && pages) {
    return (
      <span
        className="font-citation inline-flex items-center px-2 py-0.5 text-xs rounded-[3px] border"
        style={{
          backgroundColor: "var(--badge-established-bg)",
          color: "var(--badge-established-ink)",
          borderColor: "var(--border-strong)",
        }}
      >
        Verified pp. {pages}
      </span>
    );
  }

  return (
    <span
      className="font-citation inline-flex items-center px-2 py-0.5 text-xs rounded-[3px] border"
      style={{
        backgroundColor: "var(--bg-surface)",
        color: "var(--ink-secondary)",
        borderColor: "var(--border-strong)",
      }}
    >
      Structural Locator (Edition-Independent)
    </span>
  );
}

"use client";

export default function WorkspaceError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div
      role="alert"
      className="folio-panel p-6 sm:p-8 space-y-4 border-2"
      style={{ borderColor: "var(--accent-rubric)" }}
    >
      <p
        className="font-citation text-xs font-semibold m-0"
        style={{ color: "var(--accent-rubric)" }}
      >
        Database or Workspace Error
      </p>
      <h2 className="font-editorial text-2xl m-0">
        The requested research view could not be loaded.
      </h2>
      <p className="text-sm m-0" style={{ color: "var(--ink-secondary)" }}>
        Cause: {error.message || "Unexpected error while querying the PostgreSQL repository."}
      </p>
      <div className="pt-2">
        <button type="button" onClick={reset} className="btn-rubric">
          Retry Database Query
        </button>
      </div>
    </div>
  );
}

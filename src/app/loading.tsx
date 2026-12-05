export default function LoadingWorkspace() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="folio-panel p-6 sm:p-8 space-y-3"
    >
      <p
        className="font-citation text-xs uppercase tracking-wider m-0"
        style={{ color: "var(--accent-rubric)" }}
      >
        Querying PostgreSQL Corpus
      </p>
      <h2 className="font-editorial text-xl m-0">
        Loading verified phenomenological records and relational indices...
      </h2>
      <p className="text-sm m-0" style={{ color: "var(--ink-secondary)" }}>
        Initializing trilingual taxonomy, bibliographic locators, and symbolic efficacy
        pathways from the local database engine.
      </p>
    </div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

const NAV_SECTIONS = [
  { href: "/", section: "§ 01", label: "Research Atlas Overview" },
  { href: "/literature", section: "§ 02", label: "Literature & Editions" },
  { href: "/concepts", section: "§ 03", label: "Trilingual Concept Graph" },
  { href: "/compare", section: "§ 04", label: "Philosopher Comparison" },
  { href: "/efficacy-map", section: "§ 05", label: "Symbolic Efficacy Map" },
  { href: "/agents", section: "§ 06", label: "Specialized AI Agents" },
  { href: "/export", section: "§ 07", label: "Bibliographic & Data Export" },
];

export function NavigationShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-dvh flex flex-col lg:flex-row">
      <a href="#main-workspace" className="skip-link">
        Skip to research workspace
      </a>

      {/* Mobile & Tablet Compact Editorial Header */}
      <header
        className="lg:hidden flex items-center justify-between gap-3 px-4 py-2.5 border-b sticky top-0 z-30"
        style={{
          backgroundColor: "var(--bg-paper)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div>
          <Link
            href="/"
            className="font-editorial text-lg font-semibold tracking-tight block"
            style={{ color: "var(--ink-primary)" }}
          >
            Phenomenology Atlas
          </Link>
          <p className="text-xs m-0" style={{ color: "var(--ink-muted)" }}>
            LMU Munich · Merleau-Ponty & Symbolic Efficacy
          </p>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-index-drawer"
            className="btn-outline inline-flex items-center gap-1.5"
          >
            <span aria-hidden="true">{mobileMenuOpen ? "✕" : "☰"}</span>
            <span>{mobileMenuOpen ? "Close" : "Index"}</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-index-drawer"
          aria-label="Mobile section index"
          className="lg:hidden border-b px-4 py-3 space-y-1.5"
          style={{
            backgroundColor: "var(--bg-surface)",
            borderColor: "var(--border-strong)",
          }}
        >
          {NAV_SECTIONS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="flex items-center gap-3 px-3 py-2.5 min-h-[44px] rounded-[3px] text-sm font-medium border"
                style={{
                  backgroundColor: active ? "var(--accent-rubric-soft)" : "transparent",
                  borderColor: active ? "var(--accent-rubric)" : "transparent",
                  color: active ? "var(--ink-primary)" : "var(--ink-secondary)",
                }}
              >
                <span
                  className="font-citation text-xs"
                  style={{ color: "var(--accent-rubric)" }}
                >
                  {item.section}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      )}

      {/* Desktop Archival Index Rail */}
      <aside
        className="hidden lg:flex lg:w-72 lg:shrink-0 lg:flex-col lg:justify-between border-r px-5 py-6"
        style={{
          backgroundColor: "var(--bg-surface)",
          borderColor: "var(--border-subtle)",
        }}
      >
        <div className="space-y-6">
          <div className="pb-5 border-b" style={{ borderColor: "var(--border-subtle)" }}>
            <Link
              href="/"
              className="font-editorial text-xl font-semibold leading-snug block"
              style={{ color: "var(--ink-primary)" }}
            >
              Phenomenology Research Atlas
            </Link>
            <p
              className="mt-2 text-xs leading-relaxed"
              style={{ color: "var(--ink-secondary)" }}
            >
              Efficacy of Religious Symbols from the Perspective of Embodiment
              (Maurice Merleau-Ponty · LMU München)
            </p>
          </div>

          <nav aria-label="Research workspace index" className="space-y-1.5">
            {NAV_SECTIONS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="flex items-center gap-3 px-3 py-2.5 min-h-[44px] rounded-[3px] text-sm transition-colors border"
                  style={{
                    backgroundColor: active ? "var(--bg-elevated)" : "transparent",
                    borderColor: active ? "var(--accent-rubric)" : "transparent",
                    color: active ? "var(--ink-primary)" : "var(--ink-secondary)",
                    fontWeight: active ? 600 : 500,
                  }}
                >
                  <span
                    className="font-citation text-xs shrink-0"
                    style={{ color: "var(--accent-rubric)" }}
                  >
                    {item.section}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div
          className="pt-5 border-t space-y-3 text-xs"
          style={{
            borderColor: "var(--border-subtle)",
            color: "var(--ink-muted)",
          }}
        >
          <ThemeToggle />
          <p className="m-0 leading-relaxed">
            Epistemic rule: Established scholarship (§) and working interpretations (Δ)
            are stored and rendered in separate columns. Unverified pagination is never
            invented.
          </p>
        </div>
      </aside>

      {/* Main Content Folio */}
      <main
        id="main-workspace"
        className="flex-1 min-w-0 px-4 py-6 sm:px-7 sm:py-8 lg:px-10 lg:py-9 max-w-7xl"
      >
        {children}
      </main>
    </div>
  );
}

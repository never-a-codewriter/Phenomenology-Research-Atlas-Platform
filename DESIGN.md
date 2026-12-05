# DESIGN.md: Phenomenology Research Atlas

## Identity & Mood
- **Product:** Phenomenology Research Atlas (LMU Munich Digital Humanities Platform)
- **Visual Language:** *Critical Edition Archival Studio*, drawing from European philosophical critical editions (Gallimard *Collection Tel*, Suhrkamp *suhrkamp taschenbuch wissenschaft*, Felix Meiner *Philosophische Bibliothek*).
- **Design Read:** Reading this as: academic digital humanities workbench for continental philosophy researchers, in a critical-edition archival editorial style, dial ENERGY 1 / RHYTHM 2 / MOTION 1.
- **Dial:** ENERGY 1 / RHYTHM 2 / MOTION 1

## Color System (Verified WCAG AA/AAA)
- **Light Theme (Archival Cotton & Iron-Gall Ink):**
  - Ground (`--bg-paper`): `#FAF7F2`
  - Inset Surface (`--bg-surface`): `#F3EFE6`
  - Primary Ink (`--ink-primary`): `#1C1917` (16.37:1 on `#FAF7F2`)
  - Secondary Ink (`--ink-secondary`): `#524B44` (8.03:1 on `#FAF7F2`, 7.47:1 on `#F3EFE6`)
  - Muted Metadata (`--ink-muted`): `#655D54` (6.05:1 on `#FAF7F2`, 5.64:1 on `#F3EFE6`)
  - Rubric Accent (`--accent-rubric`): `#8C1D24` (8.48:1 on `#FAF7F2`)
  - Control Border (`--border-strong`): `#766D63` (> 4.5:1 non-text contrast)
  - Structural Rule (`--border-subtle`): `#D6CFC4`
- **Dark Theme (Nocturnal Folio Slate & Vermilion):**
  - Ground (`--bg-paper`): `#161514`
  - Inset Surface (`--bg-surface`): `#201E1C`
  - Primary Ink (`--ink-primary`): `#EDEAE4` (15.19:1 on `#161514`)
  - Secondary Ink (`--ink-secondary`): `#B5ADA3` (8.23:1 on `#161514`, 7.49:1 on `#201E1C`)
  - Muted Metadata (`--ink-muted`): `#948B80` (> 5.3:1 on `#161514`)
  - Rubric Accent (`--accent-rubric`): `#E87A64` (6.43:1 on `#161514`)
  - Control Border (`--border-strong`): `#8A8178` (4.77:1 on `#161514`)
  - Structural Rule (`--border-subtle`): `#332F2B`

## Typography & Identity Motif
- **Display & Philosophical Excerpts (`--font-serif`):** Editorial serif (`Georgia`, `Cambria`, `Times New Roman` fallback stack with Google Fonts `Newsreader` when online) chosen to render polytonic Greek, German umlauts, and italicized French phenomenological terms with book-grade legibility.
- **UI & Dense Data Tables (`--font-sans`):** Humanist sans (`Source Sans 3`, `Segoe UI`, system-ui) chosen so dense filter controls, facet chips, and comparison matrices remain legible at 13px-15px.
- **Citation Keys & Taxonomy Codes (`--font-mono`):** Tabular monospace (`JetBrains Mono`, `Consolas`, monospace) restricted strictly to BibTeX keys, structural section locators, and research question codes (`RQ-01`).
- **Identity Motif:** Marginalia section numbers (`§ 01`, `§ 02`), trilingual lexical strips (`EN · FR · DE`), and explicit epistemic provenance stamps (`[Established Scholarship]` vs. `[Working Interpretation]`).

## One-Line Decision Ledger (R-31)
- **Why this color palette:** Warm archival paper (`#FAF7F2`) and manuscript rubric carmine (`#8C1D24`) reduce glare during multi-hour close reading while evoking European print critical editions without decorative gradients.
- **Why this layout:** An editorial index rail paired with asymmetric split-pane inspection lets a scholar compare primary passages, trilingual concepts, and efficacy chains side by side without losing context.
- **Why this typography:** Pairing serif headings/excerpts with humanist sans tables separates philosophical prose from analytical metadata at a glance.
- **Why this spacing:** Tighter tabular density inside reference rows contrasts with generous 2rem-3rem structural margins between conceptual sections (`RHYTHM 2`).
- **Why structured tables and folio panels instead of uniform cards:** Bibliographic entries, philosopher comparisons, and efficacy pathways have distinct relational shapes and therefore use tables, comparative matrices, and flow columns rather than copy-paste feature cards.
- **Why native SVG diagrams:** Vector concept graphs and pathway maps keep multilingual labels crisp at any zoom level and allow full keyboard `Tab` focus on every philosophical node.
- **Why hover/focus state transitions only (`MOTION 1`):** Immediate border and focus-ring transitions confirm interactive selection without distracting from sustained philosophical reading.

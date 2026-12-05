# Phenomenology Research Atlas: Architecture & Implementation Plan

**Research Topic:** *The Efficacy of Religious Symbols from the Perspective of Phenomenology of Embodiment*  
**Academic Context:** LMU Munich (Ludwig-Maximilians-Universität München), Philosophy Specialization in Maurice Merleau-Ponty  
**Stage:** Stage 1 of 7 (Environment Audit & Complete Architecture Plan)

---

## 1. Environment Audit & Infrastructure Constraints

An inspection of the local Windows environment (`d:\Antigravity Project`) established the following baseline:

| Component | Detected Status | Architectural Implication |
| :--- | :--- | :--- |
| **Workspace Root** | `d:\Antigravity Project` (empty) | Project will reside in `d:\Antigravity Project\phenomenology-atlas\` to keep a clean project root with zero loose files. |
| **Node.js / npm** | `v24.21.0` / `npm 11.19.0` | Full support for Next.js App Router, TypeScript 5.x, Vitest, and modern ESM packages. |
| **Git** | `2.56.0.windows.2` (`never-a-codewriter`) | Local Git repository initialization, staged diffs, and manual review gates work natively. |
| **Python** | `3.14.8` | Available for auxiliary contrast-checking or data validation scripts if needed. |
| **Docker / Supabase CLI** | Not installed | Local Docker-based `supabase start` is unavailable without installing Docker Desktop. Solved cleanly via dual-mode Supabase + embedded PGlite (explained below). |
| **GitHub CLI (`gh`)** | Not installed | Standard `git remote` + HTTPS/SSH push will be used only after explicit user diff review. |
| **Cloud / API Env Vars** | None set (`SUPABASE_*`, `GEMINI_*` unset) | Application will run 100% locally out of the box at $0 cost, with plug-and-play `.env.local` support for Supabase Cloud Free Tier and optional LLM API keys. |

**Cloud Cost & Data Safety Guarantee ($0.00 Expected Cost):**
- **Zero Paid Google Cloud Resources:** This architecture provisions **no paid Google Cloud resources** (expected GCP cost: **$0.00**). No Cloud SQL, Cloud Run continuous instances, or Vertex AI endpoints will be created.
- **Avoidance of Continuously Running Cloud Servers:** Both Next.js and Supabase Free Tier ($0/month, automatically pauses on inactivity) avoid 24/7 VM billing.
- **Strict Data Hygiene:** Zero personal, medical, or insurance customer health data will ever be stored, mocked, or processed. All seed and test data strictly comprises public-domain philosophical metadata and scholarly analysis.

---

## 2. Technical Stack & Architectural Decisions (附中文技术概念解析)

1. **Dual-Mode PostgreSQL: Supabase + PGlite（双模 PostgreSQL 数据库架构：云端 Supabase 与本地内嵌式 PGlite）**
   - Write standard PostgreSQL DDL migrations once in `supabase/migrations/`. Connect via `@supabase/supabase-js` when cloud credentials are provided, and default locally/in tests to `@electric-sql/pglite`.
   - **中文解析：** `Supabase` 是基于开源关系型数据库 `PostgreSQL` 的后端服务平台；由于当前电脑未安装 Docker，无法运行传统的本地容器化 Supabase。`PGlite` 是编译为 WebAssembly（WASM）的**真实 PostgreSQL 引擎**，无需安装任何后台服务或 Docker，就能直接在 Node.js 进程和本地文件夹中执行完全相同的 SQL 建表语句、外键约束（Foreign Keys）和全文检索（Full-Text Search）。这样既保证了零成本离线可用，又能随时无缝切换到云端 Supabase 免费版。

2. **Next.js App Router & Server Components（Next.js 应用路由与服务端组件）**
   - Use Next.js (TypeScript) with React Server Components for read-heavy scholarly views and Route Handlers (`app/api/...`) for search, agent execution, and file exports.
   - **中文解析：** `Server Components`（服务端组件）允许页面在服务器端直接读取数据库并生成 HTML 发送给浏览器，减少前端打包体积并加快文献列表加载速度；`Route Handlers`（路由处理器）则是内置的轻量级后端 API 接口，无需额外维护独立的后端服务器。

3. **Row-Level Security, RLS（数据库行级安全策略）**
   - Include explicit Supabase RLS policies in the SQL migration scripts (`SELECT` public/authenticated read for scholarly catalog; write operations scoped to authenticated researcher role).
   - **中文解析：** `RLS`（行级安全策略）是 PostgreSQL 原生的权限控制机制，直接在数据库表级别规定“哪个用户能读取或修改哪一行数据”，防止前端暴露 `anon key`（匿名公钥）时发生未授权篡改。

4. **Epistemic Provenance & Citation Guardrail（认识论溯源字段与引文防幻觉护栏）**
   - Every analytical table includes an explicit `epistemic_status` enum (`established_scholarship`, `textual_paraphrase`, `working_interpretation`, `open_hypothesis`) and foreign keys to `bibliographic_references`. An application-level Citation Guardrail rejects any AI agent output referencing an unknown `citation_key` or an unverified page number.
   - **中文解析：** 数字人文平台最忌讳把“学界定论”与“研究者个人阐释”混为一谈，或由 AI 编造页码。通过在数据库层强制区分“既定学术共识（`established_scholarship`）”与“工作阐释/假说（`working_interpretation`）”，并配合引文校验护栏（Citation Guardrail），系统从数据结构上杜绝了虚构文献和伪造页码。

5. **Native Interactive SVG Graph + Tailwind CSS（原生可交互 SVG 知识图谱与原子化样式）**
   - Build the Concept Graph and Symbolic Efficacy Research Map with clean, keyboard-accessible React + SVG layout algorithms rather than heavy third-party WebGL graph bundles, styled with Tailwind CSS custom CSS variables.
   - **中文解析：** 使用原生 `SVG`（可缩放矢量图形）配合确定性的分层/力导向布局算法绘制概念关系图，不仅体积轻巧、文字清晰锐利（适合多语种哲学概念阅读），而且天然支持键盘 `Tab` 焦点切换与屏幕阅读器无障碍访问。

---

## 3. Relational Database Schema Summary (11 Domain Entities + 5 Junction/Audit Tables)

1. `bibliographic_references` (Canonical CSL/BibTeX source registry with strict `page_verification_status`)
2. `philosophers` (Biographical, institutional, and phenomenological stance profiles)
3. `primary_texts` (Original language titles, publication years, critical editions, structural divisions)
4. `secondary_literature` (+ `secondary_lit_philosophers` junction)
5. `philosophical_concepts` (12 core trilingual EN/FR/DE taxonomy nodes + hierarchical self-FK, separating `established_definition` and `project_interpretation`)
6. `arguments` (+ `argument_concepts` & `argument_links` junctions)
7. `religious_symbols` (Material substrate, sensory channels, conventional vs. embodied pregnancy analysis)
8. `bodily_practices` (Motor patterns, postural orientation, habit sedimentation)
9. `rituals` (Spatial-temporal frame, liturgical sequence, transformative aim)
10. `perceptual_experiences` (Sensory modalities, figure-ground organization, affective tonality)
11. `research_questions` (LMU research tracking, separating `established_state_of_art` from `working_hypothesis`)
12. `concept_relations` & `philosopher_concept_positions` (Graph edges and comparative philosopher matrix positions)
13. `symbolic_efficacy_pathways` & `agent_analysis_runs` (End-to-end efficacy chains and citation-audited agent logs)

---

## 4. Trilingual Conceptual Framework (12 Core Concepts)

1. **Embodiment**: FR *incarnation, corporéité* | DE *Leiblichkeit, Verkörperung*
2. **Lived Body**: FR *corps propre, corps vécu* | DE *Leib, Eigenleib* (vs. *Körper*)
3. **Perception**: FR *perception, primat de la perception, foi perceptive* | DE *Wahrnehmung, Wahrnehmungsglaube*
4. **Habit**: FR *habitude, sédimentation, schéma corporel* | DE *Gewohnheit, Habitualität, Körperschema*
5. **Gesture**: FR *geste, parole parlante* | DE *Gebärde, Geste, Ausdrucksbewegung*
6. **Motor Intentionality**: FR *intentionalité motrice, je peux, arc intentionnel* | DE *motorische Intentionalität, Ich kann*
7. **Affect**: FR *affectivité, tonalité affective* | DE *Affektivität, Befindlichkeit, Stimmung*
8. **Intersubjectivity**: FR *intersubjectivité, intercorporéité, accouplement* | DE *Intersubjektivität, Zwischenleiblichkeit, Paarung, Einfühlung*
9. **Flesh**: FR *chair, chair du monde, chiasme, réversibilité* | DE *Fleisch, Chiasmus, Reversibilität*
10. **Religious Symbol**: FR *symbole religieux, prégnance symbolique* | DE *religiöses Symbol, symbolische Prägnanz, Hierophanie*
11. **Ritual**: FR *rituel, rite, croyance par corps* | DE *Ritual, Ritus, leibliche Praxis*
12. **Symbolic Efficacy**: FR *efficacité symbolique* | DE *symbolische Wirksamkeit*

---

## 5. Specialized AI Agents (Part 3)

- **A. Literature Research Agent (`literature-research`)**: Queries verified references only; emits explicit structural locators when exact edition pagination is unverified.
- **B. Conceptual Analysis Agent (`conceptual-analysis`)**: Explicates EN/FR/DE conceptual nuances, splitting `[Established Scholarship]` from `[Phenomenological Interpretation]`.
- **C. Philosophical Criticism Agent (`philosophical-criticism`)**: Stress-tests claims across rival frameworks (Lévi-Strauss structuralism, Geertzian cognitivism, Asadian genealogy, Husserlian transcendental idealism, Merleau-Pontian embodiment).
- **D. Argument Mapping Agent (`argument-mapping`)**: Constructs formal/informal premise-conclusion graphs linked to database IDs.
- **E. Academic Writing Review Agent (`writing-review`)**: Audits seminar/thesis drafts for FR/DE terminological precision, exegetical vs. systematic clarity, and citation verification.

---

## 6. Staged Workflow (Stages 1 to 7)

- **Stage 1**: Environment inspection & complete implementation plan (Completed).
- **Stage 2**: PostgreSQL/Supabase schema migrations + verified trilingual seed corpus + dual-mode PGlite/Supabase repository.
- **Stage 3**: Next.js application backend, 5 specialized agents with Citation Guardrails, and BibTeX/CSL-JSON/Markdown/CSV exporters.
- **Stage 4**: Automated Vitest unit and integration test suite.
- **Stage 5**: Full relational integrity and epistemic provenance validation report.
- **Stage 6**: Responsive archival scholarly UI (Light/Dark themes, interactive SVG graphs, keyboard accessibility, mobile verification).
- **Stage 7**: Complete technical & methodological documentation + user diff review prior to GitHub commit.

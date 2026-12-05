# Phenomenology Research Atlas

**Research Topic:** *The Efficacy of Religious Symbols from the Perspective of Phenomenology of Embodiment*  
**Academic Specialization:** Maurice Merleau-Ponty · Ludwig-Maximilians-Universität München (LMU Munich)

A full-stack Digital Humanities research platform built with **TypeScript**, **Next.js (App Router)**, **PostgreSQL (Supabase + Embedded PGlite)**, and **Tailwind CSS**.

---

## 1. Core Capabilities

1. **18-Table Relational Research Database (`supabase/migrations/`)**: Covers `bibliographic_references`, `philosophers`, `primary_texts`, `secondary_literature`, `philosophical_concepts`, `arguments`, `religious_symbols`, `bodily_practices`, `rituals`, `perceptual_experiences`, `research_questions`, `symbolic_efficacy_pathways`, and `agent_analysis_runs`.
2. **12-Node Trilingual Conceptual Taxonomy (`EN · FR · DE`)**: Preserves exact French (*corps propre, chair, intentionalité motrice, habitude, efficacité symbolique*) and German (*Leib / Körper, Wahrnehmungsglaube, Zwischenleiblichkeit, symbolische Prägnanz, symbolische Wirksamkeit*) philosophical terminology.
3. **5 Citation-Guarded Specialized AI Agents (`/agents`)**:
   - **Agent A**: Literature Research Agent
   - **Agent B**: Conceptual Analysis Agent
   - **Agent C**: Philosophical Criticism Agent
   - **Agent D**: Argument Mapping Agent
   - **Agent E**: Academic Writing Review Agent
4. **7 Interactive Scholarly Workspaces**:
   - `§ 01` Research Overview & Editable LMU Thesis Questions (`/`)
   - `§ 02` Searchable Literature & Critical Editions Database (`/literature`)
   - `§ 03` Interactive Trilingual SVG Concept Graph & Pathfinder (`/concepts`)
   - `§ 04` Three-Way Philosopher Comparison Matrix (`/compare`)
   - `§ 05` 6-Stage Symbolic Efficacy Research Map (`/efficacy-map`)
   - `§ 06` Specialized AI Agent Studio (`/agents`)
   - `§ 07` Bibliographic (`BibTeX`, `CSL-JSON`) & Research Data (`Markdown`, `CSV`) Export Center (`/export`)

---

## 2. Technical Architecture & Chinese Explanations (核心架构与中文技术概念说明)

Every architectural choice favors simplicity, zero recurring cloud server fees (\$0.00 Google Cloud cost), and strict academic source traceability:

- **Dual-Mode PostgreSQL: Supabase Cloud + Embedded PGlite（双模 PostgreSQL 架构：云端 Supabase 与本地内嵌式 PGlite）**
  - **中文说明：** `Supabase` 是托管型的开源 `PostgreSQL` 关系数据库平台（提供 \$0/月免费额度，闲置自动休眠，无需持续付费运行虚拟机）。由于本地环境未必安装 Docker 容器服务，项目同时集成了 `@electric-sql/pglite`（编译为 WebAssembly 的真实 PostgreSQL 引擎）。未配置云端环境变量时，应用直接在本地 `./data/pglite` 目录运行完全相同的 SQL 建表脚本、外键约束和全文检索索引；一旦在 `.env.local` 填入 Supabase 密钥即可无缝切换至云端。
- **Row-Level Security, RLS（数据库行级安全策略）**
  - **中文说明：** 在 `002_rls_policies.sql` 中为全部 18 张表开启了 PostgreSQL 原生 `RLS` 策略，允许公开/匿名读取学术目录，但仅允许已认证的研究者身份（`authenticated`）执行写入与修改操作，从数据库底层防止未授权篡改。
- **PostgreSQL `tsvector` + `GIN` Full-Text Search（全文检索向量与倒排索引）**
  - **中文说明：** 相比低效的模糊匹配，数据库使用 PostgreSQL 原生的 `tsvector` 生成列配合 `GIN`（通用倒排索引）和 `'simple'` 多语种分词配置，确保法语、德语变音字符（如 `Phénoménologie`, `Religiösen`, `Leiblichkeit`）和英语术语都能高速检索。
- **Epistemic Provenance & Citation Guardrail（认识论溯源分层与引文防幻觉护栏）**
  - **中文说明：** 数据库在表结构层面将“学界既定共识（`established_scholarship`）”与“研究者工作阐释/假说（`working_interpretation`）”拆分为独立字段，并通过数据库 `CHECK` 约束和 `citationGuard.ts` 拦截任何未登记的文献键值或未经核实的页码，彻底杜绝虚构引文与伪造页码。
- **CSL-JSON & BibTeX Academic Interoperability（学术引文标准格式导出）**
  - **中文说明：** `CSL-JSON`（Citation Style Language JSON）与 `BibTeX` 是 Zotero、Citavi（慕尼黑大学常用文献管理软件）以及 LaTeX/Pandoc 排版的通用标准；CSV 导出内置 UTF-8 BOM 头（`\uFEFF`），确保德语和法语重音符号在 Windows Excel 中不会乱码。

---

## 3. Quick Start (Local Zero-Cost Setup)

```powershell
cd "d:\Antigravity Project\phenomenology-atlas"

# 1. Install dependencies
npm install

# 2. Validate relational integrity and epistemic rules against PostgreSQL
npm run validate:data

# 3. Run the automated Vitest test suite
npm test

# 4. Start the local development server (http://localhost:3000)
npm run dev

# 5. Build production bundle
npm run build
```

---

## 4. Connecting to Supabase Cloud Free Tier (Optional, \$0/month)

1. Create a free project at [supabase.com](https://supabase.com) (Free Tier: \$0/month, no paid Google Cloud resources involved).
2. Open the Supabase SQL Editor and run the three migration files in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_policies.sql`
   - `supabase/migrations/003_verified_seed.sql`
3. Copy `.env.example` to `.env.local` and fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Restart `npm run dev`. The header badge will automatically switch to `Supabase Cloud PostgreSQL`.

---

## 5. OpenAlex & License Notice

Verified bibliographic metadata and DOIs in `003_verified_seed.sql` were cross-checked via OpenAlex (`https://openalex.org/W4299517288`, `https://openalex.org/W2075222556`, `https://openalex.org/W2074477189`) and publisher catalog records. Please consult [OpenAlex Terms of Use](https://help.openalex.org/) and verify individual publisher licenses when reusing external metadata.

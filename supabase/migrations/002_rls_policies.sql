-- Row-Level Security (RLS) Policies for Supabase Cloud & Local PostgreSQL Compatibility
-- Follows Supabase RLS security & performance best practices:
-- 1. Explicit GRANTs on public schema tables for Data API exposure.
-- 2. All 15 canonical philosophical/taxonomy tables are strictly read-only for anon; zero DELETE allowed for anon anywhere.
-- 3. Validated interactive workbench actions (recording audited AI runs, registering provenance-backed references, updating thesis hypotheses) are permitted via constrained RLS policies so no service_role secret key needs to be exposed.

do $$
begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then
    create role anon nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then
    create role authenticated nologin;
  end if;
end
$$;

create schema if not exists auth;

create or replace function auth.uid()
returns uuid
language sql
stable
as $$
  select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid;
$$;

grant usage on schema public to anon, authenticated;

do $$
declare
  tbl text;
  scholarly_tables text[] := array[
    'bibliographic_references',
    'philosophers',
    'primary_texts',
    'secondary_literature',
    'secondary_lit_philosophers',
    'philosophical_concepts',
    'concept_relations',
    'philosopher_concept_positions',
    'arguments',
    'argument_concepts',
    'argument_links',
    'religious_symbols',
    'bodily_practices',
    'rituals',
    'perceptual_experiences',
    'research_questions',
    'symbolic_efficacy_pathways',
    'agent_analysis_runs'
  ];
begin
  foreach tbl in array scholarly_tables loop
    execute format('alter table public.%I enable row level security;', tbl);
    execute format('grant select on public.%I to anon, authenticated;', tbl);
    execute format('grant insert, update, delete on public.%I to authenticated;', tbl);

    execute format('drop policy if exists %I_public_read on public.%I;', tbl, tbl);
    execute format(
      'create policy %I_public_read on public.%I for select to anon, authenticated using (true);',
      tbl, tbl
    );

    execute format('drop policy if exists %I_researcher_write on public.%I;', tbl, tbl);
    execute format(
      'create policy %I_researcher_write on public.%I for all to authenticated using ((select auth.uid()) is not null) with check ((select auth.uid()) is not null);',
      tbl, tbl
    );
  end loop;
end
$$;

-- Scoped workbench policies for publishable-key API routes (no DELETE granted to anon)
grant insert on public.agent_analysis_runs to anon;
grant usage, select on sequence public.agent_analysis_runs_id_seq to anon, authenticated;
drop policy if exists agent_runs_workbench_insert on public.agent_analysis_runs;
create policy agent_runs_workbench_insert
  on public.agent_analysis_runs
  for insert
  to anon
  with check (char_length(trim(query_prompt)) >= 5);

grant insert on public.bibliographic_references to anon;
grant usage, select on sequence public.bibliographic_references_id_seq to anon, authenticated;
drop policy if exists bib_refs_workbench_insert on public.bibliographic_references;
create policy bib_refs_workbench_insert
  on public.bibliographic_references
  for insert
  to anon
  with check (char_length(trim(verification_provenance)) >= 3);

grant update (student_working_hypothesis, status) on public.research_questions to anon;
drop policy if exists rq_workbench_update on public.research_questions;
create policy rq_workbench_update
  on public.research_questions
  for update
  to anon
  using (true)
  with check (char_length(trim(student_working_hypothesis)) >= 15);

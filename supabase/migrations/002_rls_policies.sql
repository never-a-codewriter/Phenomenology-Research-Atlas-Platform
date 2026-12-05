-- Row-Level Security (RLS) Policies for Supabase Cloud & Local PostgreSQL Compatibility
-- Wraps auth checks in scalar subqueries per Supabase RLS performance best practices.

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

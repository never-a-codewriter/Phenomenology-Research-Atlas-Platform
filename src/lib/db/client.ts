import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

declare global {
  // Preserve single PGlite handle across Next.js dev HMR reloads to avoid directory lock contention.
  var __atlasPglitePromise: Promise<PGlite> | undefined;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim()
  );
}

export function getSupabaseClient(): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  if (!url || !key) {
    throw new Error("Supabase environment variables are not configured.");
  }
  return createClient(url, key, {
    auth: { persistSession: false },
  });
}

async function initPgliteInstance(customDataDir?: string): Promise<PGlite> {
  const isTest = Boolean(process.env.VITEST) || customDataDir === "memory://";
  const isServerless = Boolean(process.env.VERCEL);
  const targetDir = isTest
    ? undefined
    : customDataDir ||
      (isServerless
        ? path.join(os.tmpdir(), "phenomenology-atlas-pglite")
        : path.join(process.cwd(), "data", "pglite"));

  if (targetDir) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const db = targetDir ? new PGlite(targetDir) : new PGlite();
  await db.waitReady;

  const migrationsDir = path.join(process.cwd(), "supabase", "migrations");
  const checkRes = await db.query<{ exists: boolean }>(
    `select exists (
       select 1 from information_schema.tables
       where table_schema = 'public' and table_name = 'bibliographic_references'
     ) as exists;`
  );

  const schemaExists = checkRes.rows[0]?.exists === true;
  if (!schemaExists) {
    const files = [
      "001_initial_schema.sql",
      "002_rls_policies.sql",
      "003_verified_seed.sql",
    ];
    for (const file of files) {
      const sql = fs.readFileSync(path.join(migrationsDir, file), "utf8");
      await db.exec(sql);
    }
  } else {
    const countRes = await db.query<{ count: string }>(
      `select count(*)::text as count from bibliographic_references;`
    );
    if (Number(countRes.rows[0]?.count ?? "0") === 0) {
      const seedSql = fs.readFileSync(
        path.join(migrationsDir, "003_verified_seed.sql"),
        "utf8"
      );
      await db.exec(seedSql);
    }
  }

  return db;
}

export async function getLocalPglite(): Promise<PGlite> {
  if (!globalThis.__atlasPglitePromise) {
    globalThis.__atlasPglitePromise = initPgliteInstance();
  }
  return globalThis.__atlasPglitePromise;
}

export async function createIsolatedTestPglite(): Promise<PGlite> {
  return initPgliteInstance("memory://");
}

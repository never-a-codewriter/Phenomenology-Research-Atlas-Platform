import { NextResponse } from "next/server";
import { getAtlasSnapshot } from "@/lib/db/repository";

export async function GET() {
  try {
    const snapshot = await getAtlasSnapshot();
    return NextResponse.json(snapshot, { status: 200 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load research atlas snapshot.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

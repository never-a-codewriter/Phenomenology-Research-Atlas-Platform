import { ExportWorkspace } from "@/components/ExportWorkspace";
import { getAtlasSnapshot } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export default async function ExportPage() {
  const snapshot = await getAtlasSnapshot();
  return <ExportWorkspace initialSnapshot={snapshot} />;
}

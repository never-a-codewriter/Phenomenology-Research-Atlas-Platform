import { LiteratureWorkspace } from "@/components/LiteratureWorkspace";
import { getAtlasSnapshot } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export default async function LiteraturePage() {
  const snapshot = await getAtlasSnapshot();
  return <LiteratureWorkspace initialSnapshot={snapshot} />;
}

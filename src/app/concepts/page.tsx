import { ConceptGraphWorkspace } from "@/components/ConceptGraphWorkspace";
import { getAtlasSnapshot } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export default async function ConceptsPage() {
  const snapshot = await getAtlasSnapshot();
  return <ConceptGraphWorkspace initialSnapshot={snapshot} />;
}

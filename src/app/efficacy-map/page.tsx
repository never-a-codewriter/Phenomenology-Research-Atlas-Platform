import { EfficacyMapWorkspace } from "@/components/EfficacyMapWorkspace";
import { getAtlasSnapshot } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export default async function EfficacyMapPage() {
  const snapshot = await getAtlasSnapshot();
  return <EfficacyMapWorkspace initialSnapshot={snapshot} />;
}

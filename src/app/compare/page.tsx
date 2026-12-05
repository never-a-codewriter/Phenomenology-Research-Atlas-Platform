import { PhilosopherCompareWorkspace } from "@/components/PhilosopherCompareWorkspace";
import { getAtlasSnapshot } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export default async function ComparePage() {
  const snapshot = await getAtlasSnapshot();
  return <PhilosopherCompareWorkspace initialSnapshot={snapshot} />;
}

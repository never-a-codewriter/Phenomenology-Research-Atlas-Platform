import { DashboardClient } from "@/components/DashboardClient";
import { getAtlasSnapshot } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const snapshot = await getAtlasSnapshot();
  return <DashboardClient initialSnapshot={snapshot} />;
}

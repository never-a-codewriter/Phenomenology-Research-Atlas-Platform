import { AgentStudioWorkspace } from "@/components/AgentStudioWorkspace";
import { AGENT_DEFINITIONS } from "@/lib/agents";
import { getAtlasSnapshot } from "@/lib/db/repository";

export const dynamic = "force-dynamic";

export default async function AgentsPage() {
  const snapshot = await getAtlasSnapshot();
  return (
    <AgentStudioWorkspace
      initialSnapshot={snapshot}
      agentDefinitions={AGENT_DEFINITIONS}
    />
  );
}

/**
 * Agent awareness infrastructure for Antares components.
 *
 * Components register metadata (kind, label, actions, state, controls) with a
 * page-level manager. The snapshot() function reads the registry and returns a
 * serializable representation of every visible agent-aware component.
 *
 * Import from '@godaddy/antares/agent' in application code.
 */
export type { AgentComponentMeta, AgentSnapshotEntry } from './types.ts';
export { getAgentManager } from './registry.ts';
export { snapshot } from './snapshot.ts';
export { useAgentRegistration } from './use-agent-registration.ts';
export { getAccessibleName, getFieldLabel } from './accessible-name.ts';
export { registerAgentTools } from './webmcp.ts';

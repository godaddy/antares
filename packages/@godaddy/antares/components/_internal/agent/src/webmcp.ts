/**
 * Registers Antares agent tools with the browser's WebMCP API, making them
 * discoverable by AI agents via document.modelContext.getTools(). Requires
 * a browser with WebMCP support (Chrome 149+ with origin trial).
 *
 * Applications opt in by calling registerAgentTools() after importing the
 * agent entry point. Does nothing in browsers without WebMCP support.
 */
import { snapshot } from './snapshot.ts';

const SNAPSHOT_SCHEMA = {
  type: 'array',
  items: {
    type: 'object',
    properties: {
      ref: { type: 'string', description: 'Stable identifier for targeting this component' },
      kind: { type: 'string', description: 'ARIA role of the component' },
      label: { type: ['string', 'null'], description: 'Accessible name' },
      actions: { type: 'array', items: { type: 'string' }, description: 'Available action verbs' },
      state: { type: 'object', description: 'Current component state' },
      controls: { description: 'Lower-level elements inside this component' }
    }
  }
} as const;

export async function registerAgentTools(): Promise<void> {
  const toolManager = (window as unknown as { toolManager?: ToolManager }).toolManager;
  if (!toolManager) return;

  await toolManager.registerTool({
    name: 'antares_snapshot',
    execute: async function executeSnapshot() {
      return snapshot();
    },
    naturalLanguageProperties: {
      description:
        'Returns all visible agent-aware Antares components on the page. ' +
        'Each entry includes a kind (ARIA role), label (accessible name), ' +
        'available actions, current state, and optional lower-level controls.',
      inputSchema: { type: 'object', properties: {} },
      outputSchema: SNAPSHOT_SCHEMA
    }
  });
}

interface ToolManager {
  registerTool(tool: {
    name: string;
    execute: (input: unknown, options: { signal: AbortSignal }) => Promise<unknown>;
    naturalLanguageProperties: {
      title?: string;
      description: string;
      inputSchema: object;
      outputSchema: object;
    };
  }): Promise<void>;
}

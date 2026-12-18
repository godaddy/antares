// @ts-expect-error Manager production build uses classic JSX transform, needs React in scope
import React from 'react';
import { AddonPanel } from 'storybook/internal/components';
import { addons, types } from 'storybook/manager-api';
import { AgentPanel } from './panel.tsx';

const ADDON_ID = 'agent-panel';

addons.register(ADDON_ID, function registerAgentPanel() {
  addons.add(`${ADDON_ID}/panel`, {
    type: types.PANEL,
    title: 'Agent',
    render: function renderAgentPanel({ active }) {
      return (
        <AddonPanel active={!!active}>
          <AgentPanel />
        </AddonPanel>
      );
    }
  });
});

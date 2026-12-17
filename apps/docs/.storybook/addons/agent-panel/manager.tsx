import React from 'react';
import { AddonPanel } from 'storybook/internal/components';
import { addons, types } from 'storybook/manager-api';
import { AgentPanel } from './panel.tsx';
import { ADDON_ID, PANEL_ID } from './constants.ts';

addons.register(ADDON_ID, function registerAgentPanel() {
  addons.add(PANEL_ID, {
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

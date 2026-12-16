import React from 'react';
import { addons } from 'storybook/manager-api';
import { AgentPanel } from './panel.tsx';
import { ADDON_ID, PANEL_ID } from './constants.ts';

addons.register(ADDON_ID, function registerAgentPanel() {
  addons.addPanel(PANEL_ID, {
    title: 'Agent',
    render: function renderAgentPanel({ active }) {
      return active ? <AgentPanel /> : null;
    }
  });
});

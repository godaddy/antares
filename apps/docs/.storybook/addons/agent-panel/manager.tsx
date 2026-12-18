import { AddonPanel } from 'storybook/internal/components';
import { addons, types } from 'storybook/manager-api';

const ADDON_ID = 'agent-panel';

addons.register(ADDON_ID, function registerAgentPanel() {
  addons.add(`${ADDON_ID}/panel`, {
    type: types.PANEL,
    title: 'Agent',
    render: function renderAgentPanel({ active }) {
      return (
        <AddonPanel active={!!active}>
          <div style={{ padding: 16 }}>Agent panel loading...</div>
        </AddonPanel>
      );
    }
  });
});

import { useEffect } from 'react';
import type { Decorator } from '@storybook/react-vite';
import { addons } from 'storybook/preview-api';
import { snapshot } from '@godaddy/antares/agent';
import { EVENT_SNAPSHOT } from './constants.ts';

export const withAgentSnapshot: Decorator = function agentSnapshotDecorator(Story) {
  useEffect(function emitSnapshot() {
    const channel = addons.getChannel();
    const frame = requestAnimationFrame(function sendSnapshot() {
      channel.emit(EVENT_SNAPSHOT, snapshot());
    });
    return () => cancelAnimationFrame(frame);
  });

  return <Story />;
};

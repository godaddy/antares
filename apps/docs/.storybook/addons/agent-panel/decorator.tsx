import { useEffect } from 'react';
import type { Decorator } from '@storybook/react-vite';
import { addons } from 'storybook/preview-api';
import { STORY_RENDERED, STORY_ARGS_UPDATED } from 'storybook/internal/core-events';
import { snapshot, getAgentManager, registerAgentTools } from '@godaddy/antares/agent';
import { EVENT_SNAPSHOT } from './constants.ts';

registerAgentTools();

export const withAgentSnapshot: Decorator = function agentSnapshotDecorator(Story) {
  useEffect(function subscribeToChanges() {
    const channel = addons.getChannel();
    const manager = getAgentManager();

    function send() {
      channel.emit(EVENT_SNAPSHOT, snapshot());
    }

    send();
    const unsubscribe = manager.subscribe(send);
    channel.on(STORY_RENDERED, send);
    channel.on(STORY_ARGS_UPDATED, send);

    return () => {
      unsubscribe();
      channel.off(STORY_RENDERED, send);
      channel.off(STORY_ARGS_UPDATED, send);
    };
  }, []);

  return <Story />;
};

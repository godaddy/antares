'use client';
import { getComponentDocs, getExamples, getMeta, getStory } from '@bento/storybook-addon-helpers';
import { MetricsLockup, MetricsLockupInfo, MetricsLockupTrend } from './src/index.tsx';
import { PlaygroundExample } from './examples/metrics-lockup-playground.tsx';

export default getMeta({
  title: 'components/MetricsLockup'
});

export const Props = getComponentDocs(MetricsLockup);
export const MetricsLockupInfoProps = getComponentDocs(MetricsLockupInfo);
export const MetricsLockupTrendProps = getComponentDocs(MetricsLockupTrend);

export const Examples = getExamples('./examples');

export const Playground = getStory(PlaygroundExample, {
  args: {
    title: 'Total Revenue',
    titleInfo: 'Additional information about this metric.',
    value: '$1,234.56',
    description: 'vs. last month',
    compact: false,
    trend: undefined
  },
  argTypes: {
    title: {
      control: 'text',
      description: 'Title text displayed above the metric value'
    },
    titleInfo: {
      control: 'text',
      description: 'Tooltip content shown when the info icon is hovered or focused'
    },
    value: {
      control: 'text',
      description: 'The metric value to display'
    },
    description: {
      control: 'text',
      description: 'Descriptive text displayed below the metric value'
    },
    compact: {
      control: 'boolean',
      description: 'Places the value and description side by side in the Group'
    },
    trend: {
      control: 'select',
      options: [undefined, 'positive', 'negative', 'neutral'],
      description: 'Indicates the direction of change for the metric'
    }
  }
});

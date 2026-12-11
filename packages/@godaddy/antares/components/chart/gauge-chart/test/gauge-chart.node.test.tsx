import type { ReactElement } from 'react';
import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { CompositionControlsExample } from '../examples/composition-controls.tsx';
import { ContextDescriptionExample } from '../examples/context-description.tsx';
import { ContinuousExample } from '../examples/continuous.tsx';
import { DefaultExample } from '../examples/default.tsx';
import { DynamicDescriptionExample } from '../examples/dynamic-description.tsx';
import { PlaygroundExample } from '../examples/gauge-chart-playground.tsx';
import { MeterSemanticsExample } from '../examples/meter-semantics.tsx';
import { SegmentedExample } from '../examples/segmented.tsx';
import { VariantsExample } from '../examples/variants.tsx';
import { WithRangeLabelsExample } from '../examples/with-range-labels.tsx';

const SSR_EXAMPLES: Array<[string, ReactElement]> = [
  ['composition controls', <CompositionControlsExample key="composition-controls" />],
  ['continuous', <ContinuousExample key="continuous" />],
  ['context description', <ContextDescriptionExample key="context" />],
  ['basic', <DefaultExample key="basic" />],
  ['dynamic description', <DynamicDescriptionExample key="dynamic-description" />],
  [
    'playground',
    <PlaygroundExample
      key="playground"
      label="3/5"
      value={3}
      segments={5}
      rangeMin="Low"
      rangeMax="High"
      labelType="text"
      variant="warning"
      description="Risk"
      descriptionId="risk-description"
      width="118px"
    />
  ],
  ['meter semantics', <MeterSemanticsExample key="meter-semantics" />],
  ['segmented', <SegmentedExample key="segmented" />],
  ['variants', <VariantsExample key="variants" />],
  ['with-range-labels', <WithRangeLabelsExample key="with-range-labels" />]
];

describe('@godaddy/antares', function antares() {
  describe('#GaugeChart', function gaugeChartTests() {
    it.each(SSR_EXAMPLES)('renders %s example', function ssrSnapshot(_name, element) {
      const result = renderToString(element);
      expect(result).toMatchSnapshot();
    });
  });
});

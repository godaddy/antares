import { describe, expect, it } from 'vitest';
import { DefaultExample } from '../examples/default.tsx';
import { WithInfoExample } from '../examples/with-info.tsx';
import { WithTrendExample } from '../examples/with-trend.tsx';
import { CompactExample } from '../examples/compact.tsx';
import { PlaygroundExample } from '../examples/metrics-lockup-playground.tsx';
import { TypesExample } from '../examples/types.tsx';
import { OtherTooltipExample } from '../examples/other-tooltip.tsx';
import { OpenInfoTooltipExample } from '../examples/open-info-tooltip.tsx';
import { renderToString } from 'react-dom/server';

describe('@godaddy/antares', function antares() {
  describe('#MetricsLockup', function metricsLockupTests() {
    it('renders DefaultExample', function defaultExample() {
      expect(renderToString(<DefaultExample />)).toMatchSnapshot();
    });

    it('renders WithInfoExample', function withInfoExample() {
      expect(renderToString(<WithInfoExample />)).toMatchSnapshot();
    });

    it('renders WithTrendExample', function withTrendExample() {
      expect(renderToString(<WithTrendExample />)).toMatchSnapshot();
    });

    it('renders CompactExample', function compactExample() {
      expect(renderToString(<CompactExample />)).toMatchSnapshot();
    });

    it('renders PlaygroundExample', function playgroundExample() {
      expect(renderToString(<PlaygroundExample />)).toMatchSnapshot();
    });

    it('renders OtherTooltipExample', function otherTooltipExample() {
      expect(renderToString(<OtherTooltipExample />)).toMatchSnapshot();
    });

    it('renders OpenInfoTooltipExample', function openInfoTooltipExample() {
      expect(renderToString(<OpenInfoTooltipExample />)).toMatchSnapshot();
    });

    it('renders TypesExample', function typesExample() {
      expect(renderToString(<TypesExample />)).toMatchSnapshot();
    });
  });
});

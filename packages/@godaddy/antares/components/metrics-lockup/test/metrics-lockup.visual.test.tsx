import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { preloadTestIcons, resetHover } from '#test/utils/test-helpers.tsx';
import { DefaultExample } from '../examples/default.tsx';
import { WithInfoExample } from '../examples/with-info.tsx';
import { WithTrendExample } from '../examples/with-trend.tsx';
import { CompactExample } from '../examples/compact.tsx';

describe('@godaddy/antares', function antares() {
  beforeAll(preloadTestIcons);
  beforeEach(resetHover);
  // `page.viewport` persists across tests, so reset it for every one.
  beforeEach(async function resetViewport() {
    await page.viewport(414, 896);
  });

  describe('#MetricsLockup', function metricsLockupTests() {
    it('default example', async function defaultRender() {
      const { container } = await render(<DefaultExample />);
      await expect(container).toMatchScreenshot('default');
    });

    it('with info example', async function withInfoRender() {
      const { container } = await render(<WithInfoExample />);
      await expect(container).toMatchScreenshot('with-info');
    });

    it('with trend example', async function withTrendRender() {
      const { container } = await render(<WithTrendExample />);
      await expect(container).toMatchScreenshot('with-trend');
    });

    it('compact example', async function compactRender() {
      const { container } = await render(<CompactExample />);
      await expect(container).toMatchScreenshot('compact');
    });
  });
});

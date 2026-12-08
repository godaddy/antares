import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render } from 'vitest-browser-react';
import { preloadTestIcons, resetHover } from '#test/utils/test-helpers.tsx';
import { EditableExample } from '../examples/editable.tsx';
import { CellContentExample } from '../examples/cell-content.tsx';
import { ExpandableExample } from '../examples/expandable.tsx';
import { PlaygroundExample } from '../examples/table-playground.tsx';
import { VirtualizedExample } from '../examples/virtualized.tsx';

describe('@godaddy/antares', function packageTests() {
  describe('#Table', function tableTests() {
    beforeAll(preloadTestIcons);
    beforeEach(resetHover);

    afterEach(async function cleanupVisualFixture() {
      await cleanup();
      vi.unstubAllGlobals();
    });

    it.each(['sm', 'md', 'lg'] as const)('renders the %s density', async function density(size) {
      const { container } = await render(<PlaygroundExample size={size} />);
      await expect
        .poll(function loadedSortIcons() {
          return container.querySelectorAll('[data-icon="arrow-up"] path, [data-icon="arrow-down"] path').length;
        })
        .toBe(3);
      await expect(container).toMatchScreenshot('table-' + size);
    });

    it.each(['sm', 'md', 'lg'] as const)('renders the %s inline editor with cell focus', async function editing(size) {
      const { container, getByRole } = await render(<EditableExample size={size} />);
      getByRole('textbox', { name: 'Account name' }).element().focus();
      await expect(container).toMatchScreenshot('table-editor-' + size);
    });

    it('shows expanded record content within its row', async function expansion() {
      const { container } = await render(<ExpandableExample expanded />);
      await expect(container).toMatchScreenshot('table-expanded');
    });

    it('uses the table density with composed Antares cell content', async function composedCells() {
      const { container } = await render(<CellContentExample />);
      await expect(container).toMatchScreenshot('table-cell-content');
    });

    it('renders the scrolled virtual grid', async function virtualWindow() {
      vi.stubGlobal('process', { env: { VIRT_ON: '1' } });
      const { getByRole } = await render(<VirtualizedExample />);
      const grid = getByRole('treegrid', { name: 'Account directory' }).element();
      await expect.element(getByRole('rowheader', { name: 'Account 1' })).toBeVisible();
      grid.scrollTop = 500;
      await expect.poll(() => grid.scrollTop).toBeGreaterThan(400);
      await expect(grid).toMatchScreenshot('table-virtual-window');
    });
  });
});

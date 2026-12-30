import { IconContext } from '@godaddy/antares';
import { DEFAULT_SLOT } from 'react-aria-components';
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { page, userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import { preloadTestIcons, resetHover } from '#test/utils/test-helpers.tsx';
import { getTableScrollport } from '#test/utils/table.ts';
import { cleanupBrowserVirtualization, enableBrowserVirtualization } from '#test/utils/virtualization.ts';
import { DefaultExample } from '../examples/default.tsx';
import { EditableExample } from '../examples/editable.tsx';
import { ExpandableExample } from '../examples/expandable.tsx';
import { MultipleSelectionExample } from '../examples/multiple-selection.tsx';
import { PinnedExample } from '../examples/pinned.tsx';
import { SingleSelectionExample } from '../examples/single-selection.tsx';
import { SortIconContextFixture } from '../examples/sort-icon-context-fixture.tsx';
import { SortingExample } from '../examples/sorting.tsx';
import { TanStackExample } from '../examples/tanstack-table.tsx';
import { VirtualizedExpandableFixtureExample } from '../examples/virtualized-expandable-fixture.tsx';

function expectClose(measure: () => number, expected: number) {
  return expect.poll(() => Math.abs(measure() - expected)).toBeLessThanOrEqual(1);
}

function clickCheckbox(checkbox: Element) {
  return userEvent.click(checkbox.closest('label') ?? checkbox);
}

describe('@godaddy/antares', function packageTests() {
  beforeAll(preloadTestIcons);
  beforeEach(resetHover);

  describe('#Table', function tableTests() {
    it('exposes the table name and row and column headers', async function namedTable() {
      await render(<DefaultExample />);
      const grid = page.getByRole('grid', { name: 'Monthly subscriptions' });
      await expect.element(grid.getByRole('columnheader', { name: 'Monthly fee' })).toBeVisible();
      await expect.element(grid.getByRole('rowheader', { name: 'Andrea' })).toBeVisible();
      await expect.element(grid.getByRole('rowheader', { name: 'Bryan' })).toBeVisible();
    });

    it('replaces the selected account in single selection mode', async function singleSelection() {
      await render(<SingleSelectionExample />);
      const grid = page.getByRole('grid', { name: 'Choose an account' });
      await expect.element(grid.getByRole('columnheader', { name: 'Selection' })).toBeVisible();
      const andrea = grid.getByRole('row', { name: 'Andrea' }).getByRole('checkbox');
      const bryan = grid.getByRole('row', { name: 'Bryan' }).getByRole('checkbox');
      await expect.element(andrea).toBeChecked();
      await clickCheckbox(bryan.element());
      await expect.element(bryan).toBeChecked();
      await expect.element(andrea).not.toBeChecked();
    });

    it('selects and clears all rows and exposes the mixed header state', async function multipleSelection() {
      await render(<MultipleSelectionExample />);
      const grid = page.getByRole('grid', { name: 'Accounts for renewal' });
      const header = grid.getByRole('columnheader', { name: 'Select All' }).getByRole('checkbox');
      const andrea = grid.getByRole('row', { name: 'Andrea' }).getByRole('checkbox');
      const bryan = grid.getByRole('row', { name: 'Bryan' }).getByRole('checkbox');
      await clickCheckbox(andrea.element());
      await expect.element(andrea).toBeChecked();
      await expect.element(bryan).not.toBeChecked();
      await expect.poll(() => (header.element() as HTMLInputElement).indeterminate).toBe(true);
      await clickCheckbox(header.element());
      await expect.element(header).toBeChecked();
      await expect.element(bryan).toBeChecked();
      await clickCheckbox(header.element());
      await expect.element(header).not.toBeChecked();
      await expect.element(andrea).not.toBeChecked();
      andrea.element().focus();
      await userEvent.keyboard(' ');
      await expect.element(andrea).toBeChecked();
      await expect.element(andrea).toHaveFocus();
      await expect.element(bryan).not.toBeChecked();
      await userEvent.keyboard(' ');
      await expect.element(andrea).not.toBeChecked();
    });

    it('reorders records by keyboard and pointer and announces the direction', async function sorting() {
      await render(<SortingExample />);
      const grid = page.getByRole('grid', { name: 'Sortable accounts' });
      const name = grid.getByRole('columnheader', { name: 'Name' });
      await expect.element(name).toHaveAttribute('aria-sort', 'ascending');
      name.element().focus();
      await userEvent.keyboard('{Enter}');
      await expect.element(name).toHaveAttribute('aria-sort', 'descending');
      await expect.element(grid.getByRole('rowheader').first()).toHaveTextContent('Royce');
      await name.click();
      await expect.element(name).toHaveAttribute('aria-sort', 'ascending');
      await expect.element(grid.getByRole('rowheader').first()).toHaveTextContent('Andrea');
    });

    describe('sort icon composition', function sortIconComposition() {
      beforeEach(enableBrowserVirtualization);
      afterEach(cleanupBrowserVirtualization);

      it.each(
        (['standard', 'virtualized'] as const).flatMap((renderer) =>
          (['default', 'slotted'] as const).map((shape) => ({ renderer, shape }))
        )
      )(
        'preserves $shape icon context for sortable $renderer columns',
        async function inheritedIcons({ renderer, shape }) {
          const defaultIcon = { role: 'img', 'aria-label': 'Verified account', color: 'blue', width: 18, height: 14 };
          const statusIcon = { role: 'img', 'aria-label': 'Account status', color: 'green' };
          const slotted = shape === 'slotted';
          await render(
            <IconContext.Provider
              value={slotted ? { slots: { [DEFAULT_SLOT]: defaultIcon, 'header-status': statusIcon } } : defaultIcon}
            >
              <SortIconContextFixture renderer={renderer} includeNamedIcon={slotted} />
            </IconContext.Provider>
          );
          const grid = page.getByRole('grid', { name: 'Accounts with header icons' });
          const header = grid.getByRole('columnheader', { name: /^Name/ });
          const verified = header.getByRole('img', { name: 'Verified account' });
          await expect.element(verified).toHaveAttribute('fill', 'blue');
          await expect.element(verified).toHaveAttribute('width', '18');
          await expect.element(verified).toHaveAttribute('height', '14');
          if (slotted) {
            await expect.element(header.getByRole('img', { name: 'Account status' })).toHaveAttribute('fill', 'green');
          }
          const arrow = header.element().querySelector('.custom-sort-icon');
          expect(arrow?.getAttribute('aria-hidden')).toBe('true');
          expect(arrow && getComputedStyle(arrow).opacity).toBe('0.4');
        }
      );
    });

    it('keeps selection on the same record after sorting', async function preservesSelection() {
      await render(<PinnedExample />);
      const grid = page.getByRole('grid', { name: 'Account renewals' });
      const andrea = grid.getByRole('row', { name: 'Andrea' }).getByRole('checkbox');
      const zachary = grid.getByRole('row', { name: 'Zachary' }).getByRole('checkbox');
      await clickCheckbox(andrea.element());
      await grid.getByRole('columnheader', { name: 'Name' }).click();
      await expect.element(grid.getByRole('rowheader').first()).toHaveTextContent('Zachary');
      await expect.element(andrea).toBeChecked();
      await expect.element(zachary).not.toBeChecked();
    });

    it('keeps the expanded detail navigable and excludes it from bulk selection', async function detailSelection() {
      await render(<ExpandableExample />);
      const grid = page.getByRole('treegrid', { name: 'Account details' });
      await expect.element(grid.getByRole('columnheader', { name: 'Details' })).toBeVisible();
      const queen = grid.getByRole('row', { name: 'Queen' });
      const zachary = grid.getByRole('row', { name: 'Zachary' });
      const expand = queen.getByRole('button', { name: /Details/ });
      const detail = grid.getByRole('row').filter({ hasText: /Lifetime value/ });
      const header = grid.getByRole('columnheader', { name: 'Select All' }).getByRole('checkbox');

      await expand.click();
      await expect.element(queen).toHaveAttribute('aria-expanded', 'true');
      await expect.element(detail).toBeVisible();
      await expect.element(queen.getByRole('checkbox')).not.toBeChecked();
      await clickCheckbox(header.element());
      await expect.element(header).toBeChecked();
      await expect.element(queen.getByRole('checkbox')).toBeChecked();
      await expect.element(zachary.getByRole('checkbox')).toBeChecked();
      await expect.element(detail).not.toHaveAttribute('aria-selected', 'true');
      detail.element().focus();
      await expect.element(detail).toHaveFocus();
      await userEvent.keyboard(' ');
      await expect.element(detail).not.toHaveAttribute('aria-selected', 'true');

      await expand.click();
      await expect.element(detail).not.toBeInTheDocument();
      await expect.element(queen).toHaveAttribute('aria-expanded', 'false');
      await expect.element(queen.getByRole('checkbox')).toBeChecked();
    });

    describe('virtualized expanded details', function virtualizedExpandedDetails() {
      beforeEach(enableBrowserVirtualization);
      afterEach(cleanupBrowserVirtualization);

      it('scrolls detail rows away while keeping the following pinned record in place', async function pinnedExpandedDetail() {
        await render(<VirtualizedExpandableFixtureExample />);
        const grid = page.getByRole('treegrid', { name: 'Virtualized account details' });
        const owner = getTableScrollport(grid.element(), 'virtualized');
        const queen = grid.getByRole('row', { name: 'Queen' });
        const zachary = grid.getByRole('row', { name: 'Zachary' });
        const detail = grid.getByRole('row').filter({ hasText: /Lifetime value for Queen/ });
        const header = grid.getByRole('columnheader', { name: 'Name' });
        const expand = queen.getByRole('button', { name: /Details for Queen/ });
        const queenTop = () => queen.element().getBoundingClientRect().top;
        const queenBottom = () => queen.element().getBoundingClientRect().bottom;
        const pinnedRowTop = () => zachary.element().getBoundingClientRect().top;
        const detailTop = () => detail.element().getBoundingClientRect().top;
        const detailBottom = () => detail.element().getBoundingClientRect().bottom;
        const headerBottom = () => header.element().getBoundingClientRect().bottom;

        await expand.click();
        await expect.element(queen).toHaveAttribute('aria-expanded', 'true');
        await expect.element(detail).toBeVisible();
        const initialQueenTop = queenTop();
        const initialDetailTop = detailTop();
        const initialDetailBottom = detailBottom();
        await expectClose(queenTop, headerBottom());
        await expectClose(detailTop, queenBottom());
        await expectClose(pinnedRowTop, detailBottom());
        const initialPinnedRowTop = pinnedRowTop();

        owner.scrollTop = 40;
        await expect.poll(() => owner.scrollTop).toBe(40);
        await expectClose(detailTop, initialDetailTop - 40);

        owner.scrollTop = 280;
        await expect.poll(() => owner.scrollTop).toBeGreaterThan(200);
        await expectClose(pinnedRowTop, queenBottom());
        await expect
          .poll(() => detail.query()?.getBoundingClientRect().bottom ?? -Infinity)
          .toBeLessThan(owner.getBoundingClientRect().top);

        owner.scrollTop = 0;
        await expect.poll(() => owner.scrollTop).toBe(0);
        await expectClose(queenTop, initialQueenTop);
        await expectClose(pinnedRowTop, initialPinnedRowTop);
        await expand.click();
        await expect.element(detail).not.toBeInTheDocument();
        await expect.element(queen).toHaveAttribute('aria-expanded', 'false');
        await expectClose(pinnedRowTop, queenBottom());

        await expand.click();
        await expect.element(detail).toBeVisible();
        await expect.element(queen).toHaveAttribute('aria-expanded', 'true');
        await expectClose(pinnedRowTop, initialPinnedRowTop);
        await expectClose(detailTop, initialDetailTop);
        await expectClose(detailBottom, initialDetailBottom);
      });
    });

    it('commits keyboard input on Enter and cancels a later draft on Escape', async function inlineEdit() {
      await render(<EditableExample />);
      const name = page.getByRole('textbox', { name: 'Account name' });
      await name.click();
      (name.element() as HTMLInputElement).select();
      await userEvent.keyboard('Jordan Rivera 1998* @123');
      await expect.element(name).toHaveValue('Jordan Rivera 1998* @123');
      await userEvent.keyboard('{Enter}');
      await expect.element(page.getByRole('rowheader')).toHaveFocus();
      await name.fill('Discard this draft');
      await userEvent.keyboard('{Escape}');
      await expect.element(name).toHaveValue('Jordan Rivera 1998* @123');
      await expect.element(page.getByRole('rowheader')).toHaveFocus();
    });

    it('keeps caret movement and composition keystrokes in the editor', async function editorComposition() {
      await render(<EditableExample />);
      const name = page.getByRole('textbox', { name: 'Account name' });
      await name.fill('Draft name');
      const element = name.element() as HTMLInputElement;
      element.setSelectionRange(4, 4);
      await userEvent.keyboard('{ArrowLeft}');
      expect(element.selectionStart).toBe(3);
      await expect.element(name).toHaveFocus();
      element.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
      element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true }));
      element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', isComposing: true, bubbles: true }));
      element.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true }));
      await expect.element(name).toHaveFocus();
      await expect.element(name).toHaveValue('Draft name');
      await userEvent.keyboard('{Escape}');
      await expect.element(name).toHaveValue('Andrea');
    });

    it('updates the billing cycle and retains the fee draft until a retry succeeds', async function editControls() {
      await render(<EditableExample />);
      const cycle = page.getByRole('button', { name: /Billing cycle/ });
      await cycle.click();
      await page.getByRole('option', { name: 'Annual' }).click();
      await expect.element(cycle).toHaveTextContent('Annual');

      await page.getByRole('button', { name: 'Edit fee, 5 dollars' }).click();
      const fee = page.getByRole('textbox', { name: 'Fee in dollars' });
      const save = page.getByRole('button', { name: 'Save' });
      await fee.fill('0');
      await save.click();
      await expect.element(page.getByRole('alert')).toHaveTextContent('The fee could not be saved. Try again.');
      await expect.element(fee).toHaveValue('0');
      await save.click();
      await expect.element(fee).not.toBeInTheDocument();
      const updated = page.getByRole('button', { name: 'Edit fee, 0 dollars' });
      await expect.element(updated).toBeVisible();
      await expect
        .poll(() => updated.element().closest('[role="gridcell"]')?.contains(document.activeElement))
        .toBe(true);
      await updated.click();
      await fee.fill('7');
      await userEvent.keyboard('{Escape}');
      await expect.element(fee).not.toBeInTheDocument();
      await expect.element(updated).toBeVisible();
    });

    it('selects the current TanStack page and preserves selection across pages', async function pagedSelection() {
      await render(<TanStackExample />);
      const grid = page.getByRole('grid', { name: 'Account fees' });
      await expect.element(grid.getByRole('rowheader', { name: 'Veronica' })).toBeVisible();
      await clickCheckbox(grid.getByRole('checkbox', { name: 'Select this page' }).element());
      await expect.element(page.getByText('2 accounts selected')).toBeVisible();
      await page.getByRole('button', { name: 'Next page' }).click();
      await expect.element(grid.getByRole('rowheader', { name: 'Veronica' })).not.toBeInTheDocument();
      await expect.element(grid.getByRole('checkbox', { name: 'Select this page' })).not.toBeChecked();
      await page.getByRole('button', { name: 'Previous page' }).click();
      await expect.element(grid.getByRole('rowheader', { name: 'Veronica' })).toBeVisible();
      await expect.element(grid.getByRole('checkbox', { name: 'Select this page' })).toBeChecked();
    });
  });
});

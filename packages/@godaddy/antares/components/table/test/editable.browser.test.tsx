import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { render } from 'vitest-browser-react';
import type { CSSProperties } from 'react';
import { EditableExample } from '../examples/editable.tsx';

describe('@godaddy/antares', function packageTests() {
  describe('#Table editable cells', function editableTests() {
    for (const size of ['sm', 'md', 'lg'] as const) {
      it(`scopes editor styles to the inline control at ${size}`, async function scopePresentation() {
        const { getByRole } = await render(<EditableExample size={size} />);
        const input = getByRole('textbox', { name: 'Account name' });
        await expect.element(input).toBeVisible();
        expect(getComputedStyle(input.element()).textDecorationStyle).toBe('dotted');
        const checkboxes = getByRole('checkbox');
        checkboxes.nth(1).element().focus();
        await userEvent.keyboard(' ');
        await expect.element(checkboxes.nth(1)).toBeChecked();
        const trigger = getByRole('button', { name: 'Edit fee, 5 dollars' });
        await trigger.click();
        const formInput = getByRole('textbox', { name: 'Fee in dollars' });
        await expect.element(formInput).toBeVisible();
        expect(getComputedStyle(formInput.element()).textDecorationLine).toBe('none');
        await getByRole('button', { name: 'Cancel' }).click();
      });
    }

    it('commits direct edits on Enter and blur, then cancels on Escape', async function directEditCommitAndCancel() {
      const { getByRole } = await render(<EditableExample />);
      const name = getByRole('textbox', { name: 'Account name' });
      const nameCell = getByRole('rowheader');

      await name.click();
      await name.fill('Bea');
      await userEvent.keyboard('{Enter}');
      await expect.element(nameCell).toHaveFocus();

      await name.click();
      await name.fill('Discard this edit');
      await userEvent.keyboard('{Escape}');
      await expect.element(nameCell).toHaveFocus();
      await expect.element(name).toHaveValue('Bea');

      await name.click();
      await name.fill('Andrea Lovelace');
      const cycle = getByRole('button').nth(0);
      cycle.element().focus();
      await expect.element(cycle).toHaveFocus();
      await name.click();
      await name.fill('Discard after blur');
      await expect.element(name).toHaveFocus();
      await userEvent.keyboard('{Escape}');
      await expect.element(nameCell).toHaveFocus();
      await expect.element(name).toHaveValue('Andrea Lovelace');
    });

    it('uses the theme focus tokens for the inline editor', async function editorFocusTokens() {
      const tokens = {
        '--color-input-background-selected': 'rgb(28, 40, 60)',
        '--color-input-text-selected': 'rgb(240, 246, 255)',
        '--color-input-border-selected': 'rgb(130, 192, 255)'
      } as CSSProperties;
      const { getByRole } = await render(
        <div style={tokens}>
          <EditableExample />
        </div>
      );
      const input = getByRole('textbox', { name: 'Account name' });
      await input.click();
      await expect.element(input).toHaveFocus();

      const cell = getByRole('rowheader').element();
      expect(getComputedStyle(input.element()).color).toBe('rgb(240, 246, 255)');
      expect(getComputedStyle(cell).backgroundColor).toBe('rgb(28, 40, 60)');
      expect(getComputedStyle(cell).boxShadow).toContain('rgb(130, 192, 255)');
    });

    it('commits dropdown choices and preserves them when the popover is canceled', async function dropdownAndPopover() {
      const { getByRole } = await render(<EditableExample />);
      const cycle = getByRole('button').nth(0);

      await cycle.click();
      await getByRole('option', { name: 'Annual' }).click();
      await expect.element(cycle).toHaveTextContent('Annual');

      await getByRole('button', { name: 'Edit fee, 5 dollars' }).click();
      const fee = getByRole('textbox', { name: 'Fee in dollars' });
      await fee.fill('12.50');
      await getByRole('button', { name: 'Cancel' }).click();
      const feeTrigger = getByRole('button', { name: 'Edit fee, 5 dollars' });
      const feeCell = getByRole('gridcell').nth(2);
      await expect.element(feeTrigger).toBeVisible();
      await expect.element(feeCell).toHaveFocus();

      await feeTrigger.click();
      await getByRole('textbox', { name: 'Fee in dollars' }).fill('12.50');
      await getByRole('button', { name: 'Save' }).click();
      const savedFeeTrigger = getByRole('button', { name: 'Edit fee, 12.50 dollars' });
      await expect.element(savedFeeTrigger).toBeVisible();
      await expect.element(feeCell).toHaveFocus();
    });
  });
});

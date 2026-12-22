import { DefaultExample } from '../examples/default.tsx';
import { flushSync } from 'react-dom';
import { render } from 'vitest-browser-react';
import { describe, expect, it, vi } from 'vitest';
import { resetPointer } from '#test/utils/test-helpers.tsx';

describe('@godaddy/antares', function antares() {
  describe('#Tooltip', function tooltipDelayTests() {
    it.each([
      { name: 'default delay', delay: undefined, expectedDelay: 250 },
      { name: 'explicit delay', delay: 500, expectedDelay: 500 }
    ])(
      'opens on first hover after $expectedDelay ms with the $name',
      async function hoverTiming({ delay, expectedDelay }) {
        await resetPointer();
        const { getByRole } = await render(<DefaultExample tooltipTriggerProps={{ delay }} />);
        const trigger = getByRole('button', { name: 'Hover me' }).element();
        const tooltip = getByRole('tooltip');
        const outside = document.body;
        const pointer = { bubbles: true, pointerType: 'mouse', pointerId: 1, isPrimary: true };

        function advanceClock(ms: number) {
          flushSync(function advanceTimers() {
            vi.advanceTimersByTime(ms);
          });
        }

        vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
        try {
          // Start the hover on the fake clock without moving the browser's real pointer.
          trigger.dispatchEvent(new PointerEvent('pointermove', pointer));
          trigger.dispatchEvent(new PointerEvent('pointerover', { ...pointer, relatedTarget: outside }));
          advanceClock(expectedDelay - 1);
          expect(tooltip.query()).toBeNull();

          advanceClock(1);
          expect(tooltip.query()).not.toBeNull();
        } finally {
          try {
            trigger.dispatchEvent(new PointerEvent('pointerout', { ...pointer, relatedTarget: outside }));
            // Let React Aria's shared hover cooldown finish before the next case.
            advanceClock(500);
          } finally {
            vi.useRealTimers();
          }
        }
      }
    );
  });
});

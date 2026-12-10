import { GaugeChartCenterContext, GaugeChartRangeContext } from '@godaddy/antares';
import { createRef } from 'react';
import { render } from 'vitest-browser-react';
import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { CenterControlsExample } from '../examples/center-controls.tsx';
import { ContextDescriptionExample } from '../examples/context-description.tsx';
import { ContinuousExample } from '../examples/continuous.tsx';
import { DefaultExample } from '../examples/default.tsx';
import { DynamicDescriptionExample } from '../examples/dynamic-description.tsx';
import { PlaygroundExample } from '../examples/gauge-chart-playground.tsx';
import { OverlappingDescriptionsExample } from '../examples/overlapping-descriptions.tsx';
import { ReservedPlacementExample } from '../examples/reserved-placement.tsx';
import { SegmentedExample } from '../examples/segmented.tsx';
import { SlotOrderExample } from '../examples/slot-order.tsx';
import { VariantsExample } from '../examples/variants.tsx';
import { WithRangeLabelsExample } from '../examples/with-range-labels.tsx';

function horizontalCenter({ left, right }: DOMRect) {
  return (left + right) / 2;
}

describe('@godaddy/antares', function antares() {
  describe('#GaugeChart', function gaugeChartTests() {
    describe('#basic-and-continuous', function basicAndContinuous() {
      it('renders basic continuous meter at half scale', async function basicMeter() {
        const { getByRole, getByText } = await render(<DefaultExample />);

        const meter = getByRole('meter', { name: 'Basic gauge' });
        await expect.element(meter).toBeVisible();
        const value = getByText('50%').element();
        await expect.element(value).toBeVisible();

        const target = value.getBoundingClientRect();
        expect(document.elementFromPoint(target.x + target.width / 2, target.y + target.height / 2)).toBe(value);

        const el = meter.element();
        const arc = el.getBoundingClientRect();
        expect(Math.abs(target.bottom - arc.bottom)).toBeLessThan(arc.height / 10);
        expect(el?.getAttribute('aria-valuenow')).toBe('50');
        expect(el?.getAttribute('aria-valuemin')).toBe('0');
        expect(el?.getAttribute('aria-valuemax')).toBe('100');
        expect(el.parentElement?.hasAttribute('data-segmented')).toBe(false);
      });

      it('renders continuous example meters at 0 and 100', async function continuousMeters() {
        const { container, getByRole } = await render(<ContinuousExample />);

        const atZero = getByRole('meter', { name: 'Gauge at 0%' });
        await expect.element(atZero).toBeVisible();
        expect(atZero.element()?.getAttribute('aria-valuenow')).toBe('0');
        expect(atZero.element().parentElement?.hasAttribute('data-filled')).toBe(false);

        const atFull = getByRole('meter', { name: 'Gauge at 100%' });
        await expect.element(atFull).toBeVisible();
        expect(atFull.element()?.getAttribute('aria-valuenow')).toBe('100');
        expect(atFull.element().parentElement?.hasAttribute('data-full')).toBe(true);

        expect(container.querySelectorAll('[role="meter"]').length).toBe(5);
      });
    });

    describe('#segmented', function segmented() {
      it('exposes segmented scale and empty vs full state', async function segmentedStates() {
        const { getByRole } = await render(<SegmentedExample />);

        const empty = getByRole('meter', { name: 'Gauge with 0 of 5 filled' });
        await expect.element(empty).toBeVisible();
        expect(empty.element()?.getAttribute('aria-valuemax')).toBe('5');
        expect(empty.element()?.getAttribute('aria-valuenow')).toBe('0');
        expect(empty.element().parentElement?.hasAttribute('data-segmented')).toBe(true);
        expect(empty.element().parentElement?.hasAttribute('data-filled')).toBe(false);

        const full = getByRole('meter', { name: 'Gauge with 5 of 5 filled' });
        await expect.element(full).toBeVisible();
        expect(full.element()?.getAttribute('aria-valuenow')).toBe('5');
        expect(full.element().parentElement?.hasAttribute('data-full')).toBe(true);
      });
    });

    describe('#variants', function variants() {
      it('sets data-variant for each status', async function variantAttributes() {
        const { getByRole } = await render(<VariantsExample />);

        const cases: Array<[string, string]> = [
          ['Default variant gauge', 'default'],
          ['Success variant gauge', 'success'],
          ['Warning variant gauge', 'warning'],
          ['Critical variant gauge', 'critical']
        ];

        for (const [name, variant] of cases) {
          const meter = getByRole('meter', { name });
          await expect.element(meter).toBeVisible();
          expect(meter.element().parentElement?.getAttribute('data-variant')).toBe(variant);
        }
      });
    });

    describe('#range-labels', function rangeLabels() {
      it('places min and max labels below the arc and keeps the unlabeled arc full width', async function rangeLabelPlacement() {
        const rangeRef = createRef<HTMLDivElement>();
        const { getByRole, getByText, rerender } = await render(<WithRangeLabelsExample rangeRef={rangeRef} />);

        for (const [name, minLabel, maxLabel] of [
          ['CPU usage gauge', '0', '100'],
          ['Risk level gauge', 'Low', 'High']
        ]) {
          const meter = getByRole('meter', { name });
          await expect.element(meter).toBeVisible();
          const arc = meter.element().getBoundingClientRect();
          const min = getByText(minLabel, { exact: true }).element().getBoundingClientRect();
          const max = getByText(maxLabel, { exact: true }).element().getBoundingClientRect();
          expect(min.top).toBeGreaterThanOrEqual(arc.bottom);
          expect(max.top).toBeCloseTo(min.top, 0);
        }

        await rerender(<WithRangeLabelsExample rangeRef={rangeRef} showRangeLabels={false} />);
        const arc = getByRole('meter', { name: 'Risk level gauge' }).element().getBoundingClientRect();
        expect(arc.width).toBe(rangeRef.current?.getBoundingClientRect().width);
      });
    });

    describe('#composition', function composition() {
      it('keeps center controls clear of the arc and value and aligns range labels', async function centerControls() {
        const onPress = vi.fn();
        const { getByTestId } = await render(<CenterControlsExample onPress={onPress} />);

        for (const [name, labels] of [
          ['Compact', [['Low', 'left']]],
          ['Regular', [['High', 'right']]],
          [
            'Both labels',
            [
              ['Low', 'right'],
              ['High', 'left']
            ]
          ]
        ] as const) {
          const chart = getByTestId(name);
          const arc = chart.getByRole('meter').element().getBoundingClientRect();
          const buttons = ['Edit', 'Reset'].map((action) => chart.getByRole('button', { name: action }));
          const value = chart.getByText('72%').element().getBoundingClientRect();
          const description = chart.getByText('Score').element().getBoundingClientRect();
          const rangeLabels = labels.map(function measureRangeLabel([label, end]) {
            const element = chart.getByText(label).element();
            return { label, end, element, rect: element.getBoundingClientRect() };
          });
          const boxes = [
            { label: 'value', rect: value },
            { label: 'description', rect: description },
            ...buttons.map((button) => ({
              label: button.element().textContent,
              rect: button.element().getBoundingClientRect()
            })),
            ...rangeLabels
          ];

          for (const [index, { label, rect }] of boxes.entries()) {
            for (const other of boxes.slice(index + 1)) {
              const overlap =
                Math.min(rect.right, other.rect.right) > Math.max(rect.left, other.rect.left) &&
                Math.min(rect.bottom, other.rect.bottom) > Math.max(rect.top, other.rect.top);
              expect(overlap, `${name}: ${label} overlaps ${other.label}`).toBe(false);
            }
          }

          for (const { label, end, element, rect } of rangeLabels) {
            expect(rect.width, `${name}: ${label} label width`).toBeGreaterThan(0);
            await expect.element(element).toBeVisible();
            expect(
              Math.abs(horizontalCenter(rect) - arc[end]),
              `${name}: ${label} label alignment`
            ).toBeLessThanOrEqual(1);
          }
          expect(
            Math.abs(horizontalCenter(description) - horizontalCenter(value)),
            `${name}: description alignment`
          ).toBeLessThanOrEqual(1);

          for (const button of buttons) {
            const element = button.element();
            const { bottom, width, height } = element.getBoundingClientRect();
            expect(bottom, `${name}: arc overlaps ${element.textContent}`).toBeLessThanOrEqual(arc.top);
            await button.click({ position: { x: width / 2, y: height / 2 } });
            expect(onPress).toHaveBeenLastCalledWith(name, element.textContent);
          }
        }

        expect(onPress).toHaveBeenCalledTimes(6);
      });

      it('keeps a context-supplied description below the arc', async function contextDescriptionPlacement() {
        const { getByRole, getByText } = await render(<ContextDescriptionExample />);
        const meter = getByRole('meter', { name: 'Site health' });
        const description = getByText('Health from context.');

        expect(description.element().getBoundingClientRect().top).toBeGreaterThanOrEqual(
          meter.element().getBoundingClientRect().bottom
        );
      });

      it('honors explicit text emphasis and center sizing', async function slotEmphasis() {
        const { getByText } = await render(
          <PlaygroundExample
            label="50%"
            description="Risk level"
            rangeMin="Low"
            rangeMax="High"
            emphasis="critical"
            textSize="xs"
            value={50}
          />
        );

        for (const label of ['50%', 'Risk level', 'Low', 'High']) {
          await expect.element(getByText(label)).toHaveStyle({ color: 'rgb(219, 24, 2)' });
        }
        for (const label of ['50%', 'Risk level']) {
          expect(getComputedStyle(getByText(label).element()).fontSize).toBe('12px');
        }
      });

      it('lays out text slots the same in either order', async function slotOrder() {
        const { getByTestId } = await render(<SlotOrderExample />);

        const [reversedSlots, defaultSlots] = ['reversed-slots', 'default-slots'].map(function measure(id) {
          const chart = getByTestId(id);
          const origin = chart.element().getBoundingClientRect();
          return ['72%', 'Score', 'Low', 'High'].map(function offset(text) {
            const rect = chart.getByText(text).element().getBoundingClientRect();
            return [rect.left - origin.left, rect.top - origin.top];
          });
        });

        expect(reversedSlots).toEqual(defaultSlots);
      });

      it('keeps region layout with consumer context overrides', async function contextOverrides() {
        const centerRef = createRef<HTMLDivElement>();
        const rangeRef = createRef<HTMLDivElement>();
        const centerContextRef = createRef<HTMLDivElement>();
        const rangeContextRef = createRef<HTMLDivElement>();
        const { getByRole, getByText } = await render(
          <GaugeChartCenterContext.Provider value={{ className: 'custom-center', ref: centerContextRef }}>
            <GaugeChartRangeContext.Provider value={{ className: 'custom-range', ref: rangeContextRef }}>
              <WithRangeLabelsExample centerRef={centerRef} rangeRef={rangeRef} />
            </GaugeChartRangeContext.Provider>
          </GaugeChartCenterContext.Provider>
        );

        const meter = getByRole('meter', { name: 'Risk level gauge' });
        await expect.element(meter).toBeVisible();
        expect(centerRef.current?.classList.contains('custom-center')).toBe(true);
        expect(rangeRef.current?.classList.contains('custom-range')).toBe(true);
        expect(centerRef.current).toBe(centerContextRef.current);
        expect(rangeRef.current).toBe(rangeContextRef.current);
        expect(getByText('Low').element().getBoundingClientRect().right).toBeLessThanOrEqual(
          getByText('Risk Level').element().getBoundingClientRect().left
        );
      });
    });

    describe('#accessible-text', function accessibleText() {
      it('applies caller-supplied descriptions to the meter and owns its role and values', async function meterSemantics() {
        const { getByRole } = await render(<ReservedPlacementExample />);
        const meter = getByRole('meter', { name: 'Reserved placement' });

        await expect.element(getByRole('img')).not.toBeInTheDocument();
        await expect.element(meter).toHaveAttribute('aria-roledescription', 'gauge');
        await expect.element(meter).toHaveAttribute('aria-braillelabel', '⠗⠑⠎⠑⠗⠧⠑⠙ ⠏⠇⠁⠉⠑⠍⠑⠝⠞');
        await expect.element(meter).toHaveAttribute('aria-brailleroledescription', '⠛⠁⠥⠛⠑');
        await expect.element(meter).toHaveAttribute('aria-valuemin', '0');
        await expect.element(meter).toHaveAttribute('aria-valuemax', '100');
        await expect.element(meter).toHaveAttribute('aria-valuenow', '50');
        await expect.element(meter).not.toHaveAttribute('aria-valuetext');
      });

      it('keeps the description linked until the last slot unmounts', async function overlappingDescriptions() {
        const { getByRole, rerender } = await render(<OverlappingDescriptionsExample count={2} />);
        const meter = getByRole('meter', { name: 'Site health' });

        await rerender(<OverlappingDescriptionsExample count={1} />);
        await expect.element(meter).toHaveAccessibleDescription('Updated daily. Current score.');

        await rerender(<OverlappingDescriptionsExample count={0} />);
        await expect.element(meter).toHaveAccessibleDescription('Updated daily.');
      });

      it('keeps focus in visual order, controls clickable, and descriptions current', async function dynamicDescription() {
        const { getByRole, getByText } = await render(<DynamicDescriptionExample />);
        const meter = getByRole('meter', { name: 'Site health' });
        const changeDescription = getByRole('button', { name: 'Change description' });
        const descriptionButton = getByRole('button', { name: 'Change from description' });
        const changeAgain = getByRole('button', { name: 'Change again' });
        const changeFromRange = getByRole('button', { name: 'Change from range' });
        const arc = meter.element().getBoundingClientRect();
        const control = changeDescription.element().getBoundingClientRect();
        const sibling = changeAgain.element().getBoundingClientRect();
        const groupCenter = (control.top + sibling.bottom) / 2;
        const description = descriptionButton.element().getBoundingClientRect();
        const min = getByText('Low').element().getBoundingClientRect();
        const max = getByText('High').element().getBoundingClientRect();
        const rangeControl = changeFromRange.element().getBoundingClientRect();

        expect(description.top).toBeGreaterThanOrEqual(arc.bottom);
        expect(rangeControl.top).toBeGreaterThanOrEqual(Math.max(min.bottom, max.bottom, description.bottom));
        expect(control.left + control.width / 2).toBeCloseTo(arc.left + arc.width / 2, 0);
        expect(Math.abs(groupCenter - (arc.top + arc.height / 2))).toBeLessThan(arc.height / 10);

        const id = descriptionButton.element().id;
        expect(id).toBeTruthy();
        expect(id).toBe('score-description');
        const describedBy = 'external-description ' + id;
        await expect.element(meter).toHaveAttribute('aria-describedby', describedBy);
        await expect.element(meter).toHaveAccessibleDescription('Updated daily. Change from description');
        expect(meter.element().contains(changeDescription.element())).toBe(false);
        await userEvent.tab();
        await expect.element(changeDescription).toHaveFocus();
        await userEvent.tab();
        await expect.element(changeAgain).toHaveFocus();
        await userEvent.tab();
        await expect.element(descriptionButton).toHaveFocus();
        await userEvent.tab();
        await expect.element(changeFromRange).toHaveFocus();

        const target = descriptionButton.element().getBoundingClientRect();
        expect(document.elementFromPoint(target.x + target.width / 2, target.y + target.height / 2)).toBe(
          descriptionButton.element()
        );
        await descriptionButton.click();
        await expect.element(descriptionButton).toHaveAttribute('id', 'renamed-description');
        await expect.element(meter).toHaveAttribute('aria-describedby', 'external-description renamed-description');
        await changeAgain.click();
        await expect.element(meter).toHaveAttribute('aria-describedby', 'external-description');
        await expect.element(meter).toHaveAccessibleDescription('Updated daily.');
        const rangeTarget = changeFromRange.element().getBoundingClientRect();
        expect(
          document.elementFromPoint(rangeTarget.x + rangeTarget.width / 2, rangeTarget.y + rangeTarget.height / 2)
        ).toBe(changeFromRange.element());
        await changeFromRange.click();
        await expect.element(meter).toHaveAttribute('aria-describedby', describedBy);
        await expect.element(meter).toHaveAccessibleDescription('Updated daily. Change from description');
      });

      it('announces valueLabel as the value text', async function valueLabel() {
        const { getByRole } = await render(<SegmentedExample />);

        await expect
          .element(getByRole('meter', { name: 'Gauge with 2 of 5 filled' }))
          .toHaveAttribute('aria-valuetext', '2 of 5');
      });

      it('uses the description to describe the meter', async function describedByDescription() {
        const title = <span id="gauge-title">Site health score</span>;
        const { getByRole, rerender } = await render(
          <>
            {title}
            <PlaygroundExample aria-labelledby="gauge-title" label="50%" description="Done" value={50} />
          </>
        );

        const meter = getByRole('meter', { name: 'Site health score' });
        await expect.element(meter).toHaveAccessibleDescription('Done');
        expect(meter.element().hasAttribute('aria-valuetext')).toBe(false);

        await rerender(
          <>
            {title}
            <PlaygroundExample aria-labelledby="gauge-title" label="50%" value={50} />
          </>
        );
        expect(meter.element().hasAttribute('aria-describedby')).toBe(false);
      });
    });

    describe('#value-clamping', function valueClamping() {
      it('clamps continuous value below 0', async function clampLow() {
        const { getByRole } = await render(<PlaygroundExample label="x" value={-5} />);

        expect(getByRole('meter', { name: 'Playground gauge' }).element()?.getAttribute('aria-valuenow')).toBe('0');
      });

      it('clamps continuous value above 100', async function clampHigh() {
        const { getByRole } = await render(<PlaygroundExample label="y" value={200} />);

        expect(getByRole('meter', { name: 'Playground gauge' }).element()?.getAttribute('aria-valuenow')).toBe('100');
      });

      it('clamps segmented value above segment count', async function segmentedClamp() {
        const { getByRole } = await render(<PlaygroundExample label="5/5" segments={5} value={99} />);

        const meter = getByRole('meter', { name: 'Playground gauge' });
        expect(meter.element()?.getAttribute('aria-valuenow')).toBe('5');
        expect(meter.element()?.getAttribute('aria-valuemax')).toBe('5');
      });
    });

    describe('#segments-validation', function segmentsValidation() {
      const segmentsError = /GaugeChart: `segments` must be a positive integer when provided/;

      it('throws when segments is not an integer', async function nonIntegerSegments() {
        await expect(render(<PlaygroundExample label="x" segments={3.5} value={1} />)).rejects.toThrow(segmentsError);
      });

      it('throws when segments is zero or negative', async function nonPositiveSegments() {
        await expect(render(<PlaygroundExample label="x" segments={0} value={0} />)).rejects.toThrow(segmentsError);
        await expect(render(<PlaygroundExample label="x" segments={-2} value={0} />)).rejects.toThrow(segmentsError);
      });

      it('throws when segments is not finite', async function nonFiniteSegments() {
        await expect(render(<PlaygroundExample label="x" segments={Number.NaN} value={0} />)).rejects.toThrow(
          segmentsError
        );
      });
    });

    describe('#label-type', function labelType() {
      it('applies data-label-type text', async function textLabelType() {
        const { getByRole, getByText, rerender } = await render(
          <PlaygroundExample label="OK" labelType="text" value={1} width="240px" />
        );

        const meter = getByRole('meter', { name: 'Playground gauge' });
        expect(meter.element().parentElement?.getAttribute('data-label-type')).toBe('text');
        const label = getByText('OK');
        const textFontSize = parseFloat(getComputedStyle(label.element()).fontSize);

        await rerender(<PlaygroundExample label="OK" labelType="value" value={1} width="240px" />);
        const valueFontSize = parseFloat(getComputedStyle(label.element()).fontSize);
        expect(textFontSize).toBeLessThan(valueFontSize);
      });
    });
  });
});

import { forwardRef, useState, type ReactNode } from 'react';
import { cx } from 'cva';
import { DEFAULT_SLOT, Provider as RACProvider } from 'react-aria-components';
import { textTreatmentClassName } from '#components/_internal/typography';
import { ButtonContext } from '#components/button';
import { HeadingContext } from '#components/heading';
import { IconContext } from '#components/icon';
import { Flex, type FlexProps } from '#components/layout/flex';
import { TextContext } from '#components/text';
import { TooltipTriggerContext } from '#components/tooltip';
import { composeClassName } from '#utils/render-props.ts';
import styles from './index.module.css';

export interface MetricsLockupProps extends Omit<FlexProps, 'direction' | 'gap' | 'title'> {
  /** The parts of the lockup, rendered in source order. */
  children?: ReactNode;
}

const textTreatment = textTreatmentClassName('inherit');
const supportingText = { className: cx(styles.supportingText, textTreatment) };
const textSlots = {
  [DEFAULT_SLOT]: {},
  title: supportingText,
  value: { className: cx(styles.value, textTreatment) },
  description: supportingText
};

const iconSlots = {
  [DEFAULT_SLOT]: {},
  positive: { 'aria-hidden': true, className: cx(styles.trend, styles.positive) },
  negative: { 'aria-hidden': true, className: cx(styles.trend, styles.negative) },
  neutral: { 'aria-hidden': true, className: cx(styles.trend, styles.neutral) }
};

/**
 * Displays a single metric with an optional title and description. Pressing the `info` slot's button
 * pins or unpins the tooltip of the `TooltipTrigger` in the `info` slot.
 *
 * @param props - {@link MetricsLockupProps}
 *
 * @example
 * ```tsx
 * <MetricsLockup>
 *   <Heading slot="title">Total Revenue</Heading>
 *   <Text slot="value">$1,234.56</Text>
 *   <Text slot="description">vs. last month</Text>
 * </MetricsLockup>
 * ```
 */
export const MetricsLockup = forwardRef<HTMLDivElement, MetricsLockupProps>(function MetricsLockup(props, ref) {
  const { children, className, ...rest } = props;
  const [pinned, setPinned] = useState(false);
  const [triggerOpen, setTriggerOpen] = useState(false);
  const info = {
    variant: 'minimal',
    size: 'sm',
    className: styles.info,
    'aria-pressed': pinned,
    onPress: () => setPinned((previous) => !previous)
  } as const;

  return (
    <Flex {...rest} ref={ref} direction="column" gap="sm" className={composeClassName(className, styles.lockup)}>
      <RACProvider
        values={[
          [TextContext, { slots: textSlots }],
          [HeadingContext, { slots: { [DEFAULT_SLOT]: {}, title: supportingText } }],
          [IconContext, { slots: iconSlots }],
          [ButtonContext, { slots: { [DEFAULT_SLOT]: {}, info } }],
          [
            TooltipTriggerContext,
            { slots: { [DEFAULT_SLOT]: {}, info: { isOpen: pinned || triggerOpen, onOpenChange: setTriggerOpen } } }
          ]
        ]}
      >
        {children}
      </RACProvider>
    </Flex>
  );
});

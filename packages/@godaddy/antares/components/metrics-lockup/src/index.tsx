import { forwardRef, type ReactNode } from 'react';
import { cx } from 'cva';
import { DEFAULT_SLOT, Provider as RACProvider } from 'react-aria-components';
import { textTreatmentClassName } from '#components/_internal/typography';
import { Flex, type FlexProps } from '#components/layout/flex';
import { GroupContext, HeaderContext, type GroupProps, type HeaderProps } from '#components/structure';
import { TextContext } from '#components/text';
import styles from './index.module.css';

export { MetricsLockupInfo, type MetricsLockupInfoProps } from './metrics-lockup-info.tsx';
export { MetricsLockupTrend, type MetricsLockupTrendProps } from './metrics-lockup-trend.tsx';

export interface MetricsLockupProps extends Omit<FlexProps, 'direction' | 'gap' | 'title'> {
  /** Arranges the value and description side by side when they are in a Group. @default false */
  compact?: boolean;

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

const header = { padding: '0', justifyContent: 'flex-start' } satisfies HeaderProps;

/**
 * Displays a single metric with an optional title and description.
 *
 * @example
 * ```tsx
 * <MetricsLockup>
 *   <Text slot="title">Total Revenue</Text>
 *   <Text slot="value">$1,234.56</Text>
 *   <Text slot="description">vs. last month</Text>
 * </MetricsLockup>
 * ```
 */
export const MetricsLockup = forwardRef<HTMLDivElement, MetricsLockupProps>(function MetricsLockup(props, ref) {
  const { compact = false, children, ...rest } = props;
  const group: GroupProps = {
    direction: compact ? 'row' : 'column',
    alignItems: compact ? 'center' : 'flex-start',
    gap: 'sm'
  };

  return (
    <Flex {...rest} ref={ref} direction="column" gap="sm">
      <RACProvider
        values={[
          [TextContext, { slots: textSlots }],
          [HeaderContext, header],
          [GroupContext, group]
        ]}
      >
        {children}
      </RACProvider>
    </Flex>
  );
});

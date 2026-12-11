import { Icon } from '#components/icon';
import styles from './metrics-lockup-trend.module.css';

export interface MetricsLockupTrendProps {
  /** The direction of change to show alongside the description. */
  direction: 'positive' | 'negative' | 'neutral';
}

const TREND_ICON = {
  positive: 'arrow-up',
  negative: 'arrow-down',
  neutral: 'minus'
} satisfies Record<MetricsLockupTrendProps['direction'], string>;

/** A decorative trend icon. Describe the change in the surrounding text. */
export function MetricsLockupTrend({ direction }: MetricsLockupTrendProps) {
  return <Icon icon={TREND_ICON[direction]} className={styles.icon} data-trend={direction} aria-hidden="true" />;
}

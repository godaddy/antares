import { useState, type ReactNode } from 'react';
import { Button } from '#components/button';
import { Icon } from '#components/icon';
import { Tooltip, TooltipTrigger } from '#components/tooltip';
import styles from './metrics-lockup-info.module.css';

export interface MetricsLockupInfoProps {
  /** Tooltip content that provides context for the metric. */
  children: ReactNode;

  /** Accessible name for the info button. @default 'More information' */
  'aria-label'?: string;
}

/** An info button and tooltip for use alongside the metric title. Press the button to pin or unpin the tooltip. */
export function MetricsLockupInfo({ children, 'aria-label': label = 'More information' }: MetricsLockupInfoProps) {
  const [pinned, setPinned] = useState(false);
  const [triggerOpen, setTriggerOpen] = useState(false);

  return (
    <TooltipTrigger isOpen={pinned || triggerOpen} onOpenChange={setTriggerOpen}>
      <Button
        variant="minimal"
        size="sm"
        aria-label={label}
        aria-pressed={pinned}
        className={styles.trigger}
        onPress={() => setPinned((previous) => !previous)}
      >
        <Icon icon="information" aria-hidden="true" />
      </Button>
      <Tooltip>{children}</Tooltip>
    </TooltipTrigger>
  );
}

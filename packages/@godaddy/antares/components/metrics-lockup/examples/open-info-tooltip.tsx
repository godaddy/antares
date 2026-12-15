import { Button, Heading, Icon, MetricsLockup, Text, Tooltip, TooltipTrigger } from '@godaddy/antares';

/**
 * Fixture proving that the `info` trigger's own `isOpen` wins over the lockup's pin state.
 * @ignore
 */
export function OpenInfoTooltipExample() {
  return (
    <MetricsLockup>
      <Heading slot="title">Total Revenue</Heading>
      <TooltipTrigger slot="info" isOpen>
        <Button slot="info" aria-label="More information">
          <Icon icon="information" />
        </Button>
        <Tooltip>The total revenue across all products for the selected period.</Tooltip>
      </TooltipTrigger>
      <Text slot="value">$1,234.56</Text>
    </MetricsLockup>
  );
}

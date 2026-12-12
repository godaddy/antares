import { Button, Flex, Icon, MetricsLockup, Text, Tooltip, TooltipTrigger } from '@godaddy/antares';

/**
 * Compose the metric using the title, value, and description slots. Use a `Flex` row to place an info button with the `info` slot beside the title.
 * @order 1
 */
export function DefaultExample() {
  return (
    <MetricsLockup>
      <Flex alignItems="center" gap="sm">
        <Text slot="title">Total Revenue</Text>
        <TooltipTrigger>
          <Button slot="info" aria-label="More information">
            <Icon icon="information" />
          </Button>
          <Tooltip>The total revenue across all products for the selected period.</Tooltip>
        </TooltipTrigger>
      </Flex>
      <Text slot="value">$1,234.56</Text>
      <Text slot="description">vs. last month</Text>
    </MetricsLockup>
  );
}

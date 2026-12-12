import { Button, Flex, Heading, Icon, MetricsLockup, Text, Tooltip, TooltipTrigger } from '@godaddy/antares';

/**
 * Put the title and a tooltip trigger in a `Flex` row. A `Button` with the `info` slot opens the tooltip on hover or focus, and pressing it pins the tooltip.
 * @order 2
 */
export function WithInfoExample() {
  return (
    <MetricsLockup>
      <Flex alignItems="center" gap="sm">
        <Heading slot="title">Total Revenue</Heading>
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

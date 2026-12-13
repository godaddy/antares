import { Button, Flex, Heading, Icon, MetricsLockup, Text, Tooltip, TooltipTrigger } from '@godaddy/antares';

/**
 * Put the title and a `TooltipTrigger` in a `Flex` row. Give the trigger and its `Button` the `info` slot, so the tooltip opens on hover or focus and pressing the button pins it.
 * @order 2
 */
export function WithInfoExample() {
  return (
    <MetricsLockup>
      <Flex alignItems="center" gap="sm">
        <Heading slot="title">Total Revenue</Heading>
        <TooltipTrigger slot="info">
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

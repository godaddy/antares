import { Button, Flex, Heading, Icon, MetricsLockup, Text, Tooltip, TooltipTrigger } from '@godaddy/antares';

/**
 * Fixture proving that pinning the `info` tooltip leaves an unslotted `TooltipTrigger` in the same lockup alone.
 * @ignore
 */
export function OtherTooltipExample() {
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
      <TooltipTrigger>
        <Button variant="minimal">vs. last month</Button>
        <Tooltip>Compared with the previous calendar month.</Tooltip>
      </TooltipTrigger>
    </MetricsLockup>
  );
}

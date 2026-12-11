import { Flex, MetricsLockup, MetricsLockupTrend, Text } from '@godaddy/antares';

/**
 * Place a trend indicator beside the description to show the direction of change.
 * @order 2
 */
export function WithTrendExample() {
  return (
    <MetricsLockup>
      <Text as="h3" slot="title" style={{ margin: 0 }}>
        Conversion Rate
      </Text>
      <Text slot="value">42%</Text>
      <Flex alignItems="center" gap="sm">
        <MetricsLockupTrend direction="positive" />
        <Text slot="description">+3.2% vs. last month</Text>
      </Flex>
    </MetricsLockup>
  );
}

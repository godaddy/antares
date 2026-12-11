import { Flex, Group, MetricsLockup, MetricsLockupTrend, Text } from '@godaddy/antares';

/**
 * Use a `Group` with `compact` to put the value and description side by side.
 * @order 3
 */
export function CompactExample() {
  return (
    <MetricsLockup compact>
      <Text slot="title">Sessions</Text>
      <Group>
        <Text slot="value">8,021</Text>
        <Flex alignItems="center" gap="sm">
          <MetricsLockupTrend direction="negative" />
          <Text slot="description">-12% vs. last week</Text>
        </Flex>
      </Group>
    </MetricsLockup>
  );
}

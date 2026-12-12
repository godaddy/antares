import { Flex, Heading, Icon, MetricsLockup, Text } from '@godaddy/antares';

/**
 * Put the value and description in a `Flex` row to show them side by side.
 * @order 4
 */
export function CompactExample() {
  return (
    <MetricsLockup>
      <Heading slot="title">Sessions</Heading>
      <Flex alignItems="center" gap="sm">
        <Text slot="value">8,021</Text>
        <Flex alignItems="center" gap="sm">
          <Icon slot="negative" icon="arrow-down" />
          <Text slot="description">-12% vs. last week</Text>
        </Flex>
      </Flex>
    </MetricsLockup>
  );
}

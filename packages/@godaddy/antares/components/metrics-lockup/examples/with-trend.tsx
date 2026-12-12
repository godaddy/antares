import { Flex, Heading, Icon, MetricsLockup, Text } from '@godaddy/antares';

/**
 * Place an icon with the `positive`, `negative`, or `neutral` slot beside the description to show the direction of change. Use a `Heading` in the title slot to add the title to the page's heading outline.
 * @order 2
 */
export function WithTrendExample() {
  return (
    <MetricsLockup>
      <Heading slot="title" level={3}>
        Conversion Rate
      </Heading>
      <Text slot="value">42%</Text>
      <Flex alignItems="center" gap="sm">
        <Icon slot="positive" icon="arrow-up" />
        <Text slot="description">+3.2% vs. last month</Text>
      </Flex>
    </MetricsLockup>
  );
}

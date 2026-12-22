import { Heading, MetricsLockup, Text } from '@godaddy/antares';

/**
 * Fill the `title`, `value`, and `description` slots. A `Heading` title adds the metric to the page's heading outline.
 * @order 1
 */
export function DefaultExample() {
  return (
    <MetricsLockup>
      <Heading slot="title">Total Revenue</Heading>
      <Text slot="value">$1,234.56</Text>
      <Text slot="description">vs. last month</Text>
    </MetricsLockup>
  );
}

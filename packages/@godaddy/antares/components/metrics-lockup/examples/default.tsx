import { Header, MetricsLockup, MetricsLockupInfo, Text } from '@godaddy/antares';

/**
 * Compose the metric using the title, value, and description slots. Use a header to place an info button beside the title.
 * @order 1
 */
export function DefaultExample() {
  return (
    <MetricsLockup>
      <Header>
        <Text slot="title">Total Revenue</Text>
        <MetricsLockupInfo>The total revenue across all products for the selected period.</MetricsLockupInfo>
      </Header>
      <Text slot="value">$1,234.56</Text>
      <Text slot="description">vs. last month</Text>
    </MetricsLockup>
  );
}

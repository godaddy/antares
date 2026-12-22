import { DonutChart, Heading, Text } from '@godaddy/antares';

/** @ignore */
export function AccessibleGraphicExample() {
  return (
    <>
      <Heading id="chart-heading">Sales by channel</Heading>
      <DonutChart
        data={[{ name: 'Online', value: 100 }]}
        aria-labelledby="chart-heading"
        aria-description="Share of total sales."
        aria-details="chart-details"
      />
      <Text id="chart-details">Online accounted for all sales.</Text>
    </>
  );
}

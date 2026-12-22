import { DonutChart, DonutChartCenter, Text } from '@godaddy/antares';

/** @ignore */
export function SlotOrderExample() {
  return (
    <DonutChart data={[{ id: 'only', name: 'Total', value: 100 }]} aria-label="Donut chart with a single full ring">
      <DonutChartCenter>
        <Text slot="description">Sub label</Text>
        <Text slot="value">$1,000</Text>
      </DonutChartCenter>
    </DonutChart>
  );
}

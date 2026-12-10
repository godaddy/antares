import { GaugeChart, GaugeChartCenter, Text } from '@godaddy/antares';

/** @ignore */
export function ReservedPlacementExample() {
  const meterProps = {
    'aria-roledescription': 'gauge',
    'aria-braillelabel': '⠗⠑⠎⠑⠗⠧⠑⠙ ⠏⠇⠁⠉⠑⠍⠑⠝⠞',
    'aria-brailleroledescription': '⠛⠁⠥⠛⠑',
    'aria-valuemin': 10,
    'aria-valuemax': 20,
    'aria-valuenow': 15,
    'aria-valuetext': 'Wrong value'
  };

  return (
    // @ts-expect-error - GaugeChart owns the meter role.
    <GaugeChart {...meterProps} role="img" value={50} aria-label="Reserved placement">
      {/* @ts-expect-error - The chart owns how the center region aligns its items. */}
      <GaugeChartCenter justifyItems="start">
        <Text slot="value">50%</Text>
      </GaugeChartCenter>
    </GaugeChart>
  );
}

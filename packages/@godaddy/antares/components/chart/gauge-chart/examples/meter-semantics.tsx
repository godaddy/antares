import { GaugeChart, GaugeChartCenter, Text } from '@godaddy/antares';

/** @ignore */
export function MeterSemanticsExample() {
  const meterProps = {
    'aria-roledescription': 'gauge',
    'aria-braillelabel': '⠎⠊⠞⠑ ⠓⠑⠁⠇⠞⠓',
    'aria-brailleroledescription': '⠛⠁⠥⠛⠑',
    'aria-valuemin': 10,
    'aria-valuemax': 20,
    'aria-valuenow': 15,
    'aria-valuetext': 'Wrong value'
  };

  return (
    // @ts-expect-error - GaugeChart owns the meter role.
    <GaugeChart {...meterProps} role="img" value={50} aria-label="Site health">
      <GaugeChartCenter>
        <Text slot="value">50%</Text>
      </GaugeChartCenter>
    </GaugeChart>
  );
}

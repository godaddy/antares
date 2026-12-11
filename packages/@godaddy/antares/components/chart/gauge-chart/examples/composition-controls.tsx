import { Button, Flex, GaugeChart, GaugeChartCenter, GaugeChartRange, Text } from '@godaddy/antares';

interface CompositionControlsExampleProps {
  onDescriptionPress?: () => void;
  onRangePress?: () => void;
}

/** @ignore */
export function CompositionControlsExample({ onDescriptionPress, onRangePress }: CompositionControlsExampleProps) {
  return (
    <GaugeChart value={72} aria-label="Site health" style={{ maxWidth: 360 }}>
      <GaugeChartCenter>
        <Flex direction="column" alignItems="center">
          <Button>Edit</Button>
          <Button>Reset</Button>
        </Flex>
        <Text as="button" slot="description" onClick={onDescriptionPress}>
          Read status
        </Text>
      </GaugeChartCenter>
      <GaugeChartRange>
        <Text slot="min">Low</Text>
        <Text slot="max">High</Text>
        <Button onPress={onRangePress}>View scale</Button>
      </GaugeChartRange>
    </GaugeChart>
  );
}

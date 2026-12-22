import { Button, GaugeChart, GaugeChartCenter, Text } from '@godaddy/antares';
import { useState } from 'react';

const descriptionIds = ['score-description', 'renamed-description', null] as const;

/** @ignore */
export function DynamicDescriptionExample() {
  const [step, setStep] = useState(0);
  const descriptionId = descriptionIds[step];

  function changeDescription() {
    setStep(function nextDescription(current) {
      return (current + 1) % descriptionIds.length;
    });
  }

  return (
    <>
      <Text id="external-description">Updated daily.</Text>
      {descriptionId === null && <Text id="renamed-description">Previous ID reused elsewhere.</Text>}
      <GaugeChart value={72} aria-label="Site health" aria-describedby="external-description" style={{ maxWidth: 360 }}>
        <GaugeChartCenter>
          <Button onPress={changeDescription}>Change description</Button>
          {descriptionId !== null && (
            <Text id={descriptionId} slot="description">
              Current score.
            </Text>
          )}
        </GaugeChartCenter>
      </GaugeChart>
    </>
  );
}

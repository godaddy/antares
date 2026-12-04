import { Box, ProgressSteps, ProgressStep } from '@godaddy/antares';

/**
 * Horizontal steps keep their full titles. When they no longer fit, the list scrolls, fades each edge with more steps to reveal, and adds scroll controls.
 * @order 7
 */
export function OverflowExample({ maxWidth = '360px' }: { maxWidth?: string }) {
  return (
    <Box style={{ maxWidth }}>
      <ProgressSteps aria-label="Onboarding" currentStep={2}>
        <ProgressStep status="complete">Choose a domain</ProgressStep>
        <ProgressStep status="complete">Pick a plan</ProgressStep>
        <ProgressStep status="partial">Build your site</ProgressStep>
        <ProgressStep>Connect email</ProgressStep>
        <ProgressStep>Go live</ProgressStep>
      </ProgressSteps>
    </Box>
  );
}

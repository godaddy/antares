import { ToggleButtonGroup, ToggleButton } from '@godaddy/antares';

/**
 * When the buttons no longer fit, the group scrolls, fades each edge with more buttons to reveal, and adds scroll controls inside its border.
 * @order 10
 */
export function OverflowExample({
  maxWidth = '280px',
  overflowLabels
}: {
  maxWidth?: string;
  overflowLabels?: { previous: string; next: string };
}) {
  return (
    <ToggleButtonGroup
      aria-label="Range"
      defaultSelectedKeys={['day']}
      selectionMode="single"
      overflowLabels={overflowLabels}
      style={{ maxWidth }}
    >
      <ToggleButton id="day">Day</ToggleButton>
      <ToggleButton id="week">Week</ToggleButton>
      <ToggleButton id="month">Month</ToggleButton>
      <ToggleButton id="quarter">Quarter</ToggleButton>
      <ToggleButton id="year">Year</ToggleButton>
    </ToggleButtonGroup>
  );
}

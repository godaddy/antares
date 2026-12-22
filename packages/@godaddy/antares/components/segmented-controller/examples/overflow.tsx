import { SegmentedController, SegmentedControllerItem } from '@godaddy/antares';

/**
 * When the number of options exceeds the width of the container, the component automatically shows scroll buttons to let users navigate. Users can also scroll horizontally to navigate the options.
 * @order 6
 */
export function OverflowExample({
  maxWidth = '300px',
  overflowLabels
}: {
  maxWidth?: string;
  overflowLabels?: { previous: string; next: string };
}) {
  return (
    <SegmentedController
      aria-label="Category"
      defaultValue="electronics"
      overflowLabels={overflowLabels}
      style={{ maxWidth }}
    >
      <SegmentedControllerItem value="electronics">Electronics</SegmentedControllerItem>
      <SegmentedControllerItem value="clothing">Clothing</SegmentedControllerItem>
      <SegmentedControllerItem value="home">Home</SegmentedControllerItem>
      <SegmentedControllerItem value="sports">Sports</SegmentedControllerItem>
      <SegmentedControllerItem value="toys">Toys</SegmentedControllerItem>
    </SegmentedController>
  );
}

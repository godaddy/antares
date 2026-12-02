import { Button, CloseButton, Content, Drawer, DrawerTrigger, Heading, Text } from '@godaddy/antares';

/**
 * A bottom drawer grows with its content until it is `5rem` from the top of the viewport, below
 * any top safe area, so the page header stays visible and there is room to tap outside. Past
 * that, the `Content` region scrolls.
 * @title Tall Bottom Sheet
 * @order 3
 */
export function TallBottomSheetExample() {
  return (
    <DrawerTrigger>
      <Button variant="primary">Open tall bottom sheet</Button>
      <Drawer placement="bottom">
        <Heading slot="title">Order details</Heading>
        <CloseButton />
        <Content>
          {Array.from({ length: 16 }, (_, i) => (
            <Text as="p" key={i}>
              She expressed her gratitude again, but as it was too painful a subject to each, to be dwelt on farther.
            </Text>
          ))}
        </Content>
      </Drawer>
    </DrawerTrigger>
  );
}

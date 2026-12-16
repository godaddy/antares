import { useState } from 'react';
import { Button, CloseButton, Content, Drawer, Heading } from '@godaddy/antares';

/**
 * Use `placement="bottom"` with controlled state for a bottom sheet pattern. On touch devices, the
 * handle at the top shows that the sheet can be swiped down. Always compose a `CloseButton` so it can also be closed
 * without a gesture.
 * @title Bottom Sheet
 * @order 2
 */
export function BottomSheetExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="primary" onPress={() => setOpen(true)}>
        Open bottom sheet
      </Button>
      <Drawer placement="bottom" isOpen={open} onOpenChange={setOpen}>
        <Heading slot="title">Bottom sheet</Heading>
        <CloseButton />
        <Content>Bottom sheet with a composed close button.</Content>
      </Drawer>
    </>
  );
}

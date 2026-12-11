import { useState } from 'react';
import { Button, Content, Drawer, type DrawerPlacement } from '@godaddy/antares';

/** @ignore */
export function RejectedDismissalExample({ placement = 'right' }: { placement?: DrawerPlacement }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="primary" onPress={() => setOpen(true)}>
        Open
      </Button>
      <Drawer
        placement={placement}
        isOpen={open}
        onOpenChange={function keepOpen(next) {
          if (next) setOpen(true);
        }}
        aria-label="Guarded"
      >
        <Content>
          <Button variant="secondary" onPress={() => setOpen(false)}>
            Discard
          </Button>
        </Content>
      </Drawer>
    </>
  );
}

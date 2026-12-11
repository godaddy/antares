import { useState, type CSSProperties, type Ref } from 'react';
import { Button, Content, Drawer, Heading } from '@godaddy/antares';

interface LayerPropsExampleProps {
  dialogRef?: Ref<HTMLElement>;
}

/**
 * Reaches the backdrop and the sliding panel, the two layers `className` does not target.
 * @ignore
 */
export function LayerPropsExample({ dialogRef }: LayerPropsExampleProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="primary" onPress={() => setOpen(true)}>
        Open drawer
      </Button>
      <Drawer
        ref={dialogRef}
        placement="right"
        isOpen={open}
        onOpenChange={setOpen}
        className="custom-dialog"
        style={{ outlineOffset: '5px' }}
        overlayProps={{
          className: 'custom-overlay',
          style: { '--drawer-overlay-bg': 'rgb(1, 2, 3)' } as CSSProperties
        }}
        containerProps={{ className: 'custom-container', lang: 'fr', style: { outlineOffset: '7px' } }}
        maxSize={300}
      >
        <Heading slot="title">Layer props</Heading>
        <Content>Each layer carries its own class.</Content>
      </Drawer>
    </>
  );
}

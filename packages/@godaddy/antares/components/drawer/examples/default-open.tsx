import { CloseButton, Content, Drawer, Heading } from '@godaddy/antares';

/** @ignore */
export function DefaultOpenExample() {
  return (
    <Drawer placement="right" defaultOpen>
      <Heading slot="title">Welcome</Heading>
      <CloseButton />
      <Content>This drawer starts open.</Content>
    </Drawer>
  );
}

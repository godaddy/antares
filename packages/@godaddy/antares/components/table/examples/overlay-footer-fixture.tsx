import { useState, type CSSProperties } from 'react';
import {
  Box,
  Button,
  CloseButton,
  Content,
  Flex,
  Heading,
  Modal,
  ModalTrigger,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableLayout,
  TableRow,
  Text,
  Virtualizer
} from '@godaddy/antares';

const accounts = Array.from({ length: 25 }, (_, index) => ({
  id: `account-${index + 1}`,
  name: `Account ${index + 1}`
}));

/**
 * Composes a table with a modal footer that overlays the scrollport.
 * The shared inset controls only the footer and scrollbar positions.
 * @ignore
 */
export function OverlayFooterFixtureExample({
  renderer = 'standard',
  inset = 56
}: {
  renderer?: 'standard' | 'virtualized';
  inset?: number;
}) {
  const [openedLastAccount, setOpenedLastAccount] = useState(false);
  const virtualized = renderer === 'virtualized';
  const clearance = 120;
  const grid = (
    <Table
      aria-label="Accounts"
      pinnedColumns={1}
      pinnedRows={1}
      containerProps={{ style: { blockSize: 360, paddingBlockEnd: virtualized ? undefined : clearance } }}
      style={{ paddingBlockEnd: virtualized ? clearance : undefined }}
    >
      <TableHeader>
        <TableColumn id="name" minWidth={220} style={{ minInlineSize: 220 }} isRowHeader>
          Name
        </TableColumn>
        <TableColumn id="notes" minWidth={760} style={{ minInlineSize: 760 }}>
          Notes
        </TableColumn>
      </TableHeader>
      <TableBody items={accounts}>
        {(account) => (
          <TableRow id={account.id} textValue={account.name}>
            <TableCell>
              {account.id === 'account-25' ? (
                <Button variant="minimal" onPress={() => setOpenedLastAccount(true)}>
                  Open last account
                </Button>
              ) : (
                account.name
              )}
            </TableCell>
            <TableCell>Annual account renewal</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
  const viewportStyle: CSSProperties & { '--table-horizontal-scroll-bottom-inset': string } = {
    position: 'relative',
    '--table-horizontal-scroll-bottom-inset': `${inset}px`
  };

  return (
    <ModalTrigger>
      <Button>Review accounts</Button>
      <Modal style={{ inlineSize: 'min(48rem, calc(100vw - 2rem))' }}>
        <Heading slot="title">Review accounts</Heading>
        <CloseButton />
        <Content>
          <Box style={viewportStyle}>
            {virtualized ? (
              <Virtualizer layout={TableLayout} layoutOptions={{ estimatedRowHeight: 55, estimatedHeadingHeight: 49 }}>
                {grid}
              </Virtualizer>
            ) : (
              grid
            )}
            <Flex
              role="group"
              aria-label="Review actions"
              alignItems="center"
              justifyContent="end"
              gap="sm"
              inlinePadding="sm"
              style={{
                position: 'absolute',
                insetInline: 0,
                insetBlockEnd: 0,
                blockSize: 'var(--table-horizontal-scroll-bottom-inset)',
                zIndex: 10,
                background: 'var(--color-surface-background-base, white)'
              }}
            >
              {openedLastAccount && <Text role="status">Last account opened</Text>}
              <Button slot="close" variant="primary">
                Done
              </Button>
            </Flex>
          </Box>
        </Content>
      </Modal>
    </ModalTrigger>
  );
}

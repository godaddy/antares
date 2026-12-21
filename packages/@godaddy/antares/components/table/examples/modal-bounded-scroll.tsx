import {
  Box,
  Button,
  ButtonGroup,
  CloseButton,
  Content,
  Footer,
  Heading,
  Modal,
  ModalTrigger,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Text
} from '@godaddy/antares';

const subscriptions = [
  { id: 'sub-101', customer: 'Northstar Studio', plan: 'Growth', renewal: 'Jan 15, 2027', monthly: '$24' },
  { id: 'sub-102', customer: 'Willow Works', plan: 'Starter', renewal: 'Jan 18, 2027', monthly: '$12' },
  { id: 'sub-103', customer: 'Redwood Market', plan: 'Scale', renewal: 'Jan 21, 2027', monthly: '$48' },
  { id: 'sub-104', customer: 'Bluebird Labs', plan: 'Growth', renewal: 'Jan 24, 2027', monthly: '$24' },
  { id: 'sub-105', customer: 'Cedar House', plan: 'Starter', renewal: 'Jan 27, 2027', monthly: '$12' },
  { id: 'sub-106', customer: 'Open Field Co.', plan: 'Scale', renewal: 'Jan 30, 2027', monthly: '$48' },
  { id: 'sub-107', customer: 'Silver Pine', plan: 'Growth', renewal: 'Feb 2, 2027', monthly: '$24' },
  { id: 'sub-108', customer: 'Daybreak Studio', plan: 'Starter', renewal: 'Feb 5, 2027', monthly: '$12' },
  { id: 'sub-109', customer: 'Brightwater', plan: 'Scale', renewal: 'Feb 8, 2027', monthly: '$48' },
  { id: 'sub-110', customer: 'Juniper & Co.', plan: 'Growth', renewal: 'Feb 11, 2027', monthly: '$24' },
  { id: 'sub-111', customer: 'Meadowline', plan: 'Starter', renewal: 'Feb 14, 2027', monthly: '$12' },
  { id: 'sub-112', customer: 'Copper Finch', plan: 'Scale', renewal: 'Feb 17, 2027', monthly: '$48' }
];

/**
 * Set `containerProps.style.maxBlockSize` to `'100%'` inside `Modal`. The table scrolls while the dialog title and
 * footer actions stay visible.
 * @title Modal
 * @order 13
 */
export function ModalWithBoundedTableScrollExample() {
  return (
    <ModalTrigger>
      <Button variant="primary">Review subscriptions</Button>
      <Modal style={{ blockSize: 'min(34rem, calc(100dvh - 2rem))', inlineSize: 'min(48rem, calc(100dvw - 2rem))' }}>
        <Heading slot="title">Review subscriptions</Heading>
        <CloseButton />
        <Content>
          <Text as="p">
            Only the table rows scroll; the modal title, description, count, and actions stay in place.
          </Text>
          <Box role="region" aria-label="Subscription table scroll area" flex="1 1 0" style={{ minBlockSize: 0 }}>
            <Table
              aria-label="Subscriptions pending renewal"
              containerProps={{ style: { maxBlockSize: '100%' } }}
              style={{ minWidth: '58rem' }}
            >
              <TableHeader>
                <TableColumn id="customer" isRowHeader>
                  Customer
                </TableColumn>
                <TableColumn id="plan">Plan</TableColumn>
                <TableColumn id="renewal">Next renewal</TableColumn>
                <TableColumn id="monthly" align="end">
                  Monthly total
                </TableColumn>
              </TableHeader>
              <TableBody items={subscriptions}>
                {(subscription) => (
                  <TableRow id={subscription.id} textValue={subscription.customer}>
                    <TableCell>{subscription.customer}</TableCell>
                    <TableCell>{subscription.plan}</TableCell>
                    <TableCell>{subscription.renewal}</TableCell>
                    <TableCell align="end">{subscription.monthly}</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Box>
        </Content>
        <Footer>
          <Text as="span">12 subscriptions</Text>
        </Footer>
        <ButtonGroup>
          <Button slot="close" variant="secondary">
            Cancel
          </Button>
          <Button slot="close" variant="primary">
            Done
          </Button>
        </ButtonGroup>
      </Modal>
    </ModalTrigger>
  );
}

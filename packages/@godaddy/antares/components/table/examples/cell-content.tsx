import {
  Avatar,
  Button,
  CloseButton,
  Content,
  Flex,
  Icon,
  Heading,
  LinkButton,
  Modal,
  ModalTrigger,
  Skeleton,
  Tag,
  Text,
  TextLockup,
  Tooltip,
  TooltipTrigger,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow
} from '@godaddy/antares';

/**
 * Compose a lockup, a status tag and actions with contextual help. Long plan names truncate; Plan details opens the
 * full value in a dialog from the keyboard- and touch-accessible action. The loading row retains the column order.
 * @order 7
 */
export function CellContentExample() {
  return (
    <Table aria-label="Accounts" style={{ inlineSize: '36rem', tableLayout: 'fixed' }}>
      <TableHeader>
        <TableColumn id="name" isRowHeader width={112}>
          Account
        </TableColumn>
        <TableColumn id="plan" width={144}>
          Plan
        </TableColumn>
        <TableColumn id="state">Status</TableColumn>
        <TableColumn id="action" align="end" width={192}>
          Action
        </TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow id="queen" textValue="Queen">
          <TableCell>
            <Avatar size="sm" aria-hidden="true">
              <Text>Q</Text>
            </Avatar>
            <TextLockup size="sm">
              <Heading slot="title" level={3}>
                Queen
              </Heading>
              <Text slot="body">Monthly subscription</Text>
            </TextLockup>
          </TableCell>
          <TableCell overflow="truncate">Managed WordPress Hosting with Priority Support</TableCell>
          <TableCell>
            <Tag emphasis="success">
              <Icon icon="ok" aria-hidden="true" /> Good
            </Tag>
          </TableCell>
          <TableCell align="end">
            <Flex gap="sm" justifyContent="end" wrap="wrap">
              <ModalTrigger>
                <Button variant="inline" aria-label="View full plan for Queen">
                  Plan details
                </Button>
                <Modal>
                  <Heading slot="title">Queen’s plan</Heading>
                  <CloseButton />
                  <Content>Managed WordPress Hosting with Priority Support</Content>
                </Modal>
              </ModalTrigger>
              <TooltipTrigger>
                <LinkButton
                  href="https://www.godaddy.com/legal/agreements/universal-terms-of-service-agreement"
                  variant="inline"
                >
                  Terms
                </LinkButton>
                <Tooltip>Read the renewal conditions</Tooltip>
              </TooltipTrigger>
            </Flex>
          </TableCell>
        </TableRow>
        <TableRow id="pending" textValue="Loading account">
          <TableCell>
            <Skeleton aria-label="Loading account" />
          </TableCell>
          <TableCell />
          <TableCell />
          <TableCell />
        </TableRow>
      </TableBody>
    </Table>
  );
}

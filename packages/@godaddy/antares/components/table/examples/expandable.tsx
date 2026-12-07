import {
  Button,
  Icon,
  ModalTrigger,
  Modal,
  Heading,
  CloseButton,
  Content,
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell
} from '@godaddy/antares';

/**
 * Alpha. Expand the account to see its lifetime value and last contact.
 * @order 4
 */
export function ExpandableExample({ expanded = false }: { expanded?: boolean }) {
  return (
    <Table aria-label="Account details" treeColumn="details" defaultExpandedKeys={expanded ? ['queen'] : []}>
      <TableHeader>
        <TableColumn id="name" isRowHeader>
          Name
        </TableColumn>
        <TableColumn id="fee" align="end">
          Monthly fee
        </TableColumn>
        <TableColumn id="details" align="end">
          Details
        </TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow id="queen" textValue="Queen">
          <TableCell>Queen</TableCell>
          <TableCell align="end">$8</TableCell>
          <TableCell align="end">
            {({ isExpanded }) => (
              <Button variant="minimal" slot="chevron" aria-label="Details">
                <Icon
                  icon="chevron-down"
                  aria-hidden="true"
                  width={20}
                  height={20}
                  style={{ transform: isExpanded ? 'rotate(180deg)' : undefined }}
                />
              </Button>
            )}
          </TableCell>
          <TableRow id="queen-details" textValue="Details for Queen">
            <TableCell colSpan={3} data-detail>
              Lifetime value <strong>$12,958</strong> · Last contact 12 days ago{' '}
              <ModalTrigger>
                <Button variant="secondary" size="sm">
                  Manage account
                </Button>
                <Modal>
                  <Heading slot="title">Queen’s account</Heading>
                  <CloseButton />
                  <Content>Monthly fee $8. Last contact 12 days ago.</Content>
                </Modal>
              </ModalTrigger>
            </TableCell>
          </TableRow>
        </TableRow>
        <TableRow id="zachary">
          <TableCell>Zachary</TableCell>
          <TableCell align="end">$10</TableCell>
          <TableCell />
        </TableRow>
      </TableBody>
    </Table>
  );
}

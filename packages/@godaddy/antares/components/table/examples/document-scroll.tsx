import { Button, Table, TableBody, TableCell, TableColumn, TableHeader, TableRow, Text } from '@godaddy/antares';
import type { RefObject } from 'react';

const accounts = Array.from({ length: 36 }, (_, index) => ({
  id: 'account-' + (index + 1),
  name: 'Account ' + (index + 1),
  plan: index % 3 === 0 ? 'Business' : 'Standard',
  contact: 'Billing team ' + ((index % 6) + 1),
  fee: index % 3 === 0 ? '$18' : '$8'
}));

/**
 * Scroll the page to a middle account and compare its fee in the last column.
 * The account name stays visible on a narrow screen. Continue past the last row to release the header.
 * @title Scroll with the page
 * @order 6
 */
export function DocumentScrollExample({
  footerRef,
  actions = false,
  showReportEnd = true
}: {
  footerRef?: RefObject<HTMLElement | null>;
  actions?: boolean;
  showReportEnd?: boolean;
} = {}) {
  const table = (
    <Table aria-label="Renewals by account" pinnedColumns={1} footerRef={footerRef} style={{ minInlineSize: '40rem' }}>
      <TableHeader>
        <TableColumn id="account" isRowHeader>
          Account
        </TableColumn>
        <TableColumn id="plan">Plan</TableColumn>
        <TableColumn id="contact">Billing contact</TableColumn>
        <TableColumn id="fee" align="end">
          Monthly fee
        </TableColumn>
        {actions && <TableColumn id="action">Action</TableColumn>}
      </TableHeader>
      <TableBody items={accounts}>
        {(account) => (
          <TableRow id={account.id}>
            <TableCell>{account.name}</TableCell>
            <TableCell>{account.plan}</TableCell>
            <TableCell>{account.contact}</TableCell>
            <TableCell align="end">{account.fee}</TableCell>
            {actions && (
              <TableCell>
                <Button aria-label={`Open ${account.name}`} variant="minimal">
                  Open
                </Button>
              </TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );

  if (!showReportEnd) return table;

  return (
    <>
      {table}
      <Text as="p" style={{ minBlockSize: '100vh' }}>
        End of the {accounts.length}-account renewals report. Monthly fees are shown in USD.
      </Text>
    </>
  );
}

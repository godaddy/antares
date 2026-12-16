import {
  Button,
  Input,
  Label,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
  Text,
  TextField
} from '@godaddy/antares';
import { useState } from 'react';

const accounts = [
  { id: 'andrea', name: 'Andrea', monthly: '$5' },
  { id: 'queen', name: 'Queen', monthly: '$8' }
];

/** Show empty, pending and failed application results with the same collection. */
export function SearchResultsExample() {
  const [query, setQuery] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<'ready' | 'loading' | 'error'>('ready');
  const records = accounts.filter((account) => account.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <form
        onSubmit={function searchAccounts(event) {
          event.preventDefault();
          setSearch(query);
          setStatus('ready');
        }}
      >
        <TextField value={query} onChange={setQuery}>
          <Label>Find an account</Label>
          <Input />
        </TextField>
        <Button type="submit">Search</Button>
      </form>
      <Button onPress={() => setStatus('loading')}>Show loading</Button>
      <Button onPress={() => setStatus('error')}>Show error</Button>
      <Table aria-label="Search results" aria-busy={status === 'loading'}>
        <TableHeader>
          <TableColumn id="account" isRowHeader>
            Account
          </TableColumn>
          <TableColumn id="fee" align="end">
            Monthly fee
          </TableColumn>
        </TableHeader>
        <TableBody
          items={status === 'ready' ? records : []}
          renderEmptyState={function resultStatus() {
            if (status === 'loading') return <Text role="status">Loading accounts…</Text>;
            if (status === 'error')
              return (
                <>
                  <Text role="alert">Accounts could not load.</Text>
                  <Button onPress={() => setStatus('ready')}>Retry</Button>
                </>
              );
            return <Text>No matching accounts.</Text>;
          }}
        >
          {(account) => (
            <TableRow id={account.id}>
              <TableCell>{account.name}</TableCell>
              <TableCell align="end">{account.monthly}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </>
  );
}

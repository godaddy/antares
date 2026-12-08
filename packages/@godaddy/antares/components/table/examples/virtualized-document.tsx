import { Text } from '@godaddy/antares';
import { VirtualizedExample } from './virtualized.tsx';

/** Keep document scrolling while mounting a window of the table’s records. */
export function VirtualizedDocumentExample() {
  return (
    <>
      <Text as="p">Account billing report</Text>
      <VirtualizedExample pageFlow />
      <Text as="p" style={{ minBlockSize: '100vh' }}>
        End of account billing report
      </Text>
    </>
  );
}

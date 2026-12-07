import { VirtualizedExample } from './virtualized.tsx';

/** Keep document scrolling while mounting a window of the table’s records. */
export function VirtualizedDocumentExample() {
  return (
    <>
      <p>Account billing report</p>
      <VirtualizedExample pageFlow />
      <p>End of account billing report</p>
    </>
  );
}

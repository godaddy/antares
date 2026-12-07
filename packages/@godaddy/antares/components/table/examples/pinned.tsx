import { PlaygroundExample } from './table-playground';

/**
 * Scroll on both axes. The header and the first record stay above the moving rows.
 * The selection and identity columns stay in view when the container is wide enough.
 * @order 3
 */
export function PinnedExample() {
  return (
    <div style={{ maxWidth: '28rem' }}>
      <PlaygroundExample maxBlockSize="13rem" pinnedColumns={2} pinnedRows={1} />
    </div>
  );
}

import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { DefaultExample } from '../examples/default.tsx';
import { EditableExample } from '../examples/editable.tsx';
import { OverlaidFooterExample } from '../examples/overlaid-footer.tsx';
import { SearchResultsExample } from '../examples/search-results.tsx';
import { TanStackTableExample } from '../examples/tanstack-table.tsx';
import { VirtualizedExample } from '../examples/virtualized.tsx';
import { ControlledTableFixture } from './fixtures/table-test-states.tsx';

describe('@godaddy/antares', function packageTests() {
  describe('#Table', function tableTests() {
    it('renders a named collection with row and column headers', function defaultMarkup() {
      expect(renderToString(<DefaultExample />)).toMatchSnapshot();
    });

    it('renders the editable composition', function editorMarkup() {
      expect(renderToString(<EditableExample size="sm" />)).toMatchSnapshot();
    });

    it('renders the paginated TanStack example', function paginatedMarkup() {
      expect(renderToString(<TanStackTableExample />)).toMatchSnapshot();
    });

    it('renders the search results example', function searchMarkup() {
      expect(renderToString(<SearchResultsExample />)).toMatchSnapshot();
    });

    it('renders the documented custom modal with its default table', function modalMarkup() {
      expect(renderToString(<OverlaidFooterExample />)).toContain('Review with overlaid actions');
    });

    it.each([{ pageFlow: false }, { pageFlow: true }])(
      'renders the initial virtual grid before measuring rows with pageFlow=$pageFlow',
      function virtualMarkup({ pageFlow }) {
        vi.stubEnv('VIRT_ON', '1');
        try {
          const markup = renderToString(<VirtualizedExample pageFlow={pageFlow} recordCount={36} />);
          expect(markup).toContain('aria-rowcount="73"');
          expect(markup).not.toContain('Plan for Account 1');
          expect(markup).toMatchSnapshot();
        } finally {
          vi.unstubAllEnvs();
        }
      }
    );

    it('renders controlled sorting, selection and an open detail for hydration', async function controlledMarkup() {
      const markup = renderToString(<ControlledTableFixture />);
      expect(markup).toMatchSnapshot();
      await expect(markup).toMatchFileSnapshot('./__snapshots__/table-ordinary.ssr.txt');
    });
  });
});

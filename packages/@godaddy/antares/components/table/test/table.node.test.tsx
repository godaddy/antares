import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DefaultExample } from '../examples/default.tsx';
import { DensityExample } from '../examples/density.tsx';
import { EditableExample } from '../examples/editable.tsx';
import { ExpandableExample } from '../examples/expandable.tsx';
import { ModalWithBoundedTableScrollExample } from '../examples/modal-bounded-scroll.tsx';
import { MultipleSelectionExample } from '../examples/multiple-selection.tsx';
import { PinnedExample } from '../examples/pinned.tsx';
import { SingleSelectionExample } from '../examples/single-selection.tsx';
import { SortingExample } from '../examples/sorting.tsx';
import { TableSSRFixtureExample } from '../examples/ssr-fixture.tsx';
import { StickyHeaderExample } from '../examples/sticky-header.tsx';
import { TanStackExample } from '../examples/tanstack-table.tsx';
import { VirtualizedExample } from '../examples/virtualized.tsx';

const examples = [
  ['Default', <DefaultExample />],
  ['Single selection', <SingleSelectionExample />],
  ['Multiple selection', <MultipleSelectionExample />],
  ['Expandable', <ExpandableExample expanded />],
  ['Sticky Header', <StickyHeaderExample />],
  ['Pinned', <PinnedExample />],
  ['Density', <DensityExample />],
  ['Sorting', <SortingExample />],
  ['Editable', <EditableExample />],
  ['Modal trigger', <ModalWithBoundedTableScrollExample />],
  ['TanStack', <TanStackExample />]
] as const;

describe('@godaddy/antares', function packageTests() {
  describe('#Table', function tableTests() {
    beforeEach(function enableWindowing() {
      vi.stubEnv('VIRT_ON', '1');
    });

    afterEach(function restoreEnvironment() {
      vi.unstubAllEnvs();
    });

    it.each(examples)('renders the %s example', function renderExample(_, example) {
      expect(renderToString(example)).toMatchSnapshot();
    });

    it('renders the Virtualized example', { timeout: 15_000 }, function virtualizedExample() {
      expect(renderToString(<VirtualizedExample />)).toMatchSnapshot();
    });

    it('renders a small standard grid', function standardGrid() {
      expect(renderToString(<TableSSRFixtureExample />)).toMatchSnapshot();
    });

    it('renders a virtual grid with bounded scrolling before measurement', function boundedVirtualGrid() {
      expect(renderToString(<TableSSRFixtureExample renderer="virtualized" />)).toMatchSnapshot();
    });

    it('renders a virtual grid in page flow before measurement', function pageFlowVirtualGrid() {
      expect(renderToString(<TableSSRFixtureExample renderer="virtualized" bounded={false} />)).toMatchSnapshot();
    });
  });
});

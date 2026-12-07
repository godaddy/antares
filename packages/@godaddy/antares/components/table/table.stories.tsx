'use client';
import { getComponentDocs, getExamples, getMeta, getStory } from '@bento/storybook-addon-helpers';
import { Table, TableBody, TableCell, TableColumn, TableHeader, TableRow } from './src/index.tsx';
import { PlaygroundExample } from './examples/table-playground.tsx';

export default getMeta({ title: 'components/Table' });
export const Props = getComponentDocs(Table);
export const HeaderProps = getComponentDocs(TableHeader);
export const ColumnProps = getComponentDocs(TableColumn);
export const BodyProps = getComponentDocs(TableBody);
export const RowProps = getComponentDocs(TableRow);
export const CellProps = getComponentDocs(TableCell);
export const Examples = getExamples('./examples');
export const Playground = getStory(PlaygroundExample, {
  args: { size: 'md', stickyHeader: true, pinnedColumns: 0, pinnedRows: 0, maxBlockSize: '16rem' },
  argTypes: {
    size: { control: 'radio', options: ['sm', 'md', 'lg'], description: 'Type and spacing for the whole table.' },
    stickyHeader: { control: 'boolean', description: 'Keep column labels in view.' },
    pinnedColumns: { control: { type: 'number', min: 0, max: 2 }, description: 'Number of leading columns to pin.' },
    pinnedRows: { control: { type: 'number', min: 0, max: 2 }, description: 'Additional leading data rows to pin.' },
    maxBlockSize: { control: 'text', description: 'Maximum height of a separately scrolling table.' }
  }
});

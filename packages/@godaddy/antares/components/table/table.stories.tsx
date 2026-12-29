'use client';
import { getComponentDocs, getExamples, getMeta, getStory, getTypeDocs } from '@bento/storybook-addon-helpers';
import { I18nProvider } from 'react-aria-components';
import {
  Table,
  TableCell,
  TableColumn,
  type TableBodyProps as TableBodyPropsType,
  type TableHeaderProps as TableHeaderPropsType,
  type TableRowProps as TableRowPropsType
} from './src/index.tsx';
import { TablePlaygroundExample } from './examples/table-playground.tsx';

export default getMeta({ title: 'components/Table' });
export const Props = getComponentDocs(Table);
export const ColumnProps = getComponentDocs(TableColumn);
export const CellProps = getComponentDocs(TableCell);
export const TableHeaderProps = getTypeDocs<TableHeaderPropsType<unknown>>();
export const TableBodyProps = getTypeDocs<TableBodyPropsType<unknown>>();
export const TableRowProps = getTypeDocs<TableRowPropsType<unknown>>();
export const Examples = getExamples('./examples');
export const Playground = getStory(TablePlaygroundExample, {
  args: {
    renderer: 'standard',
    direction: 'ltr',
    size: 'md',
    selectionMode: 'multiple',
    sortable: true,
    stickyHeader: true,
    pinnedColumns: 0,
    mergedCells: false,
    pinnedRows: 0,
    boundedScroll: false,
    maxBlockSize: 320,
    actions: true
  },
  decorators: [
    function matchLocaleToDirection(Story, { args }) {
      return (
        <I18nProvider locale={args.direction === 'rtl' ? 'ar' : 'en-US'}>
          <Story />
        </I18nProvider>
      );
    }
  ],
  argTypes: {
    renderer: {
      control: 'radio',
      options: ['standard', 'virtualized'],
      description: 'Render one standard or virtualized table at a time'
    },
    direction: {
      control: 'radio',
      options: ['ltr', 'rtl'],
      description: 'Reading direction used for layout and keyboard navigation'
    },
    size: {
      control: 'radio',
      options: ['sm', 'md', 'lg'],
      description: 'Table density and inherited size for Antares controls in cells'
    },
    selectionMode: {
      control: 'select',
      options: ['none', 'single', 'multiple'],
      description: 'Collection selection behavior'
    },
    sortable: {
      control: 'boolean',
      description: 'Enable sorting on the name, age, plan and fee columns'
    },
    stickyHeader: {
      control: 'boolean',
      description: 'Keep column headings visible while scrolling vertically'
    },
    pinnedColumns: {
      control: { type: 'number', min: 0, max: 3, step: 1 },
      description: 'Leading columns requested to remain visible during native horizontal overflow'
    },
    mergedCells: {
      name: 'Merged cells (colSpan)',
      control: 'boolean',
      description:
        'Combine Name with Age and Plan with Monthly fee on alternating rows when each pair is in the same scroll region'
    },
    pinnedRows: {
      control: { type: 'number', min: 0, max: 3, step: 1 },
      description: 'Leading body rows requested to remain visible during vertical scrolling'
    },
    boundedScroll: {
      control: 'boolean',
      description: 'Use the table scrollport for vertical scrolling. Turn off to scroll the page.'
    },
    maxBlockSize: {
      if: { arg: 'boundedScroll', eq: true },
      control: { type: 'number', min: 160, max: 640, step: 40 },
      description: 'Height of the table scroll viewport, in CSS pixels'
    },
    rowCount: {
      control: { type: 'number', min: 10, max: 1000, step: 10 },
      description: 'Records to render. Defaults to 30 for Standard and 200 for Virtualized.'
    },
    actions: {
      control: 'boolean',
      description: 'Show the Actions column with inline name editing and row deletion'
    }
  }
});

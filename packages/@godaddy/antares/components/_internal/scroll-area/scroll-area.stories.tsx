'use client';
import { getComponentDocs, getExamples, getMeta } from '@bento/storybook-addon-helpers';
import { ScrollArea } from './src/index.tsx';

export default getMeta({ title: 'components/ScrollArea' });

export const Props: object = getComponentDocs(ScrollArea);

export const Examples = getExamples('./examples');

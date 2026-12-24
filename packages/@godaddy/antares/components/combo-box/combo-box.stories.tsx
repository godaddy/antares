'use client';
import { getComponentDocs, getExamples, getMeta } from '@bento/storybook-addon-helpers';
import { ComboBox, ComboBoxControl, ComboBoxOptions, ComboBoxItem } from './src/index.tsx';

export default getMeta({
  title: 'components/ComboBox'
});

export const Props = getComponentDocs(ComboBox);

export const ComboBoxControlProps = getComponentDocs(ComboBoxControl);

export const ComboBoxOptionsProps = getComponentDocs(ComboBoxOptions);

export const ComboBoxItemProps = getComponentDocs(ComboBoxItem);

export const Examples = getExamples('./examples');

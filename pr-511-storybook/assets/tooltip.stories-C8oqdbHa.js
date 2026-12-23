import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{r,t as i}from"./src-ZAq4mu9t.js";function a(e){return(0,o.jsx)(i,{tooltipData:{datumByKey:{"series-1":{key:`series-1`,datum:{x:`Jan`,y:100},index:0}}},series:[{id:`series-1`,name:`Sales`,data:[]}],...e})}var o;function s(){return(s=e((()=>{r(),o=n()})))()}function c(e){return(0,l.jsx)(i,{tooltipData:{datumByKey:{"series-1":{key:`series-1`,datum:{x:`Jan`,y:100},index:0},"series-2":{key:`series-2`,datum:{x:`Jan`,y:150},index:0},"series-3":{key:`series-3`,datum:{x:`Jan`,y:200},index:0}}},series:[{id:`series-1`,name:`Product A`,data:[]},{id:`series-2`,name:`Product B`,data:[]},{id:`series-3`,name:`Product C`,data:[]}],...e})}var l;function u(){return(u=e((()=>{r(),l=n()})))()}function d(e){return(0,f.jsx)(i,{tooltipData:{datumByKey:{"series-1":{key:`series-1`,datum:{x:`Jan`,y:100},index:0}}},series:[{id:`series-1`,name:`Sales`,data:[]}],showArrow:!0,...e})}var f;function p(){return(p=e((()=>{r(),f=n()})))()}var m=t({Arrow:()=>y,MultipleSeries:()=>v,Props:()=>g,SingleSeries:()=>_,__namedExportsOrder:()=>b,default:()=>h}),h,g,_,v,y,b;function x(){return(x=e((()=>{s(),u(),p(),h={title:`components/Chart/Tooltip`},g={tags:[`!dev`],argTypes:{formatValue:{name:`formatValue`,description:`Formats each value for display.`,type:{name:`other`,value:`(datum: DataPoint) => string`,required:!1},table:{type:{summary:`(datum: DataPoint) => string`},defaultValue:{summary:`Y as string, or '' if null`}}},tooltipData:{name:`tooltipData`,description:`Hovered data from visx.`,type:{name:`other`,value:`TooltipData<T>`,required:!1},table:{type:{summary:`TooltipData<T>`},defaultValue:{summary:null}}},series:{name:`series`,description:`Series config for names and colors.`,type:{name:`other`,value:`InternalSeriesConfig<T>[]`,required:!0},table:{type:{summary:`InternalSeriesConfig<T>[]`},defaultValue:{summary:null}}},className:{name:`className`,description:`Additional class name.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},showArrow:{name:`showArrow`,description:`Whether to show the tooltip arrow`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}}}},_={render:a,parameters:{docs:{source:{code:`import { Tooltip, type TooltipProps } from '../src/index.tsx';
import type { TooltipData } from '@visx/xychart';
import type { DataPoint } from '../../../types.ts';

export function SingleSeriesExample(props: Partial<TooltipProps>) {
  const defaultTooltipData: TooltipData<DataPoint> = {
    datumByKey: {
      'series-1': {
        key: 'series-1',
        datum: { x: 'Jan', y: 100 },
        index: 0
      }
    }
  };

  const defaultSeries = [
    {
      id: 'series-1',
      name: 'Sales',
      data: []
    }
  ];

  return <Tooltip tooltipData={defaultTooltipData} series={defaultSeries} {...props} />;
}`,language:`tsx`}}}},v={render:c,parameters:{docs:{source:{code:`import { Tooltip, type TooltipProps } from '../src/index.tsx';
import type { TooltipData } from '@visx/xychart';
import type { DataPoint } from '../../../types.ts';

export function MultipleSeriesExample(props: Partial<TooltipProps>) {
  const defaultTooltipData: TooltipData<DataPoint> = {
    datumByKey: {
      'series-1': {
        key: 'series-1',
        datum: { x: 'Jan', y: 100 },
        index: 0
      },
      'series-2': {
        key: 'series-2',
        datum: { x: 'Jan', y: 150 },
        index: 0
      },
      'series-3': {
        key: 'series-3',
        datum: { x: 'Jan', y: 200 },
        index: 0
      }
    }
  };

  const defaultSeries = [
    {
      id: 'series-1',
      name: 'Product A',
      data: []
    },
    {
      id: 'series-2',
      name: 'Product B',
      data: []
    },
    {
      id: 'series-3',
      name: 'Product C',
      data: []
    }
  ];

  return <Tooltip tooltipData={defaultTooltipData} series={defaultSeries} {...props} />;
}`,language:`tsx`}}}},y={render:d,parameters:{docs:{source:{code:`import { Tooltip, type TooltipProps } from '../src/index.tsx';
import type { TooltipData } from '@visx/xychart';
import type { DataPoint } from '../../../types.ts';

export function ArrowExample(props: Partial<TooltipProps>) {
  const defaultTooltipData: TooltipData<DataPoint> = {
    datumByKey: {
      'series-1': {
        key: 'series-1',
        datum: { x: 'Jan', y: 100 },
        index: 0
      }
    }
  };

  const defaultSeries = [
    {
      id: 'series-1',
      name: 'Sales',
      data: []
    }
  ];

  return <Tooltip tooltipData={defaultTooltipData} series={defaultSeries} showArrow={true} {...props} />;
}`,language:`tsx`}}}},b=[`Props`,`SingleSeries`,`MultipleSeries`,`Arrow`]})))()}export{x as a,_ as i,v as n,m as o,g as r,y as t};
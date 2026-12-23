import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{a as r,i,n as a}from"./src-BKNt8j3A.js";function o(){let e=r();return(0,c.jsx)(`li`,{"data-color":e,style:{backgroundColor:e},children:(0,c.jsx)(`code`,{children:e})})}function s(){return(0,c.jsx)(a,{children:(0,c.jsx)(`ul`,{children:[{value:100}].map((e,t)=>(0,c.jsx)(o,{},t))})})}var c;function l(){return(l=e((()=>{i(),c=n()})))()}function u(){let e=r();return(0,f.jsx)(`li`,{"data-color":e,style:{backgroundColor:e},children:(0,f.jsx)(`code`,{children:e})})}function d(){return(0,f.jsx)(a,{children:(0,f.jsx)(`ul`,{children:[{value:80},{value:120},{value:60}].map((e,t)=>(0,f.jsx)(u,{},t))})})}var f;function p(){return(p=e((()=>{i(),f=n()})))()}var m=t({ChartColorProviderProps:()=>g,MultiSeries:()=>v,SingleSeries:()=>_,__namedExportsOrder:()=>y,default:()=>h}),h,g,_,v,y;function b(){return(b=e((()=>{l(),p(),h={title:`components/Chart/useChartColor`},g={tags:[`!dev`],argTypes:{children:{name:`children`,description:null,type:{name:`other`,value:`ReactNode`,required:!0},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}}}},_={render:s,parameters:{docs:{source:{code:`import { ChartColorProvider, useChartColor } from '../src/index.tsx';

function SeriesBar() {
  const color = useChartColor();
  return (
    <li data-color={color} style={{ backgroundColor: color }}>
      <code>{color}</code>
    </li>
  );
}

export function SingleSeriesExample() {
  const series = [{ value: 100 }];

  return (
    <ChartColorProvider>
      <ul>
        {series.map((_, i) => (
          <SeriesBar key={i} />
        ))}
      </ul>
    </ChartColorProvider>
  );
}`,language:`tsx`}}}},v={render:d,parameters:{docs:{source:{code:`import { ChartColorProvider, useChartColor } from '../src/index.tsx';

function SeriesBar() {
  const color = useChartColor();
  return (
    <li data-color={color} style={{ backgroundColor: color }}>
      <code>{color}</code>
    </li>
  );
}

export function MultiSeriesExample() {
  const series = [{ value: 80 }, { value: 120 }, { value: 60 }];

  return (
    <ChartColorProvider>
      <ul>
        {series.map((_, i) => (
          <SeriesBar key={i} />
        ))}
      </ul>
    </ChartColorProvider>
  );
}`,language:`tsx`}}}},y=[`ChartColorProviderProps`,`SingleSeries`,`MultiSeries`]})))()}export{m as a,b as i,v as n,_ as r,g as t};
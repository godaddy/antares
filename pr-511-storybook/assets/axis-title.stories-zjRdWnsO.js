import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./src-BSpiQPIb.js";import{n as a,t as o}from"./rtl-locale-provider-Mqw4k08U.js";function s(e){return(0,c.jsx)(i,{title:`Month`,axis:`x`,...e})}var c;function l(){return(l=e((()=>{r(),c=n()})))()}function u(e){return(0,d.jsx)(i,{title:`Temperature (°F)`,axis:`y`,...e})}var d;function f(){return(f=e((()=>{r(),d=n()})))()}function p(){return(0,m.jsx)(o,{children:(0,m.jsx)(i,{title:`Temperature (°F)`,axis:`y`})})}var m;function h(){return(h=e((()=>{r(),a(),m=n()})))()}var g=t({Props:()=>v,RTLDirection:()=>x,XAxis:()=>y,YAxis:()=>b,__namedExportsOrder:()=>S,default:()=>_}),_,v,y,b,x,S;function C(){return(C=e((()=>{l(),f(),h(),_={title:`components/Chart/AxisTitle`},v={tags:[`!dev`],argTypes:{title:{name:`title`,description:`Axis title text`,type:{name:`other`,value:`string`,required:!0},table:{type:{summary:`string`},defaultValue:{summary:null}}},axis:{name:`axis`,description:`Which axis the title belongs to: 'x' or 'y'.`,type:{name:`other`,value:`'x' | 'y'`,required:!0},table:{type:{summary:`'x' | 'y'`},defaultValue:{summary:null}}},className:{name:`className`,description:`Additional class name`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}}}},y={render:s,parameters:{docs:{source:{code:`import { AxisTitle, type AxisTitleProps } from '../src/index.tsx';

export function XAxisExample(props: Partial<AxisTitleProps>) {
  return <AxisTitle title={'Month'} axis={'x'} {...props} />;
}`,language:`tsx`}}}},b={render:u,parameters:{docs:{source:{code:`import { AxisTitle, type AxisTitleProps } from '../src/index.tsx';

export function YAxisExample(props: Partial<AxisTitleProps>) {
  return <AxisTitle title="Temperature (°F)" axis="y" {...props} />;
}`,language:`tsx`}}}},x={render:p,parameters:{docs:{source:{code:`import { AxisTitle } from '../src/index.tsx';
import { RTLProvider } from '#utils/rtl-locale-provider.tsx';

export function RTLDirectionExample() {
  return (
    <RTLProvider>
      <AxisTitle title="Temperature (°F)" axis="y" />
    </RTLProvider>
  );
}`,language:`tsx`}}}},S=[`Props`,`XAxis`,`YAxis`,`RTLDirection`]})))()}export{g as a,b as i,x as n,C as o,y as r,v as t};
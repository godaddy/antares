import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{i,n as a}from"./src-CHhpjbQH.js";import{n as o,r as s,t as c}from"./src-DabxPwD8.js";function l({children:e}){return(0,d.jsx)(o.Provider,{value:m,children:(0,d.jsx)(f.Provider,{value:{className:`consumer-override`},children:(0,d.jsxs)(c,{region:p,"data-testid":`region`,children:[(0,d.jsx)(a,{slot:`title`,children:`Revenue`}),(0,d.jsx)(a,{slot:`note`,children:`Last 30 days`}),e]})})})}var u,d,f,p,m;function h(){return(h=e((()=>{i(),u=n(),s(),d=r(),f=(0,u.createContext)(null),p={name:`summary`,context:f,slots:{title:`example-title`,note:`example-note`}},m={summary:{className:`example-placement`,slots:{note:{id:`example-note-id`}}}}})))()}var g=t({Placement:()=>v,__namedExportsOrder:()=>y,default:()=>_}),_,v,y;function b(){return(b=e((()=>{h(),_={title:`components/Chart/ChartRegion`},v={render:l,parameters:{docs:{source:{code:`import { Text } from '@godaddy/antares';
import { createContext, type ReactNode } from 'react';
import type { ContextValue } from 'react-aria-components';
import {
  ChartRegion,
  ChartRegionsContext,
  type ChartRegionDefinition,
  type ChartRegionPlacements,
  type ChartRegionProps
} from '../src/index.tsx';

const ExampleRegionContext = createContext<ContextValue<ChartRegionProps, HTMLDivElement>>(null);

const exampleRegion: ChartRegionDefinition = {
  name: 'summary',
  context: ExampleRegionContext,
  slots: { title: 'example-title', note: 'example-note' }
};

const placements: ChartRegionPlacements = {
  summary: { className: 'example-placement', slots: { note: { id: 'example-note-id' } } }
};

export function PlacementExample({ children }: { children?: ReactNode }) {
  return (
    <ChartRegionsContext.Provider value={placements}>
      <ExampleRegionContext.Provider value={{ className: 'consumer-override' }}>
        <ChartRegion region={exampleRegion} data-testid="region">
          <Text slot="title">Revenue</Text>
          <Text slot="note">Last 30 days</Text>
          {children}
        </ChartRegion>
      </ExampleRegionContext.Provider>
    </ChartRegionsContext.Provider>
  );
}`,language:`tsx`}}}},y=[`Placement`]})))()}export{g as n,b as r,v as t};
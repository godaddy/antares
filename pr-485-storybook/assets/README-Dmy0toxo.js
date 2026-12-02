import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{N as n,P as r,c as i,l as a,n as o,s,u as c}from"./blocks-BCPnTL3H.js";import{a as l,i as u,n as d,r as f,t as p}from"./scroll-area.stories-HHEMgNOH.js";function m(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...r(),...e.components};return(0,g.jsxs)(g.Fragment,{children:[(0,g.jsx)(s,{of:l,name:`Overview`}),`
`,(0,g.jsx)(t.h1,{id:`scrollarea`,children:`ScrollArea`}),`
`,(0,g.jsx)(t.p,{children:`Internal horizontal scroll area with overflow edge fades and previous and next controls, shared by Tabs and SegmentedController.`}),`
`,(0,g.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,g.jsxs)(t.ul,{children:[`
`,(0,g.jsx)(t.li,{children:`Fades each edge that has more content to reveal, and drops the fade when nothing overflows.`}),`
`,(0,g.jsx)(t.li,{children:`Shows previous and next controls only while the content is wider than the area.`}),`
`,(0,g.jsxs)(t.li,{children:[`By default the controls scroll 80% of the viewport. `,(0,g.jsx)(t.code,{children:`onScrollPrevious`}),` and `,(0,g.jsx)(t.code,{children:`onScrollNext`}),` replace that, as Tabs does to move one tab at a time.`]}),`
`,(0,g.jsx)(t.li,{children:`Pads scrolling by the fade width so snapped and focused items land clear of the fade.`}),`
`,(0,g.jsx)(t.li,{children:`Follows the reading direction, and turns the fade off in forced-colors mode.`}),`
`]}),`
`,(0,g.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,g.jsx)(t.h3,{id:`default`,children:`Default`}),`
`,(0,g.jsx)(t.p,{children:`Content wider than the area fades at each edge with more to reveal and gets previous and next controls.`}),`
`,(0,g.jsx)(a,{of:p,inline:!0}),`
`,(0,g.jsx)(i,{code:`import { Flex, Text } from '@godaddy/antares';
import { ScrollArea } from '#components/_internal/scroll-area';

const items = ['Domains', 'Hosting', 'Email', 'Websites', 'Security', 'Marketing', 'Commerce'];

export function DefaultExample({ width = '320px' }: { width?: string }) {
  return (
    <ScrollArea labels={{ previous: 'Previous items', next: 'Next items' }} style={{ width }}>
      <Flex gap="md" padding="sm" wrap="nowrap">
        {items.map((item) => (
          <Text key={item} wrap="nowrap">
            {item}
          </Text>
        ))}
      </Flex>
    </ScrollArea>
  );
}`,language:`tsx`}),`
`,(0,g.jsx)(t.h3,{id:`rtl`,children:`RTL`}),`
`,(0,g.jsx)(t.p,{children:`The fade and controls follow the logical reading direction.`}),`
`,(0,g.jsx)(a,{of:f,inline:!0}),`
`,(0,g.jsx)(i,{code:`import { RTLProvider } from '#utils/rtl-locale-provider.tsx';
import { DefaultExample } from './default.tsx';

export function RTLExample() {
  return (
    <RTLProvider>
      <DefaultExample />
    </RTLProvider>
  );
}`,language:`tsx`}),`
`,(0,g.jsx)(t.h2,{id:`customization`,children:`Customization`}),`
`,(0,g.jsxs)(t.p,{children:[`The viewport carries `,(0,g.jsx)(t.code,{children:`data-overflow-start`}),` and `,(0,g.jsx)(t.code,{children:`data-overflow-end`}),` while more content remains in that direction. Style the viewport, the controls group and both buttons through `,(0,g.jsx)(t.code,{children:`viewportProps`}),`, `,(0,g.jsx)(t.code,{children:`controlsProps`}),` and `,(0,g.jsx)(t.code,{children:`buttonProps`}),`.`]}),`
`,(0,g.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,g.jsxs)(t.p,{children:[(0,g.jsx)(t.code,{children:`labels`}),` names the two controls. Use labels that describe the logical direction, such as "Previous tabs", rather than "left" or "right". Keyboard users reach overflowing content through the content's own focus order; the controls are a pointer and touch convenience.`]}),`
`,(0,g.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,g.jsx)(o,{of:d})]})}function h(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,g.jsx)(t,{...e,children:(0,g.jsx)(m,{...e})}):m(e)}var g;function _(){return(_=e((()=>{g=t(),n(),c(),u()})))()}_();export{h as default};
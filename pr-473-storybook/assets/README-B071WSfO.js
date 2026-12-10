import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{N as n,P as r,c as i,l as a,n as o,s,u as c}from"./blocks-Bke2qnEB.js";import{a as l,i as u,n as d,o as f,r as p,t as m}from"./scroll-area.stories-DMo_S4Cx.js";function h(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...r(),...e.components};return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(s,{of:f,name:`Overview`}),`
`,(0,_.jsx)(t.h1,{id:`scrollarea`,children:`ScrollArea`}),`
`,(0,_.jsx)(t.p,{children:`Internal horizontal scroll area with overflow edge fades and previous and next controls, shared by Tabs, SegmentedController, ToggleButtonGroup and ProgressSteps.`}),`
`,(0,_.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,_.jsxs)(t.ul,{children:[`
`,(0,_.jsx)(t.li,{children:`Fades each edge that has more content to reveal, and drops the fade when nothing overflows.`}),`
`,(0,_.jsx)(t.li,{children:`Shows previous and next controls only while the content is wider than the area.`}),`
`,(0,_.jsxs)(t.li,{children:[`By default the controls scroll 80% of the viewport, or straight to the end when the rest fits in view. `,(0,_.jsx)(t.code,{children:`getScrollDelta`}),` replaces that distance, as Tabs does to move one tab at a time.`]}),`
`,(0,_.jsx)(t.li,{children:`Pads scrolling by the fade width so snapped and focused items land clear of the fade.`}),`
`,(0,_.jsx)(t.li,{children:`Follows the reading direction, and turns the fade off in forced-colors mode.`}),`
`]}),`
`,(0,_.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,_.jsx)(t.h3,{id:`default`,children:`Default`}),`
`,(0,_.jsx)(t.p,{children:`Content wider than the area fades at each edge with more to reveal and gets previous and next controls.`}),`
`,(0,_.jsx)(a,{of:m,inline:!0}),`
`,(0,_.jsx)(i,{code:`import { Flex, Text } from '@godaddy/antares';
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
`,(0,_.jsx)(t.h3,{id:`rtl`,children:`RTL`}),`
`,(0,_.jsx)(t.p,{children:`The fade and controls follow the logical reading direction.`}),`
`,(0,_.jsx)(a,{of:u,inline:!0}),`
`,(0,_.jsx)(i,{code:`import { RTLProvider } from '#utils/rtl-locale-provider.tsx';
import { DefaultExample } from './default.tsx';

export function RTLExample() {
  return (
    <RTLProvider>
      <DefaultExample />
    </RTLProvider>
  );
}`,language:`tsx`}),`
`,(0,_.jsx)(t.h3,{id:`late-content`,children:`Late Content`}),`
`,(0,_.jsx)(t.p,{children:`Content swapped in after the first render keeps updating the fade and controls as it grows.`}),`
`,(0,_.jsx)(a,{of:d,inline:!0}),`
`,(0,_.jsx)(i,{code:`import { useState } from 'react';
import { Button, Flex, Text } from '@godaddy/antares';
import { ScrollArea } from '#components/_internal/scroll-area';

const items = ['Domains', 'Hosting', 'Email', 'Websites', 'Security', 'Marketing', 'Commerce'];

export function LateContentExample() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [count, setCount] = useState(2);
  return (
    <Flex direction="column" gap="sm">
      <Flex gap="sm">
        <Button onPress={() => setIsLoaded(true)}>Load items</Button>
        <Button onPress={() => setCount(items.length)}>Add items</Button>
      </Flex>
      <ScrollArea labels={{ previous: 'Previous items', next: 'Next items' }} style={{ width: '320px' }}>
        {isLoaded ? (
          <Flex gap="md" padding="sm" wrap="nowrap">
            {items.slice(0, count).map((item) => (
              <Text key={item} wrap="nowrap">
                {item}
              </Text>
            ))}
          </Flex>
        ) : (
          <Text>Loading</Text>
        )}
      </ScrollArea>
    </Flex>
  );
}`,language:`tsx`}),`
`,(0,_.jsx)(t.h2,{id:`customization`,children:`Customization`}),`
`,(0,_.jsxs)(t.p,{children:[`The viewport carries `,(0,_.jsx)(t.code,{children:`data-overflow-start`}),` and `,(0,_.jsx)(t.code,{children:`data-overflow-end`}),` while more content remains in that direction. Style the viewport, the controls group and both buttons through `,(0,_.jsx)(t.code,{children:`viewportProps`}),`, `,(0,_.jsx)(t.code,{children:`controlsProps`}),` and `,(0,_.jsx)(t.code,{children:`buttonProps`}),`.`]}),`
`,(0,_.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,_.jsxs)(t.p,{children:[(0,_.jsx)(t.code,{children:`labels`}),` names the two controls. Use labels that describe the logical direction, such as "Previous tabs", rather than "left" or "right". Keyboard users reach overflowing content through the content's own focus order; the controls are a pointer and touch convenience.`]}),`
`,(0,_.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,_.jsx)(o,{of:p})]})}function g(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,_.jsx)(t,{...e,children:(0,_.jsx)(h,{...e})}):h(e)}var _;function v(){return(v=e((()=>{_=t(),n(),c(),l()})))()}v();export{g as default};
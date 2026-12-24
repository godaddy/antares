import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{N as n,P as r,c as i,l as a,n as o,s,u as c}from"./blocks-SFMJ2ibE.js";import{a as l,i as u,n as d,o as f,r as p,s as m,t as h}from"./metrics-lockup.stories--kvWrK3n.js";function g(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(s,{of:m,name:`Overview`}),`
`,(0,v.jsx)(t.h1,{id:`metricslockup`,children:`MetricsLockup`}),`
`,(0,v.jsx)(t.p,{children:`MetricsLockup displays a metric value with an optional title, info tooltip, trend indicator, and description.`}),`
`,(0,v.jsx)(t.h2,{id:`installation`,children:`Installation`}),`
`,(0,v.jsx)(t.pre,{children:(0,v.jsx)(t.code,{className:`language-bash`,children:`npm install @godaddy/antares
`})}),`
`,(0,v.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,v.jsx)(t.h3,{id:`default`,children:`Default`}),`
`,(0,v.jsxs)(t.p,{children:[`Fill the `,(0,v.jsx)(t.code,{children:`title`}),`, `,(0,v.jsx)(t.code,{children:`value`}),`, and `,(0,v.jsx)(t.code,{children:`description`}),` slots. A `,(0,v.jsx)(t.code,{children:`Heading`}),` title adds the metric to the page's heading outline.`]}),`
`,(0,v.jsx)(a,{of:d,inline:!0}),`
`,(0,v.jsx)(i,{code:`import { Heading, MetricsLockup, Text } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <MetricsLockup>
      <Heading slot="title">Total Revenue</Heading>
      <Text slot="value">$1,234.56</Text>
      <Text slot="description">vs. last month</Text>
    </MetricsLockup>
  );
}`,language:`tsx`}),`
`,(0,v.jsx)(t.h3,{id:`with-info`,children:`With Info`}),`
`,(0,v.jsxs)(t.p,{children:[`Put the title and a `,(0,v.jsx)(t.code,{children:`TooltipTrigger`}),` in a `,(0,v.jsx)(t.code,{children:`Flex`}),` row. Give the trigger and its `,(0,v.jsx)(t.code,{children:`Button`}),` the `,(0,v.jsx)(t.code,{children:`info`}),` slot, so the tooltip opens on hover or focus and pressing the button pins it.`]}),`
`,(0,v.jsx)(a,{of:u,inline:!0}),`
`,(0,v.jsx)(i,{code:`import { Button, Flex, Heading, Icon, MetricsLockup, Text, Tooltip, TooltipTrigger } from '@godaddy/antares';

export function WithInfoExample() {
  return (
    <MetricsLockup>
      <Flex alignItems="center" gap="sm">
        <Heading slot="title">Total Revenue</Heading>
        <TooltipTrigger slot="info">
          <Button slot="info" aria-label="More information">
            <Icon icon="information" />
          </Button>
          <Tooltip>The total revenue across all products for the selected period.</Tooltip>
        </TooltipTrigger>
      </Flex>
      <Text slot="value">$1,234.56</Text>
      <Text slot="description">vs. last month</Text>
    </MetricsLockup>
  );
}`,language:`tsx`}),`
`,(0,v.jsx)(t.h3,{id:`with-trend`,children:`With Trend`}),`
`,(0,v.jsxs)(t.p,{children:[`Place an icon with the `,(0,v.jsx)(t.code,{children:`positive`}),`, `,(0,v.jsx)(t.code,{children:`negative`}),`, or `,(0,v.jsx)(t.code,{children:`neutral`}),` slot beside the description to show the direction of change.`]}),`
`,(0,v.jsx)(a,{of:l,inline:!0}),`
`,(0,v.jsx)(i,{code:`import { Flex, Heading, Icon, MetricsLockup, Text } from '@godaddy/antares';

export function WithTrendExample() {
  return (
    <MetricsLockup>
      <Heading slot="title">Conversion Rate</Heading>
      <Text slot="value">42%</Text>
      <Flex alignItems="center" gap="sm">
        <Icon slot="positive" icon="arrow-up" />
        <Text slot="description">+3.2% vs. last month</Text>
      </Flex>
    </MetricsLockup>
  );
}`,language:`tsx`}),`
`,(0,v.jsx)(t.h3,{id:`compact`,children:`Compact`}),`
`,(0,v.jsxs)(t.p,{children:[`Put the value and description in a `,(0,v.jsx)(t.code,{children:`Flex`}),` row to show them side by side.`]}),`
`,(0,v.jsx)(a,{of:h,inline:!0}),`
`,(0,v.jsx)(i,{code:`import { Flex, Heading, Icon, MetricsLockup, Text } from '@godaddy/antares';

export function CompactExample() {
  return (
    <MetricsLockup>
      <Heading slot="title">Sessions</Heading>
      <Flex alignItems="center" gap="sm">
        <Text slot="value">8,021</Text>
        <Flex alignItems="center" gap="sm">
          <Icon slot="negative" icon="arrow-down" />
          <Text slot="description">-12% vs. last week</Text>
        </Flex>
      </Flex>
    </MetricsLockup>
  );
}`,language:`tsx`}),`
`,(0,v.jsx)(t.h2,{id:`customization`,children:`Customization`}),`
`,(0,v.jsxs)(t.p,{children:[`Use a `,(0,v.jsx)(t.code,{children:`Heading`}),` or `,(0,v.jsx)(t.code,{children:`Text`}),` with the `,(0,v.jsx)(t.code,{children:`title`}),` slot for the title, and `,(0,v.jsx)(t.code,{children:`Text`}),` with the `,(0,v.jsx)(t.code,{children:`value`}),` and `,(0,v.jsx)(t.code,{children:`description`}),` slots for the metric. Each part accepts text or rich content. Format currencies and percentages before rendering the value.`]}),`
`,(0,v.jsxs)(t.p,{children:[`Put the title and a `,(0,v.jsx)(t.code,{children:`TooltipTrigger`}),` in a `,(0,v.jsx)(t.code,{children:`Flex`}),` row to place them side by side. Give the trigger and its `,(0,v.jsx)(t.code,{children:`Button`}),` the `,(0,v.jsx)(t.code,{children:`info`}),` slot to make a compact info button that pins its tooltip when pressed. A lockup has one info tooltip; other tooltips inside it work as usual.`]}),`
`,(0,v.jsxs)(t.p,{children:[`Place an `,(0,v.jsx)(t.code,{children:`Icon`}),` with the `,(0,v.jsx)(t.code,{children:`positive`}),`, `,(0,v.jsx)(t.code,{children:`negative`}),`, or `,(0,v.jsx)(t.code,{children:`neutral`}),` slot next to the description in a `,(0,v.jsx)(t.code,{children:`Flex`}),` row. The slot sets the color, and the icon shows the direction, so a decrease can still read as positive.`]}),`
`,(0,v.jsxs)(t.p,{children:[`To display the value and description side by side, put them in a `,(0,v.jsx)(t.code,{children:`Flex`}),` row.`]}),`
`,(0,v.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,v.jsxs)(t.ul,{children:[`
`,(0,v.jsxs)(t.li,{children:[`A title `,(0,v.jsx)(t.code,{children:`Heading`}),` defaults to level 3. Set `,(0,v.jsx)(t.code,{children:`level`}),` to fit the page's heading outline, or use `,(0,v.jsx)(t.code,{children:`Text`}),` instead to keep the title out of it.`]}),`
`,(0,v.jsxs)(t.li,{children:[`The info tooltip opens on hover or keyboard focus. Pressing the `,(0,v.jsx)(t.code,{children:`info`}),` button pins or unpins the tooltip. Escape dismisses a tooltip opened by hover or focus.`]}),`
`,(0,v.jsxs)(t.li,{children:[`Give the info `,(0,v.jsx)(t.code,{children:`Button`}),` an `,(0,v.jsx)(t.code,{children:`aria-label`}),`, such as "More information".`]}),`
`,(0,v.jsx)(t.li,{children:`Icons in the trend slots are hidden from assistive technology. Include the direction and time period in the description so the trend is clear from the text alone.`}),`
`]}),`
`,(0,v.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,v.jsx)(t.pre,{children:(0,v.jsx)(t.code,{className:`language-tsx`,children:`<MetricsLockup>
  <Heading slot="title" />
  <Text slot="value" />
  <Text slot="description" />
  {/* ... */}
</MetricsLockup>
`})}),`
`,(0,v.jsx)(t.h3,{id:`metricslockup-1`,children:`MetricsLockup`}),`
`,(0,v.jsx)(o,{of:p})]})}function _(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=t(),n(),c(),f()})))()}y();export{_ as default};
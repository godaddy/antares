import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{r as i,t as a}from"./src-Dh5nGlFT.js";import{i as o,n as s}from"./src-CHhpjbQH.js";import{a as c,r as l,t as u}from"./button-BtS-q_Jg.js";import{r as d,t as f}from"./src-Cnz4Yzi4.js";import{n as p,t as m}from"./src-DH8eFCFB.js";import{n as h,r as g,t as _}from"./src-EO2GXxml.js";import{r as v,t as y}from"./src-_CC6StXM.js";function b(){return(0,x.jsx)(f,{style:{maxInlineSize:360},children:(0,x.jsxs)(_,{children:[(0,x.jsx)(u,{slot:`trigger`,children:`Toggle details`}),(0,x.jsx)(h,{children:(0,x.jsx)(f,{padding:`md`,children:(0,x.jsx)(s,{children:`Collapsible content goes here.`})})})]})})}var x;function S(){return(S=e((()=>{g(),c(),d(),o(),x=r()})))()}function C(){let[e,t]=(0,w.useState)(!1);return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(u,{variant:`primary`,onPress:()=>t(!e),children:e?`Collapse`:`Expand`}),(0,T.jsxs)(s,{children:[`Expanded: `,String(e)]}),(0,T.jsx)(f,{style:{maxInlineSize:360},children:(0,T.jsxs)(_,{isExpanded:e,onExpandedChange:t,children:[(0,T.jsx)(u,{slot:`trigger`,children:`Details`}),(0,T.jsx)(h,{children:(0,T.jsx)(f,{padding:`md`,children:(0,T.jsx)(s,{children:`Controlled panel content.`})})})]})})]})}var w,T;function E(){return(E=e((()=>{w=n(),g(),c(),d(),o(),T=r()})))()}function D(){let[e,t]=(0,O.useState)(!1);return(0,k.jsxs)(m,{direction:`row`,children:[(0,k.jsx)(_,{placement:`left`,isExpanded:e,onExpandedChange:t,minSize:35,maxSize:150,children:(0,k.jsxs)(m,{direction:`column`,gap:`xs`,padding:`xs`,children:[(0,k.jsx)(y,{isSelected:e,onChange:t,"aria-label":`Menu`,children:(0,k.jsx)(a,{icon:`bulleted-list`})}),A.map(function(t){return(0,k.jsxs)(l,{href:t.href,"aria-label":e?void 0:t.label,variant:`minimal`,style:{justifyContent:`flex-start`},children:[(0,k.jsx)(a,{icon:t.icon}),e?(0,k.jsx)(s,{children:t.label}):null]},t.label)})]})}),(0,k.jsx)(m,{padding:`md`,style:{flex:1,borderInlineStart:`1px solid var(--color-surface-border-base, var(--ux-97h3vl, #d4dbe0))`},children:(0,k.jsx)(s,{children:`Main content area`})})]})}var O,k,A;function j(){return(j=e((()=>{O=n(),g(),p(),v(),c(),i(),o(),k=r(),A=[{icon:`grid`,label:`Dashboard`,href:`#`},{icon:`star`,label:`Favorites`,href:`#`},{icon:`comment`,label:`Messages`,href:`#`}]})))()}function M({placement:e,animate:t,isDisabled:n}){return(0,N.jsxs)(_,{placement:e,animate:t,isDisabled:n,children:[(0,N.jsx)(u,{slot:`trigger`,children:`Toggle panel`}),(0,N.jsx)(h,{children:(0,N.jsx)(f,{padding:`md`,style:{inlineSize:`max-content`},children:(0,N.jsx)(s,{children:`Playground content.`})})})]})}var N;function P(){return(P=e((()=>{g(),c(),d(),o(),N=r()})))()}var F=t({Controlled:()=>V,Default:()=>B,InlineDrawerPanelProps:()=>z,Playground:()=>U,Props:()=>R,SidebarNav:()=>H,__namedExportsOrder:()=>W,default:()=>L}),I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{S(),E(),j(),I=r(),P(),L={title:`components/InlineDrawer`},R={tags:[`!dev`],argTypes:{onExpandedChange:{name:`onExpandedChange`,description:`Handler that is called when the disclosure's expanded state changes.`,type:{name:`other`,value:`(isExpanded: boolean) => void`,required:!1},table:{type:{summary:`(isExpanded: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},placement:{name:`placement`,description:`Edge the drawer anchors to; selects the collapse axis.`,type:{name:`other`,value:`'left' | 'right' | 'top' | 'bottom'`,required:!1},table:{type:{summary:`'left' | 'right' | 'top' | 'bottom'`},defaultValue:{summary:`'top'`}}},minSize:{name:`minSize`,description:"Size along the collapse axis when collapsed. Accepts CSS values (e.g. a number of px, or `min-content`).",type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null}}},maxSize:{name:`maxSize`,description:"Size along the collapse axis when expanded. Accepts CSS values (e.g. a number of px, or `max-content`).",type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null}}},animate:{name:`animate`,description:`Animate expand/collapse.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`true`}}},children:{name:`children`,description:`Content to render inside the drawer.`,type:{name:`other`,value:`ReactNode`,required:!1},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<DisclosureRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<DisclosureRenderProps>`},defaultValue:{summary:`'react-aria-Disclosure'`}}},id:{name:`id`,description:"An id for the disclosure when used within a DisclosureGroup, matching the id used in\n`expandedKeys`.",type:{name:`other`,value:`Key`,required:!1},table:{type:{summary:`Key`},defaultValue:{summary:null}}},isDisabled:{name:`isDisabled`,description:`Whether the disclosure is disabled.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},isExpanded:{name:`isExpanded`,description:`Whether the disclosure is expanded (controlled).`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},defaultExpanded:{name:`defaultExpanded`,description:`Whether the disclosure is expanded by default (uncontrolled).`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
element. A function may be provided to compute the style based on component state.`,type:{name:`other`,value:`StyleOrFunction<T>`,required:!1},table:{type:{summary:`StyleOrFunction<T>`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}},dir:{name:`dir`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},lang:{name:`lang`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},hidden:{name:`hidden`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},inert:{name:`inert`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},suppressHydrationWarning:{name:`suppressHydrationWarning`,description:`A React-only flag that suppresses the warning React normally logs when an element's
server-rendered content doesn't match the client render during hydration. See [React
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}}}},z={tags:[`!dev`],argTypes:{onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},"aria-label":{name:`aria-label`,description:`Defines a string value that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-labelledby":{name:`aria-labelledby`,description:`Identifies the element (or elements) that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-describedby":{name:`aria-describedby`,description:`Identifies the element (or elements) that describes the object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-details":{name:`aria-details`,description:`Identifies the element (or elements) that provide a detailed, extended description for the
object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<DisclosurePanelRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<DisclosurePanelRenderProps>`},defaultValue:{summary:`'react-aria-DisclosurePanel'`}}},role:{name:`role`,description:`The accessibility role for the disclosure's panel.`,type:{name:`other`,value:`'group' | 'region'`,required:!1},table:{type:{summary:`'group' | 'region'`},defaultValue:{summary:`'group'`}}},children:{name:`children`,description:`The children of the component.`,type:{name:`other`,value:`ReactNode`,required:!0},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
element. A function may be provided to compute the style based on component state.`,type:{name:`other`,value:`StyleOrFunction<T>`,required:!1},table:{type:{summary:`StyleOrFunction<T>`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},id:{name:`id`,description:`The element's unique identifier. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},labelElementType:{name:`labelElementType`,description:`The HTML element used to render the label, e.g. 'label', or 'span'.`,type:{name:`other`,value:`ElementType`,required:!1},table:{type:{summary:`ElementType`},defaultValue:{summary:`'label'`}}},label:{name:`label`,description:`The content to display as the label.`,type:{name:`other`,value:`ReactNode`,required:!1},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},dir:{name:`dir`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},lang:{name:`lang`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},hidden:{name:`hidden`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},inert:{name:`inert`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},suppressHydrationWarning:{name:`suppressHydrationWarning`,description:`A React-only flag that suppresses the warning React normally logs when an element's
server-rendered content doesn't match the client render during hydration. See [React
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}}}},B={render:b,parameters:{docs:{source:{code:`import { InlineDrawer, InlineDrawerPanel, Button, Box, Text } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <Box style={{ maxInlineSize: 360 }}>
      <InlineDrawer>
        <Button slot="trigger">Toggle details</Button>
        <InlineDrawerPanel>
          <Box padding="md">
            <Text>Collapsible content goes here.</Text>
          </Box>
        </InlineDrawerPanel>
      </InlineDrawer>
    </Box>
  );
}`,language:`tsx`}}}},V={render:C,parameters:{docs:{source:{code:`import { useState } from 'react';
import { InlineDrawer, InlineDrawerPanel, Button, Box, Text } from '@godaddy/antares';

export function ControlledExample() {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <Button variant="primary" onPress={() => setExpanded(!expanded)}>
        {expanded ? 'Collapse' : 'Expand'}
      </Button>
      <Text>Expanded: {String(expanded)}</Text>
      <Box style={{ maxInlineSize: 360 }}>
        <InlineDrawer isExpanded={expanded} onExpandedChange={setExpanded}>
          <Button slot="trigger">Details</Button>
          <InlineDrawerPanel>
            <Box padding="md">
              <Text>Controlled panel content.</Text>
            </Box>
          </InlineDrawerPanel>
        </InlineDrawer>
      </Box>
    </>
  );
}`,language:`tsx`}}}},H={render:D,parameters:{docs:{source:{code:`import { useState } from 'react';
import { InlineDrawer, Flex, ToggleButton, LinkButton, Icon, Text } from '@godaddy/antares';

const NAV = [
  { icon: 'grid', label: 'Dashboard', href: '#' },
  { icon: 'star', label: 'Favorites', href: '#' },
  { icon: 'comment', label: 'Messages', href: '#' }
] as const;

export function SidebarNavExample() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Flex direction="row">
      <InlineDrawer placement="left" isExpanded={expanded} onExpandedChange={setExpanded} minSize={35} maxSize={150}>
        <Flex direction="column" gap="xs" padding="xs">
          <ToggleButton isSelected={expanded} onChange={setExpanded} aria-label="Menu">
            <Icon icon="bulleted-list" />
          </ToggleButton>
          {NAV.map(function renderItem(item) {
            return (
              <LinkButton
                key={item.label}
                href={item.href}
                aria-label={!expanded ? item.label : undefined}
                variant="minimal"
                style={{ justifyContent: 'flex-start' }}
              >
                <Icon icon={item.icon} />
                {expanded ? <Text>{item.label}</Text> : null}
              </LinkButton>
            );
          })}
        </Flex>
      </InlineDrawer>
      <Flex
        padding="md"
        style={{ flex: 1, borderInlineStart: '1px solid var(--color-surface-border-base, var(--ux-97h3vl, #d4dbe0))' }}
      >
        <Text>Main content area</Text>
      </Flex>
    </Flex>
  );
}`,language:`tsx`}}}},U={args:{placement:`top`,animate:!0,isDisabled:!1},argTypes:{placement:{control:`select`,options:[`top`,`bottom`,`left`,`right`],description:`Edge the drawer anchors to (selects the collapse axis)`},animate:{control:`boolean`,description:`Animate expand/collapse`},isDisabled:{control:`boolean`,description:`Disable the trigger`}},render:e=>(0,I.jsx)(M,{...e})},W=[`Props`,`InlineDrawerPanelProps`,`Default`,`Controlled`,`SidebarNav`,`Playground`]})))()}export{H as a,R as i,B as n,G as o,z as r,F as s,V as t};
import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{r as i,t as a}from"./src-Dh5nGlFT.js";import{i as o,n as s}from"./src-CHhpjbQH.js";import{a as c,t as l}from"./button-BtS-q_Jg.js";import{r as u,t as d}from"./src-CzxPq9pm.js";import{n as f,t as p}from"./src-DH8eFCFB.js";import{n as m,r as h,t as g}from"./src-z9zhohen.js";function _({defaultExpanded:e=!1}={}){return(0,v.jsxs)(g,{defaultExpanded:e,children:[(0,v.jsx)(d,{level:2,children:(0,v.jsxs)(l,{slot:`trigger`,children:[(0,v.jsx)(s,{children:`Advanced settings`}),(0,v.jsx)(a,{slot:`indicator`,icon:`chevron-down`})]})}),(0,v.jsx)(m,{role:`region`,children:`Configure additional options here.`})]})}var v;function y(){return(y=e((()=>{h(),u(),c(),i(),o(),v=r()})))()}function b({onChange:e}={}){let[t,n]=(0,x.useState)(!1);return(0,S.jsxs)(p,{direction:`column`,gap:`md`,children:[(0,S.jsx)(l,{onPress:()=>n(e=>!e),children:`Toggle details externally`}),(0,S.jsxs)(g,{isExpanded:t,onExpandedChange:function(t){n(t),e?.(t)},children:[(0,S.jsx)(d,{children:(0,S.jsxs)(l,{slot:`trigger`,children:[(0,S.jsx)(s,{children:`Account details`}),(0,S.jsx)(a,{slot:`indicator`,icon:`chevron-down`})]})}),(0,S.jsx)(m,{children:`Your account details.`})]})]})}var x,S;function C(){return(C=e((()=>{x=n(),c(),h(),u(),i(),o(),f(),S=r()})))()}function w(){return(0,T.jsxs)(g,{defaultExpanded:!0,children:[(0,T.jsx)(d,{children:(0,T.jsxs)(l,{slot:`trigger`,children:[(0,T.jsx)(a,{icon:`checkmark`}),(0,T.jsx)(s,{children:`Contact details (Completed)`}),(0,T.jsx)(a,{slot:`indicator`,icon:`chevron-down`})]})}),(0,T.jsx)(m,{children:`Your contact details have been saved.`})]})}var T;function E(){return(E=e((()=>{h(),u(),i(),o(),c(),T=r()})))()}function D({defaultExpanded:e=!1}={}){return(0,O.jsxs)(g,{isDisabled:!0,defaultExpanded:e,children:[(0,O.jsx)(d,{children:(0,O.jsxs)(l,{slot:`trigger`,children:[(0,O.jsx)(s,{children:`Unavailable settings`}),(0,O.jsx)(a,{slot:`indicator`,icon:`chevron-down`})]})}),(0,O.jsx)(m,{children:`These settings are currently unavailable.`})]})}var O;function k(){return(k=e((()=>{h(),u(),c(),i(),o(),O=r()})))()}function A({headingText:e=`Additional details`,content:t=`Optional content for this section.`,showStatus:n=!1,showIndicator:r=!0,contentProps:i,...o}={}){return(0,j.jsxs)(g,{...o,children:[(0,j.jsx)(d,{children:(0,j.jsxs)(l,{slot:`trigger`,children:[n&&(0,j.jsx)(a,{icon:`checkmark`}),(0,j.jsxs)(s,{children:[e,n&&` (Completed)`]}),r&&(0,j.jsx)(a,{slot:`indicator`,icon:`chevron-down`})]})}),(0,j.jsx)(m,{contentProps:i,children:t})]},String(o.defaultExpanded))}var j;function M(){return(M=e((()=>{h(),u(),c(),i(),o(),j=r()})))()}var N=t({CollapsiblePanelProps:()=>L,Controlled:()=>z,Default:()=>R,Disabled:()=>V,Playground:()=>H,Props:()=>I,WithStatus:()=>B,__namedExportsOrder:()=>U,default:()=>F}),P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{y(),C(),E(),k(),P=r(),M(),F={title:`components/Collapsible`},I={tags:[`!dev`],argTypes:{onExpandedChange:{name:`onExpandedChange`,description:`Handler that is called when the disclosure's expanded state changes.`,type:{name:`other`,value:`(isExpanded: boolean) => void`,required:!1},table:{type:{summary:`(isExpanded: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<DisclosureRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<DisclosureRenderProps>`},defaultValue:{summary:`'react-aria-Disclosure'`}}},id:{name:`id`,description:"An id for the disclosure when used within a DisclosureGroup, matching the id used in\n`expandedKeys`.",type:{name:`other`,value:`Key`,required:!1},table:{type:{summary:`Key`},defaultValue:{summary:null}}},isDisabled:{name:`isDisabled`,description:`Whether the disclosure is disabled.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},isExpanded:{name:`isExpanded`,description:`Whether the disclosure is expanded (controlled).`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},defaultExpanded:{name:`defaultExpanded`,description:`Whether the disclosure is expanded by default (uncontrolled).`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},children:{name:`children`,description:`The children of the component. A function may be provided to alter the children based on
component state.`,type:{name:`other`,value:`ChildrenOrFunction<T>`,required:!1},table:{type:{summary:`ChildrenOrFunction<T>`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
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
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}}}},L={tags:[`!dev`],argTypes:{onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},padding:{name:`padding`,description:`Padding on all sides. Accepts single value or array.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePadding:{name:`inlinePadding`,description:`Padding on inline (horizontal) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingStart:{name:`inlinePaddingStart`,description:`Padding on inline start (left in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingEnd:{name:`inlinePaddingEnd`,description:`Padding on inline end (right in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPadding:{name:`blockPadding`,description:`Padding on block (vertical) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},blockPaddingStart:{name:`blockPaddingStart`,description:`Padding on block start (top).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPaddingEnd:{name:`blockPaddingEnd`,description:`Padding on block end (bottom).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},alignSelf:{name:`alignSelf`,description:`In Flex/Grid layout. Cross-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'stretch'
    | (string & {})`,required:!1},table:{type:{summary:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'stretch'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},justifySelf:{name:`justifySelf`,description:`In Flex/Grid layout. Main-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'center'
    | 'left'
    | 'right'
    | 'stretch'
    | (string & {})`,required:!1},table:{type:{summary:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'center'
    | 'left'
    | 'right'
    | 'stretch'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},"aria-label":{name:`aria-label`,description:`Defines a string value that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-labelledby":{name:`aria-labelledby`,description:`Identifies the element (or elements) that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-describedby":{name:`aria-describedby`,description:`Identifies the element (or elements) that describes the object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-details":{name:`aria-details`,description:`Identifies the element (or elements) that provide a detailed, extended description for the
object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},contentProps:{name:`contentProps`,description:`Customize the inner content container, including its padding, className, and style.`,type:{name:`other`,value:`Omit<BoxProps<'div'>, 'as' | 'children' | 'dangerouslySetInnerHTML'>`,required:!1},table:{type:{summary:`Omit<BoxProps<'div'>, 'as' | 'children' | 'dangerouslySetInnerHTML'>`},defaultValue:{summary:null}}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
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
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},R={render:_,parameters:{docs:{source:{code:`import { Collapsible, CollapsiblePanel, Heading, Button, Icon, Text } from '@godaddy/antares';

export function DefaultExample({ defaultExpanded = false }: { defaultExpanded?: boolean } = {}) {
  return (
    <Collapsible defaultExpanded={defaultExpanded}>
      <Heading level={2}>
        <Button slot="trigger">
          <Text>Advanced settings</Text>
          <Icon slot="indicator" icon="chevron-down" />
        </Button>
      </Heading>
      <CollapsiblePanel role="region">Configure additional options here.</CollapsiblePanel>
    </Collapsible>
  );
}`,language:`tsx`}}}},z={render:b,parameters:{docs:{source:{code:`import { useState } from 'react';
import { Button, Collapsible, CollapsiblePanel, Heading, Icon, Text, Flex } from '@godaddy/antares';

export function ControlledExample({ onChange }: { onChange?: (isExpanded: boolean) => void } = {}) {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <Flex direction="column" gap="md">
      <Button onPress={() => setIsExpanded((value) => !value)}>Toggle details externally</Button>
      <Collapsible
        isExpanded={isExpanded}
        onExpandedChange={function handleExpandedChange(value) {
          setIsExpanded(value);
          onChange?.(value);
        }}
      >
        <Heading>
          <Button slot="trigger">
            <Text>Account details</Text>
            <Icon slot="indicator" icon="chevron-down" />
          </Button>
        </Heading>
        <CollapsiblePanel>Your account details.</CollapsiblePanel>
      </Collapsible>
    </Flex>
  );
}`,language:`tsx`}}}},B={render:w,parameters:{docs:{source:{code:`import { Collapsible, CollapsiblePanel, Heading, Icon, Text, Button } from '@godaddy/antares';

export function WithStatusExample() {
  return (
    <Collapsible defaultExpanded>
      <Heading>
        <Button slot="trigger">
          <Icon icon="checkmark" />
          <Text>Contact details (Completed)</Text>
          <Icon slot="indicator" icon="chevron-down" />
        </Button>
      </Heading>
      <CollapsiblePanel>Your contact details have been saved.</CollapsiblePanel>
    </Collapsible>
  );
}`,language:`tsx`}}}},V={render:D,parameters:{docs:{source:{code:`import { Collapsible, CollapsiblePanel, Heading, Button, Icon, Text } from '@godaddy/antares';

export function DisabledExample({ defaultExpanded = false }: { defaultExpanded?: boolean } = {}) {
  return (
    <Collapsible isDisabled defaultExpanded={defaultExpanded}>
      <Heading>
        <Button slot="trigger">
          <Text>Unavailable settings</Text>
          <Icon slot="indicator" icon="chevron-down" />
        </Button>
      </Heading>
      <CollapsiblePanel>These settings are currently unavailable.</CollapsiblePanel>
    </Collapsible>
  );
}`,language:`tsx`}}}},H={args:{defaultExpanded:!1,isDisabled:!1,headingText:`Additional details`,content:`Optional content for this section.`,showStatus:!1,showIndicator:!0},argTypes:{defaultExpanded:{control:`boolean`,description:`Whether the section starts expanded.`},isDisabled:{control:`boolean`,description:`Prevents interaction with the section trigger.`},headingText:{control:`text`,description:`Text used to identify the section.`},content:{control:`text`,description:`Information revealed when the section expands.`},showStatus:{control:`boolean`,description:`Shows a completion icon and its text label.`},showIndicator:{control:`boolean`,description:`Shows the expansion indicator.`}},render:e=>(0,P.jsx)(A,{...e})},U=[`Props`,`CollapsiblePanelProps`,`Default`,`Controlled`,`WithStatus`,`Disabled`,`Playground`]})))()}export{I as a,W as c,V as i,z as n,B as o,R as r,N as s,L as t};
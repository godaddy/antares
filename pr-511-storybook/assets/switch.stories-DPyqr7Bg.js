import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,t as a}from"./src-1qZY3vF6.js";import{n as o,t as s}from"./src-DH8eFCFB.js";function c(){return(0,l.jsx)(a,{children:`Wi-Fi`})}var l;function u(){return(u=e((()=>{i(),l=r()})))()}function d(){return(0,f.jsx)(a,{defaultSelected:!0,children:`Wi-Fi`})}var f;function p(){return(p=e((()=>{i(),f=r()})))()}function m(){return(0,h.jsxs)(s,{direction:`column`,gap:`md`,children:[(0,h.jsx)(a,{size:`md`,defaultSelected:!0,children:`Medium`}),(0,h.jsx)(a,{size:`sm`,defaultSelected:!0,children:`Small`})]})}var h;function g(){return(g=e((()=>{o(),i(),h=r()})))()}function _(){return(0,v.jsxs)(s,{direction:`column`,gap:`md`,children:[(0,v.jsx)(a,{labelPosition:`start`,defaultSelected:!0,children:`Label on the start`}),(0,v.jsx)(a,{labelPosition:`end`,defaultSelected:!0,children:`Label on the end`})]})}var v;function y(){return(y=e((()=>{o(),i(),v=r()})))()}function b(){return(0,x.jsx)(a,{"aria-label":`Wi-Fi`})}var x;function S(){return(S=e((()=>{i(),x=r()})))()}function C(){return(0,w.jsxs)(s,{direction:`column`,gap:`md`,children:[(0,w.jsx)(a,{isDisabled:!0,children:`Disabled off`}),(0,w.jsx)(a,{isDisabled:!0,defaultSelected:!0,children:`Disabled on`})]})}var w;function T(){return(T=e((()=>{o(),i(),w=r()})))()}function E(){let[e,t]=(0,D.useState)(!1);return(0,O.jsx)(a,{isSelected:e,onChange:t,children:`Wi-Fi`})}var D,O;function k(){return(k=e((()=>{i(),D=n(),O=r()})))()}function A({children:e=`Wi-Fi`,size:t=`md`,labelPosition:n=`start`,isSelected:r=!1,isDisabled:i=!1,onChange:o}){return(0,j.jsx)(a,{size:t,labelPosition:n,isSelected:r,isDisabled:i,onChange:o,children:e})}var j;function M(){return(M=e((()=>{i(),j=r()})))()}var N=t({Default:()=>L,Playground:()=>W,Props:()=>I,SwitchControlled:()=>U,SwitchDisabled:()=>H,SwitchLabelPosition:()=>B,SwitchNoLabel:()=>V,SwitchSelected:()=>R,SwitchSizes:()=>z,__namedExportsOrder:()=>G,default:()=>F}),P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{u(),p(),g(),y(),S(),T(),k(),P=r(),M(),i(),F={title:`components/Switch`,component:a},I={tags:[`!dev`],argTypes:{onPress:{name:`onPress`,description:`Handler that is called when the press is released over the target.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onPressStart:{name:`onPressStart`,description:`Handler that is called when a press interaction starts.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onPressEnd:{name:`onPressEnd`,description:`Handler that is called when a press interaction ends, either
over the target or when the pointer leaves the target.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onPressChange:{name:`onPressChange`,description:`Handler that is called when the press state changes.`,type:{name:`other`,value:`(isPressed: boolean) => void`,required:!1},table:{type:{summary:`(isPressed: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onPressUp:{name:`onPressUp`,description:`Handler that is called when a press is released over the target, regardless of
whether it started on the target or not.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onChange:{name:`onChange`,description:`Handler that is called when the element's selection state changes.`,type:{name:`other`,value:`(isSelected: boolean) => void`,required:!1},table:{type:{summary:`(isSelected: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onFocus:{name:`onFocus`,description:`Handler that is called when the element receives focus.`,type:{name:`other`,value:`(e: FocusEvent<Target>) => void`,required:!1},table:{type:{summary:`(e: FocusEvent<Target>) => void`},defaultValue:{summary:null},category:`Events`}},onBlur:{name:`onBlur`,description:`Handler that is called when the element loses focus.`,type:{name:`other`,value:`(e: FocusEvent<Target>) => void`,required:!1},table:{type:{summary:`(e: FocusEvent<Target>) => void`},defaultValue:{summary:null},category:`Events`}},onFocusChange:{name:`onFocusChange`,description:`Handler that is called when the element's focus status changes.`,type:{name:`other`,value:`(isFocused: boolean) => void`,required:!1},table:{type:{summary:`(isFocused: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onKeyDown:{name:`onKeyDown`,description:`Handler that is called when a key is pressed.`,type:{name:`other`,value:`(e: KeyboardEvent) => void`,required:!1},table:{type:{summary:`(e: KeyboardEvent) => void`},defaultValue:{summary:null},category:`Events`}},onKeyUp:{name:`onKeyUp`,description:`Handler that is called when a key is released.`,type:{name:`other`,value:`(e: KeyboardEvent) => void`,required:!1},table:{type:{summary:`(e: KeyboardEvent) => void`},defaultValue:{summary:null},category:`Events`}},onClick:{name:`onClick`,description:"**Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress`\nprovided for compatibility with other libraries. `onPress` provides\nadditional event details for non-mouse interactions.",type:{name:`other`,value:`(e: MouseEvent<FocusableElement>) => void`,required:!1},table:{type:{summary:`(e: MouseEvent<FocusableElement>) => void`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | (string & {})`,required:!1},table:{type:{summary:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},alignContent:{name:`alignContent`,description:`The distribution of space around children along the cross axis in flex or block axis in grid`,type:{name:`other`,value:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | 'baseline'
    | (string & {})`,required:!1},table:{type:{summary:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | 'baseline'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},justifyItems:{name:`justifyItems`,description:`Defines the default justify-self for all children in a grid container.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},alignItems:{name:`alignItems`,description:`Sets the align-self property for each child.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},gap:{name:`gap`,description:`The gap between children.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},columnGap:{name:`columnGap`,description:`The gap between columns.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},rowGap:{name:`rowGap`,description:`The gap between rows.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},padding:{name:`padding`,description:`Padding on all sides. Accepts single value or array.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePadding:{name:`inlinePadding`,description:`Padding on inline (horizontal) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingStart:{name:`inlinePaddingStart`,description:`Padding on inline start (left in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingEnd:{name:`inlinePaddingEnd`,description:`Padding on inline end (right in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPadding:{name:`blockPadding`,description:`Padding on block (vertical) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},blockPaddingStart:{name:`blockPaddingStart`,description:`Padding on block start (top).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPaddingEnd:{name:`blockPaddingEnd`,description:`Padding on block end (bottom).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},alignSelf:{name:`alignSelf`,description:`In Flex/Grid layout. Cross-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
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
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},direction:{name:`direction`,description:`The direction in which to layout children.`,type:{name:`other`,value:`'row' | 'column' | 'row-reverse' | 'column-reverse'`,required:!1},table:{type:{summary:`'row' | 'column' | 'row-reverse' | 'column-reverse'`},defaultValue:{summary:`'row'`},category:`Layout`}},wrap:{name:`wrap`,description:`Whether to wrap items onto multiple lines.`,type:{name:`other`,value:`'nowrap' | 'wrap' | 'wrap-reverse'`,required:!1},table:{type:{summary:`'nowrap' | 'wrap' | 'wrap-reverse'`},defaultValue:{summary:null},category:`Layout`}},"aria-controls":{name:`aria-controls`,description:`Identifies the element (or elements) whose contents or presence are controlled by the current
element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-label":{name:`aria-label`,description:`Defines a string value that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-labelledby":{name:`aria-labelledby`,description:`Identifies the element (or elements) that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-describedby":{name:`aria-describedby`,description:`Identifies the element (or elements) that describes the object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-details":{name:`aria-details`,description:`Identifies the element (or elements) that provide a detailed, extended description for the
object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-errormessage":{name:`aria-errormessage`,description:`Identifies the element that provides an error message for the object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},children:{name:`children`,description:"The label content rendered alongside the track. Omit for a label-less switch, and provide `aria-label` instead.",type:{name:`other`,value:`ReactNode`,required:!1},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},size:{name:`size`,description:`Size of the switch.`,type:{name:`other`,value:`'sm' | 'md'`,required:!1},table:{type:{summary:`'sm' | 'md'`},defaultValue:{summary:`'md'`}}},labelPosition:{name:`labelPosition`,description:`Position of the label relative to the track.`,type:{name:`other`,value:`'start' | 'end'`,required:!1},table:{type:{summary:`'start' | 'end'`},defaultValue:{summary:`'start'`}}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<SwitchFieldRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<SwitchFieldRenderProps>`},defaultValue:{summary:`'react-aria-SwitchField'`}}},inputRef:{name:`inputRef`,description:`A ref for the HTML input element.`,type:{name:`other`,value:`Ref<HTMLInputElement | null>`,required:!1},table:{type:{summary:`Ref<HTMLInputElement | null>`},defaultValue:{summary:null}}},value:{name:`value`,description:`The value of the input element, used when submitting an HTML form. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefvalue).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},defaultSelected:{name:`defaultSelected`,description:`Whether the element should be selected (uncontrolled).`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},isSelected:{name:`isSelected`,description:`Whether the element should be selected (controlled).`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},isDisabled:{name:`isDisabled`,description:`Whether the input is disabled.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},isReadOnly:{name:`isReadOnly`,description:`Whether the input can be selected but not changed by the user.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},isRequired:{name:`isRequired`,description:`Whether user input is required on the input before form submission.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},isInvalid:{name:`isInvalid`,description:`Whether the input value is invalid.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},validate:{name:`validate`,description:'A function that returns an error message if a given value is invalid.\nValidation errors are displayed to the user when the form is submitted\nif `validationBehavior="native"`. For realtime validation, use the `isInvalid`\nprop instead.',type:{name:`other`,value:`(value: T) => ValidationError | true | null | undefined`,required:!1},table:{type:{summary:`(value: T) => ValidationError | true | null | undefined`},defaultValue:{summary:null}}},autoFocus:{name:`autoFocus`,description:`Whether the element should receive focus on render.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},name:{name:`name`,description:`The name of the input element, used when submitting an HTML form. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},form:{name:`form`,description:"The `<form>` element to associate the input with.\nThe value of this attribute must be the id of a `<form>` in the same document.\nSee [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form).",type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},excludeFromTabOrder:{name:`excludeFromTabOrder`,description:`Whether to exclude the element from the sequential tab order. If true,
the element will not be focusable via the keyboard by tabbing. This should
be avoided except in rare scenarios where an alternative means of accessing
the element or its functionality via the keyboard is available.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},id:{name:`id`,description:`The element's unique identifier. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},validationBehavior:{name:`validationBehavior`,description:`Whether to use native HTML form validation to prevent form submission
when the value is missing or invalid, or mark the field as required
or invalid via ARIA.`,type:{name:`other`,value:`'native' | 'aria'`,required:!1},table:{type:{summary:`'native' | 'aria'`},defaultValue:{summary:`'native'`}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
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
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}}}},L={render:c,parameters:{docs:{source:{code:`import { Switch } from '@godaddy/antares';

export function DefaultExample() {
  return <Switch>Wi-Fi</Switch>;
}`,language:`tsx`}}}},R={render:d,parameters:{docs:{source:{code:`import { Switch } from '@godaddy/antares';

export function SwitchSelectedExample() {
  return <Switch defaultSelected>Wi-Fi</Switch>;
}`,language:`tsx`}}}},z={render:m,parameters:{docs:{source:{code:`import { Flex, Switch } from '@godaddy/antares';

export function SwitchSizesExample() {
  return (
    <Flex direction="column" gap="md">
      <Switch size="md" defaultSelected>
        Medium
      </Switch>
      <Switch size="sm" defaultSelected>
        Small
      </Switch>
    </Flex>
  );
}`,language:`tsx`}}}},B={render:_,parameters:{docs:{source:{code:`import { Flex, Switch } from '@godaddy/antares';

export function SwitchLabelPositionExample() {
  return (
    <Flex direction="column" gap="md">
      <Switch labelPosition="start" defaultSelected>
        Label on the start
      </Switch>
      <Switch labelPosition="end" defaultSelected>
        Label on the end
      </Switch>
    </Flex>
  );
}`,language:`tsx`}}}},V={render:b,parameters:{docs:{source:{code:`import { Switch } from '@godaddy/antares';

export function SwitchNoLabelExample() {
  return <Switch aria-label="Wi-Fi" />;
}`,language:`tsx`}}}},H={render:C,parameters:{docs:{source:{code:`import { Flex, Switch } from '@godaddy/antares';

export function SwitchDisabledExample() {
  return (
    <Flex direction="column" gap="md">
      <Switch isDisabled>Disabled off</Switch>
      <Switch isDisabled defaultSelected>
        Disabled on
      </Switch>
    </Flex>
  );
}`,language:`tsx`}}}},U={render:E,parameters:{docs:{source:{code:`import { Switch } from '@godaddy/antares';
import { useState } from 'react';

export function SwitchControlledExample() {
  const [isSelected, setIsSelected] = useState(false);

  return (
    <Switch isSelected={isSelected} onChange={setIsSelected}>
      Wi-Fi
    </Switch>
  );
}`,language:`tsx`}}}},W={args:{children:`Wi-Fi`,size:`md`,labelPosition:`start`,isSelected:!1,isDisabled:!1},argTypes:{children:{control:`text`,description:`Label content rendered alongside the track`},size:{control:`radio`,options:[`sm`,`md`],description:`Size of the switch`},labelPosition:{control:`radio`,options:[`start`,`end`],description:`Position of the label relative to the track`},isSelected:{control:`boolean`,description:`Controlled on/off state`},isDisabled:{control:`boolean`,description:`Disable interaction`}},render:e=>(0,P.jsx)(A,{...e})},G=[`Props`,`Default`,`SwitchSelected`,`SwitchSizes`,`SwitchLabelPosition`,`SwitchNoLabel`,`SwitchDisabled`,`SwitchControlled`,`Playground`]})))()}export{B as a,z as c,H as i,K as l,I as n,V as o,U as r,R as s,L as t,N as u};
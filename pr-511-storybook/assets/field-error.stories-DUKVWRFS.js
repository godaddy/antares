import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{r,t as i}from"./group-CuM17z-F.js";import{n as a,t as o}from"./src-DWCSTE6l.js";import{r as s,t as c}from"./src-PaCBtQ_q.js";import{r as l,t as u}from"./src-oD4D_lE7.js";import{n as d,t as f}from"./src-DXNQRYDa.js";function p(){return(0,m.jsxs)(o,{isInvalid:!0,isRequired:!0,children:[(0,m.jsx)(c,{children:`Email`}),(0,m.jsx)(i,{children:(0,m.jsx)(u,{placeholder:`you@example.com`})}),(0,m.jsx)(f,{children:`Please enter a valid email address`})]})}var m;function h(){return(h=e((()=>{d(),r(),l(),s(),a(),m=n()})))()}function g(){return(0,_.jsxs)(o,{isInvalid:!0,children:[(0,_.jsx)(c,{children:`Email`}),(0,_.jsx)(i,{children:(0,_.jsx)(u,{})}),(0,_.jsx)(f,{children:`This field is invalid`})]})}var _;function v(){return(v=e((()=>{d(),r(),l(),s(),a(),_=n()})))()}var y=t({Default:()=>C,Playground:()=>w,Props:()=>S,__namedExportsOrder:()=>T,default:()=>x}),b,x,S,C,w,T;function E(){return(E=e((()=>{h(),b=n(),v(),x={title:`components/FieldError`},S={tags:[`!dev`],argTypes:{onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<FieldErrorRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<FieldErrorRenderProps>`},defaultValue:{summary:`'react-aria-FieldError'`}}},elementType:{name:`elementType`,description:"The HTML element type to render. Defaults to `'span'`.\nSet to `'div'` when using block-level children (e.g. `<ul>`) to avoid invalid HTML.",type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:`'span'`}}},children:{name:`children`,description:`The children of the component. A function may be provided to alter the children based on
component state.`,type:{name:`other`,value:`ChildrenOrFunction<T>`,required:!1},table:{type:{summary:`ChildrenOrFunction<T>`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
element. A function may be provided to compute the style based on component state.`,type:{name:`other`,value:`StyleOrFunction<T>`,required:!1},table:{type:{summary:`StyleOrFunction<T>`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},id:{name:`id`,description:`The element's unique identifier. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},dir:{name:`dir`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},lang:{name:`lang`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},hidden:{name:`hidden`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},inert:{name:`inert`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},suppressHydrationWarning:{name:`suppressHydrationWarning`,description:`A React-only flag that suppresses the warning React normally logs when an element's
server-rendered content doesn't match the client render during hydration. See [React
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}}}},C={render:p,parameters:{docs:{source:{code:`import { FieldError, Group, Input, Label, TextField } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <TextField isInvalid isRequired>
      <Label>Email</Label>
      <Group>
        <Input placeholder="you@example.com" />
      </Group>
      <FieldError>Please enter a valid email address</FieldError>
    </TextField>
  );
}`,language:`tsx`}}}},w={render:e=>(0,b.jsx)(g,{...e})},T=[`Props`,`Default`,`Playground`]})))()}export{E as i,S as n,y as r,C as t};
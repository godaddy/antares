import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{r,t as i}from"./group-CuM17z-F.js";import{n as a,t as o}from"./src-DWCSTE6l.js";import{r as s,t as c}from"./src-PaCBtQ_q.js";import{r as l,t as u}from"./src-oD4D_lE7.js";function d(){return(0,f.jsxs)(o,{isRequired:!0,children:[(0,f.jsx)(c,{children:`Email`}),(0,f.jsx)(i,{children:(0,f.jsx)(u,{placeholder:`you@example.com`})})]})}var f;function p(){return(p=e((()=>{r(),l(),s(),a(),f=n()})))()}function m(e){let{children:t=`Email`}=e;return(0,h.jsxs)(o,{children:[(0,h.jsx)(c,{children:t}),(0,h.jsx)(i,{children:(0,h.jsx)(u,{placeholder:`you@example.com`})})]})}var h;function g(){return(g=e((()=>{r(),l(),s(),a(),h=n()})))()}var _=t({Default:()=>x,Playground:()=>S,Props:()=>b,__namedExportsOrder:()=>C,default:()=>y}),v,y,b,x,S,C;function w(){return(w=e((()=>{p(),v=n(),g(),y={title:`components/Label`},b={tags:[`!dev`],argTypes:{children:{name:`children`,description:`Label content.`,type:{name:`other`,value:`RACLabelProps['children']`,required:!1},table:{type:{summary:`RACLabelProps['children']`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},size:{name:`size`,description:`Step on the component's ramp. Follows the size scope when omitted.`,type:{name:`other`,value:`'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'`,required:!1},table:{type:{summary:`'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'`},defaultValue:{summary:null}}},emphasis:{name:`emphasis`,description:`Feedback color. Inherits the surrounding color when omitted.`,type:{name:`other`,value:`'critical' | 'warning' | 'success' | 'info' | 'highlight' | 'premium' | 'internal' | 'neutral' | 'passive'`,required:!1},table:{type:{summary:`'critical' | 'warning' | 'success' | 'info' | 'highlight' | 'premium' | 'internal' | 'neutral' | 'passive'`},defaultValue:{summary:null}}}}},x={render:d,parameters:{docs:{source:{code:`import { Group, Input, Label, TextField } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <TextField isRequired>
      <Label>Email</Label>
      <Group>
        <Input placeholder="you@example.com" />
      </Group>
    </TextField>
  );
}`,language:`tsx`}}}},S={args:{children:`Email`},argTypes:{children:{control:`text`,description:`Label content`}},render:e=>(0,v.jsx)(m,{...e})},C=[`Props`,`Default`,`Playground`]})))()}export{_ as i,b as n,w as r,x as t};
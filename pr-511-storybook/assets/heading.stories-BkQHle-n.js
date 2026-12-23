import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{r,t as i}from"./src-CzxPq9pm.js";import{n as a,t as o}from"./src-DH8eFCFB.js";function s(){return(0,c.jsxs)(o,{direction:`column`,gap:`sm`,children:[(0,c.jsx)(i,{level:1,children:`Heading level 1`}),(0,c.jsx)(i,{level:2,children:`Heading level 2`}),(0,c.jsx)(i,{level:3,children:`Heading level 3`})]})}var c;function l(){return(l=e((()=>{a(),r(),c=n()})))()}function u(){return(0,d.jsxs)(o,{direction:`column`,gap:`sm`,children:[(0,d.jsx)(i,{level:2,size:`2xl`,children:`Level 2, 2xl`}),(0,d.jsx)(i,{level:2,size:`sm`,children:`Level 2, sm`}),(0,d.jsx)(i,{level:4,size:`xl`,children:`Level 4, xl`}),(0,d.jsx)(i,{level:4,children:`Level 4, default tier`})]})}var d;function f(){return(f=e((()=>{a(),r(),d=n()})))()}function p(e){let{level:t=3,size:n,emphasis:r,children:a=`Heading`}=e;return(0,m.jsx)(i,{level:t,size:n,emphasis:r,children:a})}var m;function h(){return(h=e((()=>{r(),m=n()})))()}var g=t({Default:()=>b,Playground:()=>S,Props:()=>y,Sizes:()=>x,__namedExportsOrder:()=>C,default:()=>v}),_,v,y,b,x,S,C;function w(){return(w=e((()=>{l(),f(),_=n(),h(),v={title:`components/Heading`},y={tags:[`!dev`],argTypes:{level:{name:`level`,description:"Heading level (`h1`-`h6`). Does not affect the size.\nFalls back to the level a container provides, then to `3`.",type:{name:`other`,value:`1 | 2 | 3 | 4 | 5 | 6`,required:!1},table:{type:{summary:`1 | 2 | 3 | 4 | 5 | 6`},defaultValue:{summary:`3`}}},className:{name:`className`,description:`Additional class names to apply to the heading.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},children:{name:`children`,description:`The content to display inside the heading.`,type:{name:`other`,value:`RACHeadingProps['children']`,required:!1},table:{type:{summary:`RACHeadingProps['children']`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},size:{name:`size`,description:`Step on the component's ramp. Follows the size scope when omitted.`,type:{name:`other`,value:`'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'`,required:!1},table:{type:{summary:`'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'`},defaultValue:{summary:null}}},emphasis:{name:`emphasis`,description:`Feedback color. Inherits the surrounding color when omitted.`,type:{name:`other`,value:`'critical' | 'warning' | 'success' | 'info' | 'highlight' | 'premium' | 'internal' | 'neutral' | 'passive'`,required:!1},table:{type:{summary:`'critical' | 'warning' | 'success' | 'info' | 'highlight' | 'premium' | 'internal' | 'neutral' | 'passive'`},defaultValue:{summary:null}}}}},b={render:s,parameters:{docs:{source:{code:`import { Flex, Heading } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <Flex direction="column" gap="sm">
      <Heading level={1}>Heading level 1</Heading>
      <Heading level={2}>Heading level 2</Heading>
      <Heading level={3}>Heading level 3</Heading>
    </Flex>
  );
}`,language:`tsx`}}}},x={render:u,parameters:{docs:{source:{code:`import { Flex, Heading } from '@godaddy/antares';

export function SizesExample() {
  return (
    <Flex direction="column" gap="sm">
      <Heading level={2} size="2xl">
        Level 2, 2xl
      </Heading>
      <Heading level={2} size="sm">
        Level 2, sm
      </Heading>
      <Heading level={4} size="xl">
        Level 4, xl
      </Heading>
      <Heading level={4}>Level 4, default tier</Heading>
    </Flex>
  );
}`,language:`tsx`}}}},S={args:{level:3,children:`Heading`},argTypes:{level:{control:`select`,options:[1,2,3,4,5,6],description:`Heading level, rendered as h1-h6`},size:{control:`select`,options:[`xs`,`sm`,`md`,`lg`,`xl`,`2xl`],description:`Step on the heading ramp. Follows the size scope when omitted`},emphasis:{control:`select`,options:[`critical`,`warning`,`success`,`info`,`highlight`,`premium`,`internal`,`neutral`,`passive`],description:`Feedback color. Inherits when omitted`},children:{control:`text`,description:`Heading content`}},render:e=>(0,_.jsx)(p,{...e})},C=[`Props`,`Default`,`Sizes`,`Playground`]})))()}export{w as a,g as i,y as n,x as r,b as t};
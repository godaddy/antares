import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{i as r,n as i,t as a}from"./src-CHhpjbQH.js";import{n as o,t as s}from"./src-DH8eFCFB.js";function c(e){return(0,l.jsx)(i,{...e,children:`Hello, world!`})}var l;function u(){return(u=e((()=>{r(),l=n()})))()}function d(e){return(0,f.jsx)(i,{...e,as:`marquee`,children:`A scrolling marquee`})}var f;function p(){return(p=e((()=>{r(),f=n()})))()}function m(e){return(0,h.jsx)(i,{...e,as:`p`,align:`center`,children:`Text is aligned to the center`})}var h;function g(){return(g=e((()=>{r(),h=n()})))()}function _(e){return(0,v.jsx)(`div`,{style:{width:`300px`,border:`1px solid red`},children:(0,v.jsx)(i,{...e,as:`p`,maxLines:2,children:`This will have a maximum of two lines. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`})})}var v;function y(){return(y=e((()=>{r(),v=n()})))()}function b(e){return(0,x.jsx)(`div`,{style:{width:`300px`,border:`1px solid red`},children:(0,x.jsx)(i,{...e,as:`p`,wrap:`pretty`,children:`Text is wrapped in a way that best balances the number of characters on each line, enhancing layout quality and legibility. Because counting characters and balancing them across multiple lines is computationally expensive, this value is only supported for blocks of text spanning a limited number of lines`})})}var x;function S(){return(S=e((()=>{r(),x=n()})))()}function C(){return(0,w.jsxs)(s,{direction:`column`,gap:`sm`,children:[(0,w.jsx)(i,{children:`Default`}),(0,w.jsx)(i,{size:`xs`,children:`Extra small`}),(0,w.jsx)(i,{size:`sm`,children:`Small`}),(0,w.jsx)(i,{size:`md`,children:`Medium`}),(0,w.jsx)(i,{size:`lg`,children:`Large`}),(0,w.jsx)(i,{size:`xl`,children:`Extra large`}),(0,w.jsx)(i,{size:`2xl`,children:`2x large`})]})}var w;function T(){return(T=e((()=>{o(),r(),w=n()})))()}function E(){return(0,D.jsxs)(s,{direction:`column`,gap:`sm`,children:[(0,D.jsx)(i,{emphasis:`critical`,children:`Payment failed`}),(0,D.jsx)(i,{emphasis:`warning`,children:`Card expires soon`}),(0,D.jsx)(i,{emphasis:`success`,children:`Payment received`}),(0,D.jsx)(i,{emphasis:`info`,children:`Invoice sent`}),(0,D.jsx)(i,{emphasis:`passive`,children:`No recent activity`})]})}var D;function O(){return(O=e((()=>{o(),r(),D=n()})))()}function k(){return(0,A.jsxs)(s,{direction:`column`,gap:`xs`,children:[(0,A.jsx)(i,{children:`Quarterly report`}),(0,A.jsx)(a,{emphasis:`passive`,children:`Updated 2 hours ago`})]})}var A;function j(){return(j=e((()=>{r(),o(),A=n()})))()}function M({align:e,as:t=`span`,maxLines:n,wrap:r,size:a,emphasis:o,children:s=`The quick brown fox jumps over the lazy dog.`}){return(0,N.jsx)(i,{align:e,as:t,maxLines:n,wrap:r,size:a,emphasis:o,children:s})}var N;function P(){return(P=e((()=>{r(),N=n()})))()}var F=t({Align:()=>H,As:()=>V,Default:()=>B,Detail:()=>q,DetailProps:()=>z,Emphasis:()=>K,MaxLines:()=>U,Playground:()=>J,Props:()=>R,Sizes:()=>G,Wrap:()=>W,__namedExportsOrder:()=>Y,default:()=>L}),I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{u(),p(),g(),y(),S(),T(),O(),j(),P(),I=n(),L={title:`components/Text`},R={tags:[`!dev`],argTypes:{wrap:{name:`wrap`,description:`Wrapping behavior.`,type:{name:`other`,value:`'wrap' | 'nowrap' | 'balance' | 'pretty' | 'stable'`,required:!1},table:{type:{summary:`'wrap' | 'nowrap' | 'balance' | 'pretty' | 'stable'`},defaultValue:{summary:null},category:`Layout`}},align:{name:`align`,description:`Text alignment.`,type:{name:`other`,value:`'start' | 'center' | 'end' | 'justify'`,required:!1},table:{type:{summary:`'start' | 'center' | 'end' | 'justify'`},defaultValue:{summary:null}}},as:{name:`as`,description:"HTML element to render as. Falls back to TextContext, then `span`.",type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},children:{name:`children`,description:`Text content.`,type:{name:`other`,value:`RACTextProps['children']`,required:!1},table:{type:{summary:`RACTextProps['children']`},defaultValue:{summary:null}}},maxLines:{name:`maxLines`,description:`Maximum number of lines to display.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},slot:{name:`slot`,description:"Slot this text fills. Pass `null` to opt out of a parent's TextContext.",type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},size:{name:`size`,description:`Step on the component's ramp. Follows the size scope when omitted.`,type:{name:`other`,value:`'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'`,required:!1},table:{type:{summary:`'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'`},defaultValue:{summary:null}}},emphasis:{name:`emphasis`,description:`Feedback color. Inherits the surrounding color when omitted.`,type:{name:`other`,value:`'critical' | 'warning' | 'success' | 'info' | 'highlight' | 'premium' | 'internal' | 'neutral' | 'passive'`,required:!1},table:{type:{summary:`'critical' | 'warning' | 'success' | 'info' | 'highlight' | 'premium' | 'internal' | 'neutral' | 'passive'`},defaultValue:{summary:null}}}}},z={tags:[`!dev`],argTypes:{wrap:{name:`wrap`,description:`Wrapping behavior.`,type:{name:`other`,value:`'wrap' | 'nowrap' | 'balance' | 'pretty' | 'stable'`,required:!1},table:{type:{summary:`'wrap' | 'nowrap' | 'balance' | 'pretty' | 'stable'`},defaultValue:{summary:null},category:`Layout`}},align:{name:`align`,description:`Text alignment.`,type:{name:`other`,value:`'start' | 'center' | 'end' | 'justify'`,required:!1},table:{type:{summary:`'start' | 'center' | 'end' | 'justify'`},defaultValue:{summary:null}}},as:{name:`as`,description:"HTML element to render as. Falls back to TextContext, then `span`.",type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},children:{name:`children`,description:`Text content.`,type:{name:`other`,value:`RACTextProps['children']`,required:!1},table:{type:{summary:`RACTextProps['children']`},defaultValue:{summary:null}}},maxLines:{name:`maxLines`,description:`Maximum number of lines to display.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},slot:{name:`slot`,description:"Slot this text fills. Pass `null` to opt out of a parent's TextContext.",type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},size:{name:`size`,description:`Step on the component's ramp. Follows the size scope when omitted.`,type:{name:`other`,value:`'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'`,required:!1},table:{type:{summary:`'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'`},defaultValue:{summary:null}}},emphasis:{name:`emphasis`,description:`Feedback color. Inherits the surrounding color when omitted.`,type:{name:`other`,value:`'critical' | 'warning' | 'success' | 'info' | 'highlight' | 'premium' | 'internal' | 'neutral' | 'passive'`,required:!1},table:{type:{summary:`'critical' | 'warning' | 'success' | 'info' | 'highlight' | 'premium' | 'internal' | 'neutral' | 'passive'`},defaultValue:{summary:null}}}}},B={render:c,parameters:{docs:{source:{code:`import { Text, type TextProps } from '@godaddy/antares';

export function DefaultExample(args: TextProps) {
  return <Text {...args}>Hello, world!</Text>;
}`,language:`tsx`}}}},V={render:d,parameters:{docs:{source:{code:`import { Text, type TextProps } from '@godaddy/antares';

export function AsExample(args: TextProps) {
  return (
    <Text {...args} as="marquee">
      A scrolling marquee
    </Text>
  );
}`,language:`tsx`}}}},H={render:m,parameters:{docs:{source:{code:`import { Text, type TextProps } from '@godaddy/antares';

export function AlignExample(args: TextProps) {
  return (
    <Text {...args} as="p" align="center">
      Text is aligned to the center
    </Text>
  );
}`,language:`tsx`}}}},U={render:_,parameters:{docs:{source:{code:`import { Text, type TextProps } from '@godaddy/antares';

export function MaxLinesExample(args: TextProps) {
  return (
    <div style={{ width: '300px', border: '1px solid red' }}>
      <Text {...args} as="p" maxLines={2}>
        This will have a maximum of two lines. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </Text>
    </div>
  );
}`,language:`tsx`}}}},W={render:b,parameters:{docs:{source:{code:`import { Text, type TextProps } from '@godaddy/antares';

export function WrapExample(args: TextProps) {
  return (
    <div style={{ width: '300px', border: '1px solid red' }}>
      <Text {...args} as="p" wrap="pretty">
        Text is wrapped in a way that best balances the number of characters on each line, enhancing layout quality and
        legibility. Because counting characters and balancing them across multiple lines is computationally expensive,
        this value is only supported for blocks of text spanning a limited number of lines
      </Text>
    </div>
  );
}`,language:`tsx`}}}},G={render:C,parameters:{docs:{source:{code:`import { Flex, Text } from '@godaddy/antares';

export function SizesExample() {
  return (
    <Flex direction="column" gap="sm">
      <Text>Default</Text>
      <Text size="xs">Extra small</Text>
      <Text size="sm">Small</Text>
      <Text size="md">Medium</Text>
      <Text size="lg">Large</Text>
      <Text size="xl">Extra large</Text>
      <Text size="2xl">2x large</Text>
    </Flex>
  );
}`,language:`tsx`}}}},K={render:E,parameters:{docs:{source:{code:`import { Flex, Text } from '@godaddy/antares';

export function EmphasisExample() {
  return (
    <Flex direction="column" gap="sm">
      <Text emphasis="critical">Payment failed</Text>
      <Text emphasis="warning">Card expires soon</Text>
      <Text emphasis="success">Payment received</Text>
      <Text emphasis="info">Invoice sent</Text>
      <Text emphasis="passive">No recent activity</Text>
    </Flex>
  );
}`,language:`tsx`}}}},q={render:k,parameters:{docs:{source:{code:`import { Detail, Flex, Text } from '@godaddy/antares';

export function DetailExample() {
  return (
    <Flex direction="column" gap="xs">
      <Text>Quarterly report</Text>
      <Detail emphasis="passive">Updated 2 hours ago</Detail>
    </Flex>
  );
}`,language:`tsx`}}}},J={args:{as:`span`,children:`The quick brown fox jumps over the lazy dog.`},argTypes:{align:{control:`select`,options:[`start`,`center`,`end`,`justify`]},as:{control:`select`,options:[`span`,`p`,`h1`,`h2`,`h3`,`h4`,`h5`,`h6`,`div`]},maxLines:{control:`number`},wrap:{control:`select`,options:[`wrap`,`nowrap`,`balance`,`pretty`,`stable`]},size:{control:`select`,options:[`xs`,`sm`,`md`,`lg`,`xl`,`2xl`],description:`Step on the body ramp. Follows the size scope when omitted`},emphasis:{control:`select`,options:[`critical`,`warning`,`success`,`info`,`highlight`,`premium`,`internal`,`neutral`,`passive`],description:`Feedback color. Inherits when omitted`},children:{control:`text`}},render:e=>(0,I.jsx)(M,{...e})},Y=[`Props`,`DetailProps`,`Default`,`As`,`Align`,`MaxLines`,`Wrap`,`Sizes`,`Emphasis`,`Detail`,`Playground`]})))()}export{z as a,R as c,X as d,F as f,q as i,G as l,V as n,K as o,B as r,U as s,H as t,W as u};
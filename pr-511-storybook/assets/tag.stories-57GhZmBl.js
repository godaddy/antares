import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{r,t as i}from"./src-Dh5nGlFT.js";import{n as a,t as o}from"./src-DH8eFCFB.js";import{r as s,t as c}from"./src-C73swaMY.js";function l(e){return(0,u.jsx)(c,{...e,children:`Tag`})}var u;function d(){return(d=e((()=>{s(),u=n()})))()}function f(){return(0,p.jsx)(o,{gap:`xs`,wrap:`wrap`,alignItems:`center`,children:m.map(e=>(0,p.jsx)(c,{emphasis:e,children:e},e))})}var p,m;function h(){return(h=e((()=>{a(),s(),p=n(),m=[`passive`,`critical`,`warning`,`success`,`info`,`highlight`,`premium`,`internal`,`neutral`]})))()}function g(){return(0,_.jsxs)(o,{gap:`xs`,wrap:`wrap`,alignItems:`center`,children:[(0,_.jsx)(c,{size:`sm`,emphasis:`info`,children:`Small`}),(0,_.jsx)(c,{size:`md`,emphasis:`info`,children:`Medium`}),(0,_.jsx)(c,{size:`lg`,emphasis:`info`,children:`Large`})]})}var _;function v(){return(v=e((()=>{a(),s(),_=n()})))()}function y(){return(0,b.jsxs)(`p`,{children:[`This domain is`,` `,(0,b.jsx)(c,{emphasis:`success`,design:`inline`,children:`Active`}),` `,`and your plan is`,` `,(0,b.jsx)(c,{emphasis:`premium`,design:`inline`,children:`Pro`}),`.`]})}var b;function x(){return(x=e((()=>{s(),b=n()})))()}function S(){return(0,C.jsx)(o,{gap:`xs`,wrap:`wrap`,alignItems:`center`,children:w.map(e=>(0,C.jsx)(c,{emphasis:e,highContrast:!0,children:e},e))})}var C,w;function T(){return(T=e((()=>{a(),s(),C=n(),w=[`passive`,`critical`,`warning`,`success`,`info`,`highlight`,`premium`,`internal`,`neutral`]})))()}function E(){return(0,D.jsxs)(o,{gap:`xs`,wrap:`wrap`,alignItems:`center`,children:[(0,D.jsxs)(c,{emphasis:`critical`,children:[(0,D.jsx)(i,{icon:`alert`,"aria-hidden":`true`}),`Critical`]}),(0,D.jsxs)(c,{emphasis:`success`,children:[(0,D.jsx)(i,{icon:`checkmark`,"aria-hidden":`true`}),`Success`]}),(0,D.jsxs)(c,{emphasis:`warning`,children:[(0,D.jsx)(i,{icon:`alert`,"aria-hidden":`true`}),`Warning`]}),(0,D.jsxs)(c,{emphasis:`info`,children:[(0,D.jsx)(i,{icon:`information`,"aria-hidden":`true`}),`Info`]}),(0,D.jsxs)(c,{emphasis:`highlight`,children:[(0,D.jsx)(i,{icon:`star`,"aria-hidden":`true`}),`Highlight`]}),(0,D.jsxs)(c,{emphasis:`premium`,children:[(0,D.jsx)(i,{icon:`diamond`,"aria-hidden":`true`}),`Premium`]})]})}var D;function O(){return(O=e((()=>{a(),r(),s(),D=n()})))()}function k(){return(0,A.jsx)(o,{gap:`xs`,wrap:`wrap`,alignItems:`center`,children:j.map(e=>(0,A.jsx)(c,{emphasis:e,indicator:!0,children:e},e))})}var A,j;function M(){return(M=e((()=>{a(),s(),A=n(),j=[`passive`,`critical`,`warning`,`success`,`info`,`highlight`,`premium`,`internal`,`neutral`]})))()}function N({emphasis:e=`passive`,size:t=`sm`,design:n=`filled`,highContrast:r=!1,indicator:i=!1,children:a=`Tag`}){return(0,P.jsx)(c,{emphasis:e,size:t,design:n,highContrast:r,indicator:i,children:a})}var P;function F(){return(F=e((()=>{s(),P=n()})))()}var I=t({Default:()=>B,Emphases:()=>V,HighContrast:()=>W,Icons:()=>G,Indicator:()=>K,Inline:()=>U,Playground:()=>q,Props:()=>z,Sizes:()=>H,__namedExportsOrder:()=>J,default:()=>R}),L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{d(),h(),v(),x(),T(),O(),M(),L=n(),F(),R={title:`components/Tag`},z={tags:[`!dev`],argTypes:{emphasis:{name:`emphasis`,description:`Describes the semantic emphasis of the tag.`,type:{name:`other`,value:`'passive' | 'critical' | 'warning' | 'success' | 'info' | 'highlight' | 'premium' | 'internal' | 'neutral'`,required:!1},table:{type:{summary:`'passive' | 'critical' | 'warning' | 'success' | 'info' | 'highlight' | 'premium' | 'internal' | 'neutral'`},defaultValue:{summary:`'passive'`}}},size:{name:`size`,description:`Controls the size of the tag.`,type:{name:`other`,value:`'sm' | 'md' | 'lg'`,required:!1},table:{type:{summary:`'sm' | 'md' | 'lg'`},defaultValue:{summary:`'md'`}}},design:{name:`design`,description:`Controls the visual design mode.

When \`'inline'\`, the background and border are removed and high-contrast
colors are applied automatically — suitable for tags embedded in running text.`,type:{name:`other`,value:`'filled' | 'inline'`,required:!1},table:{type:{summary:`'filled' | 'inline'`},defaultValue:{summary:`'filled'`}}},highContrast:{name:`highContrast`,description:'Enables the high-contrast color variant.\n\nAlso activated automatically when `design="inline"` or `indicator={true}`.',type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},indicator:{name:`indicator`,description:`Renders the tag as an indicator with a colored circle dot.
When enabled, forces high-contrast colors and indicator styling.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},className:{name:`className`,description:`Additional CSS class names applied to the root element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},children:{name:`children`,description:`The visible text label for the tag. Required for accessibility — tags
must never rely on color or an icon alone to convey meaning.`,type:{name:`other`,value:`ReactNode`,required:!0},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}}}},B={render:l,parameters:{docs:{source:{code:`import { Tag, type TagProps } from '@godaddy/antares';

export function DefaultExample(props: Partial<TagProps>) {
  return <Tag {...props}>Tag</Tag>;
}`,language:`tsx`}}}},V={render:f,parameters:{docs:{source:{code:`import { Flex, Tag } from '@godaddy/antares';

const emphases = [
  'passive',
  'critical',
  'warning',
  'success',
  'info',
  'highlight',
  'premium',
  'internal',
  'neutral'
] as const;

export function EmphasesExample() {
  return (
    <Flex gap="xs" wrap="wrap" alignItems="center">
      {emphases.map((emphasis) => (
        <Tag key={emphasis} emphasis={emphasis}>
          {emphasis}
        </Tag>
      ))}
    </Flex>
  );
}`,language:`tsx`}}}},H={render:g,parameters:{docs:{source:{code:`import { Flex, Tag } from '@godaddy/antares';

export function SizesExample() {
  return (
    <Flex gap="xs" wrap="wrap" alignItems="center">
      <Tag size="sm" emphasis="info">
        Small
      </Tag>
      <Tag size="md" emphasis="info">
        Medium
      </Tag>
      <Tag size="lg" emphasis="info">
        Large
      </Tag>
    </Flex>
  );
}`,language:`tsx`}}}},U={render:y,parameters:{docs:{source:{code:`import { Tag } from '@godaddy/antares';

export function InlineExample() {
  return (
    <p>
      This domain is{' '}
      <Tag emphasis="success" design="inline">
        Active
      </Tag>{' '}
      and your plan is{' '}
      <Tag emphasis="premium" design="inline">
        Pro
      </Tag>
      .
    </p>
  );
}`,language:`tsx`}}}},W={render:S,parameters:{docs:{source:{code:`import { Flex, Tag } from '@godaddy/antares';

const emphases = [
  'passive',
  'critical',
  'warning',
  'success',
  'info',
  'highlight',
  'premium',
  'internal',
  'neutral'
] as const;

export function HighContrastExample() {
  return (
    <Flex gap="xs" wrap="wrap" alignItems="center">
      {emphases.map((emphasis) => (
        <Tag key={emphasis} emphasis={emphasis} highContrast>
          {emphasis}
        </Tag>
      ))}
    </Flex>
  );
}`,language:`tsx`}}}},G={render:E,parameters:{docs:{source:{code:`import { Flex, Icon, Tag } from '@godaddy/antares';

export function IconsExample() {
  return (
    <Flex gap="xs" wrap="wrap" alignItems="center">
      <Tag emphasis="critical">
        <Icon icon="alert" aria-hidden="true" />
        Critical
      </Tag>
      <Tag emphasis="success">
        <Icon icon="checkmark" aria-hidden="true" />
        Success
      </Tag>
      <Tag emphasis="warning">
        <Icon icon="alert" aria-hidden="true" />
        Warning
      </Tag>
      <Tag emphasis="info">
        <Icon icon="information" aria-hidden="true" />
        Info
      </Tag>
      <Tag emphasis="highlight">
        <Icon icon="star" aria-hidden="true" />
        Highlight
      </Tag>
      <Tag emphasis="premium">
        <Icon icon="diamond" aria-hidden="true" />
        Premium
      </Tag>
    </Flex>
  );
}`,language:`tsx`}}}},K={render:k,parameters:{docs:{source:{code:`import { Flex, Tag } from '@godaddy/antares';

const emphases = [
  'passive',
  'critical',
  'warning',
  'success',
  'info',
  'highlight',
  'premium',
  'internal',
  'neutral'
] as const;

export function IndicatorExample() {
  return (
    <Flex gap="xs" wrap="wrap" alignItems="center">
      {emphases.map((emphasis) => (
        <Tag key={emphasis} emphasis={emphasis} indicator>
          {emphasis}
        </Tag>
      ))}
    </Flex>
  );
}`,language:`tsx`}}}},q={args:{emphasis:`passive`,size:`sm`,design:`filled`,highContrast:!1,indicator:!1,children:`Tag`},argTypes:{emphasis:{control:`select`,options:[`passive`,`critical`,`warning`,`success`,`info`,`highlight`,`premium`,`internal`,`neutral`],description:`The semantic emphasis of the tag`},size:{control:`select`,options:[`sm`,`md`,`lg`],description:`The size of the tag`},design:{control:`select`,options:[`filled`,`inline`],description:`The visual design mode`},highContrast:{control:`boolean`,description:`Enable high-contrast color variant`},indicator:{control:`boolean`,description:`Show indicator dot`},children:{control:`text`,description:`The tag label text`}},render:e=>(0,L.jsx)(N,{...e})},J=[`Props`,`Default`,`Emphases`,`Sizes`,`Inline`,`HighContrast`,`Icons`,`Indicator`,`Playground`]})))()}export{K as a,H as c,G as i,Y as l,V as n,U as o,W as r,z as s,B as t,I as u};
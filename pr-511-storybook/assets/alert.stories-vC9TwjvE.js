import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{r as i,t as a}from"./src-Dh5nGlFT.js";import{i as o,n as s}from"./src-CHhpjbQH.js";import{a as c,r as l,t as u}from"./button-BtS-q_Jg.js";import{n as d,t as f}from"./close-button-C6GdJIUe.js";import{r as p,t as m}from"./src-CzxPq9pm.js";import{n as h,t as g}from"./src-DH8eFCFB.js";import{i as _,o as v,r as y,t as b}from"./button-group-CsPijAlK.js";import{n as x,t as S}from"./src-BpwkivQs.js";function C(e={}){return(0,w.jsxs)(S,{emphasis:`info`,...e,children:[(0,w.jsx)(a,{slot:`indicator`,icon:`information`}),(0,w.jsx)(m,{slot:`title`,children:`Your domain is ready`}),(0,w.jsx)(_,{children:(0,w.jsx)(s,{children:`You can now start building your website.`})})]})}var w;function T(){return(T=e((()=>{x(),i(),v(),p(),o(),w=r()})))()}function E(){return(0,D.jsx)(g,{direction:`column`,gap:`md`,children:O.map(([e,t])=>(0,D.jsxs)(S,{emphasis:e,children:[(0,D.jsx)(a,{slot:`indicator`,icon:t}),(0,D.jsxs)(m,{slot:`title`,children:[`This is a `,e,` alert`]}),(0,D.jsx)(_,{children:(0,D.jsxs)(s,{children:[`Description for the `,e,` emphasis variant.`]})})]},e))})}var D,O;function k(){return(k=e((()=>{x(),i(),v(),h(),p(),o(),D=r(),O=[[`critical`,`alert`],[`warning`,`alert`],[`success`,`checkmark`],[`info`,`information`],[`highlight`,`star`],[`premium`,`diamond`],[`internal`,`comment`]]})))()}function ee({closeLabel:e=`Close`}={}){let[t,n]=(0,A.useState)(!0);return t?(0,j.jsxs)(S,{emphasis:`success`,children:[(0,j.jsx)(a,{slot:`indicator`,icon:`checkmark`}),(0,j.jsx)(m,{slot:`title`,children:`Your account's been verified`}),(0,j.jsx)(f,{"aria-label":e,onPress:()=>n(!1)}),(0,j.jsx)(_,{children:(0,j.jsx)(s,{children:`We've successfully verified your identity.`})})]}):(0,j.jsx)(u,{onPress:()=>n(!0),children:`Show alert`})}var A,j;function M(){return(M=e((()=>{A=n(),x(),i(),c(),d(),v(),p(),o(),j=r()})))()}function N({onAction:e}={}){return(0,P.jsxs)(S,{emphasis:`warning`,children:[(0,P.jsx)(a,{slot:`indicator`,icon:`alert`}),(0,P.jsx)(m,{slot:`title`,children:`Your payment method is expiring`}),(0,P.jsx)(_,{children:(0,P.jsx)(s,{children:`Please update your payment method before it expires.`})}),(0,P.jsx)(b,{children:(0,P.jsx)(u,{variant:`secondary`,size:`sm`,onPress:e,children:`Update Payment Method`})})]})}var P;function F(){return(F=e((()=>{x(),i(),c(),y(),v(),p(),o(),P=r()})))()}function I(){return(0,L.jsxs)(g,{direction:`column`,gap:`md`,children:[(0,L.jsx)(S,{"aria-label":`Message only`,children:(0,L.jsx)(_,{children:(0,L.jsx)(s,{children:`Your preferences have been saved.`})})}),(0,L.jsxs)(S,{"aria-label":`Title only`,children:[(0,L.jsx)(a,{slot:`indicator`,icon:`information`}),(0,L.jsx)(m,{slot:`title`,children:`Your domain is ready`})]}),(0,L.jsxs)(S,{emphasis:`warning`,"aria-label":`Documentation notice`,children:[(0,L.jsx)(a,{slot:`indicator`,icon:`star`}),(0,L.jsxs)(_,{children:[(0,L.jsx)(s,{children:`Your payment method needs attention.`}),(0,L.jsxs)(s,{children:[`Visit `,(0,L.jsx)(`strong`,{children:`Billing`}),` to review your options.`]})]}),(0,L.jsx)(b,{children:(0,L.jsx)(l,{href:`#billing`,variant:`secondary`,size:`sm`,children:`Learn more`})})]})]})}var L;function R(){return(R=e((()=>{x(),i(),y(),v(),h(),p(),c(),o(),L=r()})))()}function te({emphasis:e=`info`,title:t=`Alert title`,children:n=`Optional description text providing additional context.`,showIcon:r=!0,dismissible:i=!1,showAction:o=!1,width:c,dir:l}){let[d,p]=(0,z.useState)(!0);return d?(0,B.jsxs)(S,{emphasis:e,dir:l,style:{width:c,maxWidth:c===void 0?void 0:`none`,boxSizing:`content-box`},children:[r&&(0,B.jsx)(a,{slot:`indicator`,icon:V[e]}),t&&(0,B.jsx)(m,{slot:`title`,children:t}),i&&(0,B.jsx)(f,{onPress:()=>p(!1)}),n&&(0,B.jsx)(_,{children:(0,B.jsx)(s,{children:n})}),o&&(0,B.jsx)(b,{children:(0,B.jsx)(u,{variant:`secondary`,size:`sm`,children:`Action`})})]}):(0,B.jsx)(u,{onPress:()=>p(!0),children:`Show alert`})}var z,B,V;function H(){return(H=e((()=>{z=n(),x(),i(),c(),y(),d(),v(),p(),o(),B=r(),V={critical:`alert`,warning:`alert`,success:`checkmark`,info:`information`,highlight:`star`,premium:`diamond`,internal:`comment`}})))()}var ne=t({Composition:()=>X,Default:()=>K,Dismissible:()=>J,Emphases:()=>q,Playground:()=>Z,Props:()=>G,WithAction:()=>Y,__namedExportsOrder:()=>Q,default:()=>W}),U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{T(),k(),M(),F(),R(),U=r(),H(),W={title:`components/Alert`},G={tags:[`!dev`],argTypes:{emphasis:{name:`emphasis`,description:`Visual intent of the alert.`,type:{name:`other`,value:`'critical' | 'warning' | 'success' | 'info' | 'highlight' | 'premium' | 'internal'`,required:!1},table:{type:{summary:`'critical' | 'warning' | 'success' | 'info' | 'highlight' | 'premium' | 'internal'`},defaultValue:{summary:`'info'`}}}}},K={render:C,parameters:{docs:{source:{code:`import { Alert, Icon, Content, Heading, Text, type AlertProps } from '@godaddy/antares';

export function DefaultExample(props: Partial<AlertProps> = {}) {
  return (
    <Alert emphasis="info" {...props}>
      <Icon slot="indicator" icon="information" />
      <Heading slot="title">Your domain is ready</Heading>
      <Content>
        <Text>You can now start building your website.</Text>
      </Content>
    </Alert>
  );
}`,language:`tsx`}}}},q={render:E,parameters:{docs:{source:{code:`import { Alert, Icon, Content, Flex, Heading, Text } from '@godaddy/antares';

const emphases = [
  ['critical', 'alert'],
  ['warning', 'alert'],
  ['success', 'checkmark'],
  ['info', 'information'],
  ['highlight', 'star'],
  ['premium', 'diamond'],
  ['internal', 'comment']
] as const;

export function EmphasesExample() {
  return (
    <Flex direction="column" gap="md">
      {emphases.map(([emphasis, icon]) => (
        <Alert key={emphasis} emphasis={emphasis}>
          <Icon slot="indicator" icon={icon} />
          <Heading slot="title">This is a {emphasis} alert</Heading>
          <Content>
            <Text>Description for the {emphasis} emphasis variant.</Text>
          </Content>
        </Alert>
      ))}
    </Flex>
  );
}`,language:`tsx`}}}},J={render:ee,parameters:{docs:{source:{code:`import { useState } from 'react';
import { Alert, Icon, Button, CloseButton, Content, Heading, Text } from '@godaddy/antares';

export function DismissibleExample({ closeLabel = 'Close' }: { closeLabel?: string } = {}) {
  const [visible, setVisible] = useState(true);

  if (!visible) return <Button onPress={() => setVisible(true)}>Show alert</Button>;

  return (
    <Alert emphasis="success">
      <Icon slot="indicator" icon="checkmark" />
      <Heading slot="title">Your account's been verified</Heading>
      <CloseButton aria-label={closeLabel} onPress={() => setVisible(false)} />
      <Content>
        <Text>We've successfully verified your identity.</Text>
      </Content>
    </Alert>
  );
}`,language:`tsx`}}}},Y={render:N,parameters:{docs:{source:{code:`import { Alert, Icon, Button, ButtonGroup, Content, Heading, Text } from '@godaddy/antares';

export function WithActionExample({ onAction }: { onAction?: () => void } = {}) {
  return (
    <Alert emphasis="warning">
      <Icon slot="indicator" icon="alert" />
      <Heading slot="title">Your payment method is expiring</Heading>
      <Content>
        <Text>Please update your payment method before it expires.</Text>
      </Content>
      <ButtonGroup>
        <Button variant="secondary" size="sm" onPress={onAction}>
          Update Payment Method
        </Button>
      </ButtonGroup>
    </Alert>
  );
}`,language:`tsx`}}}},X={render:I,parameters:{docs:{source:{code:`import { Alert, Icon, ButtonGroup, Content, Flex, Heading, LinkButton, Text } from '@godaddy/antares';

export function CompositionExample() {
  return (
    <Flex direction="column" gap="md">
      <Alert aria-label="Message only">
        <Content>
          <Text>Your preferences have been saved.</Text>
        </Content>
      </Alert>
      <Alert aria-label="Title only">
        <Icon slot="indicator" icon="information" />
        <Heading slot="title">Your domain is ready</Heading>
      </Alert>
      <Alert emphasis="warning" aria-label="Documentation notice">
        <Icon slot="indicator" icon="star" />
        <Content>
          <Text>Your payment method needs attention.</Text>
          <Text>
            Visit <strong>Billing</strong> to review your options.
          </Text>
        </Content>
        <ButtonGroup>
          <LinkButton href="#billing" variant="secondary" size="sm">
            Learn more
          </LinkButton>
        </ButtonGroup>
      </Alert>
    </Flex>
  );
}`,language:`tsx`}}}},Z={args:{emphasis:`info`,showIcon:!0,title:`Alert title`,children:`Optional description text providing additional context.`,dismissible:!1,showAction:!1},argTypes:{emphasis:{control:`select`,options:[`critical`,`warning`,`success`,`info`,`highlight`,`premium`,`internal`],description:`The semantic emphasis of the alert`},showIcon:{control:`boolean`,description:`Include a composed Icon`},title:{control:`text`,description:`The bold heading text`},children:{control:`text`,description:`Optional body text`},dismissible:{control:`boolean`,description:`Show the dismiss button`},showAction:{control:`boolean`,description:`Show an action button`}},render:e=>(0,U.jsx)(te,{...e})},Q=[`Props`,`Default`,`Emphases`,`Dismissible`,`WithAction`,`Composition`,`Playground`]})))()}export{G as a,$ as c,q as i,K as n,Y as o,J as r,ne as s,X as t};
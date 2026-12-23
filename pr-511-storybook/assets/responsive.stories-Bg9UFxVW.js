import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./src-DWCSTE6l.js";import{i as a,n as o}from"./src-CHhpjbQH.js";import{a as s,r as c,t as l}from"./button-BtS-q_Jg.js";import{r as u,t as d}from"./src-CzxPq9pm.js";import{r as f,t as p}from"./src-PaCBtQ_q.js";import{r as m,t as h}from"./src-Cnz4Yzi4.js";import{n as g,t as _}from"./src-DH8eFCFB.js";import{n as v,t as y}from"./src-DHWWpymK.js";import{r as b,t as x}from"./src-oD4D_lE7.js";import{n as S,t as C}from"./src-BlSiQs8K.js";function w(){return(0,T.jsx)(y,{as:`section`,"aria-label":`Hosting plans`,columns:`repeat(auto-fill, minmax(min(16rem, 100%), 1fr))`,gap:`md`,children:E.map(function({name:e,summary:t}){return(0,T.jsxs)(_,{direction:`column`,alignItems:`start`,gap:`sm`,padding:`md`,elevation:`card`,children:[(0,T.jsx)(d,{level:3,children:e}),(0,T.jsx)(o,{children:t}),(0,T.jsxs)(l,{variant:`secondary`,children:[`Choose `,e]})]},e)})})}var T,E;function D(){return(D=e((()=>{s(),g(),v(),u(),a(),T=n(),E=[{name:`Economy`,summary:`One website with 25 GB of storage.`},{name:`Deluxe`,summary:`Ten websites with 50 GB of storage.`},{name:`Ultimate`,summary:`Twenty-five websites with 75 GB of storage.`}]})))()}function O({domain:e,renewal:t}){return(0,A.jsx)(h,{as:`article`,"aria-label":e,padding:`md`,elevation:`card`,className:`responsive-domain-card`,children:(0,A.jsxs)(_,{gap:`sm`,className:`responsive-domain-card-body`,children:[(0,A.jsxs)(_,{direction:`column`,gap:`xs`,children:[(0,A.jsx)(d,{level:3,children:e}),(0,A.jsx)(o,{children:t})]}),(0,A.jsxs)(_,{wrap:`wrap`,gap:`sm`,children:[(0,A.jsx)(l,{variant:`secondary`,children:`Manage DNS`}),(0,A.jsx)(l,{children:`Renew`})]})]})})}function k(){return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`style`,{children:`
        .responsive-container-example-sidebar {
          flex: 1 1 14rem;
        }

        .responsive-container-example-main {
          flex: 3 1 28rem;
        }

        .responsive-domain-card {
          container: domain-card / inline-size;
        }

        .responsive-domain-card-body {
          flex-direction: column;
        }

        @container domain-card (min-width: 28rem) {
          .responsive-domain-card-body {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }
      `}),(0,A.jsxs)(_,{wrap:`wrap`,gap:`md`,children:[(0,A.jsx)(h,{as:`aside`,"aria-label":`Sidebar`,className:`responsive-container-example-sidebar`,children:(0,A.jsx)(O,{domain:`shop.example`,renewal:`Renews on March 2, 2027`})}),(0,A.jsx)(h,{as:`main`,"aria-label":`Domains`,className:`responsive-container-example-main`,children:(0,A.jsx)(O,{domain:`example.com`,renewal:`Renews on January 12, 2027`})})]})]})}var A;function j(){return(j=e((()=>{m(),s(),g(),u(),a(),A=n()})))()}function M(){return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`style`,{children:`
        .responsive-viewport-example {
          grid-template-columns: minmax(0, 1fr);
        }

        @media (min-width: 64rem) {
          .responsive-viewport-example {
            grid-template-columns: 16rem minmax(0, 1fr);
          }
        }
      `}),(0,N.jsxs)(y,{as:`section`,"aria-label":`Account settings`,gap:`lg`,className:`responsive-viewport-example`,children:[(0,N.jsx)(h,{as:`nav`,"aria-label":`Settings`,children:(0,N.jsx)(_,{direction:`column`,alignItems:`start`,gap:`xs`,children:P.map(function({name:e,href:t}){return(0,N.jsx)(c,{variant:`minimal`,href:t,children:e},e)})})}),(0,N.jsxs)(_,{as:`section`,"aria-label":`Profile`,direction:`column`,gap:`sm`,padding:`md`,elevation:`card`,children:[(0,N.jsx)(d,{level:2,children:`Profile`}),(0,N.jsx)(o,{children:`Update the name and contact details on your account.`})]})]})]})}var N,P;function F(){return(F=e((()=>{m(),g(),v(),u(),s(),a(),N=n(),P=[{name:`Profile`,href:`#profile`},{name:`Security`,href:`#security`},{name:`Payment methods`,href:`#payment-methods`},{name:`Notifications`,href:`#notifications`}]})))()}function I({description:e=`Use the name on your payment card.`,dir:t}){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`style`,{children:`
        .responsive-form-example {
          grid-template-columns: minmax(0, 1fr);
        }

        .responsive-form-example-field {
          min-inline-size: 0;
          overflow-wrap: anywhere;
        }

        @media (min-width: 64rem) {
          .responsive-form-example {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .responsive-form-example-wide {
            grid-column: 1 / -1;
          }
        }
      `}),(0,L.jsxs)(y,{as:`form`,"aria-label":`Billing details`,dir:t,gap:`md`,className:`responsive-form-example`,children:[(0,L.jsxs)(i,{name:`name`,autoComplete:`name`,className:`responsive-form-example-field`,children:[(0,L.jsx)(p,{children:`Full name`}),(0,L.jsx)(x,{}),(0,L.jsx)(o,{slot:`description`,children:e})]}),(0,L.jsxs)(i,{name:`email`,type:`email`,autoComplete:`email`,className:`responsive-form-example-field`,children:[(0,L.jsx)(p,{children:`Email`}),(0,L.jsx)(x,{})]}),(0,L.jsxs)(i,{name:`address`,autoComplete:`street-address`,className:`responsive-form-example-field responsive-form-example-wide`,children:[(0,L.jsx)(p,{children:`Street address`}),(0,L.jsx)(x,{})]}),(0,L.jsxs)(i,{name:`city`,autoComplete:`address-level2`,className:`responsive-form-example-field`,children:[(0,L.jsx)(p,{children:`City`}),(0,L.jsx)(x,{})]}),(0,L.jsxs)(i,{name:`postalCode`,autoComplete:`postal-code`,className:`responsive-form-example-field`,children:[(0,L.jsx)(p,{children:`Postal code`}),(0,L.jsx)(x,{})]})]})]})}var L;function R(){return(R=e((()=>{v(),b(),f(),a(),r(),L=n()})))()}function z(){return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(`style`,{children:`
        .responsive-size-example {
          --antares-size: md;
        }

        @media (min-width: 80rem) {
          .responsive-size-example {
            --antares-size: xl;
          }
        }
      `}),(0,B.jsx)(h,{as:`header`,className:`responsive-size-example`,children:(0,B.jsxs)(C,{children:[(0,B.jsx)(o,{slot:`eyebrow`,children:`Dashboard`}),(0,B.jsx)(d,{slot:`title`,level:1,children:`Welcome back, Ada`}),(0,B.jsx)(o,{slot:`body`,children:`Two domains renew this month. Review them to keep your sites online.`})]})})]})}var B;function V(){return(V=e((()=>{m(),u(),a(),S(),B=n()})))()}var H=t({ContainerLayout:()=>G,Default:()=>W,Form:()=>q,ResponsiveSize:()=>J,ViewportLayout:()=>K,__namedExportsOrder:()=>Y,default:()=>U}),U,W,G,K,q,J,Y;function X(){return(X=e((()=>{D(),j(),F(),R(),V(),U={title:`Guidance/Responsive`},W={render:w,parameters:{docs:{source:{code:`import { Button, Flex, Grid, Heading, Text } from '@godaddy/antares';

const plans = [
  { name: 'Economy', summary: 'One website with 25 GB of storage.' },
  { name: 'Deluxe', summary: 'Ten websites with 50 GB of storage.' },
  { name: 'Ultimate', summary: 'Twenty-five websites with 75 GB of storage.' }
];

export function DefaultExample() {
  return (
    <Grid as="section" aria-label="Hosting plans" columns="repeat(auto-fill, minmax(min(16rem, 100%), 1fr))" gap="md">
      {plans.map(function plan({ name, summary }) {
        return (
          <Flex key={name} direction="column" alignItems="start" gap="sm" padding="md" elevation="card">
            <Heading level={3}>{name}</Heading>
            <Text>{summary}</Text>
            <Button variant="secondary">Choose {name}</Button>
          </Flex>
        );
      })}
    </Grid>
  );
}`,language:`tsx`}}}},G={render:k,parameters:{docs:{source:{code:`import { Box, Button, Flex, Heading, Text } from '@godaddy/antares';

interface DomainCardProps {
  domain: string;
  renewal: string;
}

function DomainCard({ domain, renewal }: DomainCardProps) {
  return (
    <Box as="article" aria-label={domain} padding="md" elevation="card" className="responsive-domain-card">
      <Flex gap="sm" className="responsive-domain-card-body">
        <Flex direction="column" gap="xs">
          <Heading level={3}>{domain}</Heading>
          <Text>{renewal}</Text>
        </Flex>
        <Flex wrap="wrap" gap="sm">
          <Button variant="secondary">Manage DNS</Button>
          <Button>Renew</Button>
        </Flex>
      </Flex>
    </Box>
  );
}

export function ContainerLayoutExample() {
  return (
    <>
      <style>{\`
        .responsive-container-example-sidebar {
          flex: 1 1 14rem;
        }

        .responsive-container-example-main {
          flex: 3 1 28rem;
        }

        .responsive-domain-card {
          container: domain-card / inline-size;
        }

        .responsive-domain-card-body {
          flex-direction: column;
        }

        @container domain-card (min-width: 28rem) {
          .responsive-domain-card-body {
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
        }
      \`}</style>
      <Flex wrap="wrap" gap="md">
        <Box as="aside" aria-label="Sidebar" className="responsive-container-example-sidebar">
          <DomainCard domain="shop.example" renewal="Renews on March 2, 2027" />
        </Box>
        <Box as="main" aria-label="Domains" className="responsive-container-example-main">
          <DomainCard domain="example.com" renewal="Renews on January 12, 2027" />
        </Box>
      </Flex>
    </>
  );
}`,language:`tsx`}}}},K={render:M,parameters:{docs:{source:{code:`import { Box, Flex, Grid, Heading, LinkButton, Text } from '@godaddy/antares';

const sections = [
  { name: 'Profile', href: '#profile' },
  { name: 'Security', href: '#security' },
  { name: 'Payment methods', href: '#payment-methods' },
  { name: 'Notifications', href: '#notifications' }
];

export function ViewportLayoutExample() {
  return (
    <>
      <style>{\`
        .responsive-viewport-example {
          grid-template-columns: minmax(0, 1fr);
        }

        @media (min-width: 64rem) {
          .responsive-viewport-example {
            grid-template-columns: 16rem minmax(0, 1fr);
          }
        }
      \`}</style>
      <Grid as="section" aria-label="Account settings" gap="lg" className="responsive-viewport-example">
        <Box as="nav" aria-label="Settings">
          <Flex direction="column" alignItems="start" gap="xs">
            {sections.map(function section({ name, href }) {
              return (
                <LinkButton key={name} variant="minimal" href={href}>
                  {name}
                </LinkButton>
              );
            })}
          </Flex>
        </Box>
        <Flex as="section" aria-label="Profile" direction="column" gap="sm" padding="md" elevation="card">
          <Heading level={2}>Profile</Heading>
          <Text>Update the name and contact details on your account.</Text>
        </Flex>
      </Grid>
    </>
  );
}`,language:`tsx`}}}},q={render:I,parameters:{docs:{source:{code:`import { Grid, Input, Label, Text, TextField } from '@godaddy/antares';

interface FormExampleProps {
  /** Help text that can wrap onto multiple lines. */
  description?: string;

  /** Reading direction of the form. */
  dir?: 'ltr' | 'rtl';
}

export function FormExample({ description = 'Use the name on your payment card.', dir }: FormExampleProps) {
  return (
    <>
      <style>{\`
        .responsive-form-example {
          grid-template-columns: minmax(0, 1fr);
        }

        .responsive-form-example-field {
          min-inline-size: 0;
          overflow-wrap: anywhere;
        }

        @media (min-width: 64rem) {
          .responsive-form-example {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .responsive-form-example-wide {
            grid-column: 1 / -1;
          }
        }
      \`}</style>
      <Grid as="form" aria-label="Billing details" dir={dir} gap="md" className="responsive-form-example">
        <TextField name="name" autoComplete="name" className="responsive-form-example-field">
          <Label>Full name</Label>
          <Input />
          <Text slot="description">{description}</Text>
        </TextField>
        <TextField name="email" type="email" autoComplete="email" className="responsive-form-example-field">
          <Label>Email</Label>
          <Input />
        </TextField>
        <TextField
          name="address"
          autoComplete="street-address"
          className="responsive-form-example-field responsive-form-example-wide"
        >
          <Label>Street address</Label>
          <Input />
        </TextField>
        <TextField name="city" autoComplete="address-level2" className="responsive-form-example-field">
          <Label>City</Label>
          <Input />
        </TextField>
        <TextField name="postalCode" autoComplete="postal-code" className="responsive-form-example-field">
          <Label>Postal code</Label>
          <Input />
        </TextField>
      </Grid>
    </>
  );
}`,language:`tsx`}}}},J={render:z,parameters:{docs:{source:{code:`import { Box, Heading, Text, TextLockup } from '@godaddy/antares';

export function ResponsiveSizeExample() {
  return (
    <>
      <style>{\`
        .responsive-size-example {
          --antares-size: md;
        }

        @media (min-width: 80rem) {
          .responsive-size-example {
            --antares-size: xl;
          }
        }
      \`}</style>
      <Box as="header" className="responsive-size-example">
        <TextLockup>
          <Text slot="eyebrow">Dashboard</Text>
          <Heading slot="title" level={1}>
            Welcome back, Ada
          </Heading>
          <Text slot="body">Two domains renew this month. Review them to keep your sites online.</Text>
        </TextLockup>
      </Box>
    </>
  );
}`,language:`tsx`}}}},Y=[`Default`,`ContainerLayout`,`ViewportLayout`,`Form`,`ResponsiveSize`]})))()}export{K as a,J as i,W as n,X as o,q as r,H as s,G as t};
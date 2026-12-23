import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{i,n as a}from"./src-CHhpjbQH.js";import{a as o,t as s}from"./button-BtS-q_Jg.js";import{n as c,t as l}from"./src-D-Usq0xQ.js";function u({defaultOpen:e=!1,overlay:t}){let[n,r]=(0,d.useState)(e),i=c({isOpen:n,overlay:t});return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(s,{onPress:()=>r(!n),children:n?`Close`:`Open`}),(0,f.jsx)(a,{role:`status`,children:i})]})}var d,f;function p(){return(p=e((()=>{d=n(),o(),i(),l(),f=r()})))()}var m=t({Default:()=>g,__namedExportsOrder:()=>_,default:()=>h}),h,g,_;function v(){return(v=e((()=>{p(),h={title:`components/useOverlayContainer`},g={render:u,parameters:{docs:{source:{code:`import { useState } from 'react';
import { Button, Text } from '@godaddy/antares';
import { useOverlayContainer, type UseOverlayContainerOptions } from '#components/_internal/use-overlay-container';

interface DefaultExampleProps extends Pick<UseOverlayContainerOptions, 'overlay'> {
  /** Whether the example begins open. */
  defaultOpen?: boolean;
}

export function DefaultExample({ defaultOpen = false, overlay }: DefaultExampleProps) {
  const [isOpen, setOpen] = useState(defaultOpen);
  const container = useOverlayContainer({ isOpen, overlay });

  return (
    <>
      <Button onPress={() => setOpen(!isOpen)}>{isOpen ? 'Close' : 'Open'}</Button>
      <Text role="status">{container}</Text>
    </>
  );
}`,language:`tsx`}}}},_=[`Default`]})))()}export{v as n,m as r,g as t};
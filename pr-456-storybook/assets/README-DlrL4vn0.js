import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{N as n,P as r,c as i,l as a,n as o,s,u as c}from"./blocks-DcuGI7aK.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,p as _,r as v,s as y,t as b,u as x}from"./tabs.stories-DLANwjgR.js";function S(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...r(),...e.components};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(s,{of:_,name:`Overview`}),`
`,(0,w.jsx)(t.h1,{id:`tabs`,children:`Tabs`}),`
`,(0,w.jsx)(t.p,{children:`Tabs organize peer sections of content and let users switch between them without leaving the page.`}),`
`,(0,w.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsx)(t.li,{children:`Accessible Tabs semantics powered by React Aria Components.`}),`
`,(0,w.jsx)(t.li,{children:`Underline and Manilla visual treatments.`}),`
`,(0,w.jsx)(t.li,{children:`Controlled and uncontrolled selection.`}),`
`,(0,w.jsx)(t.li,{children:`Automatic horizontal overflow controls that move one tab at a time, with a fade on each edge that has more tabs to reveal.`}),`
`,(0,w.jsx)(t.li,{children:`Localized labels for the automatic overflow controls.`}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`installation`,children:`Installation`}),`
`,(0,w.jsx)(t.pre,{children:(0,w.jsx)(t.code,{className:`language-bash`,children:`npm install @godaddy/antares
`})}),`
`,(0,w.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,w.jsx)(t.h3,{id:`default`,children:`Default`}),`
`,(0,w.jsx)(t.p,{children:`Switch between peer sections of content on the same page.`}),`
`,(0,w.jsx)(a,{of:h,inline:!0}),`
`,(0,w.jsx)(i,{code:`import { Tab, TabList, TabPanel, TabPanels, Tabs } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <Tabs>
      <TabList aria-label="Account settings">
        <Tab id="account">Account</Tab>
        <Tab id="billing">Billing</Tab>
        <Tab id="security">Security</Tab>
      </TabList>
      <TabPanels>
        <TabPanel id="account">Account settings</TabPanel>
        <TabPanel id="billing">Billing settings</TabPanel>
        <TabPanel id="security">Security settings</TabPanel>
      </TabPanels>
    </Tabs>
  );
}`,language:`tsx`}),`
`,(0,w.jsx)(t.h3,{id:`controlled`,children:`Controlled`}),`
`,(0,w.jsx)(t.p,{children:`Control the selected panel from application state.`}),`
`,(0,w.jsx)(a,{of:b,inline:!0}),`
`,(0,w.jsx)(i,{code:`import { Tab, TabList, TabPanel, TabPanels, Tabs } from '@godaddy/antares';
import { useState } from 'react';

export function ControlledExample() {
  const [selectedKey, setSelectedKey] = useState('billing');

  return (
    <>
      <Tabs selectedKey={selectedKey} onSelectionChange={(key) => setSelectedKey(String(key))}>
        <TabList aria-label="Account settings">
          <Tab id="account">Account</Tab>
          <Tab id="billing">Billing</Tab>
          <Tab id="security">Security</Tab>
        </TabList>
        <TabPanels>
          <TabPanel id="account">Account settings</TabPanel>
          <TabPanel id="billing">Billing settings</TabPanel>
          <TabPanel id="security">Security settings</TabPanel>
        </TabPanels>
      </Tabs>
      <p>Current selection: {selectedKey}</p>
    </>
  );
}`,language:`tsx`}),`
`,(0,w.jsx)(t.h3,{id:`disabled`,children:`Disabled`}),`
`,(0,w.jsx)(t.p,{children:`Disable a section while keeping the remaining sections available.`}),`
`,(0,w.jsx)(a,{of:v,inline:!0}),`
`,(0,w.jsx)(i,{code:`import { Tab, TabList, TabPanel, TabPanels, Tabs } from '@godaddy/antares';

export function DisabledExample() {
  return (
    <Tabs>
      <TabList aria-label="Account settings">
        <Tab id="account">Account</Tab>
        <Tab id="billing" isDisabled>
          Billing
        </Tab>
        <Tab id="security">Security</Tab>
      </TabList>
      <TabPanels>
        <TabPanel id="account">Account settings</TabPanel>
        <TabPanel id="billing">Billing settings</TabPanel>
        <TabPanel id="security">Security settings</TabPanel>
      </TabPanels>
    </Tabs>
  );
}`,language:`tsx`}),`
`,(0,w.jsx)(t.h3,{id:`manilla`,children:`Manilla`}),`
`,(0,w.jsx)(t.p,{children:`Use the folder-style Manilla treatment for document-oriented sections.`}),`
`,(0,w.jsx)(a,{of:p,inline:!0}),`
`,(0,w.jsx)(i,{code:`import { Tab, TabList, TabPanel, TabPanels, Tabs } from '@godaddy/antares';

export function ManillaExample() {
  return (
    <Tabs design="manilla">
      <TabList aria-label="Documents">
        <Tab id="recent">Recent</Tab>
        <Tab id="shared">Shared</Tab>
        <Tab id="archived">Archived</Tab>
      </TabList>
      <TabPanels>
        <TabPanel id="recent">Recent documents</TabPanel>
        <TabPanel id="shared">Shared documents</TabPanel>
        <TabPanel id="archived">Archived documents</TabPanel>
      </TabPanels>
    </Tabs>
  );
}`,language:`tsx`}),`
`,(0,w.jsx)(t.h3,{id:`overflow`,children:`Overflow`}),`
`,(0,w.jsx)(t.p,{children:`When the tab strip is narrower than its content, the group adds controls that move one tab at a time.`}),`
`,(0,w.jsx)(a,{of:l,inline:!0}),`
`,(0,w.jsx)(i,{code:`import type { Ref } from 'react';
import { Tab, TabList, TabPanel, TabPanels, Tabs, type TabsOverflowLabels } from '@godaddy/antares';

interface OverflowExampleProps {
  maxWidth?: string;
  overflowLabels?: TabsOverflowLabels;
  tabListRef?: Ref<HTMLDivElement>;
}

export function OverflowExample({ maxWidth = '320px', overflowLabels, tabListRef }: OverflowExampleProps) {
  return (
    <Tabs overflowLabels={overflowLabels} style={{ width: maxWidth, maxWidth }}>
      <TabList ref={tabListRef} aria-label="Product settings">
        <Tab id="overview">Overview</Tab>
        <Tab id="availability">Availability</Tab>
        <Tab id="shipping">Shipping</Tab>
        <Tab id="returns">Returns</Tab>
        <Tab id="notifications">Notifications</Tab>
      </TabList>
      <TabPanels>
        <TabPanel id="overview">Overview</TabPanel>
        <TabPanel id="availability">Availability</TabPanel>
        <TabPanel id="shipping">Shipping</TabPanel>
        <TabPanel id="returns">Returns</TabPanel>
        <TabPanel id="notifications">Notifications</TabPanel>
      </TabPanels>
    </Tabs>
  );
}`,language:`tsx`}),`
`,(0,w.jsx)(t.h3,{id:`rtl`,children:`RTL`}),`
`,(0,w.jsx)(t.p,{children:`Overflow controls follow the logical reading direction.`}),`
`,(0,w.jsx)(a,{of:y,inline:!0}),`
`,(0,w.jsx)(i,{code:`import { RTLProvider } from '#utils/rtl-locale-provider.tsx';
import { OverflowExample } from './overflow.tsx';

export function RTLExample() {
  return (
    <RTLProvider>
      <OverflowExample />
    </RTLProvider>
  );
}`,language:`tsx`}),`
`,(0,w.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,w.jsxs)(t.p,{children:[`Tabs require an accessible label on `,(0,w.jsx)(t.code,{children:`TabList`}),`. Use the keyboard to move between tabs with the arrow keys. Disabled tabs are skipped. Use `,(0,w.jsx)(t.code,{children:`keyboardActivation="manual"`}),` when focus should move independently of selection.`]}),`
`,(0,w.jsxs)(t.p,{children:[(0,w.jsx)(t.code,{children:`overflowLabels`}),` is optional and defaults to "Previous tabs" and "Next tabs". Provide localized labels when needed; they should describe the logical direction rather than physical directions like "left" or "right", as the component automatically handles RTL layouts.`]}),`
`,(0,w.jsxs)(t.p,{children:[(0,w.jsx)(t.code,{children:`TabList`}),` must be rendered inside `,(0,w.jsx)(t.code,{children:`Tabs`}),` and must provide `,(0,w.jsx)(t.code,{children:`aria-label`}),` or `,(0,w.jsx)(t.code,{children:`aria-labelledby`}),`. Give each `,(0,w.jsx)(t.code,{children:`Tab`}),` and its corresponding `,(0,w.jsx)(t.code,{children:`TabPanel`}),` the same `,(0,w.jsx)(t.code,{children:`id`}),`; React Aria uses that key to build their accessible relationship.`]}),`
`,(0,w.jsx)(t.h2,{id:`customization`,children:`Customization`}),`
`,(0,w.jsx)(t.p,{children:`The component exposes state through data attributes:`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`Tabs`}),`: `,(0,w.jsx)(t.code,{children:`data-design="underline"`}),` or `,(0,w.jsx)(t.code,{children:`data-design="manilla"`}),`.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`TabList`}),` scroll area: `,(0,w.jsx)(t.code,{children:`data-overflow-start`}),` and `,(0,w.jsx)(t.code,{children:`data-overflow-end`}),` while more tabs remain in that direction.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`Tab`}),`: `,(0,w.jsx)(t.code,{children:`data-selected`}),`, `,(0,w.jsx)(t.code,{children:`data-hovered`}),`, `,(0,w.jsx)(t.code,{children:`data-pressed`}),`, `,(0,w.jsx)(t.code,{children:`data-focus-visible`}),`, and `,(0,w.jsx)(t.code,{children:`data-disabled`}),`.`]}),`
`,(0,w.jsxs)(t.li,{children:[(0,w.jsx)(t.code,{children:`TabPanel`}),`: `,(0,w.jsx)(t.code,{children:`data-inert`}),` when a force-mounted inactive panel is not interactive.`]}),`
`]}),`
`,(0,w.jsxs)(t.p,{children:[`Use these attributes to extend styling without replacing the accessibility behavior supplied by React Aria Components. You can also use render props in `,(0,w.jsx)(t.code,{children:`className`}),` to style based on state (e.g., `,(0,w.jsx)(t.code,{children:`className={({ isSelected }) => isSelected ? 'active' : ''}`}),`).`]}),`
`,(0,w.jsxs)(t.p,{children:[`Use `,(0,w.jsx)(t.code,{children:`TabList`}),`'s `,(0,w.jsx)(t.code,{children:`containerProps`}),` to customize the outer tab list shell, such as increasing its width.`]}),`
`,(0,w.jsx)(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,(0,w.jsxs)(t.ul,{children:[`
`,(0,w.jsx)(t.li,{children:`Use Tabs for peer panels on the same page and URL.`}),`
`,(0,w.jsx)(t.li,{children:`Keep the number of tabs small enough for users to understand the available sections.`}),`
`,(0,w.jsx)(t.li,{children:`Do not use Tabs for primary application navigation or route changes.`}),`
`,(0,w.jsxs)(t.li,{children:[`Do not render a standalone `,(0,w.jsx)(t.code,{children:`Tab`}),`; compose it inside `,(0,w.jsx)(t.code,{children:`Tabs`}),` and `,(0,w.jsx)(t.code,{children:`TabList`}),`.`]}),`
`]}),`
`,(0,w.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,w.jsx)(t.pre,{children:(0,w.jsx)(t.code,{className:`language-tsx`,children:`<Tabs>
  <TabList>
    <Tab />
  </TabList>
  <TabPanels>
    <TabPanel />
  </TabPanels>
</Tabs>
`})}),`
`,(0,w.jsx)(t.h3,{id:`tabs-1`,children:`Tabs`}),`
`,(0,w.jsx)(o,{of:g}),`
`,(0,w.jsx)(t.h3,{id:`tablist`,children:`TabList`}),`
`,(0,w.jsx)(o,{of:u}),`
`,(0,w.jsx)(t.h3,{id:`tab`,children:`Tab`}),`
`,(0,w.jsx)(o,{of:d}),`
`,(0,w.jsx)(t.h3,{id:`tabpanels`,children:`TabPanels`}),`
`,(0,w.jsx)(o,{of:x}),`
`,(0,w.jsx)(t.h3,{id:`tabpanel`,children:`TabPanel`}),`
`,(0,w.jsx)(o,{of:m})]})}function C(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,w.jsx)(t,{...e,children:(0,w.jsx)(S,{...e})}):S(e)}var w;function T(){return(T=e((()=>{w=t(),n(),c(),f()})))()}T();export{C as default};
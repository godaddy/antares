import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{N as n,P as r,c as i,l as a,n as o,s,u as c}from"./blocks-BhQAtWZS.js";import{a as l,c as u,d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./progress-steps.stories-CxzKy62h.js";function b(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...r(),...e.components};return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(s,{of:d,name:`Overview`}),`
`,(0,S.jsx)(t.h1,{id:`progresssteps`,children:`ProgressSteps`}),`
`,(0,S.jsx)(t.p,{children:`A multi-step progress indicator for wizard and onboarding flows.`}),`
`,(0,S.jsx)(t.h2,{id:`features`,children:`Features`}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsx)(t.li,{children:`Horizontal and vertical orientations`}),`
`,(0,S.jsxs)(t.li,{children:[`Four completion statuses (`,(0,S.jsx)(t.code,{children:`none`}),`, `,(0,S.jsx)(t.code,{children:`partial`}),`, `,(0,S.jsx)(t.code,{children:`complete`}),`, `,(0,S.jsx)(t.code,{children:`error`}),`) with status icons`]}),`
`,(0,S.jsxs)(t.li,{children:[`Timeline (past / current / future) derived from a single `,(0,S.jsx)(t.code,{children:`currentStep`}),` prop`]}),`
`,(0,S.jsxs)(t.li,{children:[`Auto-generated step numbers (opt out with `,(0,S.jsx)(t.code,{children:`hideStepNumbers`}),`)`]}),`
`,(0,S.jsx)(t.li,{children:`Interactive (navigable) and inert (display-only) steps`}),`
`,(0,S.jsx)(t.li,{children:`Horizontal steps keep full titles and scroll when they overflow, fading each edge with more steps to reveal`}),`
`,(0,S.jsx)(t.li,{children:`RTL support`}),`
`,(0,S.jsxs)(t.li,{children:[`Rendered as a `,(0,S.jsx)(t.code,{children:`<nav>`}),` landmark with an ordered list for assistive technology`]}),`
`]}),`
`,(0,S.jsx)(t.h2,{id:`installation`,children:`Installation`}),`
`,(0,S.jsx)(t.pre,{children:(0,S.jsx)(t.code,{className:`language-bash`,children:`npm install --save @godaddy/antares
`})}),`
`,(0,S.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,S.jsx)(t.h3,{id:`default`,children:`Default`}),`
`,(0,S.jsxs)(t.p,{children:[`A horizontal stepper. `,(0,S.jsx)(t.code,{children:`currentStep`}),` marks the active step; earlier steps are `,(0,S.jsx)(t.code,{children:`past`}),`, later are `,(0,S.jsx)(t.code,{children:`future`}),`. Each `,(0,S.jsx)(t.code,{children:`status`}),` sets the step's icon, and an `,(0,S.jsx)(t.code,{children:`error`}),` step turns its accent bar red.`]}),`
`,(0,S.jsx)(a,{of:v,inline:!0}),`
`,(0,S.jsx)(i,{code:`import { ProgressSteps, ProgressStep } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <ProgressSteps aria-label="Checkout" currentStep={1}>
      <ProgressStep status="complete">Cart</ProgressStep>
      <ProgressStep status="partial">Shipping</ProgressStep>
      <ProgressStep status="error">Payment</ProgressStep>
      <ProgressStep>Review</ProgressStep>
    </ProgressSteps>
  );
}`,language:`tsx`}),`
`,(0,S.jsx)(t.h3,{id:`not-started`,children:`Not started`}),`
`,(0,S.jsxs)(t.p,{children:[`No `,(0,S.jsx)(t.code,{children:`currentStep`}),`: the flow hasn't started, so every step is `,(0,S.jsx)(t.code,{children:`future`}),` and none is marked current.`]}),`
`,(0,S.jsx)(a,{of:l,inline:!0}),`
`,(0,S.jsx)(i,{code:`import { ProgressSteps, ProgressStep } from '@godaddy/antares';

export function NotStartedExample() {
  return (
    <ProgressSteps aria-label="Checkout">
      <ProgressStep>Cart</ProgressStep>
      <ProgressStep>Shipping</ProgressStep>
      <ProgressStep>Payment</ProgressStep>
      <ProgressStep>Review</ProgressStep>
    </ProgressSteps>
  );
}`,language:`tsx`}),`
`,(0,S.jsx)(t.h3,{id:`vertical`,children:`Vertical`}),`
`,(0,S.jsx)(t.p,{children:`Vertical orientation: accent bar on the leading edge, steps stacked in a column.`}),`
`,(0,S.jsx)(a,{of:p,inline:!0}),`
`,(0,S.jsx)(i,{code:`import { ProgressSteps, ProgressStep } from '@godaddy/antares';

export function VerticalExample() {
  return (
    <ProgressSteps aria-label="Onboarding" orientation="vertical" currentStep={1}>
      <ProgressStep status="complete">Create account</ProgressStep>
      <ProgressStep status="partial">Verify email</ProgressStep>
      <ProgressStep>Add payment method</ProgressStep>
      <ProgressStep>Invite your team</ProgressStep>
    </ProgressSteps>
  );
}`,language:`tsx`}),`
`,(0,S.jsx)(t.h3,{id:`interactive`,children:`Interactive`}),`
`,(0,S.jsxs)(t.p,{children:[`Interactive steps: each `,(0,S.jsx)(t.code,{children:`onPress`}),` navigates the wizard by updating `,(0,S.jsx)(t.code,{children:`currentStep`}),`.`]}),`
`,(0,S.jsx)(a,{of:f,inline:!0}),`
`,(0,S.jsx)(i,{code:`import { ProgressSteps, ProgressStep } from '@godaddy/antares';
import { useState } from 'react';

const steps = ['Cart', 'Shipping', 'Payment', 'Review'];

export function InteractiveExample() {
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <ProgressSteps aria-label="Checkout" currentStep={currentStep}>
      {steps.map((label, index) => (
        <ProgressStep
          key={label}
          status={index < currentStep ? 'complete' : index === currentStep ? 'partial' : 'none'}
          onPress={() => setCurrentStep(index)}
        >
          {label}
        </ProgressStep>
      ))}
    </ProgressSteps>
  );
}`,language:`tsx`}),`
`,(0,S.jsx)(t.h3,{id:`disabled`,children:`Disabled`}),`
`,(0,S.jsx)(t.p,{children:`A disabled interactive step is muted, not focusable, and cannot be activated.`}),`
`,(0,S.jsx)(a,{of:m,inline:!0}),`
`,(0,S.jsx)(i,{code:`import { ProgressSteps, ProgressStep } from '@godaddy/antares';

export function DisabledExample() {
  return (
    <ProgressSteps aria-label="Checkout" currentStep={1}>
      <ProgressStep status="complete" onPress={() => undefined}>
        Cart
      </ProgressStep>
      <ProgressStep status="partial" onPress={() => undefined}>
        Shipping
      </ProgressStep>
      <ProgressStep onPress={() => undefined} isDisabled>
        Payment
      </ProgressStep>
      <ProgressStep onPress={() => undefined} isDisabled>
        Review
      </ProgressStep>
    </ProgressSteps>
  );
}`,language:`tsx`}),`
`,(0,S.jsx)(t.h3,{id:`hide-step-numbers`,children:`Hide Step Numbers`}),`
`,(0,S.jsxs)(t.p,{children:[`Step numbers are shown by default; `,(0,S.jsx)(t.code,{children:`hideStepNumbers`}),` omits the "N. " prefix.`]}),`
`,(0,S.jsx)(a,{of:g,inline:!0}),`
`,(0,S.jsx)(i,{code:`import { ProgressSteps, ProgressStep } from '@godaddy/antares';

export function HideStepNumbersExample() {
  return (
    <ProgressSteps aria-label="Checkout" currentStep={1} hideStepNumbers>
      <ProgressStep status="complete">Cart</ProgressStep>
      <ProgressStep status="partial">Shipping</ProgressStep>
      <ProgressStep>Payment</ProgressStep>
    </ProgressSteps>
  );
}`,language:`tsx`}),`
`,(0,S.jsx)(t.h3,{id:`overflow`,children:`Overflow`}),`
`,(0,S.jsx)(t.p,{children:`Horizontal steps keep their full titles. When they no longer fit, the list scrolls, fades each edge with more steps to reveal, and adds scroll controls.`}),`
`,(0,S.jsx)(a,{of:h,inline:!0}),`
`,(0,S.jsx)(i,{code:`import { Box, ProgressSteps, ProgressStep } from '@godaddy/antares';

export function OverflowExample({
  maxWidth = '360px',
  overflowLabels
}: {
  maxWidth?: string;
  overflowLabels?: { previous: string; next: string };
}) {
  return (
    <Box style={{ maxWidth }}>
      <ProgressSteps aria-label="Onboarding" currentStep={2} overflowLabels={overflowLabels}>
        <ProgressStep status="complete">Choose a domain</ProgressStep>
        <ProgressStep status="complete">Pick a plan</ProgressStep>
        <ProgressStep status="partial">Build your site</ProgressStep>
        <ProgressStep>Connect email</ProgressStep>
        <ProgressStep>Go live</ProgressStep>
      </ProgressSteps>
    </Box>
  );
}`,language:`tsx`}),`
`,(0,S.jsx)(t.h2,{id:`customization`,children:`Customization`}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[`Step numbers (`,(0,S.jsx)(t.code,{children:`"N. "`}),`) are prepended automatically — keep them where possible, as user testing shows people recognize the component better with them. Set `,(0,S.jsx)(t.code,{children:`hideStepNumbers`}),` to omit them.`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.code,{children:`orientation`}),` switches between `,(0,S.jsx)(t.code,{children:`horizontal`}),` (accent bar on top) and `,(0,S.jsx)(t.code,{children:`vertical`}),` (accent bar on the leading edge).`]}),`
`,(0,S.jsxs)(t.li,{children:[`Horizontal steps share the width equally while they fit. Past that, each step keeps its full title and the list scrolls, with `,(0,S.jsx)(t.code,{children:`data-overflow-start`}),` and `,(0,S.jsx)(t.code,{children:`data-overflow-end`}),` on the scroll area while more steps remain in that direction.`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.code,{children:`currentStep`}),` is the single source of truth for the timeline. Omit it for a not-yet-started flow where every step is `,(0,S.jsx)(t.code,{children:`future`}),`; pass the step count for a fully completed flow where every step is `,(0,S.jsx)(t.code,{children:`past`}),`.`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.code,{children:`status`}),` is independent of timeline and only controls the status icon and (for `,(0,S.jsx)(t.code,{children:`error`}),`) the accent bar color.`]}),`
`,(0,S.jsxs)(t.li,{children:[`Pass `,(0,S.jsx)(t.code,{children:`className`}),` to the container or an individual step to extend the styles.`]}),`
`]}),`
`,(0,S.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[`The container renders a `,(0,S.jsx)(t.code,{children:`<nav>`}),` landmark; set `,(0,S.jsx)(t.code,{children:`aria-label`}),` to name it (defaults to `,(0,S.jsx)(t.code,{children:`"Progress"`}),`).`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.code,{children:`overflowLabels`}),` names the scroll controls and defaults to "Scroll previous" and "Scroll next". Provide localized labels that describe the logical direction rather than "left" or "right".`]}),`
`,(0,S.jsxs)(t.li,{children:[`Steps are an ordered list (`,(0,S.jsx)(t.code,{children:`<ol>`}),`/`,(0,S.jsx)(t.code,{children:`<li>`}),`) so assistive technology conveys position and count.`]}),`
`,(0,S.jsxs)(t.li,{children:[`The current step is marked with `,(0,S.jsx)(t.code,{children:`aria-current="step"`}),`.`]}),`
`,(0,S.jsxs)(t.li,{children:[`Interactive steps are real buttons: focusable in the natural `,(0,S.jsx)(t.strong,{children:`Tab`}),` order and activated with `,(0,S.jsx)(t.strong,{children:`Enter`}),` or `,(0,S.jsx)(t.strong,{children:`Space`}),`. Status icons are decorative (`,(0,S.jsx)(t.code,{children:`aria-hidden`}),`).`]}),`
`,(0,S.jsxs)(t.li,{children:[`Focus is shown with a visible outline; disabled steps use `,(0,S.jsx)(t.code,{children:`0.4`}),` opacity and are not focusable.`]}),`
`]}),`
`,(0,S.jsx)(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[`Drive the timeline from `,(0,S.jsx)(t.code,{children:`currentStep`}),` rather than styling individual steps.`]}),`
`,(0,S.jsxs)(t.li,{children:[`Provide `,(0,S.jsx)(t.code,{children:`onPress`}),` only for steps a user can actually navigate to; leave it off for display-only steps.`]}),`
`,(0,S.jsx)(t.li,{children:`Keep titles short so horizontal steps fit without scrolling.`}),`
`,(0,S.jsxs)(t.li,{children:[`Always give the container an `,(0,S.jsx)(t.code,{children:`aria-label`}),` that describes the flow (e.g. `,(0,S.jsx)(t.code,{children:`"Checkout progress"`}),`).`]}),`
`]}),`
`,(0,S.jsx)(t.h2,{id:`troubleshooting`,children:`Troubleshooting`}),`
`,(0,S.jsxs)(t.ul,{children:[`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`No step is highlighted:`}),` `,(0,S.jsx)(t.code,{children:`currentStep`}),` is omitted, negative, or out of range. Set it to the active step's 0-based index.`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`A step isn't clickable:`}),` it has no `,(0,S.jsx)(t.code,{children:`onPress`}),`, so it's inert by design. Add `,(0,S.jsx)(t.code,{children:`onPress`}),` to make it interactive.`]}),`
`,(0,S.jsxs)(t.li,{children:[(0,S.jsx)(t.strong,{children:`Horizontal steps scroll:`}),` the titles don't fit side by side. Shorten the titles, give the container more room, or use `,(0,S.jsx)(t.code,{children:`orientation="vertical"`}),`.`]}),`
`]}),`
`,(0,S.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,S.jsx)(t.pre,{children:(0,S.jsx)(t.code,{className:`language-tsx`,children:`<ProgressSteps>
  <ProgressStep />
  {/* ... */}
</ProgressSteps>
`})}),`
`,(0,S.jsx)(t.h3,{id:`progresssteps-1`,children:`ProgressSteps`}),`
`,(0,S.jsx)(o,{of:u}),`
`,(0,S.jsx)(t.h3,{id:`progressstep`,children:`ProgressStep`}),`
`,(0,S.jsx)(o,{of:_})]})}function x(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,S.jsx)(t,{...e,children:(0,S.jsx)(b,{...e})}):b(e)}var S;function C(){return(C=e((()=>{S=t(),n(),c(),y()})))()}C();export{x as default};
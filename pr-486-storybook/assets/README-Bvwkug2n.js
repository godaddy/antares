import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{N as n,P as r,c as i,l as a,n as o,s,u as c}from"./blocks-CDYymWcy.js";import{a as l,c as u,d,f,i as p,l as m,n as h,o as g,r as _,s as v,t as y,u as b}from"./drawer.stories-CvLLeZkg.js";function x(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r(),...e.components};return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(s,{of:d,name:`Overview`}),`
`,(0,C.jsx)(t.h1,{id:`drawer`,children:`Drawer`}),`
`,(0,C.jsx)(t.p,{children:`An overlay panel that slides in from a screen edge, supporting sidebar navigation and bottom sheets.`}),`
`,(0,C.jsx)(t.p,{children:`An overlay panel that slides in from a screen edge, for sidebar navigation and bottom sheets. It can
be swiped closed, and drawers can be nested.`}),`
`,(0,C.jsxs)(t.p,{children:[(0,C.jsx)(t.code,{children:`DrawerTrigger`}),` wraps a trigger button and a `,(0,C.jsx)(t.code,{children:`<Drawer>`}),`, handling open
state automatically.`]}),`
`,(0,C.jsx)(t.h2,{id:`installation`,children:`Installation`}),`
`,(0,C.jsx)(t.pre,{children:(0,C.jsx)(t.code,{className:`language-bash`,children:`npm install --save @godaddy/antares
`})}),`
`,(0,C.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,C.jsx)(t.h3,{id:`default`,children:`Default`}),`
`,(0,C.jsxs)(t.p,{children:[`Use `,(0,C.jsx)(t.code,{children:`<DrawerTrigger>`}),` to wrap a trigger button and a `,(0,C.jsx)(t.code,{children:`<Drawer>`}),`. The drawer opens when the trigger is pressed.`]}),`
`,(0,C.jsx)(a,{of:h,inline:!0}),`
`,(0,C.jsx)(i,{code:`import { Button, Content, Drawer, DrawerTrigger } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <DrawerTrigger>
      <Button variant="primary">Open drawer</Button>
      <Drawer placement="right" aria-label="Drawer">
        <Content>Drawer content goes here.</Content>
      </Drawer>
    </DrawerTrigger>
  );
}`,language:`tsx`}),`
`,(0,C.jsx)(t.h3,{id:`bottom-sheet`,children:`Bottom Sheet`}),`
`,(0,C.jsxs)(t.p,{children:[`Use `,(0,C.jsx)(t.code,{children:`placement="bottom"`}),` with controlled state for a bottom sheet pattern. On touch devices, the
handle at the top shows that the sheet can be swiped down. Always compose a `,(0,C.jsx)(t.code,{children:`CloseButton`}),` so it can also be closed
without a gesture.`]}),`
`,(0,C.jsx)(a,{of:y,inline:!0}),`
`,(0,C.jsx)(i,{code:`import { useState } from 'react';
import { Button, CloseButton, Content, Drawer, Heading } from '@godaddy/antares';

export function BottomSheetExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="primary" onPress={() => setOpen(true)}>
        Open bottom sheet
      </Button>
      <Drawer placement="bottom" isOpen={open} onOpenChange={setOpen}>
        <Heading slot="title">Bottom sheet</Heading>
        <CloseButton />
        <Content>Bottom sheet with a composed close button.</Content>
      </Drawer>
    </>
  );
}`,language:`tsx`}),`
`,(0,C.jsx)(t.h3,{id:`tall-bottom-sheet`,children:`Tall Bottom Sheet`}),`
`,(0,C.jsxs)(t.p,{children:[`A bottom drawer grows with its content until it is `,(0,C.jsx)(t.code,{children:`5rem`}),` from the top of the viewport, below
any top safe area, so the page header stays visible and there is room to tap outside. Past
that, the `,(0,C.jsx)(t.code,{children:`Content`}),` region scrolls.`]}),`
`,(0,C.jsx)(a,{of:b,inline:!0}),`
`,(0,C.jsx)(i,{code:`import { Button, CloseButton, Content, Drawer, DrawerTrigger, Heading, Text } from '@godaddy/antares';

export function TallBottomSheetExample() {
  return (
    <DrawerTrigger>
      <Button variant="primary">Open tall bottom sheet</Button>
      <Drawer placement="bottom">
        <Heading slot="title">Order details</Heading>
        <CloseButton />
        <Content>
          {Array.from({ length: 16 }, (_, i) => (
            <Text as="p" key={i}>
              She expressed her gratitude again, but as it was too painful a subject to each, to be dwelt on farther.
            </Text>
          ))}
        </Content>
      </Drawer>
    </DrawerTrigger>
  );
}`,language:`tsx`}),`
`,(0,C.jsx)(t.h3,{id:`placements`,children:`Placements`}),`
`,(0,C.jsxs)(t.p,{children:[`The drawer slides in from whichever edge you set with `,(0,C.jsx)(t.code,{children:`placement`}),`.`]}),`
`,(0,C.jsx)(a,{of:g,inline:!0}),`
`,(0,C.jsx)(i,{code:`import { useState } from 'react';
import { Button, CloseButton, Content, Drawer, Flex, type DrawerPlacement } from '@godaddy/antares';

const PLACEMENTS: DrawerPlacement[] = ['left', 'right', 'top', 'bottom'];

export function PlacementsExample() {
  const [placement, setPlacement] = useState<DrawerPlacement>('right');
  const [open, setOpen] = useState(false);

  return (
    <Flex gap="md" wrap="wrap">
      {PLACEMENTS.map(function renderButton(p) {
        return (
          <Button
            key={p}
            variant="primary"
            onPress={function openAt() {
              setPlacement(p);
              setOpen(true);
            }}
          >
            Open {p}
          </Button>
        );
      })}
      <Drawer placement={placement} isOpen={open} onOpenChange={setOpen} aria-label={\`\${placement} drawer\`}>
        <CloseButton />
        <Content>Placement: {placement}</Content>
      </Drawer>
    </Flex>
  );
}`,language:`tsx`}),`
`,(0,C.jsx)(t.h3,{id:`nested-drawers`,children:`Nested Drawers`}),`
`,(0,C.jsxs)(t.p,{children:[`Put a `,(0,C.jsx)(t.code,{children:`DrawerTrigger`}),` inside a drawer to drill deeper into a flow. The new drawer stacks on top
and the one beneath recedes; closing or swiping away the top drawer returns to the one below.`]}),`
`,(0,C.jsx)(a,{of:p,inline:!0}),`
`,(0,C.jsx)(i,{code:`import { Button, CloseButton, Content, Drawer, DrawerTrigger, Heading, Text } from '@godaddy/antares';

export function NestedExample() {
  return (
    <DrawerTrigger>
      <Button variant="primary">Open settings</Button>
      <Drawer placement="bottom">
        <Heading slot="title">Settings</Heading>
        <CloseButton />
        <Content>
          <Text>Choose a section to edit.</Text>
          <DrawerTrigger>
            <Button variant="secondary">Account</Button>
            <Drawer placement="bottom">
              <Heading slot="title">Account</Heading>
              <CloseButton />
              <Content>
                <Text>Update your name, email, and password.</Text>
              </Content>
            </Drawer>
          </DrawerTrigger>
        </Content>
      </Drawer>
    </DrawerTrigger>
  );
}`,language:`tsx`}),`
`,(0,C.jsx)(t.h3,{id:`prevent-dismissal`,children:`Prevent Dismissal`}),`
`,(0,C.jsxs)(t.p,{children:[`Use `,(0,C.jsx)(t.code,{children:`preventDismissal`}),` when the drawer must close through an explicit action. Swiping, the
Escape key, and pressing the backdrop no longer close it, so compose a `,(0,C.jsx)(t.code,{children:`CloseButton`}),`.`]}),`
`,(0,C.jsx)(a,{of:v,inline:!0}),`
`,(0,C.jsx)(i,{code:`import { useState } from 'react';
import { Button, CloseButton, Content, Drawer, Heading } from '@godaddy/antares';

export function PreventDismissalExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="primary" onPress={() => setOpen(true)}>
        Open
      </Button>
      <Drawer placement="right" isOpen={open} onOpenChange={setOpen} preventDismissal>
        <Heading slot="title">Unsaved changes</Heading>
        <CloseButton />
        <Content>Only the close button closes this drawer.</Content>
      </Drawer>
    </>
  );
}`,language:`tsx`}),`
`,(0,C.jsx)(t.h3,{id:`scrollable-content`,children:`Scrollable content`}),`
`,(0,C.jsxs)(t.p,{children:[`When the content is taller than the drawer, the `,(0,C.jsx)(t.code,{children:`Content`}),` region scrolls while the title row
stays pinned.`]}),`
`,(0,C.jsx)(a,{of:m,inline:!0}),`
`,(0,C.jsx)(i,{code:`import { Button, CloseButton, Content, Drawer, DrawerTrigger, Heading, Text } from '@godaddy/antares';

export function ScrollableExample() {
  return (
    <DrawerTrigger>
      <Button variant="primary">Open drawer</Button>
      <Drawer placement="right" aria-label="Terms">
        <Heading slot="title">Terms</Heading>
        <CloseButton />
        <Content>
          {Array.from({ length: 12 }, (_, i) => (
            <Text as="p" key={i}>
              She expressed her gratitude again, but as it was too painful a subject to each, to be dwelt on farther.
            </Text>
          ))}
        </Content>
      </Drawer>
    </DrawerTrigger>
  );
}`,language:`tsx`}),`
`,(0,C.jsx)(t.h3,{id:`nested-popover`,children:`Nested Popover`}),`
`,(0,C.jsx)(t.p,{children:`Popovers rendered inside a drawer stay open without dismissing the drawer.`}),`
`,(0,C.jsx)(a,{of:l,inline:!0}),`
`,(0,C.jsx)(i,{code:`import { useState } from 'react';
import { Button, Content, Drawer, Popover, PopoverTrigger, Text } from '@godaddy/antares';

export function NestedPopoverExample() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="primary" onPress={() => setOpen(true)}>
        Open drawer
      </Button>
      <Drawer placement="right" isOpen={open} onOpenChange={setOpen} aria-label="Nested popover">
        <Content>
          <PopoverTrigger>
            <Button variant="primary">Open popover</Button>
            <Popover aria-label="Popover">
              <Content>
                <Text>Popover inside drawer</Text>
              </Content>
            </Popover>
          </PopoverTrigger>
        </Content>
      </Drawer>
    </>
  );
}`,language:`tsx`}),`
`,(0,C.jsx)(t.h2,{id:`bottom-sheet-1`,children:`Bottom sheet`}),`
`,(0,C.jsxs)(t.p,{children:[`A drawer with `,(0,C.jsx)(t.code,{children:`placement="bottom"`}),` behaves as a bottom sheet.`]}),`
`,(0,C.jsxs)(t.ul,{children:[`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.strong,{children:`Corners`}),`: the top corners are rounded. A top drawer rounds its bottom corners; left and right
drawers stay square against the full height of the viewport.`]}),`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.strong,{children:`Handle`}),`: on touch (coarse pointer) devices, a handle at the top shows that the sheet can be
swiped down. It is decorative, hidden from assistive technology, and never focused. It is left out
when `,(0,C.jsx)(t.code,{children:`preventDismissal`}),` is set, since swiping does not close the sheet then.`]}),`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.strong,{children:`Height`}),`: the sheet grows with its content until it is `,(0,C.jsx)(t.code,{children:`5rem`}),` below the top of the viewport and
any top safe area, so the page header stays visible and there is room to tap outside. Past that,
the `,(0,C.jsx)(t.code,{children:`Content`}),` region scrolls while the title stays pinned. The limit follows the viewport as it
resizes. Pass `,(0,C.jsx)(t.code,{children:`maxSize`}),` to set a different limit.`]}),`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.strong,{children:`Closing`}),`: the close button, `,(0,C.jsx)(t.code,{children:`Escape`}),`, a tap above the sheet, and a swipe down all close it,
and focus returns to the trigger. With `,(0,C.jsx)(t.code,{children:`preventDismissal`}),`, only the close button does. Compose a
`,(0,C.jsx)(t.code,{children:`CloseButton`}),`, so the sheet can be closed without a gesture, unless making a choice in the sheet
closes it, as in `,(0,C.jsx)(t.code,{children:`DatePicker`}),`.`]}),`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.strong,{children:`Width`}),`: the sheet spans the full width of the viewport. Bottom sheets are meant for small
touch screens; on wider screens, prefer a `,(0,C.jsx)(t.code,{children:`Modal`}),` or a side drawer.`]}),`
`]}),`
`,(0,C.jsx)(t.h2,{id:`safe-areas`,children:`Safe areas`}),`
`,(0,C.jsxs)(t.p,{children:[`A drawer pads the safe-area insets of every screen edge it touches, so notches, rounded screen
corners, and the home indicator don't cover its content. A drawer never grows past the safe area
on the edge facing the page, even with `,(0,C.jsx)(t.code,{children:`maxSize`}),` or `,(0,C.jsx)(t.code,{children:`minSize`}),`, and a top drawer's `,(0,C.jsx)(t.code,{children:`5rem`}),` gap sits
above it. Browsers report these insets only when the page opts in with
`,(0,C.jsx)(t.code,{children:`<meta name="viewport" content="..., viewport-fit=cover">`}),`.`]}),`
`,(0,C.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,C.jsx)(t.h3,{id:`keyboard`,children:`Keyboard`}),`
`,(0,C.jsxs)(t.table,{children:[(0,C.jsx)(t.thead,{children:(0,C.jsxs)(t.tr,{children:[(0,C.jsx)(t.th,{children:`Key`}),(0,C.jsx)(t.th,{children:`Action`})]})}),(0,C.jsxs)(t.tbody,{children:[(0,C.jsxs)(t.tr,{children:[(0,C.jsx)(t.td,{children:(0,C.jsx)(t.code,{children:`Escape`})}),(0,C.jsxs)(t.td,{children:[`Close the top drawer (unless `,(0,C.jsx)(t.code,{children:`preventDismissal`}),`)`]})]}),(0,C.jsxs)(t.tr,{children:[(0,C.jsx)(t.td,{children:(0,C.jsx)(t.code,{children:`Tab`})}),(0,C.jsx)(t.td,{children:`Move focus within the drawer (focus is trapped)`})]})]})]}),`
`,(0,C.jsx)(t.h3,{id:`aria`,children:`ARIA`}),`
`,(0,C.jsxs)(t.ul,{children:[`
`,(0,C.jsxs)(t.li,{children:[(0,C.jsx)(t.code,{children:`role="dialog"`}),` with `,(0,C.jsx)(t.code,{children:`aria-modal="true"`}),` on the drawer panel (via RAC Sheet)`]}),`
`,(0,C.jsxs)(t.li,{children:[`A `,(0,C.jsx)(t.code,{children:`Heading slot="title"`}),` labels the dialog via `,(0,C.jsx)(t.code,{children:`aria-labelledby`}),`; otherwise pass `,(0,C.jsx)(t.code,{children:`aria-label`})]}),`
`]}),`
`,(0,C.jsx)(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,(0,C.jsxs)(t.ul,{children:[`
`,(0,C.jsxs)(t.li,{children:[`Provide a `,(0,C.jsx)(t.code,{children:`Heading slot="title"`}),` or an `,(0,C.jsx)(t.code,{children:`aria-label`}),` so the dialog has an accessible name.`]}),`
`,(0,C.jsxs)(t.li,{children:[`A drawer closes by swipe, Escape, or backdrop press. Compose a `,(0,C.jsx)(t.code,{children:`CloseButton`}),` as well, so it can
be closed without a gesture, unless making a choice in it closes it. Use `,(0,C.jsx)(t.code,{children:`preventDismissal`}),` only
when closing needs that explicit action.`]}),`
`,(0,C.jsx)(t.li,{children:`Nest drawers to go deeper into a flow, not to show unrelated content side by side.`}),`
`]}),`
`,(0,C.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,C.jsx)(t.pre,{children:(0,C.jsx)(t.code,{className:`language-tsx`,children:`<Drawer placement="right">
  <Header>
    <Heading slot="title" />
    <CloseButton />
  </Header>
  <Content />
  {/* ... */}
</Drawer>
`})}),`
`,(0,C.jsx)(t.h3,{id:`drawer-1`,children:`Drawer`}),`
`,(0,C.jsx)(o,{of:u}),`
`,(0,C.jsx)(t.h3,{id:`drawertrigger`,children:`DrawerTrigger`}),`
`,(0,C.jsx)(o,{of:_})]})}function S(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,C.jsx)(t,{...e,children:(0,C.jsx)(x,{...e})}):x(e)}var C;function w(){return(w=e((()=>{C=t(),n(),c(),f()})))()}w();export{S as default};
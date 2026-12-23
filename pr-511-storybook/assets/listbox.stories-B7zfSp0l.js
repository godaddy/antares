import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{i,n as a}from"./src-CHhpjbQH.js";import{n as o,r as s,t as c}from"./src-d6ArmkFN.js";function l(){return(0,u.jsxs)(c,{"aria-label":`Coffee`,selectionMode:`single`,children:[(0,u.jsx)(o,{id:`espresso`,children:`Espresso`}),(0,u.jsx)(o,{id:`latte`,children:`Latte`}),(0,u.jsx)(o,{id:`cappuccino`,children:`Cappuccino`}),(0,u.jsx)(o,{id:`americano`,children:`Americano`}),(0,u.jsx)(o,{id:`mocha`,children:`Mocha`})]})}var u;function d(){return(d=e((()=>{s(),u=r()})))()}function f(){let[e,t]=(0,p.useState)(new Set([`latte`]));return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsxs)(c,{"aria-label":`Coffee`,selectionMode:`single`,selectedKeys:e,onSelectionChange:e=>t(e===`all`?new Set:new Set(e)),children:[(0,m.jsx)(o,{id:`espresso`,children:`Espresso`}),(0,m.jsx)(o,{id:`latte`,children:`Latte`}),(0,m.jsx)(o,{id:`cappuccino`,children:`Cappuccino`}),(0,m.jsx)(o,{id:`americano`,children:`Americano`}),(0,m.jsx)(o,{id:`mocha`,children:`Mocha`})]}),(0,m.jsxs)(a,{children:[(0,m.jsx)(`strong`,{children:`Value:`}),` `,e.size===0?`(none)`:Array.from(e).join(`, `)]})]})}var p,m;function h(){return(h=e((()=>{p=n(),s(),i(),m=r()})))()}function g(){let[e,t]=(0,_.useState)(new Set([`latte`,`mocha`]));return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)(c,{"aria-label":`Coffees you like`,selectionMode:`multiple`,selectedKeys:e,onSelectionChange:e=>t(e===`all`?`all`:new Set(e)),children:[(0,v.jsx)(o,{id:`espresso`,children:`Espresso`}),(0,v.jsx)(o,{id:`latte`,children:`Latte`}),(0,v.jsx)(o,{id:`cappuccino`,children:`Cappuccino`}),(0,v.jsx)(o,{id:`americano`,children:`Americano`}),(0,v.jsx)(o,{id:`mocha`,children:`Mocha`})]}),(0,v.jsxs)(a,{children:[(0,v.jsx)(`strong`,{children:`Selected:`}),` `,e===`all`?`(all)`:e.size===0?`(none)`:Array.from(e).join(`, `)]})]})}var _,v;function y(){return(y=e((()=>{_=n(),s(),i(),v=r()})))()}function b({"aria-label":e=`Coffee`,selectionMode:t=`single`}){return(0,x.jsxs)(c,{"aria-label":e,selectionMode:t,children:[(0,x.jsx)(o,{id:`espresso`,children:`Espresso`}),(0,x.jsx)(o,{id:`latte`,children:`Latte`}),(0,x.jsx)(o,{id:`cappuccino`,children:`Cappuccino`}),(0,x.jsx)(o,{id:`americano`,children:`Americano`}),(0,x.jsx)(o,{id:`mocha`,children:`Mocha`})]})}var x;function S(){return(S=e((()=>{s(),x=r()})))()}var C=t({Default:()=>O,ListBoxControlled:()=>k,ListBoxItemProps:()=>D,ListBoxMultiple:()=>A,ListBoxProps:()=>E,Playground:()=>j,__namedExportsOrder:()=>M,default:()=>T}),w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{d(),h(),y(),S(),w=r(),T={title:`components/ListBox`},E={tags:[`!dev`],argTypes:{onAction:{name:`onAction`,description:"Handler that is called when a user performs an action on an item. The exact user event depends\non the collection's `selectionBehavior` prop and the interaction modality.",type:{name:`other`,value:`(key: Key) => void`,required:!1},table:{type:{summary:`(key: Key) => void`},defaultValue:{summary:null},category:`Events`}},onSelectionChange:{name:`onSelectionChange`,description:`Handler that is called when the selection changes.`,type:{name:`other`,value:`(keys: Selection) => void`,required:!1},table:{type:{summary:`(keys: Selection) => void`},defaultValue:{summary:null},category:`Events`}},onFocus:{name:`onFocus`,description:`Handler that is called when the element receives focus.`,type:{name:`other`,value:`(e: FocusEvent<Target>) => void`,required:!1},table:{type:{summary:`(e: FocusEvent<Target>) => void`},defaultValue:{summary:null},category:`Events`}},onBlur:{name:`onBlur`,description:`Handler that is called when the element loses focus.`,type:{name:`other`,value:`(e: FocusEvent<Target>) => void`,required:!1},table:{type:{summary:`(e: FocusEvent<Target>) => void`},defaultValue:{summary:null},category:`Events`}},onFocusChange:{name:`onFocusChange`,description:`Handler that is called when the element's focus status changes.`,type:{name:`other`,value:`(isFocused: boolean) => void`,required:!1},table:{type:{summary:`(isFocused: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | (string & {})`,required:!1},table:{type:{summary:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},alignContent:{name:`alignContent`,description:`The distribution of space around children along the cross axis in flex or block axis in grid`,type:{name:`other`,value:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | 'baseline'
    | (string & {})`,required:!1},table:{type:{summary:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | 'baseline'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},justifyItems:{name:`justifyItems`,description:`Defines the default justify-self for all children in a grid container.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},alignItems:{name:`alignItems`,description:`Sets the align-self property for each child.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},gap:{name:`gap`,description:`The gap between children.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},columnGap:{name:`columnGap`,description:`The gap between columns.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},rowGap:{name:`rowGap`,description:`The gap between rows.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},padding:{name:`padding`,description:`Padding on all sides. Accepts single value or array.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePadding:{name:`inlinePadding`,description:`Padding on inline (horizontal) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingStart:{name:`inlinePaddingStart`,description:`Padding on inline start (left in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingEnd:{name:`inlinePaddingEnd`,description:`Padding on inline end (right in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPadding:{name:`blockPadding`,description:`Padding on block (vertical) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},blockPaddingStart:{name:`blockPaddingStart`,description:`Padding on block start (top).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPaddingEnd:{name:`blockPaddingEnd`,description:`Padding on block end (bottom).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},alignSelf:{name:`alignSelf`,description:`In Flex/Grid layout. Cross-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'stretch'
    | (string & {})`,required:!1},table:{type:{summary:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'stretch'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},justifySelf:{name:`justifySelf`,description:`In Flex/Grid layout. Main-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'center'
    | 'left'
    | 'right'
    | 'stretch'
    | (string & {})`,required:!1},table:{type:{summary:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'center'
    | 'left'
    | 'right'
    | 'stretch'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},direction:{name:`direction`,description:`The direction in which to layout children.`,type:{name:`other`,value:`'row' | 'column' | 'row-reverse' | 'column-reverse'`,required:!1},table:{type:{summary:`'row' | 'column' | 'row-reverse' | 'column-reverse'`},defaultValue:{summary:`'row'`},category:`Layout`}},wrap:{name:`wrap`,description:`Whether to wrap items onto multiple lines.`,type:{name:`other`,value:`'nowrap' | 'wrap' | 'wrap-reverse'`,required:!1},table:{type:{summary:`'nowrap' | 'wrap' | 'wrap-reverse'`},defaultValue:{summary:null},category:`Layout`}},"aria-label":{name:`aria-label`,description:`Defines a string value that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-labelledby":{name:`aria-labelledby`,description:`Identifies the element (or elements) that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-describedby":{name:`aria-describedby`,description:`Identifies the element (or elements) that describes the object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-details":{name:`aria-details`,description:`Identifies the element (or elements) that provide a detailed, extended description for the
object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<ListBoxRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<ListBoxRenderProps>`},defaultValue:{summary:`'react-aria-ListBox'`}}},selectionBehavior:{name:`selectionBehavior`,description:`How multiple selection should behave in the collection.`,type:{name:`other`,value:`'toggle' | 'replace'`,required:!1},table:{type:{summary:`'toggle' | 'replace'`},defaultValue:{summary:`'toggle'`}}},dragAndDropHooks:{name:`dragAndDropHooks`,description:"The drag and drop hooks returned by `useDragAndDrop` used to enable drag and drop behavior for\nthe ListBox.",type:{name:`other`,value:`DragAndDropHooks<NoInfer<T>>`,required:!1},table:{type:{summary:`DragAndDropHooks<NoInfer<T>>`},defaultValue:{summary:null}}},renderEmptyState:{name:`renderEmptyState`,description:`Provides content to display when there are no items in the list.`,type:{name:`other`,value:`(props: ListBoxRenderProps) => ReactNode`,required:!1},table:{type:{summary:`(props: ListBoxRenderProps) => ReactNode`},defaultValue:{summary:null}}},layout:{name:`layout`,description:`Whether the items are arranged in a stack or grid.`,type:{name:`other`,value:`'stack' | 'grid'`,required:!1},table:{type:{summary:`'stack' | 'grid'`},defaultValue:{summary:`'stack'`}}},orientation:{name:`orientation`,description:`The primary orientation of the items. Usually this is the
direction that the collection scrolls.`,type:{name:`other`,value:`'horizontal' | 'vertical'`,required:!1},table:{type:{summary:`'horizontal' | 'vertical'`},defaultValue:{summary:`'vertical'`}}},shouldSelectOnPressUp:{name:`shouldSelectOnPressUp`,description:`Whether selection should occur on press up instead of press down.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},shouldFocusOnHover:{name:`shouldFocusOnHover`,description:`Whether options should be focused when the user hovers over them.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},escapeKeyBehavior:{name:`escapeKeyBehavior`,description:`Whether pressing the escape key should clear selection in the listbox or not.

Most experiences should not modify this option as it eliminates a keyboard user's ability to
easily clear selection. Only use if the escape key is being handled externally or should not
trigger selection clearing contextually.`,type:{name:`other`,value:`'clearSelection' | 'none'`,required:!1},table:{type:{summary:`'clearSelection' | 'none'`},defaultValue:{summary:`'clearSelection'`}}},autoFocus:{name:`autoFocus`,description:`Whether to auto focus the listbox or an option.`,type:{name:`other`,value:`boolean | FocusStrategy`,required:!1},table:{type:{summary:`boolean | FocusStrategy`},defaultValue:{summary:null}}},shouldFocusWrap:{name:`shouldFocusWrap`,description:`Whether focus should wrap around when the end/start is reached.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},items:{name:`items`,description:`Item objects in the collection.`,type:{name:`other`,value:`Iterable<T>`,required:!1},table:{type:{summary:`Iterable<T>`},defaultValue:{summary:null}}},disabledKeys:{name:`disabledKeys`,description:`The item keys that are disabled. These items cannot be selected, focused, or otherwise
interacted with.`,type:{name:`other`,value:`Iterable<Key>`,required:!1},table:{type:{summary:`Iterable<Key>`},defaultValue:{summary:null}}},selectionMode:{name:`selectionMode`,description:`The type of selection that is allowed in the collection.`,type:{name:`other`,value:`'none' | 'single' | 'multiple'`,required:!1},table:{type:{summary:`'none' | 'single' | 'multiple'`},defaultValue:{summary:null}}},disallowEmptySelection:{name:`disallowEmptySelection`,description:`Whether the collection allows empty selection.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},selectedKeys:{name:`selectedKeys`,description:`The currently selected keys in the collection (controlled).`,type:{name:`other`,value:`'all' | Iterable<Key>`,required:!1},table:{type:{summary:`'all' | Iterable<Key>`},defaultValue:{summary:null}}},defaultSelectedKeys:{name:`defaultSelectedKeys`,description:`The initial selected keys in the collection (uncontrolled).`,type:{name:`other`,value:`'all' | Iterable<Key>`,required:!1},table:{type:{summary:`'all' | Iterable<Key>`},defaultValue:{summary:null}}},id:{name:`id`,description:`The element's unique identifier. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},children:{name:`children`,description:`The contents of the collection.`,type:{name:`other`,value:`ReactNode | ((item: T) => ReactNode)`,required:!1},table:{type:{summary:`ReactNode | ((item: T) => ReactNode)`},defaultValue:{summary:null}}},dependencies:{name:`dependencies`,description:`Values that should invalidate the item cache when using dynamic collections.`,type:{name:`other`,value:`ReadonlyArray<any>`,required:!1},table:{type:{summary:`ReadonlyArray<any>`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
element. A function may be provided to compute the style based on component state.`,type:{name:`other`,value:`StyleOrFunction<T>`,required:!1},table:{type:{summary:`StyleOrFunction<T>`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}},dir:{name:`dir`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},lang:{name:`lang`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},hidden:{name:`hidden`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},inert:{name:`inert`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},suppressHydrationWarning:{name:`suppressHydrationWarning`,description:`A React-only flag that suppresses the warning React normally logs when an element's
server-rendered content doesn't match the client render during hydration. See [React
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},as:{name:`as`,description:`Polymorphic element type.`,type:{name:`other`,value:`ElementType`,required:!1},table:{type:{summary:`ElementType`},defaultValue:{summary:`'div'`}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}}}},D={tags:[`!dev`],argTypes:{onPress:{name:`onPress`,description:`Handler that is called when the press is released over the target.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onPressStart:{name:`onPressStart`,description:`Handler that is called when a press interaction starts.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onPressEnd:{name:`onPressEnd`,description:`Handler that is called when a press interaction ends, either
over the target or when the pointer leaves the target.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onPressChange:{name:`onPressChange`,description:`Handler that is called when the press state changes.`,type:{name:`other`,value:`(isPressed: boolean) => void`,required:!1},table:{type:{summary:`(isPressed: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onPressUp:{name:`onPressUp`,description:`Handler that is called when a press is released over the target, regardless of
whether it started on the target or not.`,type:{name:`other`,value:`(e: PressEvent) => void`,required:!1},table:{type:{summary:`(e: PressEvent) => void`},defaultValue:{summary:null},category:`Events`}},onHoverStart:{name:`onHoverStart`,description:`Handler that is called when a hover interaction starts.`,type:{name:`other`,value:`(e: HoverEvent) => void`,required:!1},table:{type:{summary:`(e: HoverEvent) => void`},defaultValue:{summary:null},category:`Events`}},onHoverEnd:{name:`onHoverEnd`,description:`Handler that is called when a hover interaction ends.`,type:{name:`other`,value:`(e: HoverEvent) => void`,required:!1},table:{type:{summary:`(e: HoverEvent) => void`},defaultValue:{summary:null},category:`Events`}},onHoverChange:{name:`onHoverChange`,description:`Handler that is called when the hover state changes.`,type:{name:`other`,value:`(isHovering: boolean) => void`,required:!1},table:{type:{summary:`(isHovering: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onAction:{name:`onAction`,description:"Handler that is called when a user performs an action on the item. The exact user event depends\non the collection's `selectionBehavior` prop and the interaction modality.",type:{name:`other`,value:`() => void`,required:!1},table:{type:{summary:`() => void`},defaultValue:{summary:null},category:`Events`}},onClick:{name:`onClick`,description:"**Not recommended – use `onPress` instead.** `onClick` is an alias for `onPress`\nprovided for compatibility with other libraries. `onPress` provides\nadditional event details for non-mouse interactions.",type:{name:`other`,value:`(e: MouseEvent<FocusableElement>) => void`,required:!1},table:{type:{summary:`(e: MouseEvent<FocusableElement>) => void`},defaultValue:{summary:null},category:`Events`}},onKeyDown:{name:`onKeyDown`,description:`Handler that is called when a key is pressed.`,type:{name:`other`,value:`(e: KeyboardEvent) => void`,required:!1},table:{type:{summary:`(e: KeyboardEvent) => void`},defaultValue:{summary:null},category:`Events`}},onKeyUp:{name:`onKeyUp`,description:`Handler that is called when a key is released.`,type:{name:`other`,value:`(e: KeyboardEvent) => void`,required:!1},table:{type:{summary:`(e: KeyboardEvent) => void`},defaultValue:{summary:null},category:`Events`}},onFocus:{name:`onFocus`,description:`Handler that is called when the element receives focus.`,type:{name:`other`,value:`(e: FocusEvent<Target>) => void`,required:!1},table:{type:{summary:`(e: FocusEvent<Target>) => void`},defaultValue:{summary:null},category:`Events`}},onBlur:{name:`onBlur`,description:`Handler that is called when the element loses focus.`,type:{name:`other`,value:`(e: FocusEvent<Target>) => void`,required:!1},table:{type:{summary:`(e: FocusEvent<Target>) => void`},defaultValue:{summary:null},category:`Events`}},onFocusChange:{name:`onFocusChange`,description:`Handler that is called when the element's focus status changes.`,type:{name:`other`,value:`(isFocused: boolean) => void`,required:!1},table:{type:{summary:`(isFocused: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | (string & {})`,required:!1},table:{type:{summary:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},alignContent:{name:`alignContent`,description:`The distribution of space around children along the cross axis in flex or block axis in grid`,type:{name:`other`,value:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | 'baseline'
    | (string & {})`,required:!1},table:{type:{summary:`| 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
    | 'baseline'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},justifyItems:{name:`justifyItems`,description:`Defines the default justify-self for all children in a grid container.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},alignItems:{name:`alignItems`,description:`Sets the align-self property for each child.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},gap:{name:`gap`,description:`The gap between children.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},columnGap:{name:`columnGap`,description:`The gap between columns.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},rowGap:{name:`rowGap`,description:`The gap between rows.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},padding:{name:`padding`,description:`Padding on all sides. Accepts single value or array.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePadding:{name:`inlinePadding`,description:`Padding on inline (horizontal) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingStart:{name:`inlinePaddingStart`,description:`Padding on inline start (left in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingEnd:{name:`inlinePaddingEnd`,description:`Padding on inline end (right in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPadding:{name:`blockPadding`,description:`Padding on block (vertical) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},blockPaddingStart:{name:`blockPaddingStart`,description:`Padding on block start (top).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPaddingEnd:{name:`blockPaddingEnd`,description:`Padding on block end (bottom).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},alignSelf:{name:`alignSelf`,description:`In Flex/Grid layout. Cross-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'stretch'
    | (string & {})`,required:!1},table:{type:{summary:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'center'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'stretch'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},justifySelf:{name:`justifySelf`,description:`In Flex/Grid layout. Main-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'center'
    | 'left'
    | 'right'
    | 'stretch'
    | (string & {})`,required:!1},table:{type:{summary:`| 'auto'
    | 'normal'
    | 'start'
    | 'end'
    | 'flex-start'
    | 'flex-end'
    | 'self-start'
    | 'self-end'
    | 'center'
    | 'left'
    | 'right'
    | 'stretch'
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},direction:{name:`direction`,description:`The direction in which to layout children.`,type:{name:`other`,value:`'row' | 'column' | 'row-reverse' | 'column-reverse'`,required:!1},table:{type:{summary:`'row' | 'column' | 'row-reverse' | 'column-reverse'`},defaultValue:{summary:`'row'`},category:`Layout`}},wrap:{name:`wrap`,description:`Whether to wrap items onto multiple lines.`,type:{name:`other`,value:`'nowrap' | 'wrap' | 'wrap-reverse'`,required:!1},table:{type:{summary:`'nowrap' | 'wrap' | 'wrap-reverse'`},defaultValue:{summary:null},category:`Layout`}},"aria-label":{name:`aria-label`,description:`An accessibility label for this item.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<ListBoxItemRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<ListBoxItemRenderProps>`},defaultValue:{summary:`'react-aria-ListBoxItem'`}}},id:{name:`id`,description:`The unique id of the item.`,type:{name:`other`,value:`Key`,required:!1},table:{type:{summary:`Key`},defaultValue:{summary:null}}},value:{name:`value`,description:`The object value that this item represents. When using dynamic collections, this is set
automatically.`,type:{name:`other`,value:`T`,required:!1},table:{type:{summary:`T`},defaultValue:{summary:null}}},textValue:{name:`textValue`,description:`A string representation of the item's contents, used for features like typeahead.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},isDisabled:{name:`isDisabled`,description:`Whether the item is disabled.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},children:{name:`children`,description:`The children of the component. A function may be provided to alter the children based on
component state.`,type:{name:`other`,value:`ChildrenOrFunction<T>`,required:!1},table:{type:{summary:`ChildrenOrFunction<T>`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
element. A function may be provided to compute the style based on component state.`,type:{name:`other`,value:`StyleOrFunction<T>`,required:!1},table:{type:{summary:`StyleOrFunction<T>`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Note: You can check if \`'href' in props\` in order to tell whether to render an \`<a>\` element.

Requirements:

- You must render the expected element type (e.g. if \`<a>\` is expected, you cannot render a
  \`<button>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`(props: DetailedHTMLProps<LinkWithRequiredHref, HTMLAnchorElement> | React.JSX.IntrinsicElements[Fallback], renderProps: T) => ReactElement`,required:!1},table:{type:{summary:`(props: DetailedHTMLProps<LinkWithRequiredHref, HTMLAnchorElement> | React.JSX.IntrinsicElements[Fallback], renderProps: T) => ReactElement`},defaultValue:{summary:null}}},href:{name:`href`,description:`A URL to link to. See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#href).`,type:{name:`other`,value:`Href`,required:!1},table:{type:{summary:`Href`},defaultValue:{summary:null}}},hrefLang:{name:`hrefLang`,description:`Hints at the human language of the linked URL.
See[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#hreflang).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},target:{name:`target`,description:`The target window for the link. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#target).`,type:{name:`other`,value:`HTMLAttributeAnchorTarget`,required:!1},table:{type:{summary:`HTMLAttributeAnchorTarget`},defaultValue:{summary:null}}},rel:{name:`rel`,description:`The relationship between the linked resource and the current page. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},download:{name:`download`,description:`Causes the browser to download the linked URL. A string may be provided to suggest a file name.
See [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download).`,type:{name:`other`,value:`boolean | string`,required:!1},table:{type:{summary:`boolean | string`},defaultValue:{summary:null}}},ping:{name:`ping`,description:`A space-separated list of URLs to ping when the link is followed. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#ping).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},referrerPolicy:{name:`referrerPolicy`,description:`How much of the referrer to send when following the link. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#referrerpolicy).`,type:{name:`other`,value:`HTMLAttributeReferrerPolicy`,required:!1},table:{type:{summary:`HTMLAttributeReferrerPolicy`},defaultValue:{summary:null}}},routerOptions:{name:`routerOptions`,description:`Options for the configured client side router.`,type:{name:`other`,value:`RouterOptions`,required:!1},table:{type:{summary:`RouterOptions`},defaultValue:{summary:null}}},dir:{name:`dir`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},lang:{name:`lang`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},hidden:{name:`hidden`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},inert:{name:`inert`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},suppressHydrationWarning:{name:`suppressHydrationWarning`,description:`A React-only flag that suppresses the warning React normally logs when an element's
server-rendered content doesn't match the client render during hydration. See [React
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},as:{name:`as`,description:`Polymorphic element type.`,type:{name:`other`,value:`ElementType`,required:!1},table:{type:{summary:`ElementType`},defaultValue:{summary:`'div'`}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},O={render:l,parameters:{docs:{source:{code:`import { ListBox, ListBoxItem } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <ListBox aria-label="Coffee" selectionMode="single">
      <ListBoxItem id="espresso">Espresso</ListBoxItem>
      <ListBoxItem id="latte">Latte</ListBoxItem>
      <ListBoxItem id="cappuccino">Cappuccino</ListBoxItem>
      <ListBoxItem id="americano">Americano</ListBoxItem>
      <ListBoxItem id="mocha">Mocha</ListBoxItem>
    </ListBox>
  );
}`,language:`tsx`}}}},k={render:f,parameters:{docs:{source:{code:`import { useState } from 'react';
import { ListBox, ListBoxItem, Text, type ListBoxKey } from '@godaddy/antares';

export function ListBoxControlledExample() {
  const [selectedKeys, setSelectedKeys] = useState<Set<ListBoxKey>>(new Set(['latte']));

  return (
    <>
      <ListBox
        aria-label="Coffee"
        selectionMode="single"
        selectedKeys={selectedKeys}
        onSelectionChange={(keys) => setSelectedKeys(keys === 'all' ? new Set() : new Set(keys))}
      >
        <ListBoxItem id="espresso">Espresso</ListBoxItem>
        <ListBoxItem id="latte">Latte</ListBoxItem>
        <ListBoxItem id="cappuccino">Cappuccino</ListBoxItem>
        <ListBoxItem id="americano">Americano</ListBoxItem>
        <ListBoxItem id="mocha">Mocha</ListBoxItem>
      </ListBox>
      <Text>
        <strong>Value:</strong> {selectedKeys.size === 0 ? '(none)' : Array.from(selectedKeys).join(', ')}
      </Text>
    </>
  );
}`,language:`tsx`}}}},A={render:g,parameters:{docs:{source:{code:`import { useState } from 'react';
import { ListBox, ListBoxItem, Text, type ListBoxKey } from '@godaddy/antares';

export function ListBoxMultipleExample() {
  const [selectedKeys, setSelectedKeys] = useState<'all' | Set<ListBoxKey>>(new Set(['latte', 'mocha']));

  return (
    <>
      <ListBox
        aria-label="Coffees you like"
        selectionMode="multiple"
        selectedKeys={selectedKeys}
        onSelectionChange={(keys) => setSelectedKeys(keys === 'all' ? 'all' : new Set(keys))}
      >
        <ListBoxItem id="espresso">Espresso</ListBoxItem>
        <ListBoxItem id="latte">Latte</ListBoxItem>
        <ListBoxItem id="cappuccino">Cappuccino</ListBoxItem>
        <ListBoxItem id="americano">Americano</ListBoxItem>
        <ListBoxItem id="mocha">Mocha</ListBoxItem>
      </ListBox>
      <Text>
        <strong>Selected:</strong>{' '}
        {selectedKeys === 'all' ? '(all)' : selectedKeys.size === 0 ? '(none)' : Array.from(selectedKeys).join(', ')}
      </Text>
    </>
  );
}`,language:`tsx`}}}},j={args:{"aria-label":`Coffee`,selectionMode:`single`},argTypes:{"aria-label":{control:`text`},selectionMode:{control:`select`,options:[`none`,`single`,`multiple`]}},render:e=>(0,w.jsx)(b,{...e})},M=[`ListBoxProps`,`ListBoxItemProps`,`Default`,`ListBoxControlled`,`ListBoxMultiple`,`Playground`]})))()}export{E as a,A as i,k as n,N as o,D as r,C as s,O as t};
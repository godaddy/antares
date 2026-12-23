import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{C as r,g as i,h as a,n as o,r as s,t as c,x as l}from"./src-BKY6PbXN.js";function u(){return(0,d.jsx)(c,{"aria-label":`Event date`,defaultFocusedValue:a(`2024-03-01`)})}var d;function f(){return(f=e((()=>{s(),i(),d=n()})))()}function p(){return(0,m.jsx)(c,{"aria-label":`Event date`,defaultValue:a(`2024-03-15`)})}var m;function h(){return(h=e((()=>{s(),i(),m=n()})))()}function g(){return(0,_.jsx)(o,{"aria-label":`Trip dates`,defaultValue:{start:a(`2024-03-10`),end:a(`2024-03-15`)}})}var _;function v(){return(v=e((()=>{s(),i(),_=n()})))()}function y(){return(0,b.jsx)(c,{"aria-label":`Booking date`,defaultValue:a(`2024-03-15`),minValue:a(`2024-03-05`),maxValue:a(`2024-03-25`)})}var b;function x(){return(x=e((()=>{s(),i(),b=n()})))()}function S(){return(0,C.jsx)(c,{"aria-label":`Weekday only`,defaultValue:a(`2024-03-15`),isDateUnavailable:e=>l(e,`en-US`)})}var C;function w(){return(w=e((()=>{s(),r(),i(),C=n()})))()}function T(){return(0,E.jsx)(c,{"aria-label":`Event date`,defaultValue:a(`2024-03-15`),isDisabled:!0})}var E;function D(){return(D=e((()=>{s(),i(),E=n()})))()}function O(e){let{pageCount:t=1,...n}=e;return(0,k.jsx)(c,{"aria-label":`Calendar`,...n,pageCount:t})}var k;function A(){return(A=e((()=>{s(),k=n()})))()}var j=t({CalendarDisabled:()=>V,CalendarMinMax:()=>z,CalendarUnavailable:()=>B,CalendarWithValue:()=>L,Default:()=>I,Playground:()=>H,Props:()=>P,RangeCalendar:()=>R,RangeCalendarProps:()=>F,__namedExportsOrder:()=>U,default:()=>N}),M,N,P,F,I,L,R,z,B,V,H,U;function W(){return(W=e((()=>{f(),h(),v(),x(),w(),D(),M=n(),A(),N={title:`components/Calendar`},P={tags:[`!dev`],argTypes:{onChange:{name:`onChange`,description:`Handler that is called when the value changes.`,type:{name:`other`,value:`(value: C) => void`,required:!1},table:{type:{summary:`(value: C) => void`},defaultValue:{summary:null},category:`Events`}},onFocusChange:{name:`onFocusChange`,description:`Handler that is called when the focused date changes.`,type:{name:`other`,value:`(date: CalendarDate) => void`,required:!1},table:{type:{summary:`(date: CalendarDate) => void`},defaultValue:{summary:null},category:`Events`}},onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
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
object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},pageCount:{name:`pageCount`,description:`Number of month grids to display.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:`1`}}},as:{name:`as`,description:`Polymorphic element type.`,type:{name:`other`,value:`ElementType`,required:!1},table:{type:{summary:`ElementType`},defaultValue:{summary:`'div'`}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<CalendarRenderProps<M>>`,required:!1},table:{type:{summary:`ClassNameOrFunction<CalendarRenderProps<M>>`},defaultValue:{summary:`'react-aria-Calendar'`}}},visibleDuration:{name:`visibleDuration`,description:`The amount of days that will be displayed at once. This affects how pagination works.`,type:{name:`other`,value:`DateDuration`,required:!1},table:{type:{summary:`DateDuration`},defaultValue:{summary:`{ months: 1 }`}}},createCalendar:{name:`createCalendar`,description:"A function to create a new\n[Calendar](https://react-spectrum.adobe.com/internationalized/date/Calendar.html) object for a\ngiven calendar identifier. If not provided, the `createCalendar` function from\n`@internationalized/date` will be used.",type:{name:`other`,value:`(identifier: CalendarIdentifier) => ICalendar`,required:!1},table:{type:{summary:`(identifier: CalendarIdentifier) => ICalendar`},defaultValue:{summary:null}}},selectionMode:{name:`selectionMode`,description:`Whether single or multiple selection is enabled.`,type:{name:`other`,value:`M`,required:!1},table:{type:{summary:`M`},defaultValue:{summary:`'single'`}}},isDateUnavailable:{name:`isDateUnavailable`,description:`Callback that is called for each date of the calendar. If it returns true, then the date is
unavailable.`,type:{name:`other`,value:`(date: DateValue) => boolean`,required:!1},table:{type:{summary:`(date: DateValue) => boolean`},defaultValue:{summary:null}}},minValue:{name:`minValue`,description:`The minimum allowed date that a user may select.`,type:{name:`other`,value:`DateValue | null`,required:!1},table:{type:{summary:`DateValue | null`},defaultValue:{summary:null}}},maxValue:{name:`maxValue`,description:`The maximum allowed date that a user may select.`,type:{name:`other`,value:`DateValue | null`,required:!1},table:{type:{summary:`DateValue | null`},defaultValue:{summary:null}}},isDisabled:{name:`isDisabled`,description:`Whether the calendar is disabled.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},isReadOnly:{name:`isReadOnly`,description:`Whether the calendar value is immutable.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},autoFocus:{name:`autoFocus`,description:`Whether to automatically focus the calendar when it mounts.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},focusedValue:{name:`focusedValue`,description:`Controls the currently focused date within the calendar.`,type:{name:`other`,value:`DateValue | null`,required:!1},table:{type:{summary:`DateValue | null`},defaultValue:{summary:null}}},defaultFocusedValue:{name:`defaultFocusedValue`,description:`The date that is focused when the calendar first mounts (uncontrolled).`,type:{name:`other`,value:`DateValue | null`,required:!1},table:{type:{summary:`DateValue | null`},defaultValue:{summary:null}}},isInvalid:{name:`isInvalid`,description:`Whether the current selection is invalid according to application logic.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},pageBehavior:{name:`pageBehavior`,description:`Controls the behavior of paging. Pagination either works by advancing the visible page by
visibleDuration (default) or one unit of visibleDuration.`,type:{name:`other`,value:`'single' | 'visible'`,required:!1},table:{type:{summary:`'single' | 'visible'`},defaultValue:{summary:`visible`}}},firstDayOfWeek:{name:`firstDayOfWeek`,description:`The day that starts the week.`,type:{name:`other`,value:`'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'`,required:!1},table:{type:{summary:`'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'`},defaultValue:{summary:null}}},selectionAlignment:{name:`selectionAlignment`,description:`Determines the alignment of the visible months on initial render based on the current selection
or current date if there is no selection.`,type:{name:`other`,value:`'start' | 'center' | 'end'`,required:!1},table:{type:{summary:`'start' | 'center' | 'end'`},defaultValue:{summary:`'center'`}}},weeksInMonth:{name:`weeksInMonth`,description:`The number of weeks in a month. This overrides the default set by the locale.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},value:{name:`value`,description:`The current value (controlled).`,type:{name:`other`,value:`T`,required:!1},table:{type:{summary:`T`},defaultValue:{summary:null}}},defaultValue:{name:`defaultValue`,description:`The default value (uncontrolled).`,type:{name:`other`,value:`T`,required:!1},table:{type:{summary:`T`},defaultValue:{summary:null}}},id:{name:`id`,description:`The element's unique identifier. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},children:{name:`children`,description:`The children of the component. A function may be provided to alter the children based on
component state.`,type:{name:`other`,value:`ChildrenOrFunction<T>`,required:!1},table:{type:{summary:`ChildrenOrFunction<T>`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
element. A function may be provided to compute the style based on component state.`,type:{name:`other`,value:`StyleOrFunction<T>`,required:!1},table:{type:{summary:`StyleOrFunction<T>`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},dir:{name:`dir`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},lang:{name:`lang`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},hidden:{name:`hidden`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},inert:{name:`inert`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},suppressHydrationWarning:{name:`suppressHydrationWarning`,description:`A React-only flag that suppresses the warning React normally logs when an element's
server-rendered content doesn't match the client render during hydration. See [React
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}}}},F={tags:[`!dev`],argTypes:{onChange:{name:`onChange`,description:`Handler that is called when the value changes.`,type:{name:`other`,value:`(value: C) => void`,required:!1},table:{type:{summary:`(value: C) => void`},defaultValue:{summary:null},category:`Events`}},onFocusChange:{name:`onFocusChange`,description:`Handler that is called when the focused date changes.`,type:{name:`other`,value:`(date: CalendarDate) => void`,required:!1},table:{type:{summary:`(date: CalendarDate) => void`},defaultValue:{summary:null},category:`Events`}},onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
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
object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},pageCount:{name:`pageCount`,description:`Number of month grids to display.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:`2`}}},as:{name:`as`,description:`Polymorphic element type.`,type:{name:`other`,value:`ElementType`,required:!1},table:{type:{summary:`ElementType`},defaultValue:{summary:`'div'`}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<RangeCalendarRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<RangeCalendarRenderProps>`},defaultValue:{summary:`'react-aria-RangeCalendar'`}}},visibleDuration:{name:`visibleDuration`,description:`The amount of days that will be displayed at once. This affects how pagination works.`,type:{name:`other`,value:`DateDuration`,required:!1},table:{type:{summary:`DateDuration`},defaultValue:{summary:`{ months: 1 }`}}},createCalendar:{name:`createCalendar`,description:"A function to create a new\n[Calendar](https://react-spectrum.adobe.com/internationalized/date/Calendar.html) object for a\ngiven calendar identifier. If not provided, the `createCalendar` function from\n`@internationalized/date` will be used.",type:{name:`other`,value:`(identifier: CalendarIdentifier) => ICalendar`,required:!1},table:{type:{summary:`(identifier: CalendarIdentifier) => ICalendar`},defaultValue:{summary:null}}},commitBehavior:{name:`commitBehavior`,description:"Controls the behavior when a pointer is released outside the calendar or a blur occurs mid\nselection:\n\n- `clear`: clear the currently selected range of dates.\n- `reset`: reset the selection to the previously selected range of dates.\n- `select`: select the currently hovered range of dates.",type:{name:`other`,value:`'clear' | 'reset' | 'select'`,required:!1},table:{type:{summary:`'clear' | 'reset' | 'select'`},defaultValue:{summary:`'select'`}}},allowsNonContiguousRanges:{name:`allowsNonContiguousRanges`,description:"When combined with `isDateUnavailable`, determines whether non-contiguous ranges,\ni.e. ranges containing unavailable dates, may be selected.",type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},isDateUnavailable:{name:`isDateUnavailable`,description:`Callback that is called for each date of the calendar. If it returns true, then the date is
unavailable. The second argument provides the current selection anchor date, if any. This can
be used to adjust the available dates based on the user's first selected date.`,type:{name:`other`,value:`(date: DateValue, anchorDate: CalendarDate | null) => boolean`,required:!1},table:{type:{summary:`(date: DateValue, anchorDate: CalendarDate | null) => boolean`},defaultValue:{summary:null}}},minValue:{name:`minValue`,description:`The minimum allowed date that a user may select.`,type:{name:`other`,value:`DateValue | null`,required:!1},table:{type:{summary:`DateValue | null`},defaultValue:{summary:null}}},maxValue:{name:`maxValue`,description:`The maximum allowed date that a user may select.`,type:{name:`other`,value:`DateValue | null`,required:!1},table:{type:{summary:`DateValue | null`},defaultValue:{summary:null}}},isDisabled:{name:`isDisabled`,description:`Whether the calendar is disabled.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},isReadOnly:{name:`isReadOnly`,description:`Whether the calendar value is immutable.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},autoFocus:{name:`autoFocus`,description:`Whether to automatically focus the calendar when it mounts.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},focusedValue:{name:`focusedValue`,description:`Controls the currently focused date within the calendar.`,type:{name:`other`,value:`DateValue | null`,required:!1},table:{type:{summary:`DateValue | null`},defaultValue:{summary:null}}},defaultFocusedValue:{name:`defaultFocusedValue`,description:`The date that is focused when the calendar first mounts (uncontrolled).`,type:{name:`other`,value:`DateValue | null`,required:!1},table:{type:{summary:`DateValue | null`},defaultValue:{summary:null}}},isInvalid:{name:`isInvalid`,description:`Whether the current selection is invalid according to application logic.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},pageBehavior:{name:`pageBehavior`,description:`Controls the behavior of paging. Pagination either works by advancing the visible page by
visibleDuration (default) or one unit of visibleDuration.`,type:{name:`other`,value:`'single' | 'visible'`,required:!1},table:{type:{summary:`'single' | 'visible'`},defaultValue:{summary:`visible`}}},firstDayOfWeek:{name:`firstDayOfWeek`,description:`The day that starts the week.`,type:{name:`other`,value:`'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'`,required:!1},table:{type:{summary:`'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'`},defaultValue:{summary:null}}},selectionAlignment:{name:`selectionAlignment`,description:`Determines the alignment of the visible months on initial render based on the current selection
or current date if there is no selection.`,type:{name:`other`,value:`'start' | 'center' | 'end'`,required:!1},table:{type:{summary:`'start' | 'center' | 'end'`},defaultValue:{summary:`'center'`}}},weeksInMonth:{name:`weeksInMonth`,description:`The number of weeks in a month. This overrides the default set by the locale.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},value:{name:`value`,description:`The current value (controlled).`,type:{name:`other`,value:`T`,required:!1},table:{type:{summary:`T`},defaultValue:{summary:null}}},defaultValue:{name:`defaultValue`,description:`The default value (uncontrolled).`,type:{name:`other`,value:`T`,required:!1},table:{type:{summary:`T`},defaultValue:{summary:null}}},id:{name:`id`,description:`The element's unique identifier. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},children:{name:`children`,description:`The children of the component. A function may be provided to alter the children based on
component state.`,type:{name:`other`,value:`ChildrenOrFunction<T>`,required:!1},table:{type:{summary:`ChildrenOrFunction<T>`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
element. A function may be provided to compute the style based on component state.`,type:{name:`other`,value:`StyleOrFunction<T>`,required:!1},table:{type:{summary:`StyleOrFunction<T>`},defaultValue:{summary:null}}},render:{name:`render`,description:`Overrides the default DOM element with a custom render function.
This allows rendering existing components with built-in styles and behaviors
such as router links, animation libraries, and pre-styled components.

Requirements:

- You must render the expected element type (e.g. if \`<button>\` is expected, you cannot render an
  \`<a>\`).
- Only a single root DOM element can be rendered (no fragments).
- You must pass through props and ref to the underlying DOM element, merging with your own prop
  as appropriate.`,type:{name:`other`,value:`DOMRenderFunction<E, T>`,required:!1},table:{type:{summary:`DOMRenderFunction<E, T>`},defaultValue:{summary:null}}},dir:{name:`dir`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},lang:{name:`lang`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},hidden:{name:`hidden`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},inert:{name:`inert`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},suppressHydrationWarning:{name:`suppressHydrationWarning`,description:`A React-only flag that suppresses the warning React normally logs when an element's
server-rendered content doesn't match the client render during hydration. See [React
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}}}},I={render:u,parameters:{docs:{source:{code:`import { Calendar } from '@godaddy/antares';
import { parseDate } from '@godaddy/antares/date';

export function DefaultExample() {
  return <Calendar aria-label="Event date" defaultFocusedValue={parseDate('2024-03-01')} />;
}`,language:`tsx`}}}},L={render:p,parameters:{docs:{source:{code:`import { Calendar } from '@godaddy/antares';
import { parseDate } from '@godaddy/antares/date';

export function CalendarWithValueExample() {
  return <Calendar aria-label="Event date" defaultValue={parseDate('2024-03-15')} />;
}`,language:`tsx`}}}},R={render:g,parameters:{docs:{source:{code:`import { RangeCalendar } from '@godaddy/antares';
import { parseDate } from '@godaddy/antares/date';

export function RangeCalendarExample() {
  return (
    <RangeCalendar
      aria-label="Trip dates"
      defaultValue={{ start: parseDate('2024-03-10'), end: parseDate('2024-03-15') }}
    />
  );
}`,language:`tsx`}}}},z={render:y,parameters:{docs:{source:{code:`import { Calendar } from '@godaddy/antares';
import { parseDate } from '@godaddy/antares/date';

export function CalendarMinMaxExample() {
  return (
    <Calendar
      aria-label="Booking date"
      defaultValue={parseDate('2024-03-15')}
      minValue={parseDate('2024-03-05')}
      maxValue={parseDate('2024-03-25')}
    />
  );
}`,language:`tsx`}}}},B={render:S,parameters:{docs:{source:{code:`import { Calendar } from '@godaddy/antares';
import { isWeekend, parseDate } from '@godaddy/antares/date';

export function CalendarUnavailableExample() {
  return (
    <Calendar
      aria-label="Weekday only"
      defaultValue={parseDate('2024-03-15')}
      isDateUnavailable={(date) => isWeekend(date, 'en-US')}
    />
  );
}`,language:`tsx`}}}},V={render:T,parameters:{docs:{source:{code:`import { Calendar } from '@godaddy/antares';
import { parseDate } from '@internationalized/date';

export function CalendarDisabledExample() {
  return <Calendar aria-label="Event date" defaultValue={parseDate('2024-03-15')} isDisabled />;
}`,language:`tsx`}}}},H={args:{isDisabled:!1,isReadOnly:!1,pageCount:1},argTypes:{isDisabled:{control:`boolean`,description:`Disables the calendar.`},isReadOnly:{control:`boolean`,description:`Makes the calendar read-only.`},pageCount:{control:`radio`,options:[1,2,3],description:`Number of month grids to display (maps to visibleDuration).`}},render:e=>(0,M.jsx)(O,{...e})},U=[`Props`,`RangeCalendarProps`,`Default`,`CalendarWithValue`,`RangeCalendar`,`CalendarMinMax`,`CalendarUnavailable`,`CalendarDisabled`,`Playground`]})))()}export{I as a,F as c,L as i,j as l,z as n,P as o,B as r,R as s,V as t,W as u};
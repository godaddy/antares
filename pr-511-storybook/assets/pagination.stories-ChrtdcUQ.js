import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{a as i,n as a,r as o,t as ee}from"./src-C4aAixDp.js";import{i as s,n as c}from"./src-CHhpjbQH.js";import{a as l,t as u}from"./button-BtS-q_Jg.js";import{r as d,t as f}from"./src-oD4D_lE7.js";import{n as p,r as m,t as h}from"./src-DVzmqUIn.js";function te(){return(0,g.jsxs)(h,{pageCount:5,defaultValue:1,"aria-label":`Page navigation`,children:[(0,g.jsx)(u,{slot:`previous`,"aria-label":`Previous`}),(0,g.jsx)(f,{"aria-label":`Current page`}),(0,g.jsx)(c,{size:`sm`,"aria-hidden":!0,children:`/`}),(0,g.jsx)(c,{size:`sm`,children:`5`}),(0,g.jsx)(u,{slot:`next`,"aria-label":`Next`})]})}var g;function _(){return(_=e((()=>{l(),d(),m(),s(),g=r()})))()}function v(){let[e,t]=(0,y.useState)(2);return(0,b.jsxs)(h,{value:e,pageCount:3,onChange:t,"aria-label":`Page navigation`,children:[(0,b.jsx)(u,{slot:`previous`,"aria-label":`Previous`}),(0,b.jsx)(f,{"aria-label":`Current page`}),(0,b.jsx)(c,{size:`sm`,"aria-hidden":!0,children:`/`}),(0,b.jsx)(c,{size:`sm`,children:`3`}),(0,b.jsx)(u,{slot:`next`,"aria-label":`Next`})]})}var y,b;function x(){return(x=e((()=>{y=n(),l(),d(),m(),s(),b=r()})))()}function S(){let[e,t]=(0,C.useState)(1),[n,r]=(0,C.useState)(10),i=Math.ceil(50/n);function s(e){e!=null&&(r(Number(e)),t(1))}return(0,w.jsxs)(h,{value:e,pageCount:i,onChange:t,"aria-label":`Page navigation`,children:[(0,w.jsx)(u,{slot:`previous`,"aria-label":`Previous`}),(0,w.jsx)(f,{"aria-label":`Current page`}),(0,w.jsx)(c,{size:`sm`,"aria-hidden":!0,children:`/`}),(0,w.jsx)(c,{size:`sm`,children:i}),(0,w.jsx)(u,{slot:`next`,"aria-label":`Next`}),(0,w.jsxs)(ee,{"aria-label":`Results per page`,value:String(n),onChange:s,children:[(0,w.jsx)(u,{slot:`trigger`}),(0,w.jsxs)(o,{children:[(0,w.jsx)(a,{id:`10`,children:`10`}),(0,w.jsx)(a,{id:`25`,children:`25`}),(0,w.jsx)(a,{id:`50`,children:`50`})]})]})]})}var C,w;function T(){return(T=e((()=>{C=n(),l(),d(),m(),i(),s(),w=r()})))()}function ne(){let[e,t]=(0,E.useState)(1);return(0,D.jsxs)(h,{value:e,onChange:t,"aria-label":`Page navigation`,children:[(0,D.jsx)(u,{slot:`previous`,"aria-label":`Previous`}),(0,D.jsx)(f,{"aria-label":`Current page`}),(0,D.jsx)(u,{slot:`next`,"aria-label":`Next`,isDisabled:!1})]})}var E,D;function O(){return(O=e((()=>{E=n(),l(),d(),m(),D=r()})))()}function k(){return(0,A.jsxs)(h,{pageCount:8,defaultValue:1,"aria-label":`Page navigation`,children:[(0,A.jsx)(u,{slot:`previous`,"aria-label":`Previous`}),(0,A.jsx)(u,{slot:`next`,"aria-label":`Next`})]})}var A;function j(){return(j=e((()=>{l(),m(),A=r()})))()}function M(){let[e,t]=(0,N.useState)(1);return(0,P.jsxs)(h,{value:e,pageCount:5,onChange:t,"aria-label":`Page navigation`,children:[(0,P.jsx)(u,{slot:`previous`,"aria-label":`Previous`}),(0,P.jsx)(p,{}),(0,P.jsx)(u,{slot:`next`,"aria-label":`Next`})]})}var N,P;function F(){return(F=e((()=>{N=n(),l(),m(),P=r()})))()}function I({composition:e=`known`,pageCount:t=5,size:n=`md`,isDisabled:r=!1}){let[i,a]=(0,L.useState)(1);return(0,R.jsxs)(h,{value:i,pageCount:e===`unknown`?void 0:t,onChange:a,size:n,isDisabled:r,"aria-label":`Page navigation`,children:[(0,R.jsx)(u,{slot:`previous`,"aria-label":`Previous`}),e===`dots`?(0,R.jsx)(p,{}):null,e!==`minimal`&&e!==`dots`?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(f,{"aria-label":`Current page`}),e===`known`?(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(c,{size:`sm`,"aria-hidden":!0,children:`/`}),(0,R.jsx)(c,{size:`sm`,children:t})]}):null]}):null,(0,R.jsx)(u,{slot:`next`,"aria-label":`Next`})]})}var L,R;function z(){return(z=e((()=>{L=n(),l(),d(),m(),s(),R=r()})))()}var B=t({Controlled:()=>K,Default:()=>G,Minimal:()=>Y,PageCountKnown:()=>q,PageCountUnknown:()=>J,PaginationDots:()=>X,PaginationDotsProps:()=>W,Playground:()=>Z,Props:()=>U,__namedExportsOrder:()=>Q,default:()=>H}),V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{_(),x(),T(),O(),j(),F(),z(),V=r(),H={title:`components/Pagination`},U={tags:[`!dev`],argTypes:{onChange:{name:`onChange`,description:`Called with the next 1-based page when navigation changes the current page.`,type:{name:`other`,value:`(value: number) => void`,required:!1},table:{type:{summary:`(value: number) => void`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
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
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},direction:{name:`direction`,description:`The direction in which to layout children.`,type:{name:`other`,value:`'row' | 'column' | 'row-reverse' | 'column-reverse'`,required:!1},table:{type:{summary:`'row' | 'column' | 'row-reverse' | 'column-reverse'`},defaultValue:{summary:`'row'`},category:`Layout`}},wrap:{name:`wrap`,description:`Whether to wrap items onto multiple lines.`,type:{name:`other`,value:`'nowrap' | 'wrap' | 'wrap-reverse'`,required:!1},table:{type:{summary:`'nowrap' | 'wrap' | 'wrap-reverse'`},defaultValue:{summary:null},category:`Layout`}},pageCount:{name:`pageCount`,description:`The total number of pages. Omit it when the data source does not expose a known page count.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},value:{name:`value`,description:`The current page, using a 1-based value.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},defaultValue:{name:`defaultValue`,description:`The initial page for uncontrolled usage, using a 1-based value.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:`1`}}},isDisabled:{name:`isDisabled`,description:`Provides a default disabled state for controls and page input provided through Pagination contexts.
Explicit child props may override this value.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},size:{name:`size`,description:`The visual size of the composed controls.`,type:{name:`other`,value:`'sm' | 'md'`,required:!1},table:{type:{summary:`'sm' | 'md'`},defaultValue:{summary:`'md'`}}},children:{name:`children`,description:`The composed Pagination interior. Pass exactly the controls and content to render.`,type:{name:`other`,value:`ReactNode`,required:!0},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},W={tags:[`!dev`],argTypes:{display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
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
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},direction:{name:`direction`,description:`The direction in which to layout children.`,type:{name:`other`,value:`'row' | 'column' | 'row-reverse' | 'column-reverse'`,required:!1},table:{type:{summary:`'row' | 'column' | 'row-reverse' | 'column-reverse'`},defaultValue:{summary:`'row'`},category:`Layout`}},wrap:{name:`wrap`,description:`Whether to wrap items onto multiple lines.`,type:{name:`other`,value:`'nowrap' | 'wrap' | 'wrap-reverse'`,required:!1},table:{type:{summary:`'nowrap' | 'wrap' | 'wrap-reverse'`},defaultValue:{summary:null},category:`Layout`}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},G={render:te,parameters:{docs:{source:{code:`import { Button, Input, Pagination, Text } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <Pagination pageCount={5} defaultValue={1} aria-label="Page navigation">
      <Button slot="previous" aria-label="Previous" />
      <Input aria-label="Current page" />
      <Text size="sm" aria-hidden>
        /
      </Text>
      <Text size="sm">5</Text>
      <Button slot="next" aria-label="Next" />
    </Pagination>
  );
}`,language:`tsx`}}}},K={render:v,parameters:{docs:{source:{code:`import { useState } from 'react';
import { Button, Input, Pagination, Text } from '@godaddy/antares';

export function ControlledExample() {
  const [page, setPage] = useState(2);

  return (
    <Pagination value={page} pageCount={3} onChange={setPage} aria-label="Page navigation">
      <Button slot="previous" aria-label="Previous" />
      <Input aria-label="Current page" />
      <Text size="sm" aria-hidden>
        /
      </Text>
      <Text size="sm">3</Text>
      <Button slot="next" aria-label="Next" />
    </Pagination>
  );
}`,language:`tsx`}}}},q={render:S,parameters:{docs:{source:{code:`import { useState } from 'react';
import { Button, Input, Pagination, Select, SelectItem, SelectOptions, Text } from '@godaddy/antares';

export function PageCountKnownExample() {
  const total = 50;
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const pageCount = Math.ceil(total / limit);

  function handlePageSizeChange(value: string | number | null) {
    if (value == null) return;

    setLimit(Number(value));
    setPage(1);
  }

  return (
    <Pagination value={page} pageCount={pageCount} onChange={setPage} aria-label="Page navigation">
      <Button slot="previous" aria-label="Previous" />
      <Input aria-label="Current page" />
      <Text size="sm" aria-hidden>
        /
      </Text>
      <Text size="sm">{pageCount}</Text>
      <Button slot="next" aria-label="Next" />
      <Select aria-label="Results per page" value={String(limit)} onChange={handlePageSizeChange}>
        <Button slot="trigger" />
        <SelectOptions>
          <SelectItem id="10">10</SelectItem>
          <SelectItem id="25">25</SelectItem>
          <SelectItem id="50">50</SelectItem>
        </SelectOptions>
      </Select>
    </Pagination>
  );
}`,language:`tsx`}}}},J={render:ne,parameters:{docs:{source:{code:`import { useState } from 'react';
import { Button, Input, Pagination } from '@godaddy/antares';

export function PageCountUnknownExample() {
  const [page, setPage] = useState(1);
  const hasNextPage = true;

  return (
    <Pagination value={page} onChange={setPage} aria-label="Page navigation">
      <Button slot="previous" aria-label="Previous" />
      <Input aria-label="Current page" />
      <Button slot="next" aria-label="Next" isDisabled={!hasNextPage} />
    </Pagination>
  );
}`,language:`tsx`}}}},Y={render:k,parameters:{docs:{source:{code:`import { Button, Pagination } from '@godaddy/antares';

export function MinimalExample() {
  return (
    <Pagination pageCount={8} defaultValue={1} aria-label="Page navigation">
      <Button slot="previous" aria-label="Previous" />
      <Button slot="next" aria-label="Next" />
    </Pagination>
  );
}`,language:`tsx`}}}},X={render:M,parameters:{docs:{source:{code:`import { useState } from 'react';
import { Button, Pagination, PaginationDots } from '@godaddy/antares';

export function PaginationDotsExample() {
  const [page, setPage] = useState(1);
  const pageCount = 5;

  return (
    <Pagination value={page} pageCount={pageCount} onChange={setPage} aria-label="Page navigation">
      <Button slot="previous" aria-label="Previous" />
      <PaginationDots />
      <Button slot="next" aria-label="Next" />
    </Pagination>
  );
}`,language:`tsx`}}}},Z={args:{composition:`known`,pageCount:5,size:`md`,isDisabled:!1},argTypes:{composition:{control:`select`,options:[`known`,`unknown`,`minimal`,`dots`],description:`Pagination anatomy rendered by the playground.`},pageCount:{control:`number`,description:`Number of pages for known-count and dots compositions.`},size:{control:`radio`,options:[`sm`,`md`],description:`Visual scale of the Pagination composition.`},isDisabled:{control:`boolean`,description:`Provides a default disabled state for the composed Pagination controls.`}},render:e=>(0,V.jsx)(I,{...e})},Q=[`Props`,`PaginationDotsProps`,`Default`,`Controlled`,`PageCountKnown`,`PageCountUnknown`,`Minimal`,`PaginationDots`,`Playground`]})))()}export{J as a,U as c,q as i,$ as l,G as n,X as o,Y as r,W as s,K as t,B as u};
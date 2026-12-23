import{a as e,n as t,r as n}from"./rolldown-runtime-sJBDdmOt.js";import{t as r}from"./react-DlPsW1c0.js";import{t as i}from"./jsx-runtime-MKhVqBIO.js";import{r as a,t as o}from"./I18nProvider-Ph8JK_Xg.js";import{n as s,r as c}from"./Button-FIUQSdsM.js";import{n as l,r as u}from"./dist-Cj04XUDl.js";import{r as d,t as f}from"./src-Dh5nGlFT.js";import{r as p,t as m}from"./src-BUnoxAQS.js";import{i as h,n as ee}from"./src-CHhpjbQH.js";import{r as te,t as ne}from"./src-Cnz4Yzi4.js";import{n as re,t as g}from"./src-DH8eFCFB.js";import{n as ie,t as ae}from"./src-H7LAuLmI.js";var oe,se,ce,_,v,y,b,x;function le(){return(le=t((()=>{oe=`_nav_3cacc_1`,se=`_scrollArea_3cacc_15`,ce=`_list_3cacc_19`,_=`_step_3cacc_25`,v=`_control_3cacc_30`,y=`_icon_3cacc_99`,b=`_title_3cacc_105`,x={nav:oe,scrollArea:se,list:ce,step:_,control:v,icon:y,title:b}})))()}function ue(e,t){return t==null?`future`:e<t?`past`:e===t?`current`:`future`}function S(e){let{orientation:t=`horizontal`,currentStep:n,hideStepNumbers:r=!1,"aria-label":i=`Progress`,overflowLabels:a=de,children:s,className:c,...u}=e,{direction:d}=o(),f=w.Children.toArray(s).filter(w.isValidElement),p=(0,T.jsx)(g,{as:`ol`,role:`list`,direction:t===`vertical`?`column`:`row`,className:x.list,children:f.map((e,t)=>w.cloneElement(e,{key:e.key??t,timeline:ue(t,n),stepNumber:r?void 0:t+1}))});return(0,T.jsx)(g,{as:`nav`,...u,direction:`column`,"aria-label":i,dir:d,"data-orientation":t,className:l(x.nav,c),children:t===`vertical`?p:(0,T.jsx)(ae,{labels:a,buttonProps:fe,className:x.scrollArea,children:p})})}function C(e){let{status:t=`none`,isDisabled:n,onPress:r,children:i,className:a,timeline:o,stepNumber:c,...u}=e,d=!!r,m=o===`current`?`step`:void 0,h=(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(f,{icon:E[t],"aria-hidden":!0,className:x.icon}),(0,T.jsxs)(ee,{className:l(x.title,p(`inherit`)),children:[c==null?null:`${c}. `,i]})]});return(0,T.jsx)(g,{as:`li`,...u,direction:`column`,"data-timeline":o,"data-status":t,className:l(x.step,a),children:d?(0,T.jsx)(g,{as:s,alignItems:`center`,gap:`sm`,isDisabled:n,onPress:r,"aria-current":m,className:x.control,children:h}):(0,T.jsx)(g,{alignItems:`center`,gap:`sm`,"aria-current":m,className:x.control,children:h})})}var w,T,de,fe,E;function D(){return(D=t((()=>{w=e(r(),1),u(),c(),a(),re(),d(),h(),ie(),le(),m(),T=i(),de={previous:`Scroll previous`,next:`Scroll next`},fe={variant:`minimal`},E={none:`circle`,partial:`circle-half`,complete:`ok`,error:`alert`}})))()}function pe(){return(0,O.jsxs)(S,{"aria-label":`Checkout`,currentStep:1,children:[(0,O.jsx)(C,{status:`complete`,children:`Cart`}),(0,O.jsx)(C,{status:`partial`,children:`Shipping`}),(0,O.jsx)(C,{status:`error`,children:`Payment`}),(0,O.jsx)(C,{children:`Review`})]})}var O;function k(){return(k=t((()=>{D(),O=i()})))()}function me(){return(0,A.jsxs)(S,{"aria-label":`Checkout`,children:[(0,A.jsx)(C,{children:`Cart`}),(0,A.jsx)(C,{children:`Shipping`}),(0,A.jsx)(C,{children:`Payment`}),(0,A.jsx)(C,{children:`Review`})]})}var A;function j(){return(j=t((()=>{D(),A=i()})))()}function he(){return(0,M.jsxs)(S,{"aria-label":`Onboarding`,orientation:`vertical`,currentStep:1,children:[(0,M.jsx)(C,{status:`complete`,children:`Create account`}),(0,M.jsx)(C,{status:`partial`,children:`Verify email`}),(0,M.jsx)(C,{children:`Add payment method`}),(0,M.jsx)(C,{children:`Invite your team`})]})}var M;function N(){return(N=t((()=>{D(),M=i()})))()}function ge(){let[e,t]=(0,P.useState)(1);return(0,F.jsx)(S,{"aria-label":`Checkout`,currentStep:e,children:I.map((n,r)=>(0,F.jsx)(C,{status:r<e?`complete`:r===e?`partial`:`none`,onPress:()=>t(r),children:n},n))})}var P,F,I;function L(){return(L=t((()=>{D(),P=r(),F=i(),I=[`Cart`,`Shipping`,`Payment`,`Review`]})))()}function _e(){return(0,R.jsxs)(S,{"aria-label":`Checkout`,currentStep:1,children:[(0,R.jsx)(C,{status:`complete`,onPress:()=>void 0,children:`Cart`}),(0,R.jsx)(C,{status:`partial`,onPress:()=>void 0,children:`Shipping`}),(0,R.jsx)(C,{onPress:()=>void 0,isDisabled:!0,children:`Payment`}),(0,R.jsx)(C,{onPress:()=>void 0,isDisabled:!0,children:`Review`})]})}var R;function z(){return(z=t((()=>{D(),R=i()})))()}function ve(){return(0,B.jsxs)(S,{"aria-label":`Checkout`,currentStep:1,hideStepNumbers:!0,children:[(0,B.jsx)(C,{status:`complete`,children:`Cart`}),(0,B.jsx)(C,{status:`partial`,children:`Shipping`}),(0,B.jsx)(C,{children:`Payment`})]})}var B;function V(){return(V=t((()=>{D(),B=i()})))()}function ye({maxWidth:e=`360px`,overflowLabels:t}){return(0,H.jsx)(ne,{style:{maxWidth:e},children:(0,H.jsxs)(S,{"aria-label":`Onboarding`,currentStep:2,overflowLabels:t,children:[(0,H.jsx)(C,{status:`complete`,children:`Choose a domain`}),(0,H.jsx)(C,{status:`complete`,children:`Pick a plan`}),(0,H.jsx)(C,{status:`partial`,children:`Build your site`}),(0,H.jsx)(C,{children:`Connect email`}),(0,H.jsx)(C,{children:`Go live`})]})})}var H;function U(){return(U=t((()=>{te(),D(),H=i()})))()}function be({orientation:e=`horizontal`,currentStep:t=1,hideStepNumbers:n=!1,interactive:r=!0}){return(0,W.jsx)(S,{"aria-label":`Checkout`,orientation:e,currentStep:t,hideStepNumbers:n,children:xe.map(e=>(0,W.jsx)(C,{status:e.status,onPress:r?()=>void 0:void 0,children:e.label},e.label))})}var W,xe;function Se(){return(Se=t((()=>{D(),W=i(),xe=[{label:`Cart`,status:`complete`},{label:`Shipping`,status:`partial`},{label:`Payment`,status:`error`},{label:`Review`,status:`none`}]})))()}var Ce=n({Default:()=>q,Disabled:()=>Z,HideStepNumbers:()=>Q,Interactive:()=>X,NotStarted:()=>J,Overflow:()=>$,Playground:()=>Ee,ProgressStepProps:()=>K,Props:()=>G,Vertical:()=>Y,__namedExportsOrder:()=>De,default:()=>Te}),we,Te,G,K,q,J,Y,X,Z,Q,$,Ee,De;function Oe(){return(Oe=t((()=>{k(),j(),N(),L(),z(),V(),U(),we=i(),Se(),Te={title:`components/ProgressSteps`},G={tags:[`!dev`],argTypes:{display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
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
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},wrap:{name:`wrap`,description:`Whether to wrap items onto multiple lines.`,type:{name:`other`,value:`'nowrap' | 'wrap' | 'wrap-reverse'`,required:!1},table:{type:{summary:`'nowrap' | 'wrap' | 'wrap-reverse'`},defaultValue:{summary:null},category:`Layout`}},"aria-label":{name:`aria-label`,description:`Accessible label for the navigation landmark.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:`'Progress'`},category:`Aria`}},orientation:{name:`orientation`,description:`Layout direction of the steps.`,type:{name:`other`,value:`'horizontal' | 'vertical'`,required:!1},table:{type:{summary:`'horizontal' | 'vertical'`},defaultValue:{summary:`'horizontal'`}}},currentStep:{name:`currentStep`,description:`0-based index of the current step. Omit for a not-yet-started flow.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},hideStepNumbers:{name:`hideStepNumbers`,description:'Hide the auto-generated `"N. "` step-number prefix on every step.',type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`false`}}},overflowLabels:{name:`overflowLabels`,description:`Accessible labels for the previous and next scroll controls. Defaults to English labels.`,type:{name:`other`,value:`{ previous: string; next: string }`,required:!1},table:{type:{summary:`{ previous: string; next: string }`},defaultValue:{summary:null}}},children:{name:`children`,description:"`ProgressStep` children — must be direct children.",type:{name:`other`,value:`ReactNode`,required:!0},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},className:{name:`className`,description:"Additional class names applied to the root `<nav>`.",type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},K={tags:[`!dev`],argTypes:{onPress:{name:`onPress`,description:`Press handler. Its presence makes the step interactive; omit it for a display-only step.`,type:{name:`other`,value:`RACButtonProps['onPress']`,required:!1},table:{type:{summary:`RACButtonProps['onPress']`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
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
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},wrap:{name:`wrap`,description:`Whether to wrap items onto multiple lines.`,type:{name:`other`,value:`'nowrap' | 'wrap' | 'wrap-reverse'`,required:!1},table:{type:{summary:`'nowrap' | 'wrap' | 'wrap-reverse'`},defaultValue:{summary:null},category:`Layout`}},status:{name:`status`,description:`Step completion status. Controls the status icon.`,type:{name:`other`,value:`'none' | 'partial' | 'complete' | 'error'`,required:!1},table:{type:{summary:`'none' | 'partial' | 'complete' | 'error'`},defaultValue:{summary:`'none'`}}},isDisabled:{name:`isDisabled`,description:`Whether the step is disabled (interactive steps only).`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},children:{name:`children`,description:`Step label content (e.g. "Domain"). The step number is prepended automatically.`,type:{name:`other`,value:`ReactNode`,required:!0},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},className:{name:`className`,description:`Additional class names applied to the step element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},q={render:pe,parameters:{docs:{source:{code:`import { ProgressSteps, ProgressStep } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <ProgressSteps aria-label="Checkout" currentStep={1}>
      <ProgressStep status="complete">Cart</ProgressStep>
      <ProgressStep status="partial">Shipping</ProgressStep>
      <ProgressStep status="error">Payment</ProgressStep>
      <ProgressStep>Review</ProgressStep>
    </ProgressSteps>
  );
}`,language:`tsx`}}}},J={render:me,parameters:{docs:{source:{code:`import { ProgressSteps, ProgressStep } from '@godaddy/antares';

export function NotStartedExample() {
  return (
    <ProgressSteps aria-label="Checkout">
      <ProgressStep>Cart</ProgressStep>
      <ProgressStep>Shipping</ProgressStep>
      <ProgressStep>Payment</ProgressStep>
      <ProgressStep>Review</ProgressStep>
    </ProgressSteps>
  );
}`,language:`tsx`}}}},Y={render:he,parameters:{docs:{source:{code:`import { ProgressSteps, ProgressStep } from '@godaddy/antares';

export function VerticalExample() {
  return (
    <ProgressSteps aria-label="Onboarding" orientation="vertical" currentStep={1}>
      <ProgressStep status="complete">Create account</ProgressStep>
      <ProgressStep status="partial">Verify email</ProgressStep>
      <ProgressStep>Add payment method</ProgressStep>
      <ProgressStep>Invite your team</ProgressStep>
    </ProgressSteps>
  );
}`,language:`tsx`}}}},X={render:ge,parameters:{docs:{source:{code:`import { ProgressSteps, ProgressStep } from '@godaddy/antares';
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
}`,language:`tsx`}}}},Z={render:_e,parameters:{docs:{source:{code:`import { ProgressSteps, ProgressStep } from '@godaddy/antares';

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
}`,language:`tsx`}}}},Q={render:ve,parameters:{docs:{source:{code:`import { ProgressSteps, ProgressStep } from '@godaddy/antares';

export function HideStepNumbersExample() {
  return (
    <ProgressSteps aria-label="Checkout" currentStep={1} hideStepNumbers>
      <ProgressStep status="complete">Cart</ProgressStep>
      <ProgressStep status="partial">Shipping</ProgressStep>
      <ProgressStep>Payment</ProgressStep>
    </ProgressSteps>
  );
}`,language:`tsx`}}}},$={render:ye,parameters:{docs:{source:{code:`import { Box, ProgressSteps, ProgressStep } from '@godaddy/antares';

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
}`,language:`tsx`}}}},Ee={args:{orientation:`horizontal`,currentStep:1,hideStepNumbers:!1,interactive:!0},argTypes:{orientation:{control:`radio`,options:[`horizontal`,`vertical`],description:`Layout direction of the steps`},currentStep:{control:`number`,description:`0-based index of the current step; omit for a not-yet-started flow`},hideStepNumbers:{control:`boolean`,description:`Hide the auto-generated "N. " step-number prefix`},interactive:{control:`boolean`,description:`Give each step an onPress handler (focusable, navigable)`}},render:e=>(0,we.jsx)(be,{...e})},De=[`Props`,`ProgressStepProps`,`Default`,`NotStarted`,`Vertical`,`Interactive`,`Disabled`,`HideStepNumbers`,`Overflow`,`Playground`]})))()}export{J as a,G as c,Ce as d,X as i,Y as l,Z as n,$ as o,Q as r,K as s,q as t,Oe as u};
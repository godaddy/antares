import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{r as i,t as a}from"./ProgressBar-BV2aEIS_.js";import{a as o,u as s}from"./utils-Bz7dCGOe.js";import{r as c,t as ee}from"./render-props-C2rV4dBC.js";import{i as l,n as u}from"./src-CHhpjbQH.js";import{r as d,t as f}from"./src-PaCBtQ_q.js";import{r as p,t as m}from"./src-Cnz4Yzi4.js";import{n as h,t as g}from"./src-DH8eFCFB.js";import{n as te,t as ne}from"./src-DHWWpymK.js";import{n as re,r as ie,t as ae}from"./src-D1p1GjT3.js";var _,v,y,b,oe,x,se,ce,S;function C(){return(C=e((()=>{_=`_root_8i6ru_1`,v=`_indicator_8i6ru_58`,y=`_svg_8i6ru_65`,b=`_track_8i6ru_75`,oe=`_fill_8i6ru_80`,x=`_value_8i6ru_86`,se=`_label_8i6ru_108`,ce=`_description_8i6ru_119`,S={root:_,indicator:v,svg:y,track:b,fill:oe,value:x,label:se,description:ce,"circular-progress-spin":`_circular-progress-spin_8i6ru_1`}})))()}var w,T,E,le,D,O,k;function A(){return(A=e((()=>{w=n(),i(),s(),te(),re(),c(),C(),T=r(),E=100,le=12.5,D=87.5/2,O=2*Math.PI*D,k=(0,w.forwardRef)(function(e,t){let{size:n=`md`,status:r=`default`,className:i,style:s,children:c,"aria-describedby":l,...u}=e,{descriptionId:d,descriptionRef:f,describedBy:p}=ie(l);return(0,T.jsx)(ne,{columns:`minmax(0, 1fr) auto minmax(0, 1fr)`,areas:[`. track .`,`label label label`,`description description description`],justifyItems:`center`,...u,as:a,ref:t,className:ee(i,S.root),"data-size":n,"data-status":r,"aria-describedby":p,style:o(s,function(e){return{...e,"--circular-progress-stroke-width":le}}),children:function(e){let t=O*(e.isIndeterminate?.75:1-(e.percentage??0)/100);return(0,T.jsx)(ae,{state:e,descriptionId:d,descriptionRef:f,classNames:{label:S.label,value:S.value,description:S.description},isValueDecorative:!0,track:{className:S.indicator,"aria-hidden":!0,"data-indeterminate":e.isIndeterminate||void 0,children:(0,T.jsxs)(`svg`,{className:S.svg,"data-indeterminate":e.isIndeterminate||void 0,viewBox:`0 0 ${E} ${E}`,"aria-hidden":`true`,children:[(0,T.jsx)(`circle`,{className:S.track,cx:`50`,cy:`50`,r:D,fill:`none`,strokeLinecap:`round`}),(0,T.jsx)(`circle`,{className:S.fill,cx:`50`,cy:`50`,r:D,fill:`none`,strokeLinecap:`round`,transform:`rotate(-90 50 50)`,strokeDasharray:O,strokeDashoffset:t})]})},children:typeof c==`function`?c(e):c})}})})})))()}function ue(e){return(0,j.jsxs)(k,{value:60,...e,children:[(0,j.jsx)(m,{slot:`track`}),(0,j.jsx)(m,{slot:`value`}),(0,j.jsx)(f,{children:`Uploading…`}),(0,j.jsx)(u,{slot:`description`,children:`3 of 5 files uploaded`})]})}var j;function M(){return(M=e((()=>{p(),A(),d(),l(),j=r()})))()}function de(){return(0,N.jsxs)(g,{gap:`lg`,alignItems:`flex-end`,children:[(0,N.jsxs)(k,{size:`sm`,value:40,children:[(0,N.jsx)(m,{slot:`track`}),(0,N.jsx)(m,{slot:`value`}),(0,N.jsx)(f,{children:`Small`})]}),(0,N.jsxs)(k,{size:`md`,value:60,children:[(0,N.jsx)(m,{slot:`track`}),(0,N.jsx)(m,{slot:`value`}),(0,N.jsx)(f,{children:`Medium`})]}),(0,N.jsxs)(k,{size:`lg`,value:75,children:[(0,N.jsx)(m,{slot:`track`}),(0,N.jsx)(m,{slot:`value`}),(0,N.jsx)(f,{children:`Large`})]}),(0,N.jsxs)(k,{size:`xl`,value:90,children:[(0,N.jsx)(m,{slot:`track`}),(0,N.jsx)(m,{slot:`value`}),(0,N.jsx)(f,{children:`Extra Large`})]})]})}var N;function P(){return(P=e((()=>{p(),A(),h(),d(),N=r()})))()}function fe(){return(0,F.jsxs)(g,{gap:`lg`,alignItems:`flex-end`,children:[(0,F.jsxs)(k,{status:`default`,value:60,children:[(0,F.jsx)(m,{slot:`track`}),(0,F.jsx)(m,{slot:`value`}),(0,F.jsx)(f,{children:`Default`})]}),(0,F.jsxs)(k,{status:`success`,value:100,children:[(0,F.jsx)(m,{slot:`track`}),(0,F.jsx)(m,{slot:`value`}),(0,F.jsx)(f,{children:`Success`}),(0,F.jsx)(u,{slot:`description`,children:`Complete`})]}),(0,F.jsxs)(k,{status:`warning`,value:70,children:[(0,F.jsx)(m,{slot:`track`}),(0,F.jsx)(m,{slot:`value`}),(0,F.jsx)(f,{children:`Warning`}),(0,F.jsx)(u,{slot:`description`,children:`Storage almost full`})]}),(0,F.jsxs)(k,{status:`critical`,value:30,children:[(0,F.jsx)(m,{slot:`track`}),(0,F.jsx)(m,{slot:`value`}),(0,F.jsx)(f,{children:`Critical`}),(0,F.jsx)(u,{slot:`description`,children:`Action required`})]})]})}var F;function I(){return(I=e((()=>{p(),A(),h(),d(),l(),F=r()})))()}function pe(e){return(0,L.jsxs)(k,{isIndeterminate:!0,...e,children:[(0,L.jsx)(m,{slot:`track`}),(0,L.jsx)(m,{slot:`value`}),(0,L.jsx)(f,{children:`Preparing upload…`}),(0,L.jsx)(u,{slot:`description`,children:`Calculating the total size`})]})}var L;function R(){return(R=e((()=>{p(),A(),d(),l(),L=r()})))()}function me(){return(0,z.jsxs)(g,{gap:`lg`,wrap:`wrap`,alignItems:`start`,children:[(0,z.jsxs)(k,{value:60,size:`sm`,children:[(0,z.jsx)(m,{slot:`track`}),(0,z.jsx)(m,{slot:`value`}),(0,z.jsx)(f,{children:`Box value`}),(0,z.jsx)(u,{slot:`description`,children:`Processing files`})]}),(0,z.jsxs)(k,{value:60,size:`sm`,children:[(0,z.jsx)(m,{slot:`track`}),(0,z.jsx)(u,{slot:`value`}),(0,z.jsx)(f,{children:`Text value`})]}),(0,z.jsx)(k,{value:60,size:`sm`,children:({percentage:e})=>(0,z.jsxs)(z.Fragment,{children:[(0,z.jsx)(m,{slot:`track`}),(0,z.jsxs)(m,{slot:`value`,children:[e,`/100`]}),(0,z.jsx)(f,{children:`Custom value`})]})}),(0,z.jsxs)(k,{value:60,size:`sm`,children:[(0,z.jsx)(m,{slot:`track`}),(0,z.jsx)(f,{children:`Without value`})]}),(0,z.jsx)(k,{"aria-label":`Track only`,value:60,size:`sm`,children:(0,z.jsx)(m,{slot:`track`})}),(0,z.jsx)(k,{"aria-label":`Preparing upload`,isIndeterminate:!0,size:`sm`,children:(0,z.jsx)(m,{slot:`track`})})]})}var z;function B(){return(B=e((()=>{p(),A(),h(),d(),l(),z=r()})))()}function he(){return(0,V.jsxs)(g,{gap:`lg`,wrap:`wrap`,alignItems:`start`,children:[(0,V.jsxs)(k,{value:60,minValue:20,maxValue:100,children:[(0,V.jsx)(m,{slot:`track`}),(0,V.jsx)(m,{slot:`value`}),(0,V.jsx)(f,{children:`Custom range`})]}),(0,V.jsxs)(k,{value:60,formatOptions:{style:`currency`,currency:`USD`,maximumFractionDigits:0},children:[(0,V.jsx)(m,{slot:`track`}),(0,V.jsx)(m,{slot:`value`}),(0,V.jsx)(f,{children:`Budget used`})]}),(0,V.jsxs)(k,{value:3,maxValue:5,valueLabel:`3 of 5`,children:[(0,V.jsx)(m,{slot:`track`}),(0,V.jsx)(m,{slot:`value`}),(0,V.jsx)(f,{children:`Files uploaded`})]})]})}var V;function H(){return(H=e((()=>{p(),A(),h(),d(),V=r()})))()}function ge({size:e=`md`,status:t=`default`,value:n=60,isIndeterminate:r=!1,label:i=`Progress`,description:a=`Notice/helper text`,showValue:o=!0}){return(0,U.jsxs)(k,{"aria-label":i?void 0:`Progress`,size:e,status:t,value:n,isIndeterminate:r,children:[(0,U.jsx)(m,{slot:`track`}),o?(0,U.jsx)(m,{slot:`value`}):null,i?(0,U.jsx)(f,{children:i}):null,a?(0,U.jsx)(u,{slot:`description`,children:a}):null]})}var U;function W(){return(W=e((()=>{p(),A(),d(),l(),U=r()})))()}var _e=t({Default:()=>J,Indeterminate:()=>Z,Playground:()=>ve,Props:()=>q,Sizes:()=>Y,Slots:()=>Q,Statuses:()=>X,ValueDisplay:()=>$,__namedExportsOrder:()=>ye,default:()=>K}),G,K,q,J,Y,X,Z,Q,$,ve,ye;function be(){return(be=e((()=>{M(),P(),I(),R(),B(),H(),W(),G=r(),K={title:`components/CircularProgress`},q={tags:[`!dev`],argTypes:{onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the grid container.`,type:{name:`other`,value:`'grid' | 'inline-grid'`,required:!1},table:{type:{summary:`'grid' | 'inline-grid'`},defaultValue:{summary:`'grid'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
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
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},areas:{name:`areas`,description:`Defines named grid areas. Eg. ['header header', 'sidebar main']`,type:{name:`other`,value:`string[]`,required:!1},table:{type:{summary:`string[]`},defaultValue:{summary:null},category:`Layout`}},columns:{name:`columns`,description:`Defines the columns of the grid. Eg. '1fr 2fr' or 'repeat(3, 1fr)'`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},rows:{name:`rows`,description:`Defines the rows of the grid. Eg. 'auto 1fr auto'`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},autoColumns:{name:`autoColumns`,description:`The size of implicitly-created columns.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},autoRows:{name:`autoRows`,description:`The size of implicitly-created rows.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},autoFlow:{name:`autoFlow`,description:`Controls how auto-placed items are flowed into the grid.`,type:{name:`other`,value:`'row' | 'column' | 'dense' | 'row dense' | 'column dense' | (string & {})`,required:!1},table:{type:{summary:`'row' | 'column' | 'dense' | 'row dense' | 'column dense' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},"aria-label":{name:`aria-label`,description:`Defines a string value that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-labelledby":{name:`aria-labelledby`,description:`Identifies the element (or elements) that labels the current element.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-describedby":{name:`aria-describedby`,description:`Identifies the element (or elements) that describes the object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-details":{name:`aria-details`,description:`Identifies the element (or elements) that provide a detailed, extended description for the
object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},children:{name:`children`,description:`Composed label, value, circular track, and description. A function receives progress state.`,type:{name:`other`,value:`RACProgressBarProps['children']`,required:!1},table:{type:{summary:`RACProgressBarProps['children']`},defaultValue:{summary:null}}},valueLabel:{name:`valueLabel`,description:`Accessible value text and default value-slot content. Does not add visible output.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},size:{name:`size`,description:`Size preset controlling circle diameter and typography scale.`,type:{name:`other`,value:`'sm' | 'md' | 'lg' | 'xl'`,required:!1},table:{type:{summary:`'sm' | 'md' | 'lg' | 'xl'`},defaultValue:{summary:`'md'`}}},status:{name:`status`,description:`Color intent of the fill.`,type:{name:`other`,value:`'default' | 'success' | 'warning' | 'critical'`,required:!1},table:{type:{summary:`'default' | 'success' | 'warning' | 'critical'`},defaultValue:{summary:`'default'`}}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<ProgressBarRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<ProgressBarRenderProps>`},defaultValue:{summary:`'react-aria-ProgressBar'`}}},isIndeterminate:{name:`isIndeterminate`,description:`Whether presentation is indeterminate when progress isn't known.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},value:{name:`value`,description:`The current value (controlled).`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:`0`}}},minValue:{name:`minValue`,description:`The smallest value allowed for the input.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:`0`}}},maxValue:{name:`maxValue`,description:`The largest value allowed for the input.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:`100`}}},formatOptions:{name:`formatOptions`,description:`The display format of the value label.`,type:{name:`other`,value:`Intl.NumberFormatOptions`,required:!1},table:{type:{summary:`Intl.NumberFormatOptions`},defaultValue:{summary:`{ style: 'percent' }`}}},id:{name:`id`,description:`The element's unique identifier. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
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
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}}}},J={render:ue,parameters:{docs:{source:{code:`import { Box, CircularProgress, Label, Text, type CircularProgressProps } from '@godaddy/antares';

export function DefaultExample(props: CircularProgressProps) {
  return (
    <CircularProgress value={60} {...props}>
      <Box slot="track" />
      <Box slot="value" />
      <Label>Uploading…</Label>
      <Text slot="description">3 of 5 files uploaded</Text>
    </CircularProgress>
  );
}`,language:`tsx`}}}},Y={render:de,parameters:{docs:{source:{code:`import { Box, CircularProgress, Flex, Label } from '@godaddy/antares';

export function SizesExample() {
  return (
    <Flex gap="lg" alignItems="flex-end">
      <CircularProgress size="sm" value={40}>
        <Box slot="track" />
        <Box slot="value" />
        <Label>Small</Label>
      </CircularProgress>
      <CircularProgress size="md" value={60}>
        <Box slot="track" />
        <Box slot="value" />
        <Label>Medium</Label>
      </CircularProgress>
      <CircularProgress size="lg" value={75}>
        <Box slot="track" />
        <Box slot="value" />
        <Label>Large</Label>
      </CircularProgress>
      <CircularProgress size="xl" value={90}>
        <Box slot="track" />
        <Box slot="value" />
        <Label>Extra Large</Label>
      </CircularProgress>
    </Flex>
  );
}`,language:`tsx`}}}},X={render:fe,parameters:{docs:{source:{code:`import { Box, CircularProgress, Flex, Label, Text } from '@godaddy/antares';

export function StatusesExample() {
  return (
    <Flex gap="lg" alignItems="flex-end">
      <CircularProgress status="default" value={60}>
        <Box slot="track" />
        <Box slot="value" />
        <Label>Default</Label>
      </CircularProgress>
      <CircularProgress status="success" value={100}>
        <Box slot="track" />
        <Box slot="value" />
        <Label>Success</Label>
        <Text slot="description">Complete</Text>
      </CircularProgress>
      <CircularProgress status="warning" value={70}>
        <Box slot="track" />
        <Box slot="value" />
        <Label>Warning</Label>
        <Text slot="description">Storage almost full</Text>
      </CircularProgress>
      <CircularProgress status="critical" value={30}>
        <Box slot="track" />
        <Box slot="value" />
        <Label>Critical</Label>
        <Text slot="description">Action required</Text>
      </CircularProgress>
    </Flex>
  );
}`,language:`tsx`}}}},Z={render:pe,parameters:{docs:{source:{code:`import { Box, CircularProgress, Label, Text, type CircularProgressProps } from '@godaddy/antares';

export function IndeterminateExample(props: CircularProgressProps) {
  return (
    <CircularProgress isIndeterminate {...props}>
      <Box slot="track" />
      <Box slot="value" />
      <Label>Preparing upload…</Label>
      <Text slot="description">Calculating the total size</Text>
    </CircularProgress>
  );
}`,language:`tsx`}}}},Q={render:me,parameters:{docs:{source:{code:`import { Box, CircularProgress, Flex, Label, Text } from '@godaddy/antares';

export function SlotsExample() {
  return (
    <Flex gap="lg" wrap="wrap" alignItems="start">
      <CircularProgress value={60} size="sm">
        <Box slot="track" />
        <Box slot="value" />
        <Label>Box value</Label>
        <Text slot="description">Processing files</Text>
      </CircularProgress>
      <CircularProgress value={60} size="sm">
        <Box slot="track" />
        <Text slot="value" />
        <Label>Text value</Label>
      </CircularProgress>
      <CircularProgress value={60} size="sm">
        {({ percentage }) => (
          <>
            <Box slot="track" />
            <Box slot="value">{percentage}/100</Box>
            <Label>Custom value</Label>
          </>
        )}
      </CircularProgress>
      <CircularProgress value={60} size="sm">
        <Box slot="track" />
        <Label>Without value</Label>
      </CircularProgress>
      <CircularProgress aria-label="Track only" value={60} size="sm">
        <Box slot="track" />
      </CircularProgress>
      <CircularProgress aria-label="Preparing upload" isIndeterminate size="sm">
        <Box slot="track" />
      </CircularProgress>
    </Flex>
  );
}`,language:`tsx`}}}},$={render:he,parameters:{docs:{source:{code:`import { Box, CircularProgress, Flex, Label } from '@godaddy/antares';

export function ValueDisplayExample() {
  return (
    <Flex gap="lg" wrap="wrap" alignItems="start">
      <CircularProgress value={60} minValue={20} maxValue={100}>
        <Box slot="track" />
        <Box slot="value" />
        <Label>Custom range</Label>
      </CircularProgress>
      <CircularProgress value={60} formatOptions={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}>
        <Box slot="track" />
        <Box slot="value" />
        <Label>Budget used</Label>
      </CircularProgress>
      <CircularProgress value={3} maxValue={5} valueLabel="3 of 5">
        <Box slot="track" />
        <Box slot="value" />
        <Label>Files uploaded</Label>
      </CircularProgress>
    </Flex>
  );
}`,language:`tsx`}}}},ve={args:{size:`md`,status:`default`,value:60,isIndeterminate:!1,label:`Progress`,description:`Notice/helper text`,showValue:!0},argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`,`xl`],description:`Size preset controlling circle diameter and typography scale`},status:{control:`radio`,options:[`default`,`success`,`warning`,`critical`],description:`Color intent of the fill`},isIndeterminate:{control:`boolean`,description:`Show ongoing activity when the completion percentage is unknown; hides value text`},value:{control:{type:`range`,min:0,max:100,step:1},description:`Current progress value (0–100)`},label:{control:`text`,description:`Visible label text displayed below the circle`},description:{control:`text`,description:`Description displayed below the label`},showValue:{control:`boolean`,description:`Whether to render the visible value slot`}},render:e=>(0,G.jsx)(ge,{...e})},ye=[`Props`,`Default`,`Sizes`,`Statuses`,`Indeterminate`,`Slots`,`ValueDisplay`,`Playground`]})))()}export{Q as a,_e as c,Y as i,be as l,Z as n,X as o,q as r,$ as s,J as t};
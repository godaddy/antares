import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,r as a}from"./dist-Cj04XUDl.js";import{r as o,t as s}from"./render-props-C2rV4dBC.js";import{i as c,n as l}from"./src-CHhpjbQH.js";import{r as u,t as d}from"./src-Cnz4Yzi4.js";import{n as f,t as p}from"./src-DHWWpymK.js";import{i as m,t as ee}from"./utils-C7NxF5qX.js";import{a as te,n as ne,r as h,t as g}from"./src-DabxPwD8.js";var _,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{_=`_root_1ehcm_1`,v=`_center_1ehcm_36`,y=`_value_1ehcm_36`,b=`_description_1ehcm_36`,x=`_range_1ehcm_43`,S=`_rangeLabel_1ehcm_43`,C=`_caps_1ehcm_67`,w=`_gauge_1ehcm_155`,T=`_min_1ehcm_328`,E=`_max_1ehcm_332`,D={root:_,center:v,value:y,description:b,range:x,rangeLabel:S,caps:C,gauge:w,min:T,max:E}})))()}function re(e){if(e!==void 0){if(typeof e!=`number`||!Number.isInteger(e)||e<=0)throw Error("GaugeChart: `segments` must be a positive integer when provided; received "+String(e)+`.`);return e}}function k(e){let{children:t,value:n,valueLabel:r,segments:i,labelType:a=`value`,variant:o=`default`,className:c,style:l,"aria-label":u,"aria-labelledby":f,"aria-describedby":m,"aria-description":h,"aria-details":g,"aria-roledescription":_,"aria-braillelabel":v,"aria-brailleroledescription":y,...b}=e,x=(0,A.useRef)(null),[S,C]=(0,A.useState)(null),w=re(i),T=w!==void 0,E=T?w:100,O=Math.min(Math.max(0,n),E),k=O/E,{descriptionSlot:M,describedBy:N}=te(m),P=(0,A.useMemo)(function(){return{center:{className:D.center,slots:{description:M}},range:{className:D.range}}},[M]);ie(function(){let e=x.current;if(!e)return;function t(){let e=x.current;if(e===null)return;let t=Math.max(e.offsetWidth/2,1);C(ee(t))}t();let n=new ResizeObserver(t);return n.observe(e),function(){n.disconnect()}},[]);let F={...l,"--gauge-value":k,...w!==void 0&&{"--gauge-segments":w},...S!=null&&{"--gauge-gap-angle":`${S}deg`}};return(0,j.jsxs)(p,{...b,role:void 0,"aria-valuenow":void 0,"aria-valuemin":void 0,"aria-valuemax":void 0,"aria-valuetext":void 0,className:s(c,D.root),style:F,"data-variant":o,"data-label-type":a,"data-segmented":T||void 0,"data-filled":O>0||void 0,"data-full":O>=E||void 0,children:[(0,j.jsx)(d,{ref:x,className:D.gauge,role:`meter`,"aria-label":u,"aria-labelledby":f,"aria-describedby":N,"aria-description":h,"aria-details":g,"aria-roledescription":_,"aria-braillelabel":v,"aria-brailleroledescription":y,"aria-valuenow":O,"aria-valuemin":0,"aria-valuemax":E,"aria-valuetext":r,children:(0,j.jsx)(d,{className:D.caps,"aria-hidden":!0})}),(0,j.jsx)(ne.Provider,{value:P,children:t})]})}var A,j,ie;function M(){return(M=e((()=>{A=n(),h(),u(),f(),o(),m(),O(),j=r(),ie=typeof window<`u`?A.useLayoutEffect:A.useEffect})))()}var N,P,F,I;function L(){return(L=e((()=>{N=n(),h(),O(),P=r(),F=(0,N.createContext)(null),I=(0,N.forwardRef)(function(e,t){return(0,P.jsx)(g,{...e,region:{name:`center`,context:F,slots:{value:D.value,description:D.description}},ref:t})})})))()}var R,ae,oe,z;function B(){return(B=e((()=>{R=n(),a(),h(),O(),ae=r(),oe=(0,R.createContext)(null),z=(0,R.forwardRef)(function(e,t){return(0,ae.jsx)(g,{...e,region:{name:`range`,context:oe,slots:{min:i(D.rangeLabel,D.min),max:i(D.rangeLabel,D.max)}},ref:t})})})))()}function se(){return(0,V.jsx)(k,{value:50,"aria-label":`Basic gauge`,style:{maxWidth:`200px`,margin:`auto`},children:(0,V.jsx)(I,{children:(0,V.jsx)(l,{slot:`value`,children:`50%`})})})}var V;function ce(){return(ce=e((()=>{M(),L(),c(),V=r()})))()}function le(){return(0,H.jsx)(p,{columns:`repeat(auto-fit, minmax(180px, 1fr))`,gap:`md`,justifyContent:`center`,alignContent:`center`,children:[0,25,50,75,100].map(function(e){return(0,H.jsx)(k,{value:e,"aria-label":`Gauge at ${e}%`,children:(0,H.jsxs)(I,{children:[(0,H.jsxs)(l,{slot:`value`,children:[e,`%`]}),(0,H.jsx)(l,{slot:`description`,children:`Progress`})]})},e)})})}var H;function ue(){return(ue=e((()=>{M(),L(),f(),c(),H=r()})))()}function de(){return(0,U.jsx)(p,{columns:`repeat(2, 200px)`,gap:`md`,justifyContent:`center`,children:fe.map(function({segments:e,value:t,description:n}){return(0,U.jsx)(k,{segments:e,value:t,valueLabel:`${t} of ${e}`,"aria-label":`Gauge with ${t} of ${e} filled`,children:(0,U.jsxs)(I,{children:[(0,U.jsxs)(l,{slot:`value`,children:[t,`/`,e]}),(0,U.jsx)(l,{slot:`description`,children:n})]})},`${t}/${e}`)})})}var U,fe;function pe(){return(pe=e((()=>{M(),L(),f(),c(),U=r(),fe=[{segments:5,value:0,description:`Empty`},{segments:5,value:2,description:`Partial`},{segments:5,value:5,description:`Full`},{segments:3,value:1,description:`Three segments`}]})))()}function me({centerRef:e,rangeRef:t,showRangeLabels:n=!0}){return(0,W.jsxs)(p,{columns:`repeat(2, 1fr)`,gap:`lg`,justifyContent:`center`,children:[(0,W.jsxs)(k,{value:65,"aria-label":`CPU usage gauge`,children:[(0,W.jsxs)(I,{children:[(0,W.jsx)(l,{slot:`value`,children:`65%`}),(0,W.jsx)(l,{slot:`description`,children:`CPU Usage`})]}),(0,W.jsx)(z,{children:n&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(l,{slot:`min`,children:`0`}),(0,W.jsx)(l,{slot:`max`,children:`100`})]})})]}),(0,W.jsxs)(k,{value:3,segments:5,valueLabel:`3 of 5`,variant:`warning`,"aria-label":`Risk level gauge`,children:[(0,W.jsxs)(I,{ref:e,children:[(0,W.jsx)(l,{slot:`value`,children:`3/5`}),(0,W.jsx)(l,{slot:`description`,children:`Risk Level`})]}),(0,W.jsx)(z,{ref:t,children:n&&(0,W.jsxs)(W.Fragment,{children:[(0,W.jsx)(l,{slot:`min`,children:`Low`}),(0,W.jsx)(l,{slot:`max`,children:`High`})]})})]})]})}var W;function he(){return(he=e((()=>{M(),L(),B(),f(),c(),W=r()})))()}function ge(){return(0,G.jsx)(p,{columns:`repeat(2, 1fr)`,gap:`lg`,justifyContent:`center`,children:_e.map(function({variant:e,name:t}){return(0,G.jsx)(k,{value:50,variant:e,"aria-label":`${t} variant gauge`,children:(0,G.jsxs)(I,{children:[(0,G.jsx)(l,{slot:`value`,children:`50%`}),(0,G.jsx)(l,{slot:`description`,children:t})]})},e)})})}var G,_e;function ve(){return(ve=e((()=>{M(),L(),f(),c(),G=r(),_e=[{variant:`default`,name:`Default`},{variant:`success`,name:`Success`},{variant:`warning`,name:`Warning`},{variant:`critical`,name:`Critical`}]})))()}function ye(){return(0,K.jsxs)(p,{columns:`repeat(2, 1fr)`,gap:`lg`,justifyContent:`center`,children:[(0,K.jsx)(k,{value:72,"aria-label":`Gauge with numeric value label`,children:(0,K.jsxs)(I,{children:[(0,K.jsx)(l,{slot:`value`,children:`72%`}),(0,K.jsx)(l,{slot:`description`,children:`Completion`})]})}),(0,K.jsx)(k,{value:72,labelType:`text`,valueLabel:`Good, 72%`,"aria-label":`Gauge with text label`,children:(0,K.jsxs)(I,{children:[(0,K.jsx)(l,{slot:`value`,children:`Good`}),(0,K.jsx)(l,{slot:`description`,children:`Completion`})]})})]})}var K;function be(){return(be=e((()=>{M(),L(),f(),c(),K=r()})))()}function xe({"aria-labelledby":e,label:t=`50%`,description:n,descriptionId:r,rangeMin:i,rangeMax:a,emphasis:o,textSize:s,valueLabel:c,segments:u,labelType:d=`value`,variant:f=`default`,value:p=50,width:m}){return(0,q.jsxs)(k,{segments:u,labelType:d,variant:f,value:p,valueLabel:c,style:m?{maxWidth:m,margin:`auto`}:void 0,"aria-label":e?void 0:`Playground gauge`,"aria-labelledby":e,children:[(0,q.jsxs)(I,{children:[t&&(0,q.jsx)(l,{slot:`value`,emphasis:o,size:s,children:t}),n&&(0,q.jsx)(l,{slot:`description`,id:r,emphasis:o,size:s,children:n})]}),(i||a)&&(0,q.jsxs)(z,{children:[i&&(0,q.jsx)(l,{slot:`min`,emphasis:o,children:i}),a&&(0,q.jsx)(l,{slot:`max`,emphasis:o,children:a})]})]})}var q;function Se(){return(Se=e((()=>{M(),L(),B(),c(),q=r()})))()}var Ce=t({Continuous:()=>Q,Default:()=>Z,GaugeChartCenterProps:()=>Y,GaugeChartRangeProps:()=>X,LabelType:()=>Oe,Playground:()=>ke,Props:()=>J,Segmented:()=>$,Variants:()=>De,WithRangeLabels:()=>Ee,__namedExportsOrder:()=>Ae,default:()=>Te}),we,Te,J,Y,X,Z,Q,$,Ee,De,Oe,ke,Ae;function je(){return(je=e((()=>{ce(),ue(),pe(),he(),ve(),be(),we=r(),Se(),Te={title:`components/Chart/GaugeChart`},J={tags:[`!dev`],argTypes:{display:{name:`display`,description:`The display property for the grid container.`,type:{name:`other`,value:`'grid' | 'inline-grid'`,required:!1},table:{type:{summary:`'grid' | 'inline-grid'`},defaultValue:{summary:`'grid'`},category:`Layout`}},alignContent:{name:`alignContent`,description:`The distribution of space around children along the cross axis in flex or block axis in grid`,type:{name:`other`,value:`| 'normal'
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
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},alignItems:{name:`alignItems`,description:`Sets the align-self property for each child.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'baseline' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},gap:{name:`gap`,description:`The gap between children.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},columnGap:{name:`columnGap`,description:`The gap between columns.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},rowGap:{name:`rowGap`,description:`The gap between rows.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},padding:{name:`padding`,description:`Padding on all sides. Accepts single value or array.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePadding:{name:`inlinePadding`,description:`Padding on inline (horizontal) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingStart:{name:`inlinePaddingStart`,description:`Padding on inline start (left in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingEnd:{name:`inlinePaddingEnd`,description:`Padding on inline end (right in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPadding:{name:`blockPadding`,description:`Padding on block (vertical) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},blockPaddingStart:{name:`blockPaddingStart`,description:`Padding on block start (top).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPaddingEnd:{name:`blockPaddingEnd`,description:`Padding on block end (bottom).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},alignSelf:{name:`alignSelf`,description:`In Flex/Grid layout. Cross-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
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
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},autoColumns:{name:`autoColumns`,description:`The size of implicitly-created columns.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},autoRows:{name:`autoRows`,description:`The size of implicitly-created rows.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},autoFlow:{name:`autoFlow`,description:`Controls how auto-placed items are flowed into the grid.`,type:{name:`other`,value:`'row' | 'column' | 'dense' | 'row dense' | 'column dense' | (string & {})`,required:!1},table:{type:{summary:`'row' | 'column' | 'dense' | 'row dense' | 'column dense' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},"aria-label":{name:`aria-label`,description:`Accessible name for the chart.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},children:{name:`children`,description:`Optional regions. Render GaugeChartCenter before GaugeChartRange to keep keyboard focus in visual order.`,type:{name:`other`,value:`ReactNode`,required:!1},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},value:{name:`value`,description:`Fill value — 0–100 for continuous, 0 to effective segment count when segmented. Clamped at runtime.`,type:{name:`other`,value:`number`,required:!0},table:{type:{summary:`number`},defaultValue:{summary:null}}},valueLabel:{name:`valueLabel`,description:`Accessible text for the value, such as "3 of 5". Defaults to the numeric value.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},segments:{name:`segments`,description:`Segment count for segmented mode; omit for continuous (0–100). When set, must be a finite positive integer or the component throws.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},labelType:{name:`labelType`,description:"Font size of the center value. Use `'value'` for a numeric or percentage value (larger type) and `'text'`\nfor a short descriptive string (smaller type).",type:{name:`other`,value:`'value' | 'text'`,required:!1},table:{type:{summary:`'value' | 'text'`},defaultValue:{summary:`'value'`}}},variant:{name:`variant`,description:`Status color variant.`,type:{name:`other`,value:`'default' | 'success' | 'warning' | 'critical'`,required:!1},table:{type:{summary:`'default' | 'success' | 'warning' | 'critical'`},defaultValue:{summary:`'default'`}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},Y={tags:[`!dev`],argTypes:{gap:{name:`gap`,description:`The gap between children.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},columnGap:{name:`columnGap`,description:`The gap between columns.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},rowGap:{name:`rowGap`,description:`The gap between rows.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},padding:{name:`padding`,description:`Padding on all sides. Accepts single value or array.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePadding:{name:`inlinePadding`,description:`Padding on inline (horizontal) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingStart:{name:`inlinePaddingStart`,description:`Padding on inline start (left in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingEnd:{name:`inlinePaddingEnd`,description:`Padding on inline end (right in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPadding:{name:`blockPadding`,description:`Padding on block (vertical) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},blockPaddingStart:{name:`blockPaddingStart`,description:`Padding on block start (top).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPaddingEnd:{name:`blockPaddingEnd`,description:`Padding on block end (bottom).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},children:{name:`children`,description:"Region content. Fill the region's named `Text` slots for the default text styles.",type:{name:`other`,value:`ReactNode`,required:!1},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},X={tags:[`!dev`],argTypes:{gap:{name:`gap`,description:`The gap between children.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},columnGap:{name:`columnGap`,description:`The gap between columns.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},rowGap:{name:`rowGap`,description:`The gap between rows.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},padding:{name:`padding`,description:`Padding on all sides. Accepts single value or array.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePadding:{name:`inlinePadding`,description:`Padding on inline (horizontal) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingStart:{name:`inlinePaddingStart`,description:`Padding on inline start (left in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingEnd:{name:`inlinePaddingEnd`,description:`Padding on inline end (right in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPadding:{name:`blockPadding`,description:`Padding on block (vertical) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},blockPaddingStart:{name:`blockPaddingStart`,description:`Padding on block start (top).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPaddingEnd:{name:`blockPaddingEnd`,description:`Padding on block end (bottom).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},children:{name:`children`,description:"Region content. Fill the region's named `Text` slots for the default text styles.",type:{name:`other`,value:`ReactNode`,required:!1},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},Z={render:se,parameters:{docs:{source:{code:`import { GaugeChart, GaugeChartCenter, Text } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <GaugeChart value={50} aria-label="Basic gauge" style={{ maxWidth: '200px', margin: 'auto' }}>
      <GaugeChartCenter>
        <Text slot="value">50%</Text>
      </GaugeChartCenter>
    </GaugeChart>
  );
}`,language:`tsx`}}}},Q={render:le,parameters:{docs:{source:{code:`import { GaugeChart, GaugeChartCenter, Grid, Text } from '@godaddy/antares';

export function ContinuousExample() {
  const values = [0, 25, 50, 75, 100];

  return (
    <Grid columns="repeat(auto-fit, minmax(180px, 1fr))" gap="md" justifyContent="center" alignContent="center">
      {values.map(function renderGauge(v) {
        return (
          <GaugeChart key={v} value={v} aria-label={\`Gauge at \${v}%\`}>
            <GaugeChartCenter>
              <Text slot="value">{v}%</Text>
              <Text slot="description">Progress</Text>
            </GaugeChartCenter>
          </GaugeChart>
        );
      })}
    </Grid>
  );
}`,language:`tsx`}}}},$={render:de,parameters:{docs:{source:{code:`import { GaugeChart, GaugeChartCenter, Grid, Text } from '@godaddy/antares';

const gauges = [
  { segments: 5, value: 0, description: 'Empty' },
  { segments: 5, value: 2, description: 'Partial' },
  { segments: 5, value: 5, description: 'Full' },
  { segments: 3, value: 1, description: 'Three segments' }
];

export function SegmentedExample() {
  return (
    <Grid columns="repeat(2, 200px)" gap="md" justifyContent="center">
      {gauges.map(function renderGauge({ segments, value, description }) {
        return (
          <GaugeChart
            key={\`\${value}/\${segments}\`}
            segments={segments}
            value={value}
            valueLabel={\`\${value} of \${segments}\`}
            aria-label={\`Gauge with \${value} of \${segments} filled\`}
          >
            <GaugeChartCenter>
              <Text slot="value">
                {value}/{segments}
              </Text>
              <Text slot="description">{description}</Text>
            </GaugeChartCenter>
          </GaugeChart>
        );
      })}
    </Grid>
  );
}`,language:`tsx`}}}},Ee={render:me,parameters:{docs:{source:{code:`import { GaugeChart, GaugeChartCenter, GaugeChartRange, Grid, Text } from '@godaddy/antares';
import type { Ref } from 'react';

interface WithRangeLabelsExampleProps {
  /** Ref to the risk gauge's center. */
  centerRef?: Ref<HTMLDivElement>;

  /** Ref to the risk gauge's range. */
  rangeRef?: Ref<HTMLDivElement>;

  /** Whether to show the labels inside each range. */
  showRangeLabels?: boolean;
}

export function WithRangeLabelsExample({ centerRef, rangeRef, showRangeLabels = true }: WithRangeLabelsExampleProps) {
  return (
    <Grid columns="repeat(2, 1fr)" gap="lg" justifyContent="center">
      <GaugeChart value={65} aria-label="CPU usage gauge">
        <GaugeChartCenter>
          <Text slot="value">65%</Text>
          <Text slot="description">CPU Usage</Text>
        </GaugeChartCenter>
        <GaugeChartRange>
          {showRangeLabels && (
            <>
              <Text slot="min">0</Text>
              <Text slot="max">100</Text>
            </>
          )}
        </GaugeChartRange>
      </GaugeChart>
      <GaugeChart value={3} segments={5} valueLabel="3 of 5" variant="warning" aria-label="Risk level gauge">
        <GaugeChartCenter ref={centerRef}>
          <Text slot="value">3/5</Text>
          <Text slot="description">Risk Level</Text>
        </GaugeChartCenter>
        <GaugeChartRange ref={rangeRef}>
          {showRangeLabels && (
            <>
              <Text slot="min">Low</Text>
              <Text slot="max">High</Text>
            </>
          )}
        </GaugeChartRange>
      </GaugeChart>
    </Grid>
  );
}`,language:`tsx`}}}},De={render:ge,parameters:{docs:{source:{code:`import { GaugeChart, GaugeChartCenter, Grid, Text, type GaugeChartProps } from '@godaddy/antares';

const variants: Array<{ variant: NonNullable<GaugeChartProps['variant']>; name: string }> = [
  { variant: 'default', name: 'Default' },
  { variant: 'success', name: 'Success' },
  { variant: 'warning', name: 'Warning' },
  { variant: 'critical', name: 'Critical' }
];

export function VariantsExample() {
  return (
    <Grid columns="repeat(2, 1fr)" gap="lg" justifyContent="center">
      {variants.map(function renderGauge({ variant, name }) {
        return (
          <GaugeChart key={variant} value={50} variant={variant} aria-label={\`\${name} variant gauge\`}>
            <GaugeChartCenter>
              <Text slot="value">50%</Text>
              <Text slot="description">{name}</Text>
            </GaugeChartCenter>
          </GaugeChart>
        );
      })}
    </Grid>
  );
}`,language:`tsx`}}}},Oe={render:ye,parameters:{docs:{source:{code:`import { GaugeChart, GaugeChartCenter, Grid, Text } from '@godaddy/antares';

export function LabelTypeExample() {
  return (
    <Grid columns="repeat(2, 1fr)" gap="lg" justifyContent="center">
      <GaugeChart value={72} aria-label="Gauge with numeric value label">
        <GaugeChartCenter>
          <Text slot="value">72%</Text>
          <Text slot="description">Completion</Text>
        </GaugeChartCenter>
      </GaugeChart>
      <GaugeChart value={72} labelType="text" valueLabel="Good, 72%" aria-label="Gauge with text label">
        <GaugeChartCenter>
          <Text slot="value">Good</Text>
          <Text slot="description">Completion</Text>
        </GaugeChartCenter>
      </GaugeChart>
    </Grid>
  );
}`,language:`tsx`}}}},ke={args:{label:`50%`,description:`Description`,rangeMin:`0`,rangeMax:`100`,labelType:`value`,variant:`default`,value:50,width:`80%`},argTypes:{label:{control:`text`,description:`Value shown inside the arc`},description:{control:`text`,description:`Description below the value (leave empty to hide)`},valueLabel:{control:`text`,description:`Accessible text for the value (defaults to the number)`},rangeMin:{control:`text`,description:`Minimum range label`},rangeMax:{control:`text`,description:`Maximum range label`},labelType:{control:`radio`,options:[`value`,`text`],description:`Font size of the center value`},segments:{control:`select`,options:[void 0,1,2,3,4,5],description:`Number of segments (omit for continuous)`},variant:{control:`radio`,options:[`default`,`success`,`warning`,`critical`],description:`Status color variant`},value:{control:{type:`range`,min:0,max:100,step:1},description:`Fill value (0–100 for continuous, 0–segments for segmented)`},width:{control:`text`,description:`CSS width for the gauge container (e.g. "200px", "50%")`}},render:e=>(0,we.jsx)(xe,{...e})},Ae=[`Props`,`GaugeChartCenterProps`,`GaugeChartRangeProps`,`Default`,`Continuous`,`Segmented`,`WithRangeLabels`,`Variants`,`LabelType`,`Playground`]})))()}export{Oe as a,De as c,je as d,X as i,Ee as l,Z as n,J as o,Y as r,$ as s,Q as t,Ce as u};
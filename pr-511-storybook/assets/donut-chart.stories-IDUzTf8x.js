import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{i as r,n as i}from"./src-CHhpjbQH.js";import{r as a,t as o}from"./src-Cnz4Yzi4.js";import{n as s,t as c}from"./src-DH8eFCFB.js";import{a as l,n as u,o as d,t as f}from"./donut-chart-BSo40D5S.js";import{n as p,t as m}from"./donut-chart-center-DJqafk7C.js";function h(){return(0,g.jsx)(f,{data:_,"aria-label":`Donut chart with five categories`,children:(0,g.jsx)(m,{children:(0,g.jsx)(i,{slot:`value`,children:`100%`})})})}var g,_;function v(){return(v=e((()=>{u(),p(),r(),g=n(),_=[{id:`1`,name:`Category A`,value:35},{id:`2`,name:`Category B`,value:25},{id:`3`,name:`Category C`,value:18},{id:`4`,name:`Category D`,value:12},{id:`5`,name:`Category E`,value:10}]})))()}function y(){return(0,b.jsx)(f,{data:[{id:`only`,name:`Total`,value:100}],"aria-label":`Donut chart with a single full ring`,children:(0,b.jsxs)(m,{children:[(0,b.jsx)(i,{slot:`value`,children:`$1,000`}),(0,b.jsx)(i,{slot:`description`,children:`Sub label`})]})})}var b;function x(){return(x=e((()=>{u(),p(),r(),b=n()})))()}function S({data:e=w}){return(0,C.jsxs)(c,{direction:`column`,gap:`xl`,children:[(0,C.jsxs)(f,{data:e,legendPosition:`end`,"aria-label":`Donut with legend beside it`,children:[(0,C.jsx)(l,{label:`Side legend`}),(0,C.jsx)(m,{children:(0,C.jsx)(i,{slot:`value`,children:`100%`})})]}),(0,C.jsxs)(f,{data:e,"aria-label":`Donut with legend below`,children:[(0,C.jsx)(m,{children:(0,C.jsx)(i,{slot:`value`,children:`100%`})}),(0,C.jsx)(l,{label:`Bottom legend`})]})]})}var C,w;function T(){return(T=e((()=>{d(),u(),p(),s(),r(),C=n(),w=[{id:`1`,name:`Product A`,value:40},{id:`2`,name:`Product B`,value:30},{id:`3`,name:`Product C`,value:20},{id:`4`,name:`Product D`,value:10}]})))()}function E(){return(0,D.jsx)(f,{data:O,"aria-label":`Donut with small slices for combined tooltip`})}var D,O;function k(){return(k=e((()=>{u(),D=n(),O=[{id:`main`,name:`Primary`,value:88},{id:`a`,name:`Slice A`,value:3},{id:`b`,name:`Slice B`,value:3},{id:`c`,name:`Slice C`,value:3},{id:`d`,name:`Slice D`,value:90},{id:`e`,name:`Slice E`,value:5},{id:`f`,name:`Slice F`,value:4},{id:`g`,name:`Slice G`,value:3}]})))()}function A(){return(0,j.jsx)(f,{data:M,formatValue:function(e){return`$${e}.00`},"aria-label":`Donut with formatted tooltip values for multiple revenue categories`,children:(0,j.jsx)(m,{children:(0,j.jsx)(i,{slot:`value`,children:`$100.00`})})})}var j,M;function N(){return(N=e((()=>{u(),p(),r(),j=n(),M=[{id:`1`,name:`Sales`,value:42},{id:`2`,name:`Services`,value:35},{id:`3`,name:`Support`,value:23}]})))()}function P({dataPreset:e,value:t,description:n,legendPosition:r,legendLabel:a,smallSliceThreshold:s,useCurrencyFormat:c,"aria-label":u,width:d=L}){let p=[...I[e]],h=r!==`none`;return(0,F.jsx)(o,{style:{width:d},children:(0,F.jsxs)(f,{data:p,legendPosition:h?r:void 0,smallSliceThreshold:s,formatValue:c?function(e){return new Intl.NumberFormat(void 0,{style:`currency`,currency:`USD`,maximumFractionDigits:0}).format(e)}:void 0,"aria-label":u,children:[(0,F.jsxs)(m,{children:[(0,F.jsx)(i,{slot:`value`,children:t}),n.trim()&&(0,F.jsx)(i,{slot:`description`,children:n})]}),h&&(0,F.jsx)(l,{label:a})]})})}var F,I,L;function R(){return(R=e((()=>{a(),d(),u(),p(),r(),F=n(),I={three:[{id:`1`,name:`Alpha`,value:50},{id:`2`,name:`Beta`,value:30},{id:`3`,name:`Gamma`,value:20}],four:[{id:`1`,name:`Product A`,value:40},{id:`2`,name:`Product B`,value:30},{id:`3`,name:`Product C`,value:20},{id:`4`,name:`Product D`,value:10}],five:[{id:`1`,name:`Category A`,value:35},{id:`2`,name:`Category B`,value:25},{id:`3`,name:`Category C`,value:18},{id:`4`,name:`Category D`,value:12},{id:`5`,name:`Category E`,value:10}],skewed:[{id:`1`,name:`Major`,value:85},{id:`2`,name:`Minor A`,value:10},{id:`3`,name:`Minor B`,value:5},{id:`4`,name:`Minor C`,value:4},{id:`5`,name:`Minor D`,value:3},{id:`6`,name:`Minor E`,value:2}]},L=`320px`})))()}var z=t({ChartLegendProps:()=>W,Default:()=>G,DonutChartCenterProps:()=>U,FormatValue:()=>Y,LegendLayout:()=>q,Playground:()=>X,Props:()=>H,SingleSlice:()=>K,SmallSlices:()=>J,__namedExportsOrder:()=>Z,default:()=>V}),B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{v(),x(),T(),k(),N(),B=n(),R(),V={title:`components/Chart/DonutChart`},H={tags:[`!dev`],argTypes:{display:{name:`display`,description:`The display property for the grid container.`,type:{name:`other`,value:`'grid' | 'inline-grid'`,required:!1},table:{type:{summary:`'grid' | 'inline-grid'`},defaultValue:{summary:`'grid'`},category:`Layout`}},alignContent:{name:`alignContent`,description:`The distribution of space around children along the cross axis in flex or block axis in grid`,type:{name:`other`,value:`| 'normal'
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
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},autoColumns:{name:`autoColumns`,description:`The size of implicitly-created columns.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},autoRows:{name:`autoRows`,description:`The size of implicitly-created rows.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},autoFlow:{name:`autoFlow`,description:`Controls how auto-placed items are flowed into the grid.`,type:{name:`other`,value:`'row' | 'column' | 'dense' | 'row dense' | 'column dense' | (string & {})`,required:!1},table:{type:{summary:`'row' | 'column' | 'dense' | 'row dense' | 'column dense' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},"aria-label":{name:`aria-label`,description:`Accessible name for the chart.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},data:{name:`data`,description:"Slice definitions (`name`, `value`; `id` optional, auto-assigned like line/bar chart series).",type:{name:`other`,value:`Optional<DonutSliceDatum, 'id'>[]`,required:!0},table:{type:{summary:`Optional<DonutSliceDatum, 'id'>[]`},defaultValue:{summary:null}}},children:{name:`children`,description:`Optional center and legend regions, in either order.`,type:{name:`other`,value:`ReactNode`,required:!1},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},legendPosition:{name:`legendPosition`,description:`Places a composed legend below the chart or at its inline end.`,type:{name:`other`,value:`'bottom' | 'end'`,required:!1},table:{type:{summary:`'bottom' | 'end'`},defaultValue:{summary:`'bottom'`}}},smallSliceThreshold:{name:`smallSliceThreshold`,description:`Share of total at or below which a slice is “small”; hovering a small slice shows that contiguous group of
small neighbors on the ring (nearest run, wrapping at the first/last slice).`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:`0.05`}}},formatValue:{name:`formatValue`,description:`Formats slice values in the tooltip.`,type:{name:`other`,value:`(value: number) => string`,required:!1},table:{type:{summary:`(value: number) => string`},defaultValue:{summary:`String(value)`}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},U={tags:[`!dev`],argTypes:{gap:{name:`gap`,description:`The gap between children.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},columnGap:{name:`columnGap`,description:`The gap between columns.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},rowGap:{name:`rowGap`,description:`The gap between rows.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},padding:{name:`padding`,description:`Padding on all sides. Accepts single value or array.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePadding:{name:`inlinePadding`,description:`Padding on inline (horizontal) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingStart:{name:`inlinePaddingStart`,description:`Padding on inline start (left in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingEnd:{name:`inlinePaddingEnd`,description:`Padding on inline end (right in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPadding:{name:`blockPadding`,description:`Padding on block (vertical) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},blockPaddingStart:{name:`blockPaddingStart`,description:`Padding on block start (top).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPaddingEnd:{name:`blockPaddingEnd`,description:`Padding on block end (bottom).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},children:{name:`children`,description:"Region content. Fill the region's named `Text` slots for the default text styles.",type:{name:`other`,value:`ReactNode`,required:!1},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},W={tags:[`!dev`],argTypes:{justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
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
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},justifyItems:{name:`justifyItems`,description:`Defines the default justify-self for all children in a grid container.`,type:{name:`other`,value:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`,required:!1},table:{type:{summary:`'normal' | 'start' | 'end' | 'center' | 'stretch' | 'legacy' | (string & {})`},defaultValue:{summary:null},category:`Layout`}},columnGap:{name:`columnGap`,description:`The gap between columns.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},rowGap:{name:`rowGap`,description:`The gap between rows.`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},padding:{name:`padding`,description:`Padding on all sides. Accepts single value or array.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePadding:{name:`inlinePadding`,description:`Padding on inline (horizontal) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingStart:{name:`inlinePaddingStart`,description:`Padding on inline start (left in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},inlinePaddingEnd:{name:`inlinePaddingEnd`,description:`Padding on inline end (right in LTR).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPadding:{name:`blockPadding`,description:`Padding on block (vertical) direction.`,type:{name:`other`,value:`Spacing | Spacing[]`,required:!1},table:{type:{summary:`Spacing | Spacing[]`},defaultValue:{summary:null},category:`Layout`}},blockPaddingStart:{name:`blockPaddingStart`,description:`Padding on block start (top).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},blockPaddingEnd:{name:`blockPaddingEnd`,description:`Padding on block end (bottom).`,type:{name:`other`,value:`Spacing`,required:!1},table:{type:{summary:`Spacing`},defaultValue:{summary:null},category:`Layout`}},alignSelf:{name:`alignSelf`,description:`In Flex/Grid layout. Cross-axis alignment within flex/grid container.`,type:{name:`other`,value:`| 'auto'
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
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},wrap:{name:`wrap`,description:`Whether to wrap items onto multiple lines.`,type:{name:`other`,value:`'nowrap' | 'wrap' | 'wrap-reverse'`,required:!1},table:{type:{summary:`'nowrap' | 'wrap' | 'wrap-reverse'`},defaultValue:{summary:null},category:`Layout`}},"aria-label":{name:`aria-label`,description:`Accessible name for the list. Defaults to the visible label or "Chart legend".`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},"aria-labelledby":{name:`aria-labelledby`,description:`IDs of elements that name the list.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},label:{name:`label`,description:`Optional visible and accessible label for the legend.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},size:{name:`size`,description:`Size of the legend labels and swatches.`,type:{name:`other`,value:`'sm' | 'md' | 'lg' | 'xl'`,required:!1},table:{type:{summary:`'sm' | 'md' | 'lg' | 'xl'`},defaultValue:{summary:`'md'`}}},orientation:{name:`orientation`,description:`Layout orientation for legend items. Defaults to horizontal.`,type:{name:`other`,value:`'horizontal' | 'vertical'`,required:!1},table:{type:{summary:`'horizontal' | 'vertical'`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},G={render:h,parameters:{docs:{source:{code:`import { DonutChart, DonutChartCenter, Text } from '@godaddy/antares';

const data = [
  { id: '1', name: 'Category A', value: 35 },
  { id: '2', name: 'Category B', value: 25 },
  { id: '3', name: 'Category C', value: 18 },
  { id: '4', name: 'Category D', value: 12 },
  { id: '5', name: 'Category E', value: 10 }
];

export function DefaultExample() {
  return (
    <DonutChart data={data} aria-label="Donut chart with five categories">
      <DonutChartCenter>
        <Text slot="value">100%</Text>
      </DonutChartCenter>
    </DonutChart>
  );
}`,language:`tsx`}}}},K={render:y,parameters:{docs:{source:{code:`import { DonutChart, DonutChartCenter, Text } from '@godaddy/antares';

export function SingleSliceExample() {
  return (
    <DonutChart data={[{ id: 'only', name: 'Total', value: 100 }]} aria-label="Donut chart with a single full ring">
      <DonutChartCenter>
        <Text slot="value">$1,000</Text>
        <Text slot="description">Sub label</Text>
      </DonutChartCenter>
    </DonutChart>
  );
}`,language:`tsx`}}}},q={render:S,parameters:{docs:{source:{code:`import { ChartLegend, DonutChart, DonutChartCenter, type DonutChartProps, Flex, Text } from '@godaddy/antares';

const data = [
  { id: '1', name: 'Product A', value: 40 },
  { id: '2', name: 'Product B', value: 30 },
  { id: '3', name: 'Product C', value: 20 },
  { id: '4', name: 'Product D', value: 10 }
];

export function LegendLayoutExample({ data: slices = data }: Partial<Pick<DonutChartProps, 'data'>>) {
  return (
    <Flex direction="column" gap="xl">
      <DonutChart data={slices} legendPosition="end" aria-label="Donut with legend beside it">
        <ChartLegend label="Side legend" />
        <DonutChartCenter>
          <Text slot="value">100%</Text>
        </DonutChartCenter>
      </DonutChart>
      <DonutChart data={slices} aria-label="Donut with legend below">
        <DonutChartCenter>
          <Text slot="value">100%</Text>
        </DonutChartCenter>
        <ChartLegend label="Bottom legend" />
      </DonutChart>
    </Flex>
  );
}`,language:`tsx`}}}},J={render:E,parameters:{docs:{source:{code:`import { DonutChart } from '@godaddy/antares';

/** Two large slices with two separate clusters of small slices — hover a small slice to see only that adjacent group (A–C or E–G) in the tooltip. */
const data = [
  { id: 'main', name: 'Primary', value: 88 },
  { id: 'a', name: 'Slice A', value: 3 },
  { id: 'b', name: 'Slice B', value: 3 },
  { id: 'c', name: 'Slice C', value: 3 },
  { id: 'd', name: 'Slice D', value: 90 },
  { id: 'e', name: 'Slice E', value: 5 },
  { id: 'f', name: 'Slice F', value: 4 },
  { id: 'g', name: 'Slice G', value: 3 }
];

export function SmallSlicesExample() {
  return <DonutChart data={data} aria-label="Donut with small slices for combined tooltip" />;
}`,language:`tsx`}}}},Y={render:A,parameters:{docs:{source:{code:`import { DonutChart, DonutChartCenter, Text } from '@godaddy/antares';

const data = [
  { id: '1', name: 'Sales', value: 42 },
  { id: '2', name: 'Services', value: 35 },
  { id: '3', name: 'Support', value: 23 }
];

export function FormatValueExample() {
  return (
    <DonutChart
      data={data}
      formatValue={function format(v: number) {
        return \`$\${v}.00\`;
      }}
      aria-label="Donut with formatted tooltip values for multiple revenue categories"
    >
      <DonutChartCenter>
        <Text slot="value">$100.00</Text>
      </DonutChartCenter>
    </DonutChart>
  );
}`,language:`tsx`}}}},X={args:{dataPreset:`four`,value:`100%`,description:``,legendPosition:`none`,legendLabel:`Legend`,smallSliceThreshold:.05,useCurrencyFormat:!1,"aria-label":`Donut chart playground`},argTypes:{dataPreset:{control:`select`,options:[`three`,`four`,`five`,`skewed`],description:`Sample slice data (names and values)`},value:{control:`text`,description:`Primary value in the center of the ring`},description:{control:`text`,description:`Description below the primary value (leave empty to hide)`},legendPosition:{control:`radio`,options:[`none`,`bottom`,`end`],description:`Legend below the ring, at its inline end, or hidden`},legendLabel:{control:`text`,description:`Title shown with the legend when a legend placement is selected`},smallSliceThreshold:{control:{type:`number`,min:0,max:1,step:.01},description:`Share of total at or below which slices use combined hover`},useCurrencyFormat:{control:`boolean`,description:`Format slice values as USD in the tooltip`},"aria-label":{control:`text`,description:`Accessible name for the chart`},width:{control:`text`,description:`Width of the chart`}},render:e=>(0,B.jsx)(P,{...e})},Z=[`Props`,`DonutChartCenterProps`,`ChartLegendProps`,`Default`,`SingleSlice`,`LegendLayout`,`SmallSlices`,`FormatValue`,`Playground`]})))()}export{q as a,J as c,Y as i,z as l,G as n,H as o,U as r,K as s,W as t,Q as u};
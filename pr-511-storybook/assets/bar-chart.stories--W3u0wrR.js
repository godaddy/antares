import{a as e,n as t,r as n}from"./rolldown-runtime-sJBDdmOt.js";import{t as r}from"./react-DlPsW1c0.js";import{t as i}from"./jsx-runtime-MKhVqBIO.js";import{t as a}from"./react-dom-B2lTHb2f.js";import{r as o,t as s}from"./I18nProvider-Ph8JK_Xg.js";import{n as c,r as l}from"./dist-Cj04XUDl.js";import{i as u,n as d}from"./src-CHhpjbQH.js";import{r as f,t as p}from"./src-Cnz4Yzi4.js";import{n as m,t as h}from"./src-DH8eFCFB.js";import{a as ee,c as te,i as g,o as _,r as v,s as y}from"./utils-C7NxF5qX.js";import{n as b,t as x}from"./src-BuMhVDoG.js";import{n as S,t as C}from"./src-CDr2YeVr.js";import{i as w,r as T}from"./src-BKNt8j3A.js";import{n as E,r as D,t as ne}from"./Group-BQPcthSX.js";import{a as O,c as k,d as A,f as j,g as re,h as ie,i as ae,m as oe,n as M,o as se,p as ce,r as le,s as ue,t as de}from"./cityTemperature-BRjvy4Tz.js";import{n as fe,t as pe}from"./src-BSpiQPIb.js";import{r as me,t as he}from"./src-CPc_GODS.js";import{n as ge,r as N,t as _e}from"./src-ZAq4mu9t.js";import{n as ve,t as ye}from"./useTooltip-DsIWDmVl.js";import{n as P,t as F}from"./rtl-locale-provider-Mqw4k08U.js";function I(e){let{className:t,innerRef:n,...r}=e;return(0,xe.jsx)(`rect`,{ref:n,className:(0,be.default)(`visx-bar`,t),...r})}var be,xe;function Se(){return(Se=t((()=>{be=e(D()),xe=i()})))()}function Ce(e){let{axisClassName:t,labelOffset:n=36,tickLength:r=8,tickLabelProps:i,...a}=e,o=typeof i==`function`?i:{...R,...i};return(0,L.jsx)(ue,{axisClassName:(0,we.default)(`visx-axis-left`,t),labelOffset:n,orientation:A.left,tickLabelProps:o,tickLength:r,...a})}var we,L,R;function z(){return(z=t((()=>{we=e(D()),k(),j(),L=i(),R={dx:`-0.25em`,dy:`0.25em`,fill:`#222`,fontFamily:`Arial`,fontSize:10,textAnchor:`end`}})))()}function Te(e){let{axisClassName:t,labelOffset:n=36,tickLength:r=8,tickLabelProps:i,...a}=e,o=typeof i==`function`?i:{...B,...i};return(0,De.jsx)(ue,{axisClassName:(0,Ee.default)(`visx-axis-right`,t),labelOffset:n,orientation:A.right,tickLabelProps:o,tickLength:r,...a})}var Ee,De,B;function Oe(){return(Oe=t((()=>{Ee=e(D()),k(),j(),De=i(),B={dx:`0.25em`,dy:`0.25em`,fill:`#222`,fontFamily:`Arial`,fontSize:10,textAnchor:`start`}})))()}function ke(e){let{axisClassName:t,labelOffset:n=8,tickLength:r=8,tickLabelProps:i,...a}=e,o=typeof i==`function`?i:{...Me,...i};return(0,je.jsx)(ue,{axisClassName:(0,Ae.default)(`visx-axis-bottom`,t),labelOffset:n,orientation:A.bottom,tickLabelProps:o,tickLength:r,...a})}var Ae,je,Me;function Ne(){return(Ne=t((()=>{Ae=e(D()),k(),j(),je=i(),Me={dy:`0.25em`,fill:`#222`,fontFamily:`Arial`,fontSize:10,textAnchor:`middle`}})))()}var Pe,V,H,U,Fe,Ie,Le,Re,ze,Be,Ve,He,W,G;function Ue(){return(Ue=t((()=>{Pe=`_chart_ytfdp_1`,V=`_axisX_ytfdp_18`,H=`_baseline_ytfdp_18`,U=`_axisY_ytfdp_19`,Fe=`_area_ytfdp_31`,Ie=`_columns_ytfdp_40`,Le=`_rows_ytfdp_41`,Re=`_tickMark_ytfdp_46`,ze=`_legend_ytfdp_65`,Be=`_wrapper_ytfdp_77`,Ve=`_tooltipContainer_ytfdp_91`,He=`_barGroup_ytfdp_97`,W=`_axisBackground_ytfdp_101`,G={chart:Pe,axisX:V,baseline:H,axisY:U,area:Fe,columns:Ie,rows:Le,tickMark:Re,legend:ze,wrapper:Be,tooltipContainer:Ve,barGroup:He,axisBackground:W}})))()}function K(e){return e==null?null:e instanceof Date?e.getTime().toString():String(e)}function We(e,t,n,r){if(!e||e.length===0)return[];let i=[],a=new Set,o=e=>t?n(e):r(e);for(let t of e)if(t?.data)for(let e of t.data){let t=o(e);if(t==null)continue;let n=K(t);a.has(n)||(a.add(n),i.push(t))}return i}function Ge(e,t){let n=new Map;for(let r of e){let e=K(t(r));e!==null&&!n.has(e)&&n.set(e,r)}return n}function Ke(e,t){let n=K(t);return n===null?void 0:e.get(n)}function qe(e,t){let n=new Map,r=new Set;for(let i of t){let t=e.get(i);t!==void 0&&(n.set(i,t),r.add(t))}for(let e of t){if(n.has(e))continue;let t=0;for(;r.has(t);)t+=1;n.set(e,t),r.add(t)}return n}function Je({chartWidth:e,chartHeight:t,margin:n,numGroups:r,totalBarWidth:i,minGapBetweenGroups:a,isVertical:o}){let s=Math.max(e-n.left-n.right,0),c=Math.max(t-n.top-n.bottom,0),l=i+a,u=o?Math.max(s,r*l):s,d=o?c:Math.max(c,r*l);return{innerWidth:u,innerHeight:d,svgWidth:u+n.left+n.right,svgHeight:d+n.top+n.bottom}}function Ye({innerWidth:e,innerHeight:t,numGroups:n,totalBarWidth:r,minGapBetweenGroups:i,isVertical:a}){let o=a?e-n*r:t-n*r,s=n>1?o/(n-1):0;return{paddingInner:n>1?Math.max(i,s)/r:0,paddingOuter:a?.6:0}}function q(e){if(e)return function(t){return t instanceof Date||typeof t==`number`?e(t):e(String(t))}}function Xe({isVertical:e,rtl:t,groupIndex:n,series:r,categoryIndexById:i,categoryValues:a,xScale:o,yScale:s,categoryScale:c,valueScale:l,innerHeight:u,innerWidth:d,totalBarWidth:f,margin:p,svgWidth:m,svgRect:h,tooltipArrowHeight:ee,xAccessor:te,yAccessor:g}){let _=a[n],v=r.map(function(e){let t=i.get(e.id);return{id:e.id,datum:t?Ke(t,_):void 0}}),y=v.reduce(function(e,{id:t,datum:n}){return n!==void 0&&(e[t]={datum:n}),e},{});if(e){let e=u;for(let{datum:t}of v){let n=t===void 0?null:g(t);n!==null&&(e=Math.min(e,s(n)??e))}let r=o(a[n])??0,i=r+(c.bandwidth()-f)/2+f/2;return{tooltipLeft:t?h.left+window.scrollX+m-p.right-i:h.left+window.scrollX+p.left+i,tooltipTop:h.top+window.scrollY+p.top+e-ee,tooltipData:{x:r,y:e,datumByKey:y}}}let b=t?d:0;for(let{datum:e}of v){let n=e===void 0?null:te(e);if(n!==null){let e=l(n)??0;b=t?Math.min(b,e):Math.max(b,e)}}let x=(s(_)||0)+(c.bandwidth()-f)/2,S=t?(b+d)/2:b/2;return{tooltipLeft:h.left+window.scrollX+p.left+S,tooltipTop:h.top+window.scrollY+p.top+x-ee,tooltipData:{x:_,datumByKey:y}}}function Ze({series:e,categoryIndexById:t,orientation:n,rtl:r,xAccessor:i,yAccessor:a,xDomain:o,yDomain:s,xTickFormat:c,yTickFormat:l,chartWidth:u,chartHeight:d,margin:f}){let p=(0,J.useRef)(null),{tooltipData:m,tooltipLeft:h,tooltipTop:ee,tooltipOpen:te,showTooltip:g,hideTooltip:_}=ve(),v=n===`vertical`,y=e?.length||0,b=y*Qe+(y-1)*$e,x=(0,J.useMemo)(function(){return We(e,v,i,a)},[e,i,a,v]),S=v?o??x:x,C=S.length,w=(0,J.useMemo)(function(){return Je({chartWidth:u,chartHeight:d,margin:f,numGroups:C,totalBarWidth:b,minGapBetweenGroups:et,isVertical:v})},[u,d,f,C,b,v]),{innerWidth:T,innerHeight:E}=w,{paddingInner:D,paddingOuter:ne}=(0,J.useMemo)(function(){return Ye({innerWidth:T,innerHeight:E,numGroups:C,totalBarWidth:b,minGapBetweenGroups:et,isVertical:v})},[T,E,C,b,v]),O=(0,J.useMemo)(function(){return ie({domain:S,range:v?[0,T]:[0,E],paddingInner:v?D:0,paddingOuter:v?ne:0})},[S,T,E,D,ne,v]),k=(0,J.useMemo)(function(){let t;if(v&&s&&typeof s[0]==`number`)t=s;else if(!v&&o)t=o;else{let n=e?.flatMap(e=>e.data.map(e=>v?a(e):i(e)))||[];t=[0,Math.max(...n,0)]}let n;return n=v?[E,0]:r?[T,0]:[0,T],ce({domain:t,range:n,nice:!0})},[e,i,a,E,T,o,s,v,r]),A=v?O:k,j=v?k:O,re=(0,J.useMemo)(function(){return q(c)},[c]),ae=(0,J.useMemo)(function(){return q(l)},[l]),oe=(0,J.useCallback)(function(n){let o=p.current?.getBoundingClientRect();if(!o)return;let{tooltipLeft:s,tooltipTop:c,tooltipData:l}=Xe({isVertical:v,rtl:r,groupIndex:n,series:e,categoryIndexById:t,categoryValues:x,xScale:A,yScale:j,categoryScale:O,valueScale:k,innerHeight:E,innerWidth:w.innerWidth,totalBarWidth:b,margin:f,svgWidth:w.svgWidth,svgRect:o,tooltipArrowHeight:tt,xAccessor:i,yAccessor:a});g({tooltipLeft:s,tooltipTop:c,tooltipData:l})},[e,t,A,j,O,x,E,g,i,a,v,b,k,f,r,w]),M=(0,J.useCallback)(function(){_()},[_]);return{svgRef:p,isVertical:v,barWidth:Qe,barPadding:$e,margin:f,categoryValues:x,categoryDomain:S,numSeries:y,totalBarWidth:b,dimensions:w,categoryScale:O,valueScale:k,xScale:A,yScale:j,formatXTick:re,formatYTick:ae,handleBarHover:oe,handleBarLeave:M,tooltip:{tooltipData:m,tooltipLeft:h,tooltipTop:ee,tooltipOpen:te}}}var J,Qe,$e,et,tt;function nt(){return(nt=t((()=>{J=r(),re(),oe(),ye(),Qe=12,$e=4,et=24,tt=8})))()}function rt(e){let{seriesValue:t,categoryIndex:n,seriesColor:r,seriesIndex:i,numSeries:a,categoryValues:o,isVertical:s,rtl:c,xScale:l,yScale:u,innerHeight:d,innerWidth:f,barWidth:p,barPadding:m,totalBarWidth:h,categoryScale:te,xAccessor:g,yAccessor:_}=e,v=c?a-1-i:i,y=(te.bandwidth()-h)/2,b=c?[...o].reverse():o;return(0,Z.jsx)(Z.Fragment,{children:b.map(function(e){let i=Ke(n,e);if(!i)return null;let a=s?g(i):_(i),o=t.categoryColors?.[a],h=ee(o)?T(o):r;if(s){let n=_(i);if(n===null)return null;let r=l(e)||0,a=(c?f-r-te.bandwidth():r)+y+v*(p+m),o=u(n),s=d-o;return(0,Z.jsx)(I,{x:a,y:o,width:p,height:s,fill:h,opacity:t.opacity??1,rx:8},`bar-${t.id}-${e}`)}let b=g(i);if(b===null)return null;let x=u(e)||0,S=l(b),C=c?S:0,w=c?f-S:S,E=x+y+v*(p+m);return(0,Z.jsx)(I,{x:C,y:E,width:w,height:p,fill:h,opacity:t.opacity??1,rx:8},`bar-${t.id}-${e}`)})})}function Y(e){let{orientation:t=`vertical`,height:n,width:r,xTickMarks:i,yTickMarks:a,xLabelsOrientation:o=`auto`,xAccessor:l=y,yAccessor:u=te,series:d,xGridlines:f,yGridlines:m=!0,xBaseline:g,yBaseline:x,xLabels:C=!0,yLabels:w=!0,yAxisTitle:E=``,xAxisTitle:D=``,desc:k,legendPosition:A,xTickFormat:j,yTickFormat:re,tooltip:ie=!0,tooltipValueFormatter:ae,renderTooltip:oe,xNumTicks:M,yNumTicks:se,xDomain:ce,yDomain:ue,"aria-label":de,className:fe}=e,{direction:me}=s(),N=me===`rtl`,{parentRef:ve,chartWidth:ye,chartHeight:P,margin:F,scrollLeft:I,scrollTop:be,xAxisRef:xe,yAxisRef:Se,xLabelsVertical:we,yAxisRect:L}=S({xLabelsOrientation:o}),R=b(d),z=(0,X.useMemo)(function(){return t===`vertical`?l:u},[t,l,u]),Ee=(0,X.useMemo)(function(){let e=new Map;for(let t of R)e.set(t.id,Ge(t.data,z));return e},[R,z]),{svgRef:De,isVertical:B,barWidth:Oe,barPadding:Ae,categoryValues:je,numSeries:Me,totalBarWidth:Ne,dimensions:Pe,categoryScale:V,xScale:H,yScale:U,formatXTick:Fe,formatYTick:Ie,handleBarHover:Le,handleBarLeave:Re,tooltip:{tooltipData:ze,tooltipLeft:Be,tooltipTop:Ve,tooltipOpen:He}}=Ze({series:R,categoryIndexById:Ee,orientation:t,rtl:N,xAccessor:l,yAccessor:u,xDomain:ce,yDomain:ue,xTickFormat:j,yTickFormat:re,chartWidth:ye,chartHeight:P,margin:F}),{innerWidth:W,innerHeight:Ue,svgWidth:K,svgHeight:We}=Pe,Ke=B?u:l,Je=(0,X.useRef)(new Map),Ye=(0,X.useMemo)(function(){return qe(Je.current,R.map(function(e){return e.id}))},[R]);at(function(){Je.current=Ye},[Ye]);let q=(0,X.useMemo)(function(){return R.map(function(e){let{colorIndex:t,categoryColors:n,id:r}=e,i=ee(t)?t:Ye.get(r)??0,a=T(i),o=n?function(e){let t=z(e),r=n[t];return ee(r)?T(r):a}:void 0;return{...e,_resolvedColor:a,_resolveDatumColor:o}})},[R,z,Ye]),Xe=(0,X.useCallback)(function(e){if(oe){let t=q.map(function(t){let n=e.datumByKey[t.id]?.datum,r=(n?t._resolveDatumColor?.(n):void 0)??t._resolvedColor;return{id:t.id,name:t.name,opacity:t.opacity,tooltipMetadata:t.tooltipMetadata,datum:n,color:r}}),n=t.find(function(e){return e.datum!=null})?.datum,r=oe({hoveredCategory:n==null?void 0:z(n),series:t});return r==null||typeof r==`boolean`?null:(0,Z.jsx)(ge,{children:r})}return(0,Z.jsx)(_e,{tooltipData:e,showArrow:!0,formatValue:ae??function(e){return String(Ke(e)??``)},series:q})},[oe,q,z,Ke,ae]),J=_(A,R.length),Qe=ie&&He&&ze&&typeof Ve==`number`&&typeof Be==`number`?Xe(ze):null;function $e(e,t){let n=N?je.length-1-t:t,r=B?H(e)||0:void 0,i=B?V.step():Math.max(W,20),a=B?i-V.bandwidth():0,o=0;B&&N?o=W-r-V.bandwidth()-a/2:B&&(o=r-a/2);let s=B?Math.max(Ue,20):V.step(),l=B?void 0:U(e)||0,u=B?0:V.step()-V.bandwidth(),d=B?void 0:l-u/2;return(0,Z.jsx)(ne,{className:c(G.barGroup),left:B?o:void 0,top:B?void 0:d,tabIndex:0,role:`group`,children:(0,Z.jsx)(`rect`,{x:0,y:0,width:Math.max(i,36),height:s,fill:`transparent`,onPointerEnter:()=>Le(n),onPointerLeave:Re})},`group-${e}`)}return(0,Z.jsxs)(h,{direction:`row`,dir:me,className:c(G.chart,fe),"data-legend-position":J||void 0,"data-x-labels":C?`true`:void 0,"data-y-labels":w?`true`:void 0,"data-x-labels-vertical":we?`true`:void 0,"data-x-baseline":g?`true`:void 0,"data-y-baseline":x?`true`:void 0,"data-x-tick-marks":i?`true`:void 0,"data-y-tick-marks":a?`true`:void 0,"data-x-gridlines":f?`true`:void 0,"data-y-gridlines":m?`true`:void 0,style:{"--chart-width":r===void 0?void 0:`${r}px`,"--chart-height":n===void 0?void 0:`${n}px`},children:[E&&(0,Z.jsx)(pe,{axis:`y`,title:E}),(0,Z.jsxs)(h,{direction:`column`,flex:1,className:G.wrapper,children:[J===`top`&&(0,Z.jsx)(he,{series:q,className:G.legend,alignSelf:`center`}),(0,Z.jsx)(p,{ref:ve,dir:me,className:G.area,children:R&&ye>0&&P>0&&(0,Z.jsxs)(`svg`,{ref:De,width:K,height:We,"aria-label":de,role:`img`,...k?{"aria-describedby":`barchart-desc`}:{},children:[k&&(0,Z.jsx)(`desc`,{id:`barchart-desc`,children:k}),(0,Z.jsxs)(ne,{top:F.top,left:F.left,children:[m&&(0,Z.jsx)(O,{scale:U,width:W,className:G.rows}),f&&(0,Z.jsx)(le,{scale:H,height:Ue,className:G.columns}),B&&(g||i||C)&&(0,Z.jsx)(ke,{axisClassName:G.axisX,axisLineClassName:G.baseline,tickClassName:G.tickMark,innerRef:xe,top:Ue,scale:H,numTicks:M,tickLength:8,hideAxisLine:!g,tickFormat:Fe,tickLabelProps:we?v(N):void 0}),!B&&(x||a||w)&&!N&&(0,Z.jsx)(Ce,{axisClassName:G.axisY,axisLineClassName:G.baseline,tickClassName:G.tickMark,innerRef:Se,scale:U,tickLength:8,numTicks:se,hideAxisLine:!x,tickFormat:Ie}),!B&&(x||a||w)&&N&&(0,Z.jsx)(Te,{axisClassName:G.axisY,axisLineClassName:G.baseline,tickClassName:G.tickMark,innerRef:Se,left:W,scale:U,tickLength:8,numTicks:se,hideAxisLine:!x,tickFormat:Ie}),q.map((e,t)=>(0,Z.jsx)(rt,{seriesValue:e,categoryIndex:Ee.get(e.id)??new Map,seriesColor:e._resolvedColor,seriesIndex:t,numSeries:Me,categoryValues:je,isVertical:B,rtl:N,xScale:H,yScale:U,innerHeight:Ue,innerWidth:W,barWidth:Oe,barPadding:Ae,totalBarWidth:Ne,categoryScale:V,xAccessor:l,yAccessor:u},e.id)),(N?[...je].reverse():je).map($e)]}),B&&(x||a||w)&&!N&&(0,Z.jsxs)(Z.Fragment,{children:[L&&(0,Z.jsx)(`rect`,{x:I,y:F.top+L.y,width:F.left,height:L.height,className:G.axisBackground}),(0,Z.jsx)(`g`,{transform:`translate(${F.left+I}, ${F.top})`,children:(0,Z.jsx)(Ce,{axisClassName:G.axisY,axisLineClassName:G.baseline,tickClassName:G.tickMark,innerRef:Se,scale:U,tickLength:8,numTicks:se,hideAxisLine:!x,tickFormat:Ie})})]}),B&&(x||a||w)&&N&&(0,Z.jsxs)(Z.Fragment,{children:[L&&(0,Z.jsx)(`rect`,{x:K-F.right+I,y:F.top+L.y,width:F.right,height:L.height,className:G.axisBackground}),(0,Z.jsx)(`g`,{transform:`translate(${K-F.right+I}, ${F.top})`,children:(0,Z.jsx)(Te,{axisClassName:G.axisY,axisLineClassName:G.baseline,tickClassName:G.tickMark,innerRef:Se,scale:U,tickLength:8,numTicks:se,tickFormat:Ie,tickLabelProps:function(){return{textAnchor:`end`,dy:`.32em`}}})})]}),!B&&(g||i||C)&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(`rect`,{x:0,y:be+P-F.bottom,width:K,height:F.bottom,className:G.axisBackground}),(0,Z.jsx)(`g`,{transform:`translate(${F.left}, ${be+P-F.bottom})`,children:(0,Z.jsx)(ke,{axisClassName:G.axisX,axisLineClassName:G.baseline,tickClassName:G.tickMark,innerRef:xe,scale:H,numTicks:M,tickLength:8,tickFormat:Fe,tickLabelProps:we?v(N):void 0})})]})]})}),D&&(0,Z.jsx)(pe,{axis:`x`,title:D}),J===`bottom`&&(0,Z.jsx)(he,{series:q,className:G.legend,alignSelf:`center`})]}),Qe!=null&&(0,it.createPortal)((0,Z.jsx)(`div`,{className:G.tooltipContainer,style:{top:Ve,left:Be},children:Qe}),document.body)]})}var X,it,Z,at;function Q(){return(Q=t((()=>{g(),X=r(),x(),C(),w(),Ne(),z(),Oe(),fe(),ae(),se(),me(),N(),m(),f(),it=a(),Ue(),E(),Se(),l(),o(),nt(),Z=i(),at=typeof window<`u`?X.useLayoutEffect:X.useEffect})))()}var ot;function st(){return(st=t((()=>{ot=[{name:`Jupiter`,radius:10.97,distance:0},{name:`Saturn`,radius:9.14,distance:0},{name:`Uranus`,radius:3.98,distance:0},{name:`Neptune`,radius:3.86,distance:0},{name:`Earth`,radius:1,distance:0},{name:`Venus`,radius:.95,distance:0},{name:`Mars`,radius:.532,distance:0},{name:`Mercury`,radius:.383,distance:0},{name:`Pluto`,radius:.181,distance:0},{name:`11 Com b`,radius:12.64,distance:110.6},{name:`11 UMi b`,radius:12.89,distance:119.5},{name:`14 And b`,radius:13.18,distance:76.4},{name:`14 Her b`,radius:13.24,distance:18.1},{name:`16 Cyg B b`,radius:13.69,distance:21.41},{name:`18 Del b`,radius:12.9,distance:73.1},{name:`1RXS1609 b`,radius:19.04,distance:145},{name:`24 Sex b`,radius:13.62,distance:74.8},{name:`24 Sex c`,radius:13.99,distance:74.8},{name:`2M 0103(AB) b`,radius:12.74,distance:47.2},{name:`2M 0122-2439 b`,radius:12.74,distance:36},{name:`2M 044144 b`,radius:13.04,distance:140},{name:`2M 0746+20 b`,radius:10.86,distance:12.21},{name:`2M 2140+16 b`,radius:10.3,distance:25},{name:`2M 2206-20 b`,radius:14.56,distance:26.67},{name:`2M1207 b`,radius:13.31,distance:52.4},{name:`30 Ari B b`,radius:12.92,distance:39.4},{name:`4 Uma b`,radius:13.06,distance:78.5},{name:`42 Dra b`,radius:13.32,distance:97.3},{name:`47 Uma b`,radius:13.51,distance:13.97},{name:`47 Uma c`,radius:14.21,distance:13.97},{name:`47 Uma d`,radius:13.7,distance:13.97},{name:`51 Peg b`,radius:14.28,distance:14.7},{name:`55 Cnc b`,radius:14.03,distance:12.34},{name:`55 Cnc c`,radius:8.48,distance:12.34},{name:`55 Cnc d`,radius:13.33,distance:12.34},{name:`55 Cnc e`,radius:1.99,distance:12.34},{name:`55 Cnc f`,radius:7.75,distance:12.34},{name:`6 Lyn b`,radius:13.53,distance:56.9},{name:`61 Vir b`,radius:1.89,distance:8.52},{name:`61 Vir c`,radius:4.63,distance:8.52},{name:`61 Vir d`,radius:5.26,distance:8.52},{name:`7 CMa b`,radius:13.5,distance:19.75},{name:`70 Vir b`,radius:13.09,distance:22},{name:`75 Cet b`,radius:13.37,distance:81.5},{name:`81 Cet b`,radius:13.19,distance:97.2},{name:`91 Aqr b`,radius:13.41,distance:45.9},{name:`AB Pic b`,radius:12.79,distance:47.3},{name:`alf Ari b`,radius:13.66,distance:20.2},{name:`alf Cen B b`,radius:1.1,distance:1.3},{name:`BD +48 738 b`,radius:13.9,distance:null},{name:`BD+15 2940 b`,radius:13.81,distance:585},{name:`BD+20 274 c`,radius:13.22,distance:null},{name:`BD-061339 b`,radius:3.29,distance:20},{name:`BD-061339 c`,radius:9.22,distance:20},{name:`BD-082823 b`,radius:4.04,distance:42.2},{name:`BD-082823 c`,radius:14.44,distance:42.2},{name:`BD-10 3166 b`,radius:14.26,distance:66},{name:`BD-17 63 b`,radius:13.2,distance:34.6},{name:`BD14 4559 b`,radius:13.75,distance:50},{name:`BD20 2457 b`,radius:12.6,distance:200},{name:`BD20 2457 c`,radius:12.82,distance:200},{name:`beta Pic b`,radius:13.07,distance:19.3},{name:`CD-35 2722 b`,radius:12.44,distance:21.3},{name:`CFBDS 1458 b`,radius:13.1,distance:23.1},{name:`CHXR 73 b`,radius:12.78,distance:null},{name:`CoRoT-1 b`,radius:16.69,distance:460},{name:`CoRoT-10 b`,radius:10.86,distance:345},{name:`CoRoT-11 b`,radius:16.02,distance:560},{name:`CoRoT-12 b`,radius:16.13,distance:1150},{name:`CoRoT-13 b`,radius:9.91,distance:1310},{name:`CoRoT-14 b`,radius:12.21,distance:1340},{name:`CoRoT-16 b`,radius:13.1,distance:840},{name:`CoRoT-17 b`,radius:11.42,distance:920},{name:`CoRoT-18 b`,radius:14.67,distance:870},{name:`CoRoT-19 b`,radius:14.45,distance:800},{name:`CoRoT-2 b`,radius:16.41,distance:300},{name:`CoRoT-20 b`,radius:9.41,distance:1230},{name:`CoRoT-21 b`,radius:14.56,distance:null},{name:`CoRoT-23 b`,radius:12.1,distance:600},{name:`CoRoT-25 b`,radius:12.1,distance:1e3},{name:`CoRoT-26 b`,radius:14.11,distance:1670},{name:`CoRoT-3 b`,radius:11.31,distance:680},{name:`CoRoT-4 b`,radius:13.33,distance:null},{name:`CoRoT-5 b`,radius:14.9,distance:400},{name:`CoRoT-6 b`,radius:13.06,distance:null},{name:`CoRoT-7 b`,radius:1.67,distance:150},{name:`CoRoT-7 c`,radius:2.43,distance:150},{name:`CoRoT-8 b`,radius:6.37,distance:380},{name:`CoRoT-9 b`,radius:10.53,distance:460},{name:`CT Cha b`,radius:24.64,distance:165},{name:`DH Tau b`,radius:12.81,distance:null},{name:`DP Leo b`,radius:13.07,distance:null},{name:`eps CrB b`,radius:13.02,distance:67.9},{name:`eps Eridani b`,radius:13.73,distance:3.2},{name:`eps Tau b`,radius:13.03,distance:45},{name:`Fomalhaut b`,radius:13.61,distance:7.7},{name:`FU Tau b`,radius:12.74,distance:140},{name:`gamma 1 Leo b`,radius:12.97,distance:38.5},{name:`gamma Cephei b`,radius:13.65,distance:13.79},{name:`GJ 1214 b`,radius:2.67,distance:13},{name:`GJ 163 b`,radius:3.71,distance:15},{name:`GJ 163 c`,radius:2.43,distance:15},{name:`Gj 163 d`,radius:5.58,distance:15},{name:`GJ 176 b`,radius:2.43,distance:9.42},{name:`GJ 3021 b`,radius:13.38,distance:17.62},{name:`GJ 317 b`,radius:13.66,distance:15.1},{name:`GJ 317 c`,radius:13.61,distance:15.1},{name:`GJ 328 b`,radius:13.49,distance:19.8},{name:`GJ 3470 b`,radius:4.19,distance:30.7},{name:`GJ 3634 b`,radius:2.2,distance:19.8},{name:`GJ 433 b`,radius:2.01,distance:9.04},{name:`GJ 433 c`,radius:7.63,distance:9.04},{name:`GJ 436 b`,radius:4.09,distance:10.2},{name:`GJ 504 b`,radius:13.24,distance:17.56},{name:`GJ 667C b`,radius:1.95,distance:7.23},{name:`GJ 667C c`,radius:1.74,distance:7.23},{name:`GJ 667C d`,radius:2.19,distance:7.23},{name:`GJ 667C e`,radius:1.52,distance:7.23},{name:`GJ 667C f`,radius:1.52,distance:7.23},{name:`GJ 667C g`,radius:1.93,distance:7.23},{name:`GJ 674 b`,radius:3.62,distance:4.54},{name:`GJ 676A b`,radius:13.21,distance:16.45},{name:`GJ 676A c`,radius:13.37,distance:16.45},{name:`GJ 676A d`,radius:1.9,distance:16.45},{name:`GJ 676A e`,radius:3.87,distance:16.45},{name:`GJ 832 b`,radius:14.13,distance:4.94},{name:`GJ 849 b`,radius:13.97,distance:9.1},{name:`GJ 849 c`,radius:13.98,distance:9.1},{name:`Gl 179 b`,radius:14.02,distance:12.3},{name:`Gl 581 b`,radius:4.29,distance:6.21},{name:`Gl 581 c`,radius:1.94,distance:6.21},{name:`Gl 581 d`,radius:2.05,distance:6.21},{name:`Gl 581 e`,radius:1.27,distance:6.21},{name:`Gl 649 b`,radius:14.44,distance:10.34},{name:`Gl 649 c`,radius:3.49,distance:10.34},{name:`Gl 86 b`,radius:13.31,distance:10.9},{name:`Gliese 876 b`,radius:13.56,distance:4.7},{name:`Gliese 876 c`,radius:14.08,distance:4.7},{name:`Gliese 876 d`,radius:2.15,distance:4.7},{name:`Gliese 876 e`,radius:4.09,distance:4.7},{name:`GQ Lup b`,radius:20.16,distance:140},{name:`GSC 06214-00210 b`,radius:12.69,distance:145},{name:`HAT-P-1 b`,radius:14.77,distance:139},{name:`HAT-P-11 b`,radius:4.73,distance:38},{name:`HAT-P-12 b`,radius:10.69,distance:142.5},{name:`HAT-P-13 b`,radius:14.34,distance:214},{name:`HAT-P-13 c`,radius:12.76,distance:214},{name:`HAT-P-14 b`,radius:13.44,distance:205},{name:`HAT-P-15 b`,radius:12.01,distance:190},{name:`HAT-P-16 b`,radius:14.44,distance:235},{name:`HAT-P-17 b`,radius:11.31,distance:90},{name:`HAT-P-17 c`,radius:13.77,distance:90},{name:`HAT-P-18 b`,radius:11.09,distance:166},{name:`HAT-P-19 b`,radius:12.68,distance:215},{name:`HAT-P-2 b`,radius:10.65,distance:118},{name:`HAT-P-20 b`,radius:9.71,distance:70},{name:`HAT-P-21 b`,radius:11.47,distance:254},{name:`HAT-P-22 b`,radius:12.1,distance:82},{name:`HAT-P-23 b`,radius:15.32,distance:393},{name:`HAT-P-24 b`,radius:13.91,distance:306},{name:`HAT-P-25 b`,radius:13.33,distance:297},{name:`HAT-P-26 b`,radius:6.32,distance:134},{name:`HAT-P-27-WASP-40 b`,radius:11.82,distance:204},{name:`HAT-P-28 b`,radius:13.57,distance:395},{name:`HAT-P-29 b`,radius:12.4,distance:322},{name:`HAT-P-3 b`,radius:9.26,distance:130},{name:`HAT-P-30-WASP-51 b`,radius:15.01,distance:193},{name:`HAT-P-31 b`,radius:11.98,distance:354},{name:`HAT-P-32 b`,radius:22.81,distance:320},{name:`HAT-P-33 b`,radius:20.46,distance:419},{name:`HAT-P-34 b`,radius:12.4,distance:257},{name:`HAT-P-35 b`,radius:14.92,distance:535},{name:`HAT-P-36 b`,radius:14.16,distance:317},{name:`HAT-P-37 b`,radius:13.19,distance:411},{name:`HAT-P-38 b`,radius:9.24,distance:249},{name:`HAT-P-39 b`,radius:17.6,distance:642},{name:`HAT-P-4 b`,radius:14.22,distance:310},{name:`HAT-P-40 b`,radius:19.38,distance:501},{name:`HAT-P-41 b`,radius:17.12,distance:311},{name:`HAT-P-42 b`,radius:14.3,distance:447},{name:`HAT-P-43 b`,radius:14.37,distance:543},{name:`HAT-P-44 b`,radius:14.34,distance:374},{name:`HAT-P-44 c`,radius:13.65,distance:374},{name:`HAT-P-45 b`,radius:15.97,distance:305},{name:`HAT-P-46 b`,radius:14.38,distance:296},{name:`HAT-P-46 c`,radius:13.55,distance:296},{name:`HAT-P-5 b`,radius:14.02,distance:340},{name:`HAT-P-6 b`,radius:14.9,distance:200},{name:`HAT-P-7 b`,radius:15.92,distance:320},{name:`HAT-P-8 b`,radius:16.8,distance:230},{name:`HAT-P-9 b`,radius:15.68,distance:480},{name:`HATS-1 b`,radius:14.58,distance:303},{name:`HATS-2 b`,radius:13.08,distance:360},{name:`HATS-3 b`,radius:15.47,distance:453},{name:`HD 100655 b`,radius:13.69,distance:122},{name:`HD 100777 b`,radius:13.86,distance:52.8},{name:`HD 10180 c`,radius:3.85,distance:39.4},{name:`HD 10180 d`,radius:3.62,distance:39.4},{name:`HD 10180 e`,radius:5.54,distance:39.4},{name:`HD 10180 f`,radius:5.39,distance:39.4},{name:`HD 10180 g`,radius:5.06,distance:39.4},{name:`HD 10180 h`,radius:9.38,distance:39.4},{name:`HD 101930 b`,radius:11.69,distance:30.49},{name:`HD 102117 b`,radius:8.56,distance:42},{name:`HD 102195 b`,radius:14.3,distance:28.98},{name:`HD 102272 b`,radius:13.14,distance:360},{name:`HD 102272 c`,radius:13.5,distance:360},{name:`HD 102329 b`,radius:13.14,distance:158},{name:`HD 102365 b`,radius:4.29,distance:9.24},{name:`HD 102956 b`,radius:13.94,distance:126},{name:`HD 103197 b`,radius:6.25,distance:49.3},{name:`HD 103774 b`,radius:14.32,distance:55},{name:`HD 104067 b`,radius:8.95,distance:20.8},{name:`HD 104985 b`,radius:13.11,distance:102},{name:`HD 106252 b`,radius:13.03,distance:37.44},{name:`HD 106270 b`,radius:12.87,distance:84.9},{name:`HD 10647 b`,radius:13.96,distance:17.3},{name:`HD 106515A b`,radius:12.87,distance:35.2},{name:`HD 10697 b`,radius:13.11,distance:32.56},{name:`HD 107148 b`,radius:9.57,distance:51.3},{name:`HD 108147 b`,radius:10.81,distance:38.57},{name:`HD 108863 b`,radius:13.5,distance:139},{name:`HD 108874 b`,radius:13.79,distance:68.5},{name:`HD 108874 c`,radius:13.92,distance:68.5},{name:`HD 109246 b`,radius:14.05,distance:65.6},{name:`HD 109271 b`,radius:4.85,distance:62},{name:`HD 109271 c`,radius:5.87,distance:62},{name:`HD 109749 b`,radius:11.25,distance:59},{name:`HD 110014 b`,radius:12.87,distance:90},{name:`HD 111232 b`,radius:13.08,distance:29},{name:`HD 113337 b`,radius:13.4,distance:36.9},{name:`HD 113538 b`,radius:11.02,distance:15.8},{name:`HD 113538 c`,radius:14.08,distance:15.8},{name:`HD 114386 b`,radius:13.83,distance:28},{name:`HD 114386 c`,radius:13.78,distance:28},{name:`HD 114729 b`,radius:14.01,distance:35},{name:`HD 114762 b`,radius:12.87,distance:39.46},{name:`HD 114783 b`,radius:13.93,distance:20.4},{name:`HD 11506 b`,radius:13.37,distance:53.82},{name:`HD 11506 c`,radius:14.02,distance:53.82},{name:`HD 116029 b`,radius:13.59,distance:123.2},{name:`HD 117207 b`,radius:13.6,distance:33},{name:`HD 117618 b`,radius:8.73,distance:38},{name:`HD 117618 c`,radius:10.1,distance:38},{name:`HD 118203 b`,radius:13.59,distance:88.6},{name:`HD 11964 b`,radius:14.14,distance:33.98},{name:`HD 11964 c`,radius:5.54,distance:33.98},{name:`HD 11977 b`,radius:13.09,distance:66.5},{name:`HD 120084 b`,radius:13.19,distance:97.7},{name:`HD 121504 b`,radius:13.84,distance:44.37},{name:`HD 122430 b`,radius:13.34,distance:135},{name:`HD 125595 b`,radius:3.89,distance:27.4},{name:`HD 125612 b`,radius:13.43,distance:52.82},{name:`HD 125612 c`,radius:4.66,distance:52.82},{name:`HD 125612 d`,radius:13.05,distance:52.82},{name:`HD 126525 b`,radius:9.93,distance:38.1},{name:`HD 12661 b`,radius:13.55,distance:37.16},{name:`HD 12661 c`,radius:13.72,distance:37.16},{name:`HD 126614 b`,radius:14.37,distance:72.4},{name:`HD 128311 b`,radius:13.57,distance:16.6},{name:`HD 128311 c`,radius:13.4,distance:16.6},{name:`HD 129445 b`,radius:13.71,distance:67.61},{name:`HD 130322 b`,radius:13.92,distance:30},{name:`HD 131496 b`,radius:13.57,distance:110},{name:`HD 13189 b`,radius:12.77,distance:185},{name:`HD 132406 b`,radius:13.16,distance:71},{name:`HD 132563B b`,radius:13.75,distance:96},{name:`HD 134060 b`,radius:3.52,distance:24.2},{name:`HD 134060 c`,radius:7.95,distance:24.2},{name:`HD 134606 b`,radius:2.57,distance:26.5},{name:`HD 134606 c`,radius:3.69,distance:26.5},{name:`HD 134606 d`,radius:7.03,distance:26.5},{name:`HD 134987 b`,radius:13.72,distance:22.2},{name:`HD 134987 c`,radius:14.02,distance:22.2},{name:`HD 136352 b`,radius:1.92,distance:14.8},{name:`HD 136352 c`,radius:3.56,distance:14.8},{name:`HD 136352 d`,radius:3.22,distance:14.8},{name:`HD 136418 b`,radius:13.61,distance:98.2},{name:`HD 137388 b`,radius:9.9,distance:38},{name:`HD 13808 b`,radius:3.37,distance:28.6},{name:`HD 13808 c`,radius:3.57,distance:28.6},{name:`HD 13908 b`,radius:13.93,distance:71.2},{name:`HD 13908 c`,radius:13.14,distance:71.2},{name:`HD 13931 b`,radius:13.64,distance:44.2},{name:`HD 139357 b`,radius:12.92,distance:121.4},{name:`HD 141937 b`,radius:12.93,distance:33.46},{name:`HD 142 b`,radius:13.82,distance:20.6},{name:`HD 142 c`,radius:13.19,distance:20.6},{name:`HD 142022 A b`,radius:13.2,distance:35.87},{name:`HD 142245 b`,radius:13.64,distance:109.5},{name:`HD 142415 b`,radius:13.71,distance:34.2},{name:`HD 143361 b`,radius:13.42,distance:59.35},{name:`HD 145377 b`,radius:13.15,distance:57.7},{name:`HD 145457 b`,radius:13.45,distance:126},{name:`HD 1461 b`,radius:2.3,distance:23.4},{name:`HD 1461 c`,radius:2.03,distance:23.4},{name:`HD 147018 b`,radius:13.59,distance:42.96},{name:`HD 147018 c`,radius:13.09,distance:42.96},{name:`HD 147513 b`,radius:13.84,distance:12.9},{name:`HD 148156 b`,radius:14,distance:53.05},{name:`HD 148427 b`,radius:13.94,distance:59.3},{name:`HD 149026 b`,radius:8.04,distance:78.9},{name:`HD 149143 b`,radius:13.79,distance:63},{name:`HD 1502 b`,radius:13.42,distance:159},{name:`HD 150433 b`,radius:8.45,distance:29.6},{name:`HD 150706 b`,radius:13.48,distance:27.2},{name:`HD 152079 b`,radius:13.43,distance:85.17},{name:`HD 152581 b`,radius:13.74,distance:186},{name:`HD 153950 b`,radius:13.48,distance:49.6},{name:`HD 154088 b`,radius:2.06,distance:17.8},{name:`HD 154345 b`,radius:13.93,distance:18.06},{name:`HD 154672 b`,radius:13.21,distance:65.8},{name:`HD 154857 b`,radius:13.66,distance:68.5},{name:`HD 155358 b`,radius:14,distance:43},{name:`HD 155358 c`,radius:14.02,distance:43},{name:`HD 156279 b`,radius:12.93,distance:36.6},{name:`HD 156411 b`,radius:14.06,distance:55.1},{name:`HD 156668 b`,radius:1.72,distance:24.5},{name:`HD 157172 b`,radius:7,distance:31.9},{name:`HD 158038 b`,radius:13.66,distance:103.6},{name:`HD 159243 b`,radius:13.81,distance:69.2},{name:`HD 159243 c`,radius:13.57,distance:69.2},{name:`HD 159868 b`,radius:13.59,distance:52.7},{name:`HD 159868 c`,radius:14.07,distance:52.7},{name:`HD 16141 b`,radius:9.7,distance:35.9},{name:`HD 16175 b`,radius:13.27,distance:59.8},{name:`HD 162020 b`,radius:12.76,distance:31.26},{name:`HD 163607 b`,radius:14.05,distance:69},{name:`HD 163607 c`,radius:13.55,distance:69},{name:`HD 16417 b`,radius:5.13,distance:25.5},{name:`HD 164509 b`,radius:14.26,distance:52},{name:`HD 164604 b`,radius:13.48,distance:38},{name:`HD 164922 b`,radius:14.4,distance:21.93},{name:`HD 166724 b`,radius:13.3,distance:42.3},{name:`HD 167042 b`,radius:13.71,distance:50},{name:`HD 168443 b`,radius:13.03,distance:37.38},{name:`HD 168443 c`,radius:12.69,distance:37.38},{name:`HD 168746 b`,radius:10.07,distance:43.12},{name:`HD 1690 b`,radius:13.12,distance:319},{name:`HD 169830 b`,radius:13.45,distance:36.32},{name:`HD 169830 c`,radius:13.3,distance:36.32},{name:`HD 170469 b`,radius:14.11,distance:64.97},{name:`HD 17092 b`,radius:13.25,distance:109},{name:`HD 171028 b`,radius:13.62,distance:90},{name:`HD 171238 b`,radius:13.5,distance:50.28},{name:`HD 17156 b`,radius:12.26,distance:78.24},{name:`HD 173416 b`,radius:13.48,distance:135},{name:`HD 175167 b`,radius:13.02,distance:67.02},{name:`HD 175541 b`,radius:14.15,distance:128},{name:`HD 176051 b`,radius:13.74,distance:14.99},{name:`HD 177830 b`,radius:13.75,distance:59},{name:`HD 177830 c`,radius:7.93,distance:59},{name:`HD 178911 B b`,radius:13.11,distance:46.73},{name:`HD 179079 b`,radius:5.58,distance:63.69},{name:`HD 179949 b`,radius:13.95,distance:27},{name:`HD 180314 b`,radius:12.58,distance:132},{name:`HD 180902 b`,radius:13.71,distance:110},{name:`HD 181342 b`,radius:13.39,distance:110.6},{name:`HD 181433 b`,radius:2.3,distance:26.15},{name:`HD 181433 c`,radius:14.13,distance:26.15},{name:`HD 181433 d`,radius:14.21,distance:26.15},{name:`HD 181720 b`,radius:14.39,distance:56},{name:`HD 183263 b`,radius:13.35,distance:53},{name:`HD 183263 c`,radius:13.33,distance:53},{name:`HD 185269 b`,radius:13.95,distance:47},{name:`HD 187085 b`,radius:14.06,distance:44.98},{name:`HD 187123 b`,radius:14.23,distance:50},{name:`HD 187123 c`,radius:13.62,distance:50},{name:`HD 18742 b`,radius:13.48,distance:135},{name:`HD 188015 b`,radius:13.82,distance:52.6},{name:`HD 189567 b`,radius:3.32,distance:17.7},{name:`HD 189733 b`,radius:12.75,distance:19.3},{name:`HD 190360 b`,radius:13.74,distance:15.89},{name:`HD 190360 c`,radius:4.61,distance:15.89},{name:`HD 190647 b`,radius:13.64,distance:54.2},{name:`HD 190984 b`,radius:13.42,distance:103},{name:`HD 192263 b`,radius:14.07,distance:19.9},{name:`HD 192310 b`,radius:4.43,distance:8.82},{name:`HD 192310 c`,radius:5.38,distance:8.82},{name:`HD 192699 b`,radius:13.51,distance:67},{name:`HD 195019 b`,radius:13.34,distance:37.36},{name:`HD 196050 b`,radius:13.46,distance:46.9},{name:`HD 196067 b`,radius:13.01,distance:44.3},{name:`HD 196885 A b`,radius:13.44,distance:33},{name:`HD 197037 b`,radius:14.03,distance:33},{name:`HD 19994 b`,radius:13.69,distance:22.38},{name:`HD 20003 b`,radius:3.67,distance:43.8},{name:`HD 20003 c`,radius:3.9,distance:43.8},{name:`HD 200964 b`,radius:13.65,distance:68.4},{name:`HD 200964 c`,radius:13.97,distance:68.4},{name:`HD 202206 b`,radius:12.68,distance:46.34},{name:`HD 202206 c`,radius:13.52,distance:46.34},{name:`HD 20367 b`,radius:13.9,distance:27},{name:`HD 2039 b`,radius:13.22,distance:89.8},{name:`HD 204313 b`,radius:13.36,distance:47.37},{name:`HD 204313 c`,radius:4.48,distance:47.37},{name:`HD 204313 d`,radius:13.69,distance:47.37},{name:`HD 204941 b`,radius:10.93,distance:27},{name:`HD 205739 b`,radius:13.78,distance:90.3},{name:`HD 206610 b`,radius:13.57,distance:194},{name:`HD 20781 b`,radius:3.67,distance:35.4},{name:`HD 20781 c`,radius:4.27,distance:35.4},{name:`HD 20782 b`,radius:13.64,distance:36.02},{name:`HD 207832 b`,radius:14.13,distance:54.4},{name:`HD 207832 c`,radius:14,distance:54.4},{name:`HD 20794 b`,radius:1.44,distance:6.06},{name:`HD 20794 c`,radius:1.38,distance:6.06},{name:`HD 20794 d`,radius:1.83,distance:6.06},{name:`HD 208487 b`,radius:14.34,distance:45},{name:`HD 208527 b`,radius:12.86,distance:320.2},{name:`HD 20868 b`,radius:13.62,distance:48.9},{name:`HD 209458 b`,radius:15.46,distance:47},{name:`HD 210277 b`,radius:13.83,distance:21.29},{name:`HD 210702 b`,radius:13.64,distance:56},{name:`HD 212301 b`,radius:14.3,distance:52.7},{name:`HD 212771 b`,radius:13.55,distance:131},{name:`HD 213240 b`,radius:13.26,distance:40.75},{name:`HD 215152 b`,radius:1.45,distance:21.5},{name:`HD 215152 c`,radius:1.52,distance:21.5},{name:`HD 215456 b`,radius:6.35,distance:38},{name:`HD 215456 c`,radius:10.46,distance:38},{name:`HD 215497 b`,radius:2.1,distance:44},{name:`HD 215497 c`,radius:14.44,distance:44},{name:`HD 216435 b`,radius:13.82,distance:33.3},{name:`HD 216437 b`,radius:13.66,distance:26.5},{name:`HD 216770 b`,radius:14.12,distance:38},{name:`HD 21693 b`,radius:3.35,distance:32.4},{name:`HD 21693 c`,radius:4.95,distance:32.4},{name:`HD 217107 b`,radius:13.8,distance:19.72},{name:`HD 217107 c`,radius:13.52,distance:19.72},{name:`HD 217786 b`,radius:12.8,distance:54.8},{name:`HD 218566 b`,radius:9.57,distance:29.94},{name:`HD 219077 b`,radius:12.84,distance:29.35},{name:`HD 219415 b`,radius:13.86,distance:null},{name:`HD 219828 b`,radius:5.01,distance:81.1},{name:`HD 220074 b`,radius:12.81,distance:290.2},{name:`HD 220689 b`,radius:13.83,distance:44.6},{name:`HD 220773 b`,radius:13.76,distance:49},{name:`HD 221287 b`,radius:13.42,distance:52.9},{name:`HD 222155 b`,radius:13.64,distance:49.1},{name:`HD 222582 b`,radius:13.02,distance:42},{name:`HD 224693 b`,radius:14.08,distance:94},{name:`HD 22781 b`,radius:12.78,distance:31.79},{name:`HD 23079 b`,radius:13.51,distance:34.8},{name:`HD 23127 b`,radius:13.74,distance:89.1},{name:`HD 231701 b`,radius:13.89,distance:108.4},{name:`HD 233604 b`,radius:13.03,distance:null},{name:`HD 23596 b`,radius:13,distance:52},{name:`HD 240210 b`,radius:13.07,distance:143},{name:`HD 240237 b`,radius:13.19,distance:1500},{name:`HD 24040 b`,radius:13.31,distance:46.51},{name:`HD 25171 b`,radius:13.95,distance:55},{name:`HD 2638 b`,radius:14.26,distance:53.71},{name:`HD 27442 b`,radius:13.79,distance:18.1},{name:`HD 27631 b`,radius:13.69,distance:45.5},{name:`HD 27894 b`,radius:14.15,distance:42.37},{name:`HD 28185 b`,radius:13.15,distance:39.4},{name:`HD 28254 b`,radius:13.86,distance:56.2},{name:`HD 285507 b`,radius:13.9,distance:41.3},{name:`HD 28678 b`,radius:13.69,distance:227},{name:`HD 290327 b`,radius:13.51,distance:54.9},{name:`HD 2952 b`,radius:13.65,distance:115.2},{name:`HD 30177 b`,radius:13.02,distance:55},{name:`HD 30562 b`,radius:13.81,distance:26.5},{name:`HD 30856 b`,radius:13.66,distance:118.1},{name:`HD 31253 b`,radius:14.25,distance:53.82},{name:`HD 31527 b`,radius:3.58,distance:38.6},{name:`HD 31527 c`,radius:4.28,distance:38.6},{name:`HD 31527 d`,radius:4.38,distance:38.6},{name:`HD 32518 b`,radius:13.43,distance:117.4},{name:`HD 330075 b`,radius:14.15,distance:50.2},{name:`HD 33142 b`,radius:13.81,distance:126},{name:`HD 33283 b`,radius:14.44,distance:86},{name:`HD 33564 b`,radius:12.95,distance:20.98},{name:`HD 34445 b`,radius:14.03,distance:46.5},{name:`HD 3651 b`,radius:9.32,distance:11},{name:`HD 3651 c`,radius:6.46,distance:11},{name:`HD 37124 b`,radius:14.11,distance:33},{name:`HD 37124 c`,radius:14.12,distance:33},{name:`HD 37124 d`,radius:14.09,distance:33},{name:`HD 37605 b`,radius:13.46,distance:44},{name:`HD 37605 c`,radius:13.32,distance:44},{name:`HD 38283 b`,radius:14.43,distance:37.7},{name:`HD 38529 b`,radius:14.04,distance:39.28},{name:`HD 38529 c`,radius:12.67,distance:39.28},{name:`HD 38801 b`,radius:12.89,distance:99.4},{name:`HD 38858 b`,radius:6.18,distance:15.2},{name:`HD 39091 b`,radius:12.9,distance:18.32},{name:`HD 39194 b`,radius:1.64,distance:25.9},{name:`HD 39194 c`,radius:2.03,distance:25.9},{name:`HD 39194 d`,radius:1.9,distance:25.9},{name:`HD 40307 b`,radius:1.69,distance:12.8},{name:`HD 40307 c`,radius:2.14,distance:12.8},{name:`HD 40307 d`,radius:3.21,distance:12.8},{name:`HD 40307 e`,radius:1.7,distance:12.8},{name:`HD 40307 f`,radius:2.04,distance:12.8},{name:`HD 40307 g`,radius:2.39,distance:12.8},{name:`HD 40979 b`,radius:13.39,distance:33.3},{name:`HD 41004 A b`,radius:13.51,distance:42.5},{name:`HD 41004 B b`,radius:12.66,distance:43.03},{name:`HD 4113 b`,radius:13.72,distance:44},{name:`HD 41248 b`,radius:4.03,distance:52.38},{name:`HD 41248 c`,radius:3.3,distance:52.38},{name:`HD 4203 b`,radius:13.6,distance:77.5},{name:`HD 4208 b`,radius:14.03,distance:33.9},{name:`HD 4308 b`,radius:3.81,distance:21.9},{name:`HD 4313 b`,radius:13.55,distance:137},{name:`HD 43197 b`,radius:14.16,distance:54.9},{name:`HD 43691 b`,radius:13.52,distance:93.2},{name:`HD 44219 b`,radius:14.18,distance:50.43},{name:`HD 45184 b`,radius:3.78,distance:21.9},{name:`HD 45350 b`,radius:13.66,distance:49},{name:`HD 45364 b`,radius:8.98,distance:32.6},{name:`HD 45364 c`,radius:14.12,distance:32.6},{name:`HD 45652 b`,radius:14.27,distance:36},{name:`HD 46375 b`,radius:10.53,distance:33.4},{name:`HD 47186 b`,radius:5.24,distance:37.84},{name:`HD 47186 c`,radius:14.41,distance:37.84},{name:`HD 47536 b`,radius:13.21,distance:121.36},{name:`HD 47536 c`,radius:13,distance:121.36},{name:`HD 48265 b`,radius:13.86,distance:87.4},{name:`HD 49674 b`,radius:6.83,distance:40.7},{name:`HD 50499 b`,radius:13.68,distance:47.26},{name:`HD 50554 b`,radius:13.2,distance:31.03},{name:`HD 51608 b`,radius:3.85,distance:34.8},{name:`HD 51608 c`,radius:4.59,distance:34.8},{name:`HD 52265 b`,radius:13.9,distance:28},{name:`HD 52265 c`,radius:14.35,distance:28},{name:`HD 5319 b`,radius:13.63,distance:100},{name:`HD 5608 b`,radius:13.71,distance:58.2},{name:`HD 5891 b`,radius:13.03,distance:251},{name:`HD 59686 b`,radius:13.19,distance:92},{name:`HD 60532 b`,radius:13.41,distance:25.7},{name:`HD 60532 c`,radius:13.04,distance:25.7},{name:`HD 62509 b`,radius:13.45,distance:10.34},{name:`HD 63454 b`,radius:14.37,distance:35.8},{name:`HD 63765 b`,radius:14.13,distance:32.6},{name:`HD 6434 b`,radius:14.36,distance:40.32},{name:`HD 65216 b`,radius:13.84,distance:34.3},{name:`HD 65216 c`,radius:9.22,distance:34.3},{name:`HD 66141 b`,radius:13.07,distance:80.9},{name:`HD 66428 b`,radius:13.46,distance:55},{name:`HD 6718 b`,radius:13.72,distance:55.9},{name:`HD 68988 b`,radius:13.64,distance:58},{name:`HD 69830 b`,radius:3.4,distance:12.6},{name:`HD 69830 c`,radius:3.68,distance:12.6},{name:`HD 69830 d`,radius:4.66,distance:12.6},{name:`HD 70573 b`,radius:13.12,distance:45.7},{name:`HD 70642 b`,radius:13.61,distance:28.8},{name:`HD 7199 b`,radius:11.47,distance:36},{name:`HD 72659 b`,radius:13.41,distance:49.8},{name:`HD 73256 b`,radius:13.64,distance:36.5},{name:`HD 73267 b`,radius:13.42,distance:54.91},{name:`HD 73526 b`,radius:13.45,distance:99},{name:`HD 73526 c`,radius:13.51,distance:99},{name:`HD 73534 b`,radius:13.86,distance:96.99},{name:`HD 74156 b`,radius:13.64,distance:64.56},{name:`HD 74156 c`,radius:13.01,distance:64.56},{name:`HD 7449 b`,radius:13.88,distance:39},{name:`HD 7449 c`,radius:13.61,distance:39},{name:`HD 75289 b`,radius:14.33,distance:28.94},{name:`HD 75898 b`,radius:13.51,distance:80.58},{name:`HD 76700 b`,radius:9.24,distance:59.7},{name:`HD 77338 b`,radius:14.18,distance:40.75},{name:`HD 7924 b`,radius:2.56,distance:16.8},{name:`HD 79498 b`,radius:13.79,distance:49},{name:`HD 80606 b`,radius:10.32,distance:58.4},{name:`HD 81040 b`,radius:13.07,distance:32.56},{name:`HD 81688 b`,radius:13.48,distance:88.26},{name:`HD 82886 b`,radius:13.81,distance:125},{name:`HD 82943 b`,radius:13.23,distance:27.46},{name:`HD 82943 c`,radius:13.23,distance:27.46},{name:`HD 82943 d`,radius:14.43,distance:27.46},{name:`HD 83443 b`,radius:14.35,distance:43.54},{name:`HD 8535 b`,radius:14.1,distance:52.5},{name:`HD 85390 b`,radius:7.38,distance:33.96},{name:`HD 85390 c`,radius:10.1,distance:33.96},{name:`HD 85512 b`,radius:1.6,distance:11.15},{name:`HD 8574 b`,radius:13.59,distance:44.2},{name:`HD 86081 b`,radius:13.74,distance:91},{name:`HD 86226 b`,radius:13.74,distance:42.48},{name:`HD 86264 b`,radius:13.07,distance:72.6},{name:`HD 8673 b`,radius:12.77,distance:38.25},{name:`HD 87883 b`,radius:12.83,distance:18.1},{name:`HD 88133 b`,radius:9.83,distance:74.5},{name:`HD 89307 b`,radius:13.61,distance:30.9},{name:`HD 89744 b`,radius:13.05,distance:40},{name:`HD 89744 c`,radius:13.34,distance:40},{name:`HD 90156 b`,radius:4.61,distance:39.6},{name:`HD 92788 b`,radius:13.32,distance:32.82},{name:`HD 92788 c`,radius:13.91,distance:32.82},{name:`HD 93083 b`,radius:14.39,distance:28.9},{name:`HD 93385 b`,radius:2.42,distance:42.2},{name:`HD 93385 c`,radius:3.33,distance:42.2},{name:`HD 9446 b`,radius:14.09,distance:53},{name:`HD 9446 c`,radius:13.66,distance:53},{name:`HD 95086 b`,radius:13.19,distance:90.4},{name:`HD 95089 b`,radius:13.84,distance:139},{name:`HD 9578 b`,radius:14.08,distance:57.24},{name:`HD 96063 b`,radius:13.97,distance:158},{name:`HD 96127 b`,radius:13.31,distance:540},{name:`HD 96167 b`,radius:14.1,distance:84},{name:`HD 96700 b`,radius:2.53,distance:25.6},{name:`HD 96700 c`,radius:3.78,distance:25.6},{name:`HD 97658 b`,radius:2.34,distance:21.1},{name:`HD 98219 b`,radius:13.66,distance:134},{name:`HD 98649 b`,radius:13.02,distance:40.3},{name:`HD 99109 b`,radius:14.24,distance:60.5},{name:`HD 99492 b`,radius:6.63,distance:18},{name:`HD 99492 c`,radius:14.4,distance:18},{name:`HD 99706 b`,radius:13.77,distance:129},{name:`HIP 12961 b`,radius:14.41,distance:23},{name:`HIP 13044 b`,radius:13.82,distance:701},{name:`HIP 14810 b`,radius:13.32,distance:52.9},{name:`HIP 14810 c`,radius:13.81,distance:52.9},{name:`HIP 14810 d`,radius:14.18,distance:52.9},{name:`HIP 5158 b`,radius:13.76,distance:45},{name:`HIP 5158 c`,radius:12.74,distance:45},{name:`HIP 57050 b`,radius:11.65,distance:11},{name:`HIP 57274 b`,radius:3.57,distance:25.92},{name:`HIP 57274 c`,radius:14.34,distance:25.92},{name:`HIP 57274 d`,radius:14.22,distance:25.92},{name:`HIP 63242 b`,radius:12.89,distance:135},{name:`HIP 70849 b`,radius:12.96,distance:24},{name:`HIP 75458 b`,radius:12.97,distance:31.5},{name:`HIP 77900 b`,radius:12.56,distance:null},{name:`HIP 78530 b`,radius:12.57,distance:156.7},{name:`HIP 79431 b`,radius:13.59,distance:14.4},{name:`HIP 91258 b`,radius:13.83,distance:44.9},{name:`HN Peg b`,radius:12.32,distance:18.4},{name:`HR 228 b`,radius:13.47,distance:null},{name:`HR 228 c`,radius:13.47,distance:null},{name:`HR 810 b`,radius:13.56,distance:17.17},{name:`HR 8799 b`,radius:12.32,distance:39.4},{name:`HR 8799 c`,radius:14.56,distance:39.4},{name:`HR 8799 d`,radius:13.44,distance:39.4},{name:`HR 8799 e`,radius:12.96,distance:39.4},{name:`HU Aqr(AB) c`,radius:13.08,distance:null},{name:`HW Vir(AB) b`,radius:12.76,distance:181},{name:`kappa And b`,radius:12.74,distance:51.6},{name:`kappa CrB b`,radius:13.71,distance:31.1},{name:`KELT-1 b`,radius:12.5,distance:263},{name:`KELT-2A b`,radius:14.63,distance:128.9},{name:`KELT-3 b`,radius:14.93,distance:178},{name:`KELT-6 b`,radius:13.33,distance:null},{name:`Kepler-10 b`,radius:1.41,distance:173},{name:`Kepler-10 c`,radius:2.23,distance:173},{name:`Kepler-11 b`,radius:1.8,distance:null},{name:`Kepler-11 c`,radius:2.87,distance:null},{name:`Kepler-11 d`,radius:3.12,distance:null},{name:`Kepler-11 e`,radius:4.53,distance:null},{name:`Kepler-11 f`,radius:2.49,distance:null},{name:`Kepler-11 g`,radius:3.67,distance:null},{name:`Kepler-12 b`,radius:18.98,distance:null},{name:`Kepler-13 b`,radius:20.5,distance:null},{name:`Kepler-14 b`,radius:12.72,distance:980},{name:`Kepler-15 b`,radius:10.75,distance:null},{name:`Kepler-16(AB) b`,radius:8.44,distance:null},{name:`Kepler-17 b`,radius:14.69,distance:800},{name:`Kepler-18 b`,radius:2,distance:null},{name:`Kepler-18 c`,radius:5.48,distance:null},{name:`Kepler-18 d`,radius:6.96,distance:null},{name:`Kepler-19 b`,radius:2.22,distance:null},{name:`Kepler-20 b`,radius:1.9,distance:290},{name:`Kepler-20 c`,radius:3.06,distance:290},{name:`Kepler-20 d`,radius:2.8,distance:290},{name:`Kepler-20 e`,radius:.87,distance:290},{name:`Kepler-20 f`,radius:1.01,distance:290},{name:`Kepler-21 b`,radius:1.63,distance:108},{name:`Kepler-22 b`,radius:2.35,distance:190},{name:`Kepler-23 b`,radius:1.9,distance:null},{name:`Kepler-23 c`,radius:3.25,distance:null},{name:`Kepler-24 b`,radius:2.35,distance:null},{name:`Kepler-24 c`,radius:2.8,distance:null},{name:`Kepler-25 b`,radius:2.58,distance:null},{name:`Kepler-25 c`,radius:4.48,distance:null},{name:`Kepler-26 b`,radius:3.58,distance:null},{name:`Kepler-26 c`,radius:3.58,distance:null},{name:`Kepler-27 b`,radius:4.03,distance:null},{name:`Kepler-27 c`,radius:4.93,distance:null},{name:`Kepler-28 b`,radius:3.58,distance:null},{name:`Kepler-28 c`,radius:3.36,distance:null},{name:`Kepler-29 b`,radius:3.58,distance:null},{name:`Kepler-29 c`,radius:2.91,distance:null},{name:`Kepler-30 b`,radius:3.92,distance:null},{name:`Kepler-30 c`,radius:12.32,distance:null},{name:`Kepler-30 d`,radius:8.85,distance:null},{name:`Kepler-31 b`,radius:4.26,distance:null},{name:`Kepler-31 c`,radius:4.26,distance:null},{name:`Kepler-32 b`,radius:4.14,distance:null},{name:`Kepler-32 c`,radius:3.7,distance:null},{name:`Kepler-33 b`,radius:1.79,distance:null},{name:`Kepler-33 c`,radius:3.25,distance:null},{name:`Kepler-33 d`,radius:5.38,distance:null},{name:`Kepler-33 e`,radius:4.03,distance:null},{name:`Kepler-33 f`,radius:4.48,distance:null},{name:`Kepler-34(AB)  b`,radius:8.55,distance:1499},{name:`Kepler-35(AB) b`,radius:8.15,distance:1645},{name:`Kepler-36 b`,radius:1.48,distance:null},{name:`Kepler-36 c`,radius:3.68,distance:null},{name:`Kepler-37 b`,radius:.3,distance:66},{name:`Kepler-37 c`,radius:.74,distance:66},{name:`Kepler-37 d`,radius:1.98,distance:66},{name:`Kepler-38(AB) b`,radius:4.37,distance:null},{name:`Kepler-39 b`,radius:13.66,distance:1200},{name:`Kepler-4 b`,radius:4,distance:550},{name:`Kepler-40 b`,radius:13.1,distance:2700},{name:`Kepler-41  b`,radius:9.42,distance:730},{name:`Kepler-42 b`,radius:.78,distance:38.7},{name:`Kepler-42 c`,radius:.73,distance:38.7},{name:`Kepler-42 d`,radius:.57,distance:38.7},{name:`Kepler-43 b`,radius:13.44,distance:1950},{name:`Kepler-44 b`,radius:13.89,distance:2250},{name:`Kepler-45 b`,radius:10.75,distance:333},{name:`Kepler-46 b`,radius:9.09,distance:857},{name:`Kepler-46 c`,radius:14.38,distance:857},{name:`Kepler-47(AB) b`,radius:3.02,distance:null},{name:`Kepler-47(AB) c`,radius:4.59,distance:null},{name:`Kepler-48 b`,radius:2.02,distance:null},{name:`Kepler-48 c`,radius:3.36,distance:null},{name:`Kepler-49 b`,radius:2.69,distance:null},{name:`Kepler-49 c`,radius:2.58,distance:null},{name:`Kepler-5 b`,radius:16.03,distance:null},{name:`Kepler-50 b`,radius:2.24,distance:null},{name:`Kepler-50 c`,radius:2.8,distance:null},{name:`Kepler-51 b`,radius:7.06,distance:null},{name:`Kepler-51 c`,radius:5.71,distance:null},{name:`Kepler-52 b`,radius:2.13,distance:null},{name:`Kepler-52 c`,radius:1.79,distance:null},{name:`Kepler-53 b`,radius:2.91,distance:null},{name:`Kepler-53 c`,radius:3.14,distance:null},{name:`Kepler-54 b`,radius:2.13,distance:null},{name:`Kepler-54 c`,radius:1.23,distance:null},{name:`Kepler-55 b`,radius:2.46,distance:null},{name:`Kepler-55 c`,radius:2.24,distance:null},{name:`Kepler-56 b`,radius:6.5,distance:null},{name:`Kepler-56 c`,radius:9.86,distance:null},{name:`Kepler-56 d`,radius:13.33,distance:null},{name:`Kepler-57 b`,radius:2.24,distance:null},{name:`Kepler-57 c`,radius:1.57,distance:null},{name:`Kepler-58 b`,radius:2.8,distance:null},{name:`Kepler-58 c`,radius:2.91,distance:null},{name:`Kepler-59 b`,radius:1.1,distance:null},{name:`Kepler-59 c`,radius:2.02,distance:null},{name:`Kepler-6 b`,radius:14.82,distance:null},{name:`Kepler-60 b`,radius:2.24,distance:null},{name:`Kepler-60 c`,radius:2.46,distance:null},{name:`Kepler-60 d`,radius:2.58,distance:null},{name:`Kepler-61 b`,radius:2.15,distance:326},{name:`Kepler-62 b`,radius:1.31,distance:368},{name:`Kepler-62 c`,radius:.54,distance:368},{name:`Kepler-62 d`,radius:1.95,distance:368},{name:`Kepler-62 e`,radius:1.61,distance:368},{name:`Kepler-62 f`,radius:1.41,distance:368},{name:`Kepler-63 b`,radius:6.1,distance:200},{name:`Kepler-65 b`,radius:1.42,distance:null},{name:`Kepler-65 c`,radius:2.58,distance:null},{name:`Kepler-65 d`,radius:1.51,distance:null},{name:`Kepler-66 b`,radius:2.8,distance:1107},{name:`Kepler-67 b`,radius:2.91,distance:1107},{name:`Kepler-68 b`,radius:2.3,distance:135},{name:`Kepler-68 c`,radius:.91,distance:135},{name:`Kepler-68 d`,radius:13.89,distance:135},{name:`Kepler-69 b`,radius:2.24,distance:null},{name:`Kepler-69 c`,radius:1.71,distance:null},{name:`Kepler-7 b`,radius:18.08,distance:null},{name:`Kepler-70  b`,radius:.76,distance:1180},{name:`Kepler-70 c`,radius:.87,distance:1180},{name:`Kepler-71 b`,radius:11.71,distance:null},{name:`Kepler-74 b`,radius:14.78,distance:1330},{name:`Kepler-75 b`,radius:11.54,distance:1140},{name:`Kepler-76 b`,radius:14,distance:null},{name:`Kepler-77 b`,radius:10.75,distance:570},{name:`Kepler-78 b`,radius:1.2,distance:null},{name:`Kepler-79 b`,radius:3.3,distance:null},{name:`Kepler-79 c`,radius:3.73,distance:null},{name:`Kepler-79 d`,radius:7.17,distance:null},{name:`Kepler-79 e`,radius:3.49,distance:null},{name:`Kepler-8 b`,radius:15.89,distance:1330},{name:`Kepler-80 b`,radius:2.35,distance:null},{name:`Kepler-80 c`,radius:2.58,distance:null},{name:`Kepler-80 d`,radius:1.4,distance:null},{name:`Kepler-80 e`,radius:1.5,distance:null},{name:`Kepler-80 f`,radius:1.3,distance:null},{name:`Kepler-81 b`,radius:2.54,distance:null},{name:`Kepler-81 c`,radius:2.45,distance:null},{name:`Kepler-82 b`,radius:4,distance:null},{name:`Kepler-82 c`,radius:5.3,distance:null},{name:`Kepler-83 b`,radius:2.34,distance:null},{name:`Kepler-83 c`,radius:1.94,distance:null},{name:`Kepler-84 b`,radius:2.2,distance:null},{name:`Kepler-84 c`,radius:2.4,distance:null},{name:`Kepler-85 b`,radius:1.99,distance:null},{name:`Kepler-85 c`,radius:2.21,distance:null},{name:`Kepler-86 b`,radius:10.14,distance:null},{name:`Kepler-87 b`,radius:13.55,distance:null},{name:`Kepler-87 c`,radius:6.15,distance:null},{name:`Kepler-88 b`,radius:4.22,distance:385},{name:`Kepler-88 c`,radius:14.04,distance:385},{name:`Kepler-89 b`,radius:1.71,distance:null},{name:`Kepler-89 c`,radius:4.32,distance:null},{name:`Kepler-89 d`,radius:11.2,distance:null},{name:`Kepler-89 e`,radius:6.16,distance:null},{name:`Kepler-9 b`,radius:9.42,distance:null},{name:`Kepler-9 c`,radius:9.21,distance:null},{name:`Kepler-9 d`,radius:1.65,distance:null},{name:`Kepler-90 b`,radius:1.31,distance:null},{name:`Kepler-90 c`,radius:1.19,distance:null},{name:`Kepler-90 d`,radius:2.88,distance:null},{name:`Kepler-90 e`,radius:2.67,distance:null},{name:`Kepler-90 f`,radius:2.89,distance:null},{name:`Kepler-90 g`,radius:8.12,distance:null},{name:`Kepler-90 h`,radius:11.31,distance:null},{name:`KIC-10255705 b`,radius:7.28,distance:null},{name:`KIC-10905746 b`,radius:2.65,distance:null},{name:`KIC-11152511 b`,radius:4.03,distance:null},{name:`KIC-12351927(AB) b`,radius:4.37,distance:null},{name:`KIC-12454613 b`,radius:2.69,distance:null},{name:`KIC-12557548 b`,radius:.85,distance:470},{name:`KIC-5010054 b`,radius:6.94,distance:null},{name:`KIC-5094412 b`,radius:5.71,distance:null},{name:`KIC-5522786 b`,radius:1.23,distance:null},{name:`KIC-5732155 b`,radius:12.77,distance:null},{name:`KIC-6185331 b`,radius:8.06,distance:null},{name:`KIC-6372194 b`,radius:8.29,distance:null},{name:`KIC-6436029 c`,radius:3.07,distance:null},{name:`KIC-8852719 b`,radius:3.53,distance:null},{name:`KIC-9662267 b`,radius:3.81,distance:null},{name:`KIC-9704149 b`,radius:4.48,distance:null},{name:`KOI-111 b`,radius:2.14,distance:null},{name:`KOI-111 c`,radius:2.05,distance:null},{name:`KOI-115 b`,radius:4.82,distance:null},{name:`KOI-115 c`,radius:1.91,distance:null},{name:`KOI-117 b`,radius:1.58,distance:null},{name:`KOI-117 c`,radius:1.71,distance:null},{name:`KOI-1203 b`,radius:2.9,distance:null},{name:`KOI-1203 c`,radius:2.8,distance:null},{name:`KOI-1215 b`,radius:2.92,distance:null},{name:`KOI-1215 c`,radius:3.36,distance:null},{name:`KOI-1236 b`,radius:4.31,distance:null},{name:`KOI-1236 c`,radius:3.1,distance:null},{name:`KOI-1278 b`,radius:2.46,distance:null},{name:`KOI-1278 c`,radius:3.1,distance:null},{name:`KOI-156 b`,radius:1.18,distance:null},{name:`KOI-156 c`,radius:1.6,distance:null},{name:`KOI-156 d`,radius:2.53,distance:null},{name:`KOI-1563 b`,radius:3.61,distance:null},{name:`KOI-1563 c`,radius:3.3,distance:null},{name:`KOI-1576 c`,radius:2.8,distance:null},{name:`KOI-1676 b`,radius:3.2,distance:null},{name:`KOI-1781 b`,radius:1.88,distance:null},{name:`KOI-1843 b`,radius:.58,distance:null},{name:`KOI-1873 b`,radius:2.31,distance:null},{name:`KOI-1873 c`,radius:5.41,distance:null},{name:`KOI-202 b`,radius:11.42,distance:null},{name:`KOI-2025 b`,radius:3.1,distance:null},{name:`KOI-2025 c`,radius:2.8,distance:null},{name:`KOI-206 b`,radius:7.84,distance:null},{name:`KOI-2672 b`,radius:3.47,distance:null},{name:`KOI-2672 c`,radius:5.26,distance:null},{name:`KOI-274 b`,radius:1.13,distance:null},{name:`KOI-274 c`,radius:1.13,distance:null},{name:`KOI-282 b`,radius:2.9,distance:null},{name:`KOI-285 b`,radius:3.52,distance:null},{name:`KOI-285 c`,radius:2.61,distance:null},{name:`KOI-370 b`,radius:2.65,distance:null},{name:`KOI-370 c`,radius:4.42,distance:null},{name:`KOI-523 b`,radius:2.9,distance:null},{name:`KOI-523 c`,radius:7.11,distance:null},{name:`KOI-680 b`,radius:7.28,distance:null},{name:`KOI-730 b`,radius:3.47,distance:null},{name:`KOI-730 c`,radius:2.58,distance:null},{name:`KOI-730 d`,radius:2.8,distance:null},{name:`KOI-730 e`,radius:2.02,distance:null},{name:`KOI-82 b`,radius:2.2,distance:null},{name:`KOI-82 c`,radius:1.34,distance:null},{name:`KOI-82 d`,radius:.69,distance:null},{name:`KOI-834 b`,radius:5.61,distance:null},{name:`KOI-834 c`,radius:2,distance:null},{name:`ksi Aql b`,radius:13.46,distance:62.7},{name:`LKCA 15 b`,radius:13.13,distance:145},{name:`MOA-2007-BLG-192-L b`,radius:1.54,distance:700},{name:`MOA-2007-BLG-400-L b`,radius:13.97,distance:6e3},{name:`MOA-2008-BLG-310-L b`,radius:10.07,distance:6e3},{name:`MOA-2008-BLG-379L b`,radius:13.17,distance:3600},{name:`MOA-2009-BLG-266L b`,radius:3.38,distance:3040},{name:`MOA-2009-BLG-319 b`,radius:8.14,distance:6100},{name:`MOA-2009-BLG-387L b`,radius:13.5,distance:5700},{name:`MOA-2010-BLG-328L b`,radius:3.42,distance:810},{name:`MOA-2010-BLG-477L b`,radius:13.74,distance:2300},{name:`MOA-2011-BLG-293L b`,radius:13.23,distance:7700},{name:`MOA-2011-BLG-322 b`,radius:12.96,distance:7740},{name:`MOA-bin-1 b`,radius:13.34,distance:5100},{name:`mu Ara b`,radius:13.69,distance:15.3},{name:`mu Ara c`,radius:3.41,distance:15.3},{name:`mu Ara d`,radius:14.23,distance:15.3},{name:`mu Ara e`,radius:13.66,distance:15.3},{name:`NGC 2423 3 b`,radius:12.89,distance:766},{name:`NGC 4349 No 127 b`,radius:12.63,distance:2176},{name:`NN Ser(AB) c`,radius:13.07,distance:500},{name:`NN Ser(AB) d`,radius:13.55,distance:500},{name:`nu Oph b`,radius:12.55,distance:46.8},{name:`nu Oph c`,radius:12.5,distance:46.8},{name:`NY Vir b`,radius:13.49,distance:null},{name:`OGLE-05-071L b`,radius:13.37,distance:3300},{name:`OGLE-05-169L b`,radius:3.78,distance:2700},{name:`OGLE-05-390L b`,radius:1.94,distance:6500},{name:`OGLE-06-109L b`,radius:14.07,distance:1510},{name:`OGLE-06-109L c`,radius:11.04,distance:1510},{name:`OGLE-2007-BLG-368L b`,radius:5.15,distance:5900},{name:`OGLE-2009-BLG-151_MOA-2009-232 b`,radius:12.97,distance:390},{name:`OGLE-2011-BLG-0251 b`,radius:13.88,distance:4090},{name:`OGLE-2011-BLG-0420 b`,radius:12.88,distance:1990},{name:`OGLE-2012-BLG-0026L b`,radius:7.22,distance:4080},{name:`OGLE-2012-BLG-0026L c`,radius:14.04,distance:4080},{name:`OGLE-2012-BLG-0358L b`,radius:13.58,distance:1760},{name:`OGLE-2012-BLG-0406L b`,radius:13.41,distance:4970},{name:`OGLE-TR-10 b`,radius:19.26,distance:1500},{name:`OGLE-TR-111 b`,radius:12.06,distance:1500},{name:`OGLE-TR-113 b`,radius:12.43,distance:1500},{name:`OGLE-TR-132 b`,radius:13.78,distance:1500},{name:`OGLE-TR-182 b`,radius:16.46,distance:null},{name:`OGLE-TR-211 b`,radius:14.11,distance:null},{name:`OGLE-TR-56 b`,radius:13.44,distance:1500},{name:`OGLE2-TR-L9 b`,radius:18.08,distance:900},{name:`OGLE235-MOA53 b`,radius:13.5,distance:5200},{name:`ome Ser b`,radius:13.62,distance:80.6},{name:`omi CrB b`,radius:13.68,distance:84},{name:`omi UMa b`,radius:13.23,distance:56.3},{name:`Oph 11 b`,radius:12.6,distance:145},{name:`PH1-Kepler-64 b`,radius:6.19,distance:null},{name:`POTS-1 b`,radius:10.54,distance:null},{name:`Pr0201 c`,radius:14.14,distance:null},{name:`Pr0211 b`,radius:13.59,distance:null},{name:`PSR 1257 12 b`,radius:.3,distance:710},{name:`PSR 1257 12 c`,radius:1.72,distance:710},{name:`PSR 1257 12 d`,radius:1.66,distance:710},{name:`PSR 1719-14 b`,radius:4.48,distance:1200},{name:`PSR B1620-26 b`,radius:13.51,distance:3800},{name:`Qatar-1 b`,radius:13.04,distance:null},{name:`Qatar-2 b`,radius:12.81,distance:null},{name:`Ross 458(AB) c`,radius:12.98,distance:114},{name:`ROXs 42B b`,radius:12.83,distance:135},{name:`RR Cae b`,radius:13.22,distance:null},{name:`SR 12 AB c`,radius:12.8,distance:125},{name:`SWEEPS-04b`,radius:9.07,distance:8500},{name:`SWEEPS-11b`,radius:12.66,distance:8500},{name:`tau Boo b`,radius:13.14,distance:15.6},{name:`tau Gem b`,radius:12.55,distance:98.4},{name:`TrES-1b`,radius:12.31,distance:157},{name:`TrES-2b`,radius:13.09,distance:220},{name:`TrES-3b`,radius:14.62,distance:null},{name:`TrES-4b`,radius:19.11,distance:479},{name:`TrES-5b`,radius:13.54,distance:360},{name:`ups And b`,radius:14.15,distance:13.47},{name:`ups And c`,radius:13.66,distance:13.47},{name:`ups And d`,radius:12.91,distance:13.47},{name:`ups And e`,radius:13.9,distance:13.47},{name:`USco1602-2401 b`,radius:12.22,distance:null},{name:`USco1610-1913 b`,radius:12.56,distance:null},{name:`USco1612-1800 b`,radius:12.46,distance:null},{name:`UScoCTIO 108 b`,radius:12.72,distance:145},{name:`UZ For(ab) d`,radius:12.96,distance:null},{name:`V391 Peg b`,radius:13.41,distance:1400},{name:`WASP-1 b`,radius:16.62,distance:null},{name:`WASP-10 b`,radius:12.1,distance:90},{name:`WASP-100 b`,radius:18.93,distance:null},{name:`WASP-101 b`,radius:15.79,distance:null},{name:`WASP-11-HAT-P-10 b`,radius:11.7,distance:125},{name:`WASP-12 b`,radius:19.44,distance:427},{name:`WASP-13 b`,radius:15.29,distance:156},{name:`WASP-14 b`,radius:14.35,distance:160},{name:`WASP-15 b`,radius:15.99,distance:308},{name:`WASP-16 b`,radius:11.29,distance:null},{name:`WASP-17 b`,radius:22.3,distance:null},{name:`WASP-18 b`,radius:13.05,distance:100},{name:`WASP-19 b`,radius:15.62,distance:null},{name:`WASP-2 b`,radius:12.08,distance:144},{name:`WASP-20 b`,radius:10.08,distance:null},{name:`WASP-21 b`,radius:13.55,distance:230},{name:`WASP-22 b`,radius:12.97,distance:300},{name:`WASP-23 b`,radius:10.77,distance:null},{name:`WASP-24 b`,radius:12.36,distance:330},{name:`WASP-25 b`,radius:14.11,distance:169},{name:`WASP-26 b`,radius:14.35,distance:250},{name:`WASP-28 b`,radius:12.54,distance:334},{name:`WASP-29 b`,radius:9.42,distance:80},{name:`WASP-3 b`,radius:16.28,distance:223},{name:`WASP-31 b`,radius:17.21,distance:400},{name:`WASP-32 b`,radius:13.22,distance:null},{name:`WASP-33 b`,radius:16.11,distance:116},{name:`WASP-34 b`,radius:13.66,distance:120},{name:`WASP-35 b`,radius:14.78,distance:null},{name:`WASP-36 b`,radius:14.21,distance:450},{name:`WASP-37 b`,radius:12.72,distance:338},{name:`WASP-38 b`,radius:12.08,distance:110},{name:`WASP-39 b`,radius:14.22,distance:230},{name:`WASP-4 b`,radius:15.62,distance:300},{name:`WASP-41 b`,radius:13.55,distance:180},{name:`WASP-42 b`,radius:12.1,distance:null},{name:`WASP-43 b`,radius:11.6,distance:null},{name:`WASP-44 b`,radius:12.77,distance:null},{name:`WASP-45 b`,radius:12.99,distance:null},{name:`WASP-46 b`,radius:14.67,distance:null},{name:`WASP-47 b`,radius:12.88,distance:200},{name:`WASP-48 b`,radius:18.7,distance:null},{name:`WASP-49 b`,radius:12.49,distance:null},{name:`WASP-5 b`,radius:13.12,distance:297},{name:`WASP-50 b`,radius:12.75,distance:230},{name:`WASP-52 b`,radius:14.22,distance:140},{name:`WASP-53 b`,radius:13.44,distance:null},{name:`WASP-54 b`,radius:15.68,distance:null},{name:`WASP-55 b`,radius:14.56,distance:330},{name:`WASP-56 b`,radius:13.44,distance:null},{name:`WASP-57 b`,radius:12.32,distance:null},{name:`WASP-58 b`,radius:15.34,distance:300},{name:`WASP-59 b`,radius:10.08,distance:125},{name:`WASP-6 b`,radius:13.71,distance:307},{name:`WASP-60 b`,radius:10.08,distance:400},{name:`WASP-61 b`,radius:13.89,distance:480},{name:`WASP-62 b`,radius:15.57,distance:160},{name:`WASP-63 b`,radius:16.02,distance:330},{name:`WASP-64 b`,radius:7.84,distance:null},{name:`WASP-65 b`,radius:12.45,distance:310},{name:`WASP-66 b`,radius:15.57,distance:380},{name:`WASP-67 b`,radius:15.68,distance:225},{name:`WASP-68 b`,radius:10.08,distance:null},{name:`WASP-69 b`,radius:11.2,distance:null},{name:`WASP-7 b`,radius:14.9,distance:140},{name:`WASP-70 b`,radius:8.96,distance:null},{name:`WASP-71 b`,radius:16.8,distance:200},{name:`WASP-72 b`,radius:14.22,distance:null},{name:`WASP-75 b`,radius:14.22,distance:260},{name:`WASP-76 b`,radius:20.5,distance:120},{name:`WASP-77A b`,radius:13.55,distance:null},{name:`WASP-78 b`,radius:19.6,distance:550},{name:`WASP-79 b`,radius:19.04,distance:240},{name:`WASP-8 b`,radius:11.63,distance:87},{name:`WASP-80 b`,radius:10.66,distance:60},{name:`WASP-82 b`,radius:18.7,distance:200},{name:`WASP-84 b`,radius:10.55,distance:120},{name:`WASP-90 b`,radius:18.26,distance:340},{name:`WASP-95 b`,radius:13.55,distance:null},{name:`WASP-96 b`,radius:13.44,distance:null},{name:`WASP-97 b`,radius:12.66,distance:null},{name:`WASP-98 b`,radius:12.32,distance:null},{name:`WASP-99 b`,radius:12.32,distance:null},{name:`WD 0806-661B b`,radius:13.01,distance:19.2},{name:`WISE 1217+16A b`,radius:11.2,distance:10},{name:`WISE 1711+3500 b`,radius:12.74,distance:19},{name:`WTS-1 b`,radius:16.69,distance:3200},{name:`WTS-2 b`,radius:14.56,distance:1e3},{name:`XO-1 b`,radius:13.26,distance:200},{name:`XO-2 b`,radius:10.9,distance:149},{name:`XO-3 b`,radius:13.63,distance:260},{name:`XO-4 b`,radius:15.01,distance:293},{name:`XO-5 b`,radius:11.54,distance:255}]})))()}function ct(e){let t=[{id:`new-york-series`,name:`New York`,data:de.slice(0,10)}];return(0,lt.jsx)(Y,{series:t,xAccessor:e=>e.date,yAccessor:e=>e[`New York`],xAxisTitle:`Date`,yAxisTitle:`Temperature (°F)`,xBaseline:!0,yBaseline:!0,xTickMarks:!0,yTickMarks:!0,yGridlines:!0,xGridlines:!0,...e})}var lt;function ut(){return(ut=t((()=>{Q(),M(),lt=i()})))()}function dt(e){let t=[`New York`,`San Francisco`,`Austin`].map(function(e,t){return{id:`city-${e.toLowerCase().replace(/\s+/g,`-`)}`,name:e,data:de.slice(0,10).map(function(t){return{x:t.date,y:parseFloat(t[e])}})}});return(0,ft.jsx)(Y,{series:t,xAccessor:e=>e.x,yAccessor:e=>e.y,xAxisTitle:`Date`,yAxisTitle:`Temperature (°F)`,yDomain:[0,100],xBaseline:!0,yBaseline:!0,xTickMarks:!0,yTickMarks:!0,...e})}var ft;function pt(){return(pt=t((()=>{Q(),M(),ft=i()})))()}function mt(e){return(0,ht.jsx)(Y,{series:gt,orientation:`horizontal`,xAccessor:e=>e.radius,yAccessor:e=>e.name,xAxisTitle:`Radius (Rj)`,yAxisTitle:`Exoplanet`,xBaseline:!0,yBaseline:!0,xTickMarks:!0,yTickMarks:!0,yGridlines:!0,xGridlines:!0,...e})}var ht,gt;function _t(){return(_t=t((()=>{Q(),st(),ht=i(),gt=[{id:`radius`,name:`Radius`,data:[...ot.filter(e=>e.distance&&e.distance>0)].sort((e,t)=>t.radius-e.radius).slice(0,30)}]})))()}function vt(e){return e.slice(0,15).map((e,t)=>({name:St[t],value:e.radius}))}function yt(e){return(0,bt.jsx)(Y,{series:Ct,orientation:`horizontal`,xAccessor:e=>e.value,yAccessor:e=>e.name,xAxisTitle:`Radius (Rj)`,yAxisTitle:`Exoplanet`,xBaseline:!0,yBaseline:!0,xTickMarks:!0,yTickMarks:!0,yGridlines:!0,xGridlines:!0,...e})}var bt,xt,St,Ct;function wt(){return(wt=t((()=>{Q(),st(),bt=i(),xt=ot.filter(e=>e.distance&&e.distance>0).slice(0,60),St=xt.slice(0,15).map(e=>e.name),Ct=[{id:`survey-a`,name:`Survey A`,data:vt(xt.slice(0,15))},{id:`survey-b`,name:`Survey B`,data:vt(xt.slice(15,30))},{id:`survey-c`,name:`Survey C`,data:vt(xt.slice(30,45))},{id:`survey-d`,name:`Survey D`,data:vt(xt.slice(45,60))}]})))()}function Tt(){return(0,Et.jsx)(Y,{series:[{id:`series1`,name:`Sample Series`,data:[{category:`A`,value:10},{category:`B`,value:20},{category:`C`,value:15},{category:`D`,value:30},{category:`E`,value:5}]}],xAccessor:e=>e.category,yAccessor:e=>e.value,height:400,width:600,xAxisTitle:`Category`,yAxisTitle:`Value`,xDomain:[`A`,`B`,`D`,`E`,`F`,`C`],yDomain:[0,40]})}var Et;function Dt(){return(Dt=t((()=>{Q(),Et=i()})))()}function Ot(){let e=[{category:new Date(2024,0,1),value:1e3},{category:new Date(2024,1,15),value:2500},{category:new Date(2024,2,10),value:1750},{category:new Date(2024,3,5),value:3e3},{category:new Date(2024,4,20),value:1250}];function t(e){return e instanceof Date?e.toLocaleString(`en-US`,{month:`short`,day:`numeric`}):String(e)}function n(e){return typeof e==`number`?e.toLocaleString():String(e)}return(0,kt.jsx)(Y,{series:[{id:`series1`,name:`Sales`,data:e}],xAccessor:e=>e.category,yAccessor:e=>e.value,height:600,width:600,xAxisTitle:`Date`,yAxisTitle:`Sales Amount`,xTickFormat:t,yTickFormat:n})}var kt;function At(){return(At=t((()=>{Q(),kt=i()})))()}function jt(e){let t=[`New York`,`San Francisco`,`Austin`].map(function(e){return{id:`city-${e.toLowerCase().replace(/\s+/g,`-`)}`,name:e,data:de.slice(0,10).map(function(t){return{x:t.date,y:parseFloat(t[e])}})}});return(0,Mt.jsx)(F,{children:(0,Mt.jsx)(Y,{series:t,xAccessor:e=>e.x,yAccessor:e=>e.y,xAxisTitle:`Date`,yAxisTitle:`Temperature (°F)`,xBaseline:!0,yBaseline:!0,xTickMarks:!0,yTickMarks:!0,yGridlines:!0,...e})})}var Mt;function Nt(){return(Nt=t((()=>{Q(),M(),P(),Mt=i()})))()}function Pt(e){return e.slice(0,15).map((e,t)=>({name:Rt[t],value:e.radius}))}function Ft(e){return(0,It.jsx)(F,{children:(0,It.jsx)(Y,{series:zt,orientation:`horizontal`,xAccessor:e=>e.value,yAccessor:e=>e.name,xAxisTitle:`Radius (Rj)`,yAxisTitle:`Exoplanet`,xBaseline:!0,yBaseline:!0,xTickMarks:!0,yTickMarks:!0,yGridlines:!0,xGridlines:!0,...e})})}var It,Lt,Rt,zt;function Bt(){return(Bt=t((()=>{Q(),st(),P(),It=i(),Lt=ot.filter(e=>e.distance&&e.distance>0).slice(0,60),Rt=Lt.slice(0,15).map(e=>e.name),zt=[{id:`survey-a`,name:`Survey A`,data:Pt(Lt.slice(0,15))},{id:`survey-b`,name:`Survey B`,data:Pt(Lt.slice(15,30))},{id:`survey-c`,name:`Survey C`,data:Pt(Lt.slice(30,45))},{id:`survey-d`,name:`Survey D`,data:Pt(Lt.slice(45,60))}]})))()}function Vt(e){let t=[{id:`this-period`,name:`This period`,colorIndex:1,data:Ut.map((e,t)=>({x:e.date,y:t===2?null:parseFloat(e[`New York`])}))},{id:`previous-period`,name:`Previous period`,colorIndex:1,opacity:.4,data:Ut.map((e,t)=>({x:e.date,y:t===4||t===9?null:parseFloat(e[`New York`])*.88}))},{id:`forecast`,name:`Forecast`,colorIndex:4,data:Ut.map((e,t)=>({x:e.date,y:t===4||t===7?null:parseFloat(e[`San Francisco`])}))}];return(0,Ht.jsx)(Y,{series:t,xAccessor:e=>e.x,yAccessor:e=>e.y,xAxisTitle:`Date`,yAxisTitle:`Temperature (°F)`,yDomain:[0,100],xBaseline:!0,yBaseline:!0,xTickMarks:!0,yTickMarks:!0,"aria-label":`Series colors example bar chart`,desc:`Grouped bar chart where two series share one palette color via colorIndex and are separated by reduced opacity, plus a third series in its own color; each series omits a different date and one date omits two, and every series keeps its color wherever its bars appear`,...e})}var Ht,Ut;function Wt(){return(Wt=t((()=>{Q(),M(),Ht=i(),Ut=de.slice(0,10)})))()}function Gt(e){let t={"In Person":3,"Online Store":4,"Pay Links":5,Invoicing:6,"Virtual Terminal":7},n=[{id:`this-period`,name:`This period`,categoryColors:t,data:[{channel:`In Person`,amount:1043.5},{channel:`Online Store`,amount:692.12},{channel:`Pay Links`,amount:618.4},{channel:`Invoicing`,amount:431.8},{channel:`Virtual Terminal`,amount:182.25},{channel:`Marketplace`,amount:305.6},{channel:`Gift Cards`,amount:214}].map(e=>({x:e.amount,y:e.channel}))},{id:`previous-period`,name:`Previous period`,categoryColors:t,opacity:.6,data:[{channel:`In Person`,amount:918},{channel:`Online Store`,amount:604.75},{channel:`Pay Links`,amount:560},{channel:`Invoicing`,amount:372.5},{channel:`Virtual Terminal`,amount:96.5},{channel:`Marketplace`,amount:210.4},{channel:`Gift Cards`,amount:168}].map(e=>({x:e.amount,y:e.channel}))},{id:`two-years-ago`,name:`Two years ago`,categoryColors:t,opacity:.3,data:[{channel:`In Person`,amount:802},{channel:`Online Store`,amount:540},{channel:`Pay Links`,amount:498},{channel:`Invoicing`,amount:300},{channel:`Virtual Terminal`,amount:60},{channel:`Marketplace`,amount:150},{channel:`Gift Cards`,amount:120}].map(e=>({x:e.amount,y:e.channel}))}];return(0,Kt.jsx)(Y,{series:n,orientation:`horizontal`,xAccessor:e=>e.x,yAccessor:e=>e.y,xTickFormat:e=>`$${Number(e).toLocaleString()}`,xDomain:[0,1100],xGridlines:!0,yBaseline:!0,legendPosition:null,height:520,"aria-label":`Payment activity by sales channel`,desc:`Horizontal bar chart of net payments per sales channel for three periods; each mapped channel keeps its own color via categoryColors across all periods and the comparison periods are shown at reduced opacity, while the unmapped Marketplace and Gift Cards channels fall back to each period's default color`,...e})}var Kt;function qt(){return(qt=t((()=>{Q(),Kt=i()})))()}function Jt({hoveredCategory:e,series:t}){let n=t.find(e=>e.tooltipMetadata?.period===`current`),r=t.find(e=>e.tooltipMetadata?.period===`previous`);if(!n||!r)return null;let i=n.datum,a=r.datum;if(!i||!a)return null;let o=i.y,s=a.y,c=n.color,l=String(e??``),u=s===0?0:(o-s)/s*100,f=u>=0;return(0,$.jsxs)(h,{direction:`column`,gap:`lg`,style:{minWidth:260},children:[(0,$.jsx)(d,{style:{fontSize:18},children:`Net Payments`}),(0,$.jsxs)(h,{direction:`column`,gap:`sm`,children:[(0,$.jsxs)(h,{justifyContent:`space-between`,alignItems:`center`,gap:`2xl`,children:[(0,$.jsxs)(h,{alignItems:`center`,gap:`md`,children:[(0,$.jsx)(p,{rounding:`full`,style:{width:12,height:12,backgroundColor:c}}),(0,$.jsx)(d,{children:`${l}, ${n.tooltipMetadata?.year}`})]}),(0,$.jsx)(d,{children:en(o)})]}),(0,$.jsxs)(h,{justifyContent:`space-between`,alignItems:`center`,gap:`2xl`,children:[(0,$.jsxs)(h,{alignItems:`center`,gap:`md`,children:[(0,$.jsx)(p,{rounding:`full`,style:{width:12,height:12,backgroundColor:c,opacity:r.opacity}}),(0,$.jsx)(d,{children:`${l}, ${r.tooltipMetadata?.year}`})]}),(0,$.jsx)(d,{children:en(s)})]})]}),(0,$.jsxs)(h,{alignItems:`center`,gap:`sm`,children:[(0,$.jsx)(d,{style:{color:f?`#2f9e44`:`#e03131`},children:f?`↑`:`↓`}),(0,$.jsx)(d,{style:{fontWeight:`bolder`},children:`${Math.abs(u).toFixed(2)}%`}),(0,$.jsx)(d,{style:{color:`#868e96`},children:`compared to previous period`})]})]})}function Yt(e){let t=[{id:`this-period`,name:`This period`,categoryColors:Zt,tooltipMetadata:{period:`current`,year:2026},data:Xt.map((e,t)=>({x:e,y:Qt[t]}))},{id:`previous-period`,name:`Previous period`,categoryColors:Zt,opacity:.35,tooltipMetadata:{period:`previous`,year:2025},data:Xt.map((e,t)=>({x:e,y:$t[t]}))}];return(0,$.jsx)(Y,{series:t,xAccessor:e=>e.x,yAccessor:e=>e.y,yTickFormat:e=>`$${Number(e).toLocaleString()}`,yDomain:[0,1e3],yGridlines:!0,xBaseline:!0,legendPosition:null,height:450,renderTooltip:Jt,"aria-label":`Payment activity by day`,desc:`Vertical bar chart of daily net payments for two periods; each day keeps its own color via categoryColors, the previous period is shown at reduced opacity, and a custom tooltip compares the two periods for the hovered day`,...e})}var $,Xt,Zt,Qt,$t,en;function tn(){return(tn=t((()=>{Q(),f(),m(),u(),$=i(),Xt=[`Jan 6`,`Jan 7`,`Jan 8`,`Jan 9`,`Jan 10`,`Jan 11`,`Jan 12`],Zt={"Jan 6":0,"Jan 7":1,"Jan 8":2,"Jan 9":3,"Jan 10":4,"Jan 11":5,"Jan 12":6},Qt=[432,665,800,692.12,700,555,318],$t=[515,515,665,713.25,620,310,432],en=e=>`$${e.toFixed(2)}`})))()}function nn({orientation:e=`vertical`,numSeries:t=2,xAxisTitle:n=`Date`,yAxisTitle:r=`Temperature (°F)`,height:i=500,rtl:a=!1,...o}){let s=de.slice(0,10),c=an.slice(0,t).map(function(t){return{id:`city-${t.toLowerCase().replace(/\s+/g,`-`)}`,name:t,data:s.map(function(n){let r=parseFloat(n[t]);return e===`horizontal`?{x:r,y:n.date}:{x:n.date,y:r}})}}),l=(0,rn.jsx)(Y,{series:c,orientation:e,xAxisTitle:n,yAxisTitle:r,height:i,"aria-label":`Playground bar chart`,...o});return a?(0,rn.jsx)(F,{children:l}):l}var rn,an;function on(){return(on=t((()=>{Q(),M(),P(),rn=i(),an=[`New York`,`San Francisco`,`Austin`]})))()}var sn=n({CategoryColors:()=>bn,CustomDomain:()=>hn,CustomTooltipPeriodComparison:()=>xn,Default:()=>dn,FormattedTickMarks:()=>gn,HorizontalMultiSeries:()=>mn,HorizontalSingleSeries:()=>pn,MultiSeries:()=>fn,Playground:()=>Sn,Props:()=>un,RTLHorizontalMultiSeries:()=>vn,RTLMultiSeries:()=>_n,SeriesColors:()=>yn,__namedExportsOrder:()=>Cn,default:()=>ln}),cn,ln,un,dn,fn,pn,mn,hn,gn,_n,vn,yn,bn,xn,Sn,Cn;function wn(){return(wn=t((()=>{ut(),pt(),_t(),wt(),Dt(),At(),Nt(),Bt(),Wt(),qt(),tn(),cn=i(),on(),ln={title:`components/Chart/BarChart`,decorators:[e=>(0,cn.jsx)(`div`,{style:{width:`100%`,height:`80vh`},children:(0,cn.jsx)(e,{})})]},un={tags:[`!dev`],argTypes:{"aria-label":{name:`aria-label`,description:`Accessibility label for the chart.
Should describe what the chart represents.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},series:{name:`series`,description:`Configuration for data series.
For a single series, provide an array with one element. For multiple series, provide multiple elements.`,type:{name:`other`,value:`S[]`,required:!0},table:{type:{summary:`S[]`},defaultValue:{summary:null}}},orientation:{name:`orientation`,description:`Orientation of the bars.
- 'vertical': Bars extend upward from the X-axis
- 'horizontal': Bars extend rightward from the Y-axis`,type:{name:`other`,value:`'vertical' | 'horizontal'`,required:!1},table:{type:{summary:`'vertical' | 'horizontal'`},defaultValue:{summary:`'vertical'`}}},xAxisTitle:{name:`xAxisTitle`,description:`Title displayed on the X-axis`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},xLabels:{name:`xLabels`,description:`Whether to show X-axis labels.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`true`}}},xLabelsOrientation:{name:`xLabelsOrientation`,description:`X-axis label orientation. 'auto' rotates labels to vertical when the container is too narrow;
'horizontal' keeps labels horizontal (chart may scroll); 'vertical' keeps labels vertical.`,type:{name:`other`,value:`'auto' | 'horizontal' | 'vertical'`,required:!1},table:{type:{summary:`'auto' | 'horizontal' | 'vertical'`},defaultValue:{summary:`'auto'`}}},xTickMarks:{name:`xTickMarks`,description:`Whether to show X-axis tick marks.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},xBaseline:{name:`xBaseline`,description:`Whether to show the X-axis baseline (axis line).`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},xGridlines:{name:`xGridlines`,description:`Whether to show vertical gridlines for the X-axis.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},xTickFormat:{name:`xTickFormat`,description:`Custom formatting function for X-axis tick labels.
Receives the tick value and returns a formatted string.
The value type depends on orientation:
- Vertical: categories (string | Date) from xAccessor
- Horizontal: numeric values (number) from xAccessor`,type:{name:`other`,value:`(value: number | string | Date) => string`,required:!1},table:{type:{summary:`(value: number | string | Date) => string`},defaultValue:{summary:null}}},xDomain:{name:`xDomain`,description:`Domain values for the X-axis.
Type: string[] | [number, number]
- Vertical orientation: Use string[] or Date[] to explicitly set categories
- Horizontal orientation: Use [number, number] to set value range [min, max]
If not provided, domain is derived from the data.`,type:{name:`other`,value:`string[] | [number, number]`,required:!1},table:{type:{summary:`string[] | [number, number]`},defaultValue:{summary:null}}},xNumTicks:{name:`xNumTicks`,description:`Approximate number of ticks to display on the X-axis.
Note: This is approximate - the actual number may vary based on scale calculations.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},yAxisTitle:{name:`yAxisTitle`,description:`Title displayed on the Y-axis`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},yLabels:{name:`yLabels`,description:`Whether to show Y-axis labels.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`true`}}},yTickMarks:{name:`yTickMarks`,description:`Whether to show Y-axis tick marks.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},yBaseline:{name:`yBaseline`,description:`Whether to show the Y-axis baseline (axis line).`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},yGridlines:{name:`yGridlines`,description:`Whether to show horizontal gridlines for the Y-axis.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`true`}}},yTickFormat:{name:`yTickFormat`,description:`Custom formatting function for Y-axis tick labels.
Receives the tick value and returns a formatted string.
The value type depends on orientation:
- Vertical: numeric values (number) from yAccessor
- Horizontal: categories (string | Date) from yAccessor`,type:{name:`other`,value:`(value: number | string | Date) => string`,required:!1},table:{type:{summary:`(value: number | string | Date) => string`},defaultValue:{summary:null}}},yDomain:{name:`yDomain`,description:`Domain values for the Y-axis.
Type: [number, number] | string[]
- Vertical orientation: Use [number, number] to set value range [min, max]
- Horizontal orientation: Use string[] or Date[] to explicitly set categories
If not provided, domain is derived from the data.`,type:{name:`other`,value:`[number, number] | string[]`,required:!1},table:{type:{summary:`[number, number] | string[]`},defaultValue:{summary:null}}},yNumTicks:{name:`yNumTicks`,description:`Approximate number of ticks to display on the Y-axis.
Note: This is approximate - the actual number may vary based on scale calculations.`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},legendPosition:{name:`legendPosition`,description:"Legend position. Omit for default: shown at bottom when there is more than one series, hidden for a single series.\nSet to `null` to hide the legend.",type:{name:`other`,value:`LegendPosition | null`,required:!1},table:{type:{summary:`LegendPosition | null`},defaultValue:{summary:`'bottom' when more than one series; hidden otherwise`}}},tooltip:{name:`tooltip`,description:`Whether to show the tooltip popover on hover. When false, the tooltip is hidden.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:`true`}}},tooltipValueFormatter:{name:`tooltipValueFormatter`,description:`Format tooltip values.`,type:{name:`other`,value:`(datum: T) => string`,required:!1},table:{type:{summary:`(datum: T) => string`},defaultValue:{summary:`the value on the category's opposite axis as a string`}}},renderTooltip:{name:`renderTooltip`,description:`Render a custom tooltip. Receives the hovered category value and the resolved series list,
each series carrying its hovered datum and final color — see {@link BarChartTooltipRenderProps}.
Return null, undefined, or a boolean to render no popover.`,type:{name:`other`,value:`(props: BarChartTooltipRenderProps<T, S>) => ReactNode`,required:!1},table:{type:{summary:`(props: BarChartTooltipRenderProps<T, S>) => ReactNode`},defaultValue:{summary:null}}},width:{name:`width`,description:`Outer container width (omitted = 100%)`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},height:{name:`height`,description:`Outer container height (omitted = 100%)`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},desc:{name:`desc`,description:`Detailed description of the chart for screen readers.
Provides additional context beyond the aria-label.
This is rendered as a <desc> element inside the SVG for screen reader support.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},className:{name:`className`,description:`Additional CSS class name`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},xAccessor:{name:`xAccessor`,description:`Accessor function to extract X values from data points`,type:{name:`other`,value:`Accessors<T>['xAccessor']`,required:!1},table:{type:{summary:`Accessors<T>['xAccessor']`},defaultValue:{summary:null}}},yAccessor:{name:`yAccessor`,description:`Accessor function to extract Y values from data points`,type:{name:`other`,value:`Accessors<T>['yAccessor']`,required:!1},table:{type:{summary:`Accessors<T>['yAccessor']`},defaultValue:{summary:null}}}}},dn={render:ct,parameters:{docs:{source:{code:`import { BarChart } from '@godaddy/antares';
import { cityTemperature } from '@visx/mock-data';

export function DefaultExample(props: any) {
  const series = [
    {
      id: 'new-york-series',
      name: 'New York',
      data: cityTemperature.slice(0, 10)
    }
  ];

  return (
    <BarChart
      series={series}
      xAccessor={(d: any) => d.date}
      yAccessor={(d: any) => d['New York']}
      xAxisTitle="Date"
      yAxisTitle="Temperature (°F)"
      xBaseline={true}
      yBaseline={true}
      xTickMarks={true}
      yTickMarks={true}
      yGridlines={true}
      xGridlines={true}
      {...props}
    />
  );
}`,language:`tsx`}}}},fn={render:dt,parameters:{docs:{source:{code:`import { BarChart } from '@godaddy/antares';
import { cityTemperature } from '@visx/mock-data';

export function MultiSeriesExample(props: any) {
  const cities = ['New York', 'San Francisco', 'Austin'] as const;

  const series = cities.map(function mapCity(city, index) {
    return {
      id: \`city-\${city.toLowerCase().replace(/\\s+/g, '-')}\`,
      name: city,
      data: cityTemperature.slice(0, 10).map(function mapData(d) {
        return {
          x: d.date,
          y: parseFloat(d[city as keyof typeof d])
        };
      })
    };
  });

  return (
    <BarChart
      series={series}
      xAccessor={(d: any) => d.x}
      yAccessor={(d: any) => d.y}
      xAxisTitle="Date"
      yAxisTitle="Temperature (°F)"
      yDomain={[0, 100]}
      xBaseline={true}
      yBaseline={true}
      xTickMarks={true}
      yTickMarks={true}
      {...props}
    />
  );
}`,language:`tsx`}}}},pn={render:mt,parameters:{docs:{source:{code:`import { BarChart } from '@godaddy/antares';
import { exoplanets as allExoplanets, type Exoplanets } from '@visx/mock-data';

const largestExoplanets = [...allExoplanets.filter((d) => d.distance && d.distance > 0)]
  .sort((a, b) => b.radius - a.radius)
  .slice(0, 30);

const series = [{ id: 'radius', name: 'Radius', data: largestExoplanets }];

export function HorizontalSingleSeriesExample(props: any) {
  return (
    <BarChart
      series={series}
      orientation="horizontal"
      xAccessor={(d: Exoplanets) => d.radius}
      yAccessor={(d: Exoplanets) => d.name}
      xAxisTitle="Radius (Rj)"
      yAxisTitle="Exoplanet"
      xBaseline={true}
      yBaseline={true}
      xTickMarks={true}
      yTickMarks={true}
      yGridlines={true}
      xGridlines={true}
      {...props}
    />
  );
}`,language:`tsx`}}}},mn={render:yt,parameters:{docs:{source:{code:`import { BarChart } from '@godaddy/antares';
import { exoplanets as allExoplanets } from '@visx/mock-data';

interface ExoplanetSurveyPoint {
  name: string;
  value: number;
}

// Take 90 real exoplanets and use the first 15 names as the shared category axis.
// Each series maps a different group of 15 planets' radius onto those same category names,
// demonstrating multi-series grouped bars with real exoplanet data.
const trueExoplanets = allExoplanets.filter((d) => d.distance && d.distance > 0).slice(0, 60);
const categoryNames = trueExoplanets.slice(0, 15).map((d) => d.name);

function toSurveyData(planets: typeof trueExoplanets): ExoplanetSurveyPoint[] {
  return planets.slice(0, 15).map((d, i) => ({ name: categoryNames[i], value: d.radius }));
}

const series = [
  { id: 'survey-a', name: 'Survey A', data: toSurveyData(trueExoplanets.slice(0, 15)) },
  { id: 'survey-b', name: 'Survey B', data: toSurveyData(trueExoplanets.slice(15, 30)) },
  { id: 'survey-c', name: 'Survey C', data: toSurveyData(trueExoplanets.slice(30, 45)) },
  { id: 'survey-d', name: 'Survey D', data: toSurveyData(trueExoplanets.slice(45, 60)) }
];

export function HorizontalMultiSeriesExample(props: any) {
  return (
    <BarChart
      series={series}
      orientation="horizontal"
      xAccessor={(d: ExoplanetSurveyPoint) => d.value}
      yAccessor={(d: ExoplanetSurveyPoint) => d.name}
      xAxisTitle="Radius (Rj)"
      yAxisTitle="Exoplanet"
      xBaseline={true}
      yBaseline={true}
      xTickMarks={true}
      yTickMarks={true}
      yGridlines={true}
      xGridlines={true}
      {...props}
    />
  );
}`,language:`tsx`}}}},hn={render:Tt,parameters:{docs:{source:{code:`import { BarChart } from '@godaddy/antares';

export function CustomDomainExample() {
  const data = [
    { category: 'A', value: 10 },
    { category: 'B', value: 20 },
    { category: 'C', value: 15 },
    { category: 'D', value: 30 },
    { category: 'E', value: 5 }
  ];
  // Example: set xDomain and yDomain explicitly
  const xDomain = ['A', 'B', 'D', 'E', 'F', 'C']; // F will show as empty slot
  const yDomain: [number, number] = [0, 40];
  return (
    <BarChart
      series={[
        {
          id: 'series1',
          name: 'Sample Series',
          data
        }
      ]}
      xAccessor={(d: { category: string; value: number }) => d.category}
      yAccessor={(d: { category: string; value: number }) => d.value}
      height={400}
      width={600}
      xAxisTitle="Category"
      yAxisTitle="Value"
      xDomain={xDomain}
      yDomain={yDomain}
    />
  );
}`,language:`tsx`}}}},gn={render:Ot,parameters:{docs:{source:{code:`import { BarChart } from '@godaddy/antares';

export function FormattedTickMarksExample() {
  // Example data with Date categories
  const data = [
    { category: new Date(2024, 0, 1), value: 1000 }, // Jan 1
    { category: new Date(2024, 1, 15), value: 2500 }, // Feb 15
    { category: new Date(2024, 2, 10), value: 1750 }, // Mar 10
    { category: new Date(2024, 3, 5), value: 3000 }, // Apr 5
    { category: new Date(2024, 4, 20), value: 1250 } // May 20
  ];

  // Format x-axis as abbreviated month and day
  function formatDateTick(value: Date | string | number) {
    if (value instanceof Date) {
      return value.toLocaleString('en-US', { month: 'short', day: 'numeric' });
    }
    return String(value);
  }

  // Format y-axis as comma-separated number
  function formatNumberWithCommas(value: number | string | Date) {
    if (typeof value === 'number') {
      return value.toLocaleString();
    }
    return String(value);
  }

  return (
    <BarChart
      series={[
        {
          id: 'series1',
          name: 'Sales',
          data
        }
      ]}
      xAccessor={(d: { category: Date; value: number }) => d.category}
      yAccessor={(d: { category: Date; value: number }) => d.value}
      height={600}
      width={600}
      xAxisTitle="Date"
      yAxisTitle="Sales Amount"
      xTickFormat={formatDateTick}
      yTickFormat={formatNumberWithCommas}
    />
  );
}`,language:`tsx`}}}},_n={render:jt,parameters:{docs:{source:{code:`import { BarChart } from '@godaddy/antares';
import { cityTemperature } from '@visx/mock-data';
import { RTLProvider } from '#utils/rtl-locale-provider.tsx';

export function RTLMultiSeriesExample(props: any) {
  const cities = ['New York', 'San Francisco', 'Austin'] as const;

  const series = cities.map(function mapCity(city) {
    return {
      id: \`city-\${city.toLowerCase().replace(/\\s+/g, '-')}\`,
      name: city,
      data: cityTemperature.slice(0, 10).map(function mapData(d) {
        return {
          x: d.date,
          y: parseFloat(d[city as keyof typeof d])
        };
      })
    };
  });

  return (
    <RTLProvider>
      <BarChart
        series={series}
        xAccessor={(d: any) => d.x}
        yAccessor={(d: any) => d.y}
        xAxisTitle="Date"
        yAxisTitle="Temperature (°F)"
        xBaseline={true}
        yBaseline={true}
        xTickMarks={true}
        yTickMarks={true}
        yGridlines={true}
        {...props}
      />
    </RTLProvider>
  );
}`,language:`tsx`}}}},vn={render:Ft,parameters:{docs:{source:{code:`import { BarChart } from '@godaddy/antares';
import { exoplanets as allExoplanets } from '@visx/mock-data';
import { RTLProvider } from '#utils/rtl-locale-provider.tsx';

interface ExoplanetSurveyPoint {
  name: string;
  value: number;
}

const trueExoplanets = allExoplanets.filter((d) => d.distance && d.distance > 0).slice(0, 60);
const categoryNames = trueExoplanets.slice(0, 15).map((d) => d.name);

function toSurveyData(planets: typeof trueExoplanets): ExoplanetSurveyPoint[] {
  return planets.slice(0, 15).map((d, i) => ({ name: categoryNames[i], value: d.radius }));
}

const series = [
  { id: 'survey-a', name: 'Survey A', data: toSurveyData(trueExoplanets.slice(0, 15)) },
  { id: 'survey-b', name: 'Survey B', data: toSurveyData(trueExoplanets.slice(15, 30)) },
  { id: 'survey-c', name: 'Survey C', data: toSurveyData(trueExoplanets.slice(30, 45)) },
  { id: 'survey-d', name: 'Survey D', data: toSurveyData(trueExoplanets.slice(45, 60)) }
];

export function RTLHorizontalMultiSeriesExample(props: any) {
  return (
    <RTLProvider>
      <BarChart
        series={series}
        orientation="horizontal"
        xAccessor={(d: ExoplanetSurveyPoint) => d.value}
        yAccessor={(d: ExoplanetSurveyPoint) => d.name}
        xAxisTitle="Radius (Rj)"
        yAxisTitle="Exoplanet"
        xBaseline={true}
        yBaseline={true}
        xTickMarks={true}
        yTickMarks={true}
        yGridlines={true}
        xGridlines={true}
        {...props}
      />
    </RTLProvider>
  );
}`,language:`tsx`}}}},yn={render:Vt,parameters:{docs:{source:{code:`import { BarChart } from '@godaddy/antares';
import { cityTemperature } from '@visx/mock-data';

const ROWS = cityTemperature.slice(0, 10);

export function SeriesColorsExample(props: any) {
  const series = [
    {
      id: 'this-period',
      name: 'This period',
      colorIndex: 1,
      // Missing its own date (index 2).
      data: ROWS.map((d, i) => ({ x: d.date, y: i === 2 ? null : parseFloat(d['New York']) }))
    },
    {
      id: 'previous-period',
      name: 'Previous period',
      colorIndex: 1,
      opacity: 0.4,
      // Missing two dates (index 4 shared with Forecast, and index 9).
      data: ROWS.map((d, i) => ({ x: d.date, y: i === 4 || i === 9 ? null : parseFloat(d['New York']) * 0.88 }))
    },
    {
      id: 'forecast',
      name: 'Forecast',
      colorIndex: 4,
      // Missing two dates (index 4 shared with Previous period, and index 7).
      data: ROWS.map((d, i) => ({ x: d.date, y: i === 4 || i === 7 ? null : parseFloat(d['San Francisco']) }))
    }
  ];

  return (
    <BarChart
      series={series}
      xAccessor={(d: { x: string; y: number | null }) => d.x}
      yAccessor={(d: { x: string; y: number | null }) => d.y}
      xAxisTitle="Date"
      yAxisTitle="Temperature (°F)"
      yDomain={[0, 100]}
      xBaseline={true}
      yBaseline={true}
      xTickMarks={true}
      yTickMarks={true}
      aria-label="Series colors example bar chart"
      desc="Grouped bar chart where two series share one palette color via colorIndex and are separated by reduced opacity, plus a third series in its own color; each series omits a different date and one date omits two, and every series keeps its color wherever its bars appear"
      {...props}
    />
  );
}`,language:`tsx`}}}},bn={render:Gt,parameters:{docs:{source:{code:`import { BarChart } from '@godaddy/antares';

export function CategoryColorsExample(props: any) {
  // Sales channel → palette color index. \`Marketplace\` and \`Gift Cards\` are intentionally
  // omitted so they fall back to each series' default color. Indices start at 3 to keep the
  // mapped channels distinct from those per-series defaults (0, 1, 2).
  const categoryColors = {
    'In Person': 3,
    'Online Store': 4,
    'Pay Links': 5,
    Invoicing: 6,
    'Virtual Terminal': 7
  };

  const current = [
    { channel: 'In Person', amount: 1043.5 },
    { channel: 'Online Store', amount: 692.12 },
    { channel: 'Pay Links', amount: 618.4 },
    { channel: 'Invoicing', amount: 431.8 },
    { channel: 'Virtual Terminal', amount: 182.25 },
    { channel: 'Marketplace', amount: 305.6 },
    { channel: 'Gift Cards', amount: 214.0 }
  ];

  const previous = [
    { channel: 'In Person', amount: 918.0 },
    { channel: 'Online Store', amount: 604.75 },
    { channel: 'Pay Links', amount: 560.0 },
    { channel: 'Invoicing', amount: 372.5 },
    { channel: 'Virtual Terminal', amount: 96.5 },
    { channel: 'Marketplace', amount: 210.4 },
    { channel: 'Gift Cards', amount: 168.0 }
  ];

  const twoYearsAgo = [
    { channel: 'In Person', amount: 802.0 },
    { channel: 'Online Store', amount: 540.0 },
    { channel: 'Pay Links', amount: 498.0 },
    { channel: 'Invoicing', amount: 300.0 },
    { channel: 'Virtual Terminal', amount: 60.0 },
    { channel: 'Marketplace', amount: 150.0 },
    { channel: 'Gift Cards', amount: 120.0 }
  ];

  const series = [
    {
      id: 'this-period',
      name: 'This period',
      categoryColors,
      data: current.map((d) => ({ x: d.amount, y: d.channel }))
    },
    {
      id: 'previous-period',
      name: 'Previous period',
      categoryColors,
      opacity: 0.6,
      data: previous.map((d) => ({ x: d.amount, y: d.channel }))
    },
    {
      id: 'two-years-ago',
      name: 'Two years ago',
      categoryColors,
      opacity: 0.3,
      data: twoYearsAgo.map((d) => ({ x: d.amount, y: d.channel }))
    }
  ];

  return (
    <BarChart
      series={series}
      orientation="horizontal"
      xAccessor={(d: { x: number; y: string }) => d.x}
      yAccessor={(d: { x: number; y: string }) => d.y}
      xTickFormat={(value) => \`$\${Number(value).toLocaleString()}\`}
      xDomain={[0, 1100]}
      xGridlines={true}
      yBaseline={true}
      legendPosition={null}
      height={520}
      aria-label="Payment activity by sales channel"
      desc="Horizontal bar chart of net payments per sales channel for three periods; each mapped channel keeps its own color via categoryColors across all periods and the comparison periods are shown at reduced opacity, while the unmapped Marketplace and Gift Cards channels fall back to each period's default color"
      {...props}
    />
  );
}`,language:`tsx`}}}},xn={render:Yt,parameters:{docs:{source:{code:`import {
  BarChart,
  type BarChartProps,
  type BarChartTooltipRenderProps,
  type BarSeriesConfig,
  Box,
  Flex,
  Text
} from '@godaddy/antares';

/** One day's net payments; \`x\` is the date label (category), \`y\` the amount. */
interface DailyDatum {
  x: string;
  y: number;
}

/** Series shape carrying which period it represents via \`tooltipMetadata\`. */
interface PaymentSeries extends BarSeriesConfig<DailyDatum, { period: 'current' | 'previous'; year: number }> {
  tooltipMetadata: { period: 'current' | 'previous'; year: number };
}

const DATES = ['Jan 6', 'Jan 7', 'Jan 8', 'Jan 9', 'Jan 10', 'Jan 11', 'Jan 12'];

// Each date is a category with its own palette color, shared by both periods.
const categoryColors = { 'Jan 6': 0, 'Jan 7': 1, 'Jan 8': 2, 'Jan 9': 3, 'Jan 10': 4, 'Jan 11': 5, 'Jan 12': 6 };

const currentAmounts = [432, 665, 800, 692.12, 700, 555, 318];
const previousAmounts = [515, 515, 665, 713.25, 620, 310, 432];

const formatMoney = (v: number) => \`$\${v.toFixed(2)}\`;

/**
 * Period-over-period tooltip built from \`renderTooltip\`. The two series (this period /
 * previous period) share a \`categoryColors\` map, so each date's bars carry their own color;
 * the previous period is dropped to reduced opacity. Hovering a date shows both dated values
 * and the percent change, with the swatch color resolved per category on \`current.color\`.
 */
function renderPaymentTooltip({ hoveredCategory, series }: BarChartTooltipRenderProps<DailyDatum, PaymentSeries>) {
  const current = series.find((oneSeries) => oneSeries.tooltipMetadata?.period === 'current');
  const previous = series.find((oneSeries) => oneSeries.tooltipMetadata?.period === 'previous');
  if (!current || !previous) {
    return null;
  }

  const currentDatum = current.datum;
  const previousDatum = previous.datum;
  if (!currentDatum || !previousDatum) {
    return null;
  }

  const currentValue = currentDatum.y;
  const previousValue = previousDatum.y;
  // Per-category color: the color of the hovered date's bars, resolved by BarChart.
  const color = current.color;
  const label = String(hoveredCategory ?? '');

  const change = previousValue === 0 ? 0 : ((currentValue - previousValue) / previousValue) * 100;
  const isUp = change >= 0;

  return (
    <Flex direction="column" gap="lg" style={{ minWidth: 260 }}>
      <Text style={{ fontSize: 18 }}>Net Payments</Text>

      <Flex direction="column" gap="sm">
        <Flex justifyContent="space-between" alignItems="center" gap="2xl">
          <Flex alignItems="center" gap="md">
            <Box rounding="full" style={{ width: 12, height: 12, backgroundColor: color }} />
            <Text>{\`\${label}, \${current.tooltipMetadata?.year}\`}</Text>
          </Flex>
          <Text>{formatMoney(currentValue)}</Text>
        </Flex>

        <Flex justifyContent="space-between" alignItems="center" gap="2xl">
          <Flex alignItems="center" gap="md">
            <Box rounding="full" style={{ width: 12, height: 12, backgroundColor: color, opacity: previous.opacity }} />
            <Text>{\`\${label}, \${previous.tooltipMetadata?.year}\`}</Text>
          </Flex>
          <Text>{formatMoney(previousValue)}</Text>
        </Flex>
      </Flex>

      <Flex alignItems="center" gap="sm">
        <Text style={{ color: isUp ? '#2f9e44' : '#e03131' }}>{isUp ? '↑' : '↓'}</Text>
        <Text style={{ fontWeight: 'bolder' }}>{\`\${Math.abs(change).toFixed(2)}%\`}</Text>
        <Text style={{ color: '#868e96' }}>compared to previous period</Text>
      </Flex>
    </Flex>
  );
}

export function CustomTooltipPeriodComparisonExample(props: Partial<BarChartProps<DailyDatum, PaymentSeries>>) {
  const series: PaymentSeries[] = [
    {
      id: 'this-period',
      name: 'This period',
      categoryColors,
      tooltipMetadata: { period: 'current', year: 2026 },
      data: DATES.map((date, i) => ({ x: date, y: currentAmounts[i] }))
    },
    {
      id: 'previous-period',
      name: 'Previous period',
      categoryColors,
      opacity: 0.35,
      tooltipMetadata: { period: 'previous', year: 2025 },
      data: DATES.map((date, i) => ({ x: date, y: previousAmounts[i] }))
    }
  ];

  return (
    <BarChart
      series={series}
      xAccessor={(d: DailyDatum) => d.x}
      yAccessor={(d: DailyDatum) => d.y}
      yTickFormat={(value) => \`$\${Number(value).toLocaleString()}\`}
      yDomain={[0, 1000]}
      yGridlines={true}
      xBaseline={true}
      legendPosition={null}
      height={450}
      renderTooltip={renderPaymentTooltip}
      aria-label="Payment activity by day"
      desc="Vertical bar chart of daily net payments for two periods; each day keeps its own color via categoryColors, the previous period is shown at reduced opacity, and a custom tooltip compares the two periods for the hovered day"
      {...props}
    />
  );
}`,language:`tsx`}}}},Sn={args:{orientation:`vertical`,numSeries:2,xAxisTitle:`Date`,yAxisTitle:`Temperature (°F)`,xLabels:!0,yLabels:!0,xLabelsOrientation:`auto`,xTickMarks:!0,yTickMarks:!0,xBaseline:!0,yBaseline:!0,xGridlines:!0,yGridlines:!0,xNumTicks:void 0,yNumTicks:void 0,legendPosition:void 0,tooltip:!0,height:500,width:void 0,"aria-label":`Playground bar chart`,desc:``,className:``,rtl:!1},argTypes:{orientation:{control:`radio`,options:[`vertical`,`horizontal`],description:`Orientation of the bars`},rtl:{control:`boolean`,description:`Render in right-to-left layout`},numSeries:{control:`radio`,options:[1,2,3],description:`Number of series to render`},xAxisTitle:{control:`text`,description:`Title for the X-axis`},yAxisTitle:{control:`text`,description:`Title for the Y-axis`},xLabels:{control:`boolean`,description:`Show X-axis labels`},yLabels:{control:`boolean`,description:`Show Y-axis labels`},xLabelsOrientation:{control:`radio`,options:[`auto`,`horizontal`,`vertical`],description:`X-axis label orientation`},xTickMarks:{control:`boolean`,description:`Show X-axis tick marks`},yTickMarks:{control:`boolean`,description:`Show Y-axis tick marks`},xBaseline:{control:`boolean`,description:`Show the X-axis baseline`},yBaseline:{control:`boolean`,description:`Show the Y-axis baseline`},xGridlines:{control:`boolean`,description:`Show vertical gridlines`},yGridlines:{control:`boolean`,description:`Show horizontal gridlines`},xNumTicks:{control:{type:`number`,min:0,max:20,step:1},description:`Approximate number of X-axis ticks`},yNumTicks:{control:{type:`number`,min:0,max:20,step:1},description:`Approximate number of Y-axis ticks`},xDomain:{control:`object`,description:`Custom X-axis domain (categories or [min, max])`},yDomain:{control:`object`,description:`Custom Y-axis domain ([min, max] or categories)`},legendPosition:{control:`radio`,options:[void 0,`top`,`bottom`,null],description:`Legend position (null to hide)`},tooltip:{control:`boolean`,description:`Show the tooltip popover on hover`},height:{control:{type:`range`,min:200,max:900,step:50},description:`Height of the chart in pixels`},width:{control:{type:`number`,min:100,max:2e3,step:50},description:`Width of the chart in pixels (omit for 100%)`},"aria-label":{control:`text`,description:`Accessibility label for the chart`},desc:{control:`text`,description:`Detailed description for screen readers`},className:{control:`text`,description:`Additional CSS class name`}},render:e=>(0,cn.jsx)(nn,{...e})},Cn=[`Props`,`Default`,`MultiSeries`,`HorizontalSingleSeries`,`HorizontalMultiSeries`,`CustomDomain`,`FormattedTickMarks`,`RTLMultiSeries`,`RTLHorizontalMultiSeries`,`SeriesColors`,`CategoryColors`,`CustomTooltipPeriodComparison`,`Playground`]})))()}export{gn as a,fn as c,_n as d,yn as f,dn as i,un as l,wn as m,hn as n,mn as o,sn as p,xn as r,pn as s,bn as t,vn as u};
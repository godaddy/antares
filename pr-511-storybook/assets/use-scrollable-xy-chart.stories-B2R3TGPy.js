import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{i as r,n as i}from"./src-CHhpjbQH.js";import{r as a,t as o}from"./src-Cnz4Yzi4.js";import{n as s,t as c}from"./src-CDr2YeVr.js";function l({xLabelsOrientation:e}){let{parentRef:t,chartWidth:n,chartHeight:r,margin:a,scrollLeft:c,scrollTop:l,xAxisRef:f,yAxisRef:p,xLabelsVertical:m,minHeight:h}=s({xLabelsOrientation:e});return(0,u.jsxs)(o,{ref:t,style:{width:520,height:400,overflow:`auto`,border:`1px solid #ccc`,boxSizing:`border-box`},"data-testid":`scroll-parent`,"data-chart-width":String(n),"data-chart-height":String(r),"data-scroll-left":String(c),"data-scroll-top":String(l),"data-x-labels-vertical":m?`true`:`false`,"data-margin-top":String(a.top),"data-margin-left":String(a.left),"data-min-height":String(h),children:[(0,u.jsxs)(o,{padding:`md`,style:{position:`absolute`},children:[(0,u.jsxs)(i,{as:`div`,children:[`chartWidth: `,n]}),(0,u.jsxs)(i,{as:`div`,children:[`chartHeight: `,r]}),(0,u.jsxs)(i,{as:`div`,children:[`minHeight: `,h]}),(0,u.jsxs)(i,{as:`div`,children:[`margin: `,a.top,`/`,a.right,`/`,a.bottom,`/`,a.left]}),(0,u.jsxs)(i,{as:`div`,children:[`scrollLeft: `,c]}),(0,u.jsxs)(i,{as:`div`,children:[`scrollTop: `,l]}),(0,u.jsxs)(i,{as:`div`,children:[`xLabelsVertical: `,String(m)]})]}),(0,u.jsxs)(`svg`,{width:2e3,height:1500,xmlns:d,children:[(0,u.jsx)(`g`,{ref:p,children:(0,u.jsx)(`g`,{className:`visx-group`,children:(0,u.jsx)(`text`,{children:`0`})})}),(0,u.jsx)(`g`,{ref:f,children:(0,u.jsx)(`g`,{className:`visx-group`,children:(0,u.jsx)(`text`,{children:`Jan`})})})]})]})}var u,d;function f(){return(f=e((()=>{a(),r(),c(),u=n(),d=`http://www.w3.org/2000/svg`})))()}var p=t({AutoLayout:()=>h,__namedExportsOrder:()=>g,default:()=>m}),m,h,g;function _(){return(_=e((()=>{f(),m={title:`components/Chart/useScrollableXYChart`},h={render:l,parameters:{docs:{source:{code:`import { Box, Text } from '@godaddy/antares';
import { useScrollableXYChart, type UseScrollableXYChartProps } from '../src/index.tsx';

const SVG_NS = 'http://www.w3.org/2000/svg';

export function AutoLayoutExample({ xLabelsOrientation }: UseScrollableXYChartProps) {
  const {
    parentRef,
    chartWidth,
    chartHeight,
    margin,
    scrollLeft,
    scrollTop,
    xAxisRef,
    yAxisRef,
    xLabelsVertical,
    minHeight
  } = useScrollableXYChart({ xLabelsOrientation });

  return (
    <Box
      ref={parentRef}
      style={{ width: 520, height: 400, overflow: 'auto', border: '1px solid #ccc', boxSizing: 'border-box' }}
      data-testid="scroll-parent"
      data-chart-width={String(chartWidth)}
      data-chart-height={String(chartHeight)}
      data-scroll-left={String(scrollLeft)}
      data-scroll-top={String(scrollTop)}
      data-x-labels-vertical={xLabelsVertical ? 'true' : 'false'}
      data-margin-top={String(margin.top)}
      data-margin-left={String(margin.left)}
      data-min-height={String(minHeight)}
    >
      <Box padding="md" style={{ position: 'absolute' }}>
        <Text as="div">chartWidth: {chartWidth}</Text>
        <Text as="div">chartHeight: {chartHeight}</Text>
        <Text as="div">minHeight: {minHeight}</Text>
        <Text as="div">
          margin: {margin.top}/{margin.right}/{margin.bottom}/{margin.left}
        </Text>
        <Text as="div">scrollLeft: {scrollLeft}</Text>
        <Text as="div">scrollTop: {scrollTop}</Text>
        <Text as="div">xLabelsVertical: {String(xLabelsVertical)}</Text>
      </Box>
      <svg width={2000} height={1500} xmlns={SVG_NS}>
        <g ref={yAxisRef}>
          <g className="visx-group">
            <text>0</text>
          </g>
        </g>
        <g ref={xAxisRef}>
          <g className="visx-group">
            <text>Jan</text>
          </g>
        </g>
      </svg>
    </Box>
  );
}`,language:`tsx`}}}},g=[`AutoLayout`]})))()}export{_ as n,p as r,h as t};
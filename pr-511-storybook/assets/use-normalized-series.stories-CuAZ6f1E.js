import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{i as r,n as i}from"./src-CHhpjbQH.js";import{r as a,t as o}from"./src-Cnz4Yzi4.js";import{n as s,t as c}from"./src-BuMhVDoG.js";function l(){let e=s(d);return(0,u.jsxs)(o,{padding:`md`,style:{border:`1px solid #ccc`,borderRadius:4},children:[(0,u.jsx)(i,{as:`div`,style:{fontWeight:`bolder`,marginBottom:8},children:`Resolved series ids`}),(0,u.jsx)(`ul`,{style:{margin:0,paddingLeft:20},children:e.map(function(e){return(0,u.jsx)(`li`,{"data-id":e.id,children:(0,u.jsxs)(i,{as:`span`,children:[(0,u.jsx)(`code`,{children:e.id}),` — `,e.name]})},e.id)})})]})}var u,d;function f(){return(f=e((()=>{a(),r(),c(),u=n(),d=[{id:`revenue`,name:`Revenue`,data:[10,20,30]},{name:`Expenses`,data:[5,15,25]},{name:`Profit`,data:[5,5,5]}]})))()}var p=t({MixedIds:()=>h,__namedExportsOrder:()=>g,default:()=>m}),m,h,g;function _(){return(_=e((()=>{f(),m={title:`components/Chart/useNormalizedSeries`},h={render:l,parameters:{docs:{source:{code:`import { Box, Text } from '@godaddy/antares';
import { useNormalizedSeries } from '../src/index.tsx';

interface SeriesItem {
  id?: string;
  name: string;
  data: number[];
}

const series: SeriesItem[] = [
  { id: 'revenue', name: 'Revenue', data: [10, 20, 30] },
  { name: 'Expenses', data: [5, 15, 25] },
  { name: 'Profit', data: [5, 5, 5] }
];

export function MixedIdsExample() {
  const normalized = useNormalizedSeries(series);

  return (
    <Box padding="md" style={{ border: '1px solid #ccc', borderRadius: 4 }}>
      <Text as="div" style={{ fontWeight: 'bolder', marginBottom: 8 }}>
        Resolved series ids
      </Text>
      <ul style={{ margin: 0, paddingLeft: 20 }}>
        {normalized.map(function renderItem(item) {
          return (
            <li key={item.id} data-id={item.id}>
              <Text as="span">
                <code>{item.id}</code> &mdash; {item.name}
              </Text>
            </li>
          );
        })}
      </ul>
    </Box>
  );
}`,language:`tsx`}}}},g=[`MixedIds`]})))()}export{_ as n,p as r,h as t};
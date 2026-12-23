import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{r as i,t as a}from"./src-Dh5nGlFT.js";import{a as o,t as s}from"./button-BtS-q_Jg.js";import{r as c,t as l}from"./src-Cnz4Yzi4.js";import{n as u,t as d}from"./src-DH8eFCFB.js";import{n as f,t as p}from"./src-Je4fM8N6.js";import{n as ee,t as te}from"./rtl-locale-provider-Mqw4k08U.js";function ne(){return(0,m.jsx)(p,{style:{maxWidth:400},children:Array.from({length:3}).map((e,t)=>(0,m.jsxs)(d,{alignItems:`center`,justifyContent:`center`,style:{height:300,background:`lavender`},children:[`Slide `,t+1]},t))})}var m;function h(){return(h=e((()=>{f(),u(),m=r()})))()}function re(){let[e,t]=(0,g.useState)(1);function n(e,n){t(Math.max(0,e-1))}function r(e,n){t(Math.min(2,e+1))}function i(e){t(e)}return(0,_.jsx)(p,{style:{maxWidth:400},activeIndex:e,onPrev:n,onNext:r,onChange:i,children:Array.from({length:3}).map((e,t)=>(0,_.jsxs)(d,{alignItems:`center`,justifyContent:`center`,style:{height:300,background:`lavender`},children:[`Slide `,t+1]},t))})}var g,_;function v(){return(v=e((()=>{f(),u(),g=n(),_=r()})))()}function ie(){let e=(0,y.useRef)(null);function t(){e.current?.emblaApi?.goToPrev()}function n(){e.current?.emblaApi?.goToNext()}return(0,b.jsxs)(d,{direction:`column`,gap:`md`,style:{maxWidth:400},children:[(0,b.jsxs)(d,{direction:`row`,gap:`md`,alignSelf:`end`,children:[(0,b.jsx)(s,{variant:`secondary`,"aria-label":`External prev slide`,onClick:t,children:(0,b.jsx)(a,{icon:`chevron-left`})}),(0,b.jsx)(s,{variant:`secondary`,"aria-label":`External next slide`,onClick:n,children:(0,b.jsx)(a,{icon:`chevron-right`})})]}),(0,b.jsx)(p,{hideNavigationControls:!0,ref:e,id:`carousel`,children:Array.from({length:x}).map((e,t)=>(0,b.jsxs)(d,{alignItems:`center`,justifyContent:`center`,style:{height:300,background:`lavender`},children:[`Slide `,t+1]},t))})]})}var y,b,x;function S(){return(S=e((()=>{o(),i(),f(),u(),y=n(),b=r(),x=3})))()}function ae(){let[e,t]=(0,C.useState)(1);function n(){t(Math.max(0,e-1))}function r(){t(Math.min(2,e+1))}return(0,w.jsxs)(d,{direction:`column`,gap:`md`,style:{maxWidth:400},children:[(0,w.jsxs)(d,{direction:`row`,gap:`md`,alignSelf:`end`,children:[(0,w.jsx)(s,{variant:`secondary`,"aria-label":`External prev slide`,onClick:n,isDisabled:e===0,children:(0,w.jsx)(a,{icon:`chevron-left`})}),(0,w.jsx)(s,{variant:`secondary`,"aria-label":`External next slide`,onClick:r,isDisabled:e===2,children:(0,w.jsx)(a,{icon:`chevron-right`})})]}),(0,w.jsx)(p,{hideDots:!0,hideNavigationControls:!0,activeIndex:e,children:Array.from({length:T}).map((e,t)=>(0,w.jsxs)(d,{alignItems:`center`,justifyContent:`center`,style:{height:300,background:`lavender`},children:[`Slide `,t+1]},t))})]})}var C,w,T;function E(){return(E=e((()=>{o(),i(),f(),u(),C=n(),w=r(),T=3})))()}function oe(){return(0,D.jsx)(p,{style:{maxWidth:400},hideNavigationControls:!0,hideDots:!0,children:Array.from({length:3}).map((e,t)=>(0,D.jsxs)(d,{alignItems:`center`,justifyContent:`center`,style:{height:300,background:`lavender`},children:[`Slide `,t+1]},t))})}var D;function O(){return(O=e((()=>{f(),u(),D=r()})))()}function se(){return(0,k.jsx)(p,{style:{maxWidth:400},children:A.map((e,t)=>(0,k.jsxs)(d,{alignItems:`center`,justifyContent:`center`,style:{width:e,height:300,background:`lavender`},children:[`Slide `,t+1]},t))})}var k,A;function j(){return(j=e((()=>{f(),u(),k=r(),A=[200,100,300,100,200]})))()}function ce(){let[e,t]=(0,M.useState)(`Listening for change events...`),[n,r]=(0,M.useState)(`Listening for prev events...`),[i,a]=(0,M.useState)(`Listening for next events...`);function o(e,n){t(`onChange: ${e}, firstSlide: ${n.atFirstSlide}, lastSlide: ${n.atLastSlide}`)}function s(e,t){r(`onPrev: ${e}, firstSlide: ${t.atFirstSlide}, lastSlide: ${t.atLastSlide}`)}function c(e,t){a(`onNext: ${e}, firstSlide: ${t.atFirstSlide}, lastSlide: ${t.atLastSlide}`)}return(0,N.jsxs)(d,{direction:`column`,gap:`md`,children:[(0,N.jsx)(l,{children:e}),(0,N.jsx)(l,{children:n}),(0,N.jsx)(l,{children:i}),(0,N.jsx)(p,{style:{maxWidth:400},defaultActiveIndex:2,onChange:o,onPrev:s,onNext:c,children:Array.from({length:3}).map((e,t)=>(0,N.jsxs)(d,{alignItems:`center`,justifyContent:`center`,style:{height:300,background:`lavender`},children:[`Slide `,t+1]},t))})]})}var M,N;function P(){return(P=e((()=>{c(),f(),u(),M=n(),N=r()})))()}function le(){return(0,F.jsx)(te,{children:(0,F.jsx)(p,{style:{maxWidth:400},children:Array.from({length:3}).map((e,t)=>(0,F.jsxs)(d,{alignItems:`center`,justifyContent:`center`,style:{height:300,background:`lavender`},children:[`Slide `,t+1]},t))})})}var F;function I(){return(I=e((()=>{f(),u(),ee(),F=r()})))()}function ue({hideDots:e=!1,hideNavigationControls:t=!1,hideMaskEdges:n=!1,slideCount:r=5}){return(0,L.jsx)(p,{hideDots:e,hideNavigationControls:t,hideMaskEdges:n,style:{maxWidth:400},children:Array.from({length:r},(e,t)=>R[t%R.length]).map(function(e,t){return(0,L.jsxs)(d,{alignItems:`center`,justifyContent:`center`,style:{height:200,background:e},children:[`Slide `,t+1]},t)})})}var L,R;function z(){return(z=e((()=>{f(),u(),L=r(),R=[`lavender`,`lightyellow`,`mistyrose`,`honeydew`,`aliceblue`]})))()}var de=t({Controlled:()=>W,Default:()=>U,Events:()=>Y,ExternalControlsControlled:()=>K,ExternalControlsUncontrolled:()=>G,HideControls:()=>q,Playground:()=>Z,Props:()=>H,RTLDirection:()=>X,VariableWidths:()=>J,__namedExportsOrder:()=>Q,default:()=>V}),B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{h(),v(),S(),E(),O(),j(),P(),I(),z(),B=r(),V={title:`components/Carousel`},H={tags:[`!dev`],argTypes:{onChange:{name:`onChange`,description:`The callback function to be called when the active slide changes.`,type:{name:`other`,value:`UseNavigationControlsProps['onChange']`,required:!1},table:{type:{summary:`UseNavigationControlsProps['onChange']`},defaultValue:{summary:null},category:`Events`}},onPrev:{name:`onPrev`,description:`The callback function to be called when the previous slide is pressed.`,type:{name:`other`,value:`UseNavigationControlsProps['onPrev']`,required:!1},table:{type:{summary:`UseNavigationControlsProps['onPrev']`},defaultValue:{summary:null},category:`Events`}},onNext:{name:`onNext`,description:`The callback function to be called when the next slide is pressed.`,type:{name:`other`,value:`UseNavigationControlsProps['onNext']`,required:!1},table:{type:{summary:`UseNavigationControlsProps['onNext']`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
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
    | (string & {})`},defaultValue:{summary:null},category:`Layout`}},order:{name:`order`,description:`In Flex/Grid layout. Layout order within flex/grid container.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flex:{name:`flex`,description:`In Flex/Grid layout. Flex shorthand for grow, shrink, and basis.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexGrow:{name:`flexGrow`,description:`In Flex/Grid layout. How much the item will grow relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexShrink:{name:`flexShrink`,description:`In Flex/Grid layout. How much the item will shrink relative to siblings.`,type:{name:`other`,value:`number | string`,required:!1},table:{type:{summary:`number | string`},defaultValue:{summary:null},category:`Layout`}},flexBasis:{name:`flexBasis`,description:`In Flex/Grid layout. Initial main size before growing/shrinking.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridArea:{name:`gridArea`,description:`In Flex/Grid layout. Named grid area for placement.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnStart:{name:`gridColumnStart`,description:`In Flex/Grid layout. Grid column start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridColumnEnd:{name:`gridColumnEnd`,description:`In Flex/Grid layout. Grid column end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowStart:{name:`gridRowStart`,description:`In Flex/Grid layout. Grid row start line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},gridRowEnd:{name:`gridRowEnd`,description:`In Flex/Grid layout. Grid row end line.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Layout`}},direction:{name:`direction`,description:`The direction in which to layout children.`,type:{name:`other`,value:`'row' | 'column' | 'row-reverse' | 'column-reverse'`,required:!1},table:{type:{summary:`'row' | 'column' | 'row-reverse' | 'column-reverse'`},defaultValue:{summary:`'row'`},category:`Layout`}},wrap:{name:`wrap`,description:`Whether to wrap items onto multiple lines.`,type:{name:`other`,value:`'nowrap' | 'wrap' | 'wrap-reverse'`,required:!1},table:{type:{summary:`'nowrap' | 'wrap' | 'wrap-reverse'`},defaultValue:{summary:null},category:`Layout`}},children:{name:`children`,description:`The slides of the carousel.`,type:{name:`other`,value:`ReactNode | ReactNode[]`,required:!0},table:{type:{summary:`ReactNode | ReactNode[]`},defaultValue:{summary:null}}},activeIndex:{name:`activeIndex`,description:`The index of the active slide. (Controlled mode)`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},defaultActiveIndex:{name:`defaultActiveIndex`,description:`The index of the default active slide. (Uncontrolled mode)`,type:{name:`other`,value:`number`,required:!1},table:{type:{summary:`number`},defaultValue:{summary:null}}},hideMaskEdges:{name:`hideMaskEdges`,description:`Whether to hide the mask edges of the viewport.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},hideDots:{name:`hideDots`,description:`Whether to hide the dots.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},hideNavigationControls:{name:`hideNavigationControls`,description:`Whether to hide the navigation controls.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},prevButtonProps:{name:`prevButtonProps`,description:`Props to pass to the previous button.`,type:{name:`other`,value:`ButtonProps`,required:!1},table:{type:{summary:`ButtonProps`},defaultValue:{summary:null}}},nextButtonProps:{name:`nextButtonProps`,description:`Props to pass to the next button.`,type:{name:`other`,value:`ButtonProps`,required:!1},table:{type:{summary:`ButtonProps`},defaultValue:{summary:null}}},emblaOptions:{name:`emblaOptions`,description:`All options available for the embla carousel.`,type:{name:`other`,value:`EmblaOptionsType`,required:!1},table:{type:{summary:`EmblaOptionsType`},defaultValue:{summary:null}}},emblaAccessibilityOptions:{name:`emblaAccessibilityOptions`,description:`All options available for the embla accessibility.`,type:{name:`other`,value:`AccessibilityOptionsType`,required:!1},table:{type:{summary:`AccessibilityOptionsType`},defaultValue:{summary:null}}},as:{name:`as`,description:`Polymorphic element type.`,type:{name:`other`,value:`ElementType`,required:!1},table:{type:{summary:`ElementType`},defaultValue:{summary:`'div'`}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}},slot:{name:`slot`,description:`A slot name for the component. Slots allow the component to receive props from a parent
component. An explicit \`null\` value indicates that the local props completely override all
props received from a parent.`,type:{name:`other`,value:`string | null`,required:!1},table:{type:{summary:`string | null`},defaultValue:{summary:null}}}}},U={render:ne,parameters:{docs:{source:{code:`import { Carousel, Flex } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <Carousel style={{ maxWidth: 400 }}>
      {Array.from({ length: 3 }).map((_, index) => (
        <Flex key={index} alignItems="center" justifyContent="center" style={{ height: 300, background: 'lavender' }}>
          Slide {index + 1}
        </Flex>
      ))}
    </Carousel>
  );
}`,language:`tsx`}}}},W={render:re,parameters:{docs:{source:{code:`import { Carousel, Flex } from '@godaddy/antares';
import { useState } from 'react';

export function ControlledExample() {
  const [activeIndex, setActiveIndex] = useState(1);

  function handlePrev(index: number, _values: { atFirstSlide: boolean; atLastSlide: boolean }) {
    setActiveIndex(Math.max(0, index - 1));
  }

  function handleNext(index: number, _values: { atFirstSlide: boolean; atLastSlide: boolean }) {
    setActiveIndex(Math.min(2, index + 1));
  }

  function handleChange(index: number) {
    setActiveIndex(index);
  }

  return (
    <Carousel
      style={{ maxWidth: 400 }}
      activeIndex={activeIndex}
      onPrev={handlePrev}
      onNext={handleNext}
      onChange={handleChange}
    >
      {Array.from({ length: 3 }).map((_, index) => (
        <Flex key={index} alignItems="center" justifyContent="center" style={{ height: 300, background: 'lavender' }}>
          Slide {index + 1}
        </Flex>
      ))}
    </Carousel>
  );
}`,language:`tsx`}}}},G={render:ie,parameters:{docs:{source:{code:`import { Button, Icon, Carousel, Flex, type CarouselRef } from '@godaddy/antares';
import { useRef } from 'react';

const TOTAL_SLIDES = 3;

export function ExternalControlsUncontrolledExample() {
  const carouselRef = useRef<CarouselRef>(null);

  function handlePrev() {
    carouselRef.current?.emblaApi?.goToPrev();
  }

  function handleNext() {
    carouselRef.current?.emblaApi?.goToNext();
  }

  return (
    <Flex direction="column" gap="md" style={{ maxWidth: 400 }}>
      <Flex direction="row" gap="md" alignSelf="end">
        <Button variant="secondary" aria-label="External prev slide" onClick={handlePrev}>
          <Icon icon="chevron-left" />
        </Button>
        <Button variant="secondary" aria-label="External next slide" onClick={handleNext}>
          <Icon icon="chevron-right" />
        </Button>
      </Flex>

      <Carousel hideNavigationControls ref={carouselRef} id="carousel">
        {Array.from({ length: TOTAL_SLIDES }).map((_, index) => (
          <Flex key={index} alignItems="center" justifyContent="center" style={{ height: 300, background: 'lavender' }}>
            Slide {index + 1}
          </Flex>
        ))}
      </Carousel>
    </Flex>
  );
}`,language:`tsx`}}}},K={render:ae,parameters:{docs:{source:{code:`import { Button, Icon, Carousel, Flex } from '@godaddy/antares';
import { useState } from 'react';

const TOTAL_SLIDES = 3;

export function ExternalControlsControlledExample() {
  const [activeIndex, setActiveIndex] = useState(1);

  function handlePrev() {
    setActiveIndex(Math.max(0, activeIndex - 1));
  }

  function handleNext() {
    setActiveIndex(Math.min(TOTAL_SLIDES - 1, activeIndex + 1));
  }

  return (
    <Flex direction="column" gap="md" style={{ maxWidth: 400 }}>
      <Flex direction="row" gap="md" alignSelf="end">
        <Button
          variant="secondary"
          aria-label="External prev slide"
          onClick={handlePrev}
          isDisabled={activeIndex === 0}
        >
          <Icon icon="chevron-left" />
        </Button>
        <Button
          variant="secondary"
          aria-label="External next slide"
          onClick={handleNext}
          isDisabled={activeIndex === TOTAL_SLIDES - 1}
        >
          <Icon icon="chevron-right" />
        </Button>
      </Flex>

      <Carousel hideDots hideNavigationControls activeIndex={activeIndex}>
        {Array.from({ length: TOTAL_SLIDES }).map((_, index) => (
          <Flex key={index} alignItems="center" justifyContent="center" style={{ height: 300, background: 'lavender' }}>
            Slide {index + 1}
          </Flex>
        ))}
      </Carousel>
    </Flex>
  );
}`,language:`tsx`}}}},q={render:oe,parameters:{docs:{source:{code:`import { Carousel, Flex } from '@godaddy/antares';

export function HideControlsExample() {
  return (
    <Carousel style={{ maxWidth: 400 }} hideNavigationControls hideDots>
      {Array.from({ length: 3 }).map((_, index) => (
        <Flex key={index} alignItems="center" justifyContent="center" style={{ height: 300, background: 'lavender' }}>
          Slide {index + 1}
        </Flex>
      ))}
    </Carousel>
  );
}`,language:`tsx`}}}},J={render:se,parameters:{docs:{source:{code:`import { Carousel, Flex } from '@godaddy/antares';

const SLIDE_WIDTHS = [200, 100, 300, 100, 200];

export function VariableWidthsExample() {
  return (
    <Carousel style={{ maxWidth: 400 }}>
      {SLIDE_WIDTHS.map((width, index) => (
        <Flex
          key={index}
          alignItems="center"
          justifyContent="center"
          style={{ width, height: 300, background: 'lavender' }}
        >
          Slide {index + 1}
        </Flex>
      ))}
    </Carousel>
  );
}`,language:`tsx`}}}},Y={render:ce,parameters:{docs:{source:{code:`import { Box, Carousel, Flex } from '@godaddy/antares';
import { useState } from 'react';

export function EventsExample() {
  const [message, setMessage] = useState('Listening for change events...');
  const [messagePrev, setMessagePrev] = useState('Listening for prev events...');
  const [messageNext, setMessageNext] = useState('Listening for next events...');

  function handleChange(index: number, values: { atFirstSlide: boolean; atLastSlide: boolean }) {
    setMessage(\`onChange: \${index}, firstSlide: \${values.atFirstSlide}, lastSlide: \${values.atLastSlide}\`);
  }

  function handlePrev(index: number, values: { atFirstSlide: boolean; atLastSlide: boolean }) {
    setMessagePrev(\`onPrev: \${index}, firstSlide: \${values.atFirstSlide}, lastSlide: \${values.atLastSlide}\`);
  }

  function handleNext(index: number, values: { atFirstSlide: boolean; atLastSlide: boolean }) {
    setMessageNext(\`onNext: \${index}, firstSlide: \${values.atFirstSlide}, lastSlide: \${values.atLastSlide}\`);
  }
  return (
    <Flex direction="column" gap="md">
      <Box>{message}</Box>
      <Box>{messagePrev}</Box>
      <Box>{messageNext}</Box>

      <Carousel
        style={{ maxWidth: 400 }}
        defaultActiveIndex={2}
        onChange={handleChange}
        onPrev={handlePrev}
        onNext={handleNext}
      >
        {Array.from({ length: 3 }).map((_, index) => (
          <Flex key={index} alignItems="center" justifyContent="center" style={{ height: 300, background: 'lavender' }}>
            Slide {index + 1}
          </Flex>
        ))}
      </Carousel>
    </Flex>
  );
}`,language:`tsx`}}}},X={render:le,parameters:{docs:{source:{code:`import { Carousel, Flex } from '@godaddy/antares';
import { RTLProvider } from '#utils/rtl-locale-provider.tsx';

export function RTLDirectionExample() {
  return (
    <RTLProvider>
      <Carousel style={{ maxWidth: 400 }}>
        {Array.from({ length: 3 }).map((_, index) => (
          <Flex key={index} alignItems="center" justifyContent="center" style={{ height: 300, background: 'lavender' }}>
            Slide {index + 1}
          </Flex>
        ))}
      </Carousel>
    </RTLProvider>
  );
}`,language:`tsx`}}}},Z={args:{hideDots:!1,hideNavigationControls:!1,hideMaskEdges:!1,slideCount:5},argTypes:{hideDots:{control:`boolean`},hideNavigationControls:{control:`boolean`},hideMaskEdges:{control:`boolean`},slideCount:{control:{type:`number`,min:1,max:200,step:1}}},render:e=>(0,B.jsx)(ue,{...e})},Q=[`Props`,`Default`,`Controlled`,`ExternalControlsUncontrolled`,`ExternalControlsControlled`,`HideControls`,`VariableWidths`,`Events`,`RTLDirection`,`Playground`]})))()}export{G as a,X as c,$ as d,K as i,J as l,U as n,q as o,Y as r,H as s,W as t,de as u};
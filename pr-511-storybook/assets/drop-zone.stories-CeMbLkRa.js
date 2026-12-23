import{a as e,n as t,r as n}from"./rolldown-runtime-sJBDdmOt.js";import{t as r}from"./react-DlPsW1c0.js";import{t as i}from"./jsx-runtime-MKhVqBIO.js";import{l as a}from"./utils-CYgNV0A9.js";import{i as o,n as s,r as c,t as ee}from"./useHover-CLfUarqM.js";import{d as l,l as te,n as u,s as d,t as f}from"./mergeProps-BxkWpBk2.js";import{d as p,o as ne,r as m,t as re,u as ie}from"./isFocusable-D5tSVran.js";import{n as h,t as ae}from"./filterDOMProps-DwRTg1GL.js";import{d as g,f as _}from"./useFocusable-BGEpZRXV.js";import{i as oe,r as se}from"./useLabel-ChxyIZHB.js";import{n as ce,t as le}from"./useObjectRef-DHlL64qM.js";import{n as v,t as ue}from"./useLocalizedStringFormatter-Boe--rrV.js";import{n as y,t as de}from"./useButton-DwCHIMFd.js";import{r as b,t as fe}from"./VisuallyHidden-DuMSmQZx.js";import{a as x,i as pe,n as me,o as S,r as C,t as he}from"./useDrop-7bexuTnP.js";import{n as ge,t as _e}from"./useFocusRing-By-48la5.js";import{n as ve,r as ye,s as be,t as xe,u as Se}from"./utils-Bz7dCGOe.js";import{n as Ce,r as we}from"./Text-CeWz5lvX.js";import{n as Te,t as Ee}from"./intlStrings-Cey1SM1Y.js";import{n as De,t as Oe}from"./FileTrigger-B-ryf3JH.js";import{r as ke,t as Ae}from"./src-Dh5nGlFT.js";import{r as je,t as Me}from"./render-props-C2rV4dBC.js";import{i as w,n as T}from"./src-CHhpjbQH.js";import{a as Ne,t as Pe}from"./button-BtS-q_Jg.js";import{n as Fe,t as Ie}from"./close-button-C6GdJIUe.js";import{n as E,t as D}from"./src-DH8eFCFB.js";function O(e,t){let n=A.get(e);if(!n){let t=new Set,r=e=>{for(let n of t)n(e)};n={listener:r,handlers:t},A.set(e,n),document.addEventListener(e,r)}return n.handlers.add(t),()=>{n.handlers.delete(t),n.handlers.size===0&&(document.removeEventListener(e,n.listener),A.delete(e))}}function Le(e){let{isDisabled:t}=e,n=(0,k.useRef)(!1),{focusProps:r}=c({onFocusChange:e=>{n.current=e}}),i=g(t=>{n.current&&e.getItems&&t.preventDefault()}),a=g(t=>{n.current&&e.getItems&&(t.preventDefault(),t.clipboardData&&(x(t.clipboardData,e.getItems({action:`copy`})),e.onCopy?.()))}),o=g(t=>{n.current&&e.onCut&&e.getItems&&t.preventDefault()}),s=g(t=>{n.current&&e.onCut&&e.getItems&&(t.preventDefault(),t.clipboardData&&(x(t.clipboardData,e.getItems({action:`cut`})),e.onCut()))}),ee=g(t=>{n.current&&e.onPaste&&t.preventDefault()}),l=g(t=>{if(n.current&&e.onPaste&&(t.preventDefault(),t.clipboardData)){let n=pe(t.clipboardData);e.onPaste(n)}});return(0,k.useEffect)(()=>{if(!t)return d(O(`beforecopy`,i),O(`copy`,a),O(`beforecut`,o),O(`cut`,s),O(`beforepaste`,ee),O(`paste`,l))},[t]),{clipboardProps:r}}var k,A;function j(){return(j=t((()=>{S(),_(),o(),k=r(),A=new Map})))()}function Re(e){return e&&e.__esModule?e.default:e}var M,N,P;function F(){return(F=t((()=>{Se(),Te(),we(),me(),h(),p(),m(),u(),M=e(r(),1),y(),j(),ge(),s(),oe(),v(),ce(),l(),b(),N=(0,M.createContext)(null),P=(0,M.forwardRef)(function(e,t){let{isDisabled:n=!1}=e;[e,t]=ve(e,t,N);let r=le(t),i=(0,M.useRef)(null),{dropProps:o,dropButtonProps:s,isDropTarget:c}=he({...e,ref:i,hasDropButton:!0}),{buttonProps:l}=de(s||{},i),{hoverProps:u,isHovered:d}=ee(e),{focusProps:p,isFocused:m,isFocusVisible:h}=_e(),g=ue(Re(Ee),`react-aria-components`),_=te(),oe=e[`aria-label`]||g.format(`dropzoneLabel`),ce=[_,e[`aria-labelledby`]].filter(Boolean).join(` `),v=se({"aria-label":oe,"aria-labelledby":ce}),{clipboardProps:y}=Le({isDisabled:n,onPaste:t=>e.onDrop?.({type:`drop`,items:t,x:0,y:0,dropOperation:`copy`})}),b=ye({...e,values:{isHovered:d,isFocused:m,isFocusVisible:h,isDropTarget:c,isDisabled:n},defaultClassName:`react-aria-DropZone`}),x=ae(e,{global:!0});return delete x.id,M.createElement(xe,{values:[[Ce,{id:_,slot:`label`}]]},M.createElement(be.div,{...f(x,b,o,u),slot:e.slot||void 0,ref:r,onClick:e=>{let t=ie(e);for(;t&&ne(r.current,t)&&!re(t);){if(t===r.current&&i.current){a(i.current);break}t=t.parentElement}},"data-hovered":d||void 0,"data-focused":m||void 0,"data-focus-visible":h||void 0,"data-drop-target":c||void 0,"data-disabled":n||void 0},M.createElement(fe,null,M.createElement(`button`,{...f(l,p,y,v),ref:i})),b.children))})})))()}var I,L;function R(){return(R=t((()=>{I=`_dropZone_v9k7i_1`,L={dropZone:I}})))()}var ze,Be,z;function B(){return(B=t((()=>{ze=r(),F(),S(),E(),je(),R(),Be=i(),me(),z=(0,ze.forwardRef)(function(e,t){let{children:n,className:r,...i}=e;return(0,Be.jsx)(D,{direction:`column`,alignItems:`center`,justifyContent:`center`,padding:`lg`,...i,ref:t,className:Me(r,L.dropZone),as:P,children:n})})})))()}function Ve(){return(0,V.jsx)(z,{onDrop:function(e){let t=e.items.filter(C);console.log(`Dropped files:`,t)},children:(0,V.jsx)(T,{slot:`label`,children:`Drop files to upload.`})})}var V;function He(){return(He=t((()=>{B(),S(),w(),V=i()})))()}function Ue(){return(0,H.jsx)(z,{isDisabled:!0,children:(0,H.jsx)(T,{slot:`label`,children:`Drop files to upload.`})})}var H;function We(){return(We=t((()=>{B(),w(),H=i()})))()}function Ge(){let e=(0,U.useRef)(0),[t,n]=(0,U.useState)([]),[r,i]=(0,U.useState)([]);(0,U.useEffect)(function(){let e=t.map(function(e){return{id:e.id,name:e.file.name,url:e.file.type.startsWith(`image/`)?URL.createObjectURL(e.file):void 0}});return i(e),function(){for(let t of e)t.url&&URL.revokeObjectURL(t.url)}},[t]);function a(t){if(!t)return;let r=Array.from(t).map(function(t){return{id:e.current++,file:t}});n(function(e){return[...e,...r]})}function o(e){n(function(t){return t.filter(function(t){return t.id!==e})})}return(0,W.jsxs)(D,{direction:`column`,gap:`sm`,children:[(0,W.jsxs)(z,{"aria-label":`Add files or drag them here`,getDropOperation:function(e){return G.some(function(t){return e.has(t)})?`copy`:`cancel`},onDrop:async function(e){a(await Promise.all(e.items.filter(C).map(function(e){return e.getFile()})))},gap:`sm`,children:[(0,W.jsx)(Oe,{acceptedFileTypes:G,allowsMultiple:!0,onSelect:a,children:(0,W.jsxs)(Pe,{variant:`inline`,style:{fontSize:`0.984rem`,fontWeight:700},children:[(0,W.jsx)(Ae,{icon:`add`,"aria-hidden":`true`}),(0,W.jsx)(T,{children:`Add files`})]})}),(0,W.jsx)(T,{style:{fontSize:`0.778rem`},children:`The file must be less than 256MB`})]}),(0,W.jsxs)(D,{justifyContent:`center`,gap:`xs`,children:[(0,W.jsx)(T,{style:{fontSize:`0.778rem`},children:`Supported formats:`}),(0,W.jsx)(T,{as:`strong`,style:{fontSize:`0.778rem`},children:`.pdf, .jpg, .gif, .png`})]}),r.length>0?(0,W.jsx)(D,{as:`ul`,gap:`sm`,wrap:`wrap`,role:`list`,style:{listStyle:`none`,margin:0,padding:0},children:r.map(function(e){return(0,W.jsxs)(D,{as:`li`,direction:`column`,alignItems:`center`,gap:`xs`,role:`listitem`,style:{position:`relative`},children:[e.url?(0,W.jsx)(`img`,{src:e.url,alt:e.name,style:{width:64,height:64,objectFit:`cover`,borderRadius:8}}):(0,W.jsx)(D,{alignItems:`center`,justifyContent:`center`,style:{width:64,height:64,borderRadius:8,background:`#f5f5f5`},children:(0,W.jsx)(T,{style:{textTransform:`uppercase`},children:e.name.split(`.`).pop()})}),(0,W.jsx)(T,{maxLines:1,style:{maxWidth:64},children:e.name}),(0,W.jsx)(Ie,{size:`sm`,"aria-label":`Remove `+e.name,onPress:function(){o(e.id)},style:{position:`absolute`,insetBlockStart:-4,insetInlineEnd:-4}})]},e.id)})}):null]})}var U,W,G;function Ke(){return(Ke=t((()=>{U=r(),Ne(),Fe(),B(),De(),E(),ke(),S(),w(),W=i(),G=[`image/jpeg`,`image/png`,`image/gif`,`application/pdf`]})))()}function qe(){return(0,K.jsx)(z,{getDropOperation:function(e){return Je.some(function(t){return e.has(t)})?`copy`:`cancel`},onDrop:async function(e){let t=await Promise.all(e.items.filter(C).map(function(e){return e.getFile()}));console.log(`Dropped files:`,t.map(function(e){return e.name}))},children:function({isDropTarget:e}){return e?(0,K.jsx)(T,{as:`strong`,children:`Drop files to upload.`}):(0,K.jsx)(T,{slot:`label`,children:`Add files or drag them here.`})}})}var K,Je;function Ye(){return(Ye=t((()=>{B(),S(),w(),K=i(),Je=[`image/jpeg`,`image/png`,`image/gif`,`application/pdf`]})))()}function Xe({isDisabled:e=!1}){return(0,q.jsx)(z,{isDisabled:e,onDrop:function(e){let t=e.items.filter(C);console.log(`Dropped files:`,t)},children:(0,q.jsx)(T,{slot:`label`,children:`Drop files to upload.`})})}var q;function Ze(){return(Ze=t((()=>{B(),S(),w(),q=i()})))()}var Qe=n({Default:()=>Y,Disabled:()=>X,DropTargetLabel:()=>Q,FileUpload:()=>Z,Playground:()=>tt,Props:()=>J,__namedExportsOrder:()=>nt,default:()=>et}),$e,et,J,Y,X,Z,Q,tt,nt;function $(){return($=t((()=>{He(),We(),Ke(),Ye(),$e=i(),Ze(),et={title:`components/DropZone`},J={tags:[`!dev`],argTypes:{onHoverStart:{name:`onHoverStart`,description:`Handler that is called when a hover interaction starts.`,type:{name:`other`,value:`(e: HoverEvent) => void`,required:!1},table:{type:{summary:`(e: HoverEvent) => void`},defaultValue:{summary:null},category:`Events`}},onHoverEnd:{name:`onHoverEnd`,description:`Handler that is called when a hover interaction ends.`,type:{name:`other`,value:`(e: HoverEvent) => void`,required:!1},table:{type:{summary:`(e: HoverEvent) => void`},defaultValue:{summary:null},category:`Events`}},onHoverChange:{name:`onHoverChange`,description:`Handler that is called when the hover state changes.`,type:{name:`other`,value:`(isHovering: boolean) => void`,required:!1},table:{type:{summary:`(isHovering: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onDropEnter:{name:`onDropEnter`,description:`Handler that is called when a valid drag enters the drop target.`,type:{name:`other`,value:`(e: DropEnterEvent) => void`,required:!1},table:{type:{summary:`(e: DropEnterEvent) => void`},defaultValue:{summary:null},category:`Events`}},onDropMove:{name:`onDropMove`,description:`Handler that is called when a valid drag is moved within the drop target.`,type:{name:`other`,value:`(e: DropMoveEvent) => void`,required:!1},table:{type:{summary:`(e: DropMoveEvent) => void`},defaultValue:{summary:null},category:`Events`}},onDropActivate:{name:`onDropActivate`,description:`Handler that is called after a valid drag is held over the drop target for a period of time.
This typically opens the item so that the user can drop within it.`,type:{name:`other`,value:`(e: DropActivateEvent) => void`,required:!1},table:{type:{summary:`(e: DropActivateEvent) => void`},defaultValue:{summary:null},category:`Events`}},onDropExit:{name:`onDropExit`,description:`Handler that is called when a valid drag exits the drop target.`,type:{name:`other`,value:`(e: DropExitEvent) => void`,required:!1},table:{type:{summary:`(e: DropExitEvent) => void`},defaultValue:{summary:null},category:`Events`}},onDrop:{name:`onDrop`,description:`Handler that is called when a valid drag is dropped on the drop target.`,type:{name:`other`,value:`(e: DropEvent) => void`,required:!1},table:{type:{summary:`(e: DropEvent) => void`},defaultValue:{summary:null},category:`Events`}},onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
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
object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<DropZoneRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<DropZoneRenderProps>`},defaultValue:{summary:`'react-aria-DropZone'`}}},getDropOperation:{name:`getDropOperation`,description:`A function returning the drop operation to be performed when items matching the given types are
dropped on the drop target.`,type:{name:`other`,value:`(types: IDragTypes, allowedOperations: DropOperation[]) => DropOperation`,required:!1},table:{type:{summary:`(types: IDragTypes, allowedOperations: DropOperation[]) => DropOperation`},defaultValue:{summary:null}}},isDisabled:{name:`isDisabled`,description:`Whether the drop target is disabled. If true, the drop target will not accept any drops.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},children:{name:`children`,description:`The children of the component. A function may be provided to alter the children based on
component state.`,type:{name:`other`,value:`ChildrenOrFunction<T>`,required:!1},table:{type:{summary:`ChildrenOrFunction<T>`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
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
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}}}},Y={render:Ve,parameters:{docs:{source:{code:`import { DropZone, isFileDropItem, Text } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <DropZone
      onDrop={function handleDrop(e) {
        const files = e.items.filter(isFileDropItem);
        console.log('Dropped files:', files);
      }}
    >
      <Text slot="label">Drop files to upload.</Text>
    </DropZone>
  );
}`,language:`tsx`}}}},X={render:Ue,parameters:{docs:{source:{code:`import { DropZone, Text } from '@godaddy/antares';

export function DisabledExample() {
  return (
    <DropZone isDisabled>
      <Text slot="label">Drop files to upload.</Text>
    </DropZone>
  );
}`,language:`tsx`}}}},Z={render:Ge,parameters:{docs:{source:{code:`import { useEffect, useRef, useState } from 'react';
import { Button, CloseButton, DropZone, FileTrigger, Flex, Icon, isFileDropItem, Text } from '@godaddy/antares';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];

type FileEntry = { id: number; file: File };
type Preview = { id: number; name: string; url?: string };

export function FileUploadExample() {
  const nextId = useRef(0);
  const [entries, setEntries] = useState<FileEntry[]>([]);
  const [previews, setPreviews] = useState<Preview[]>([]);

  useEffect(
    function buildPreviews() {
      const next: Preview[] = entries.map(function toPreview(entry) {
        return {
          id: entry.id,
          name: entry.file.name,
          url: entry.file.type.startsWith('image/') ? URL.createObjectURL(entry.file) : undefined
        };
      });
      setPreviews(next);

      return function revoke() {
        for (const preview of next) {
          if (preview.url) URL.revokeObjectURL(preview.url);
        }
      };
    },
    [entries]
  );

  function handleFiles(list: FileList | File[] | null) {
    if (!list) return;
    const added: FileEntry[] = Array.from(list).map(function toEntry(file) {
      return { id: nextId.current++, file };
    });
    setEntries(function append(prev) {
      return [...prev, ...added];
    });
  }

  function removeEntry(id: number) {
    setEntries(function filter(prev) {
      return prev.filter(function keep(entry) {
        return entry.id !== id;
      });
    });
  }

  return (
    <Flex direction="column" gap="sm">
      <DropZone
        aria-label="Add files or drag them here"
        getDropOperation={function getDropOperation(types) {
          return ACCEPTED_TYPES.some(function matches(type) {
            return types.has(type);
          })
            ? 'copy'
            : 'cancel';
        }}
        onDrop={async function handleDrop(e) {
          const dropped = await Promise.all(
            e.items.filter(isFileDropItem).map(function getFile(item) {
              return item.getFile();
            })
          );
          handleFiles(dropped);
        }}
        gap="sm"
      >
        <FileTrigger acceptedFileTypes={ACCEPTED_TYPES} allowsMultiple onSelect={handleFiles}>
          <Button variant="inline" style={{ fontSize: '0.984rem', fontWeight: 700 }}>
            <Icon icon="add" aria-hidden="true" />
            <Text>Add files</Text>
          </Button>
        </FileTrigger>
        <Text style={{ fontSize: '0.778rem' }}>The file must be less than 256MB</Text>
      </DropZone>

      <Flex justifyContent="center" gap="xs">
        <Text style={{ fontSize: '0.778rem' }}>Supported formats:</Text>
        <Text as="strong" style={{ fontSize: '0.778rem' }}>
          .pdf, .jpg, .gif, .png
        </Text>
      </Flex>

      {previews.length > 0 ? (
        <Flex as="ul" gap="sm" wrap="wrap" role="list" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
          {previews.map(function renderPreview(preview) {
            return (
              <Flex
                as="li"
                key={preview.id}
                direction="column"
                alignItems="center"
                gap="xs"
                role="listitem"
                style={{ position: 'relative' }}
              >
                {preview.url ? (
                  <img
                    src={preview.url}
                    alt={preview.name}
                    style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 8 }}
                  />
                ) : (
                  <Flex
                    alignItems="center"
                    justifyContent="center"
                    style={{ width: 64, height: 64, borderRadius: 8, background: '#f5f5f5' }}
                  >
                    <Text style={{ textTransform: 'uppercase' }}>{preview.name.split('.').pop()}</Text>
                  </Flex>
                )}
                <Text maxLines={1} style={{ maxWidth: 64 }}>
                  {preview.name}
                </Text>
                <CloseButton
                  size="sm"
                  aria-label={'Remove ' + preview.name}
                  onPress={function remove() {
                    removeEntry(preview.id);
                  }}
                  style={{ position: 'absolute', insetBlockStart: -4, insetInlineEnd: -4 }}
                />
              </Flex>
            );
          })}
        </Flex>
      ) : null}
    </Flex>
  );
}`,language:`tsx`}}}},Q={render:qe,parameters:{docs:{source:{code:`import { DropZone, type DropZoneRenderProps, isFileDropItem, Text } from '@godaddy/antares';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];

export function DropTargetLabelExample() {
  return (
    <DropZone
      getDropOperation={function getDropOperation(types) {
        return ACCEPTED_TYPES.some(function matches(type) {
          return types.has(type);
        })
          ? 'copy'
          : 'cancel';
      }}
      onDrop={async function handleDrop(e) {
        const files = await Promise.all(
          e.items.filter(isFileDropItem).map(function getFile(item) {
            return item.getFile();
          })
        );
        console.log(
          'Dropped files:',
          files.map(function getName(f) {
            return f.name;
          })
        );
      }}
    >
      {function renderContent({ isDropTarget }: DropZoneRenderProps) {
        return isDropTarget ? (
          <Text as="strong">Drop files to upload.</Text>
        ) : (
          <Text slot="label">Add files or drag them here.</Text>
        );
      }}
    </DropZone>
  );
}`,language:`tsx`}}}},tt={args:{isDisabled:!1},argTypes:{isDisabled:{control:`boolean`,description:`Whether the drop zone is disabled and cannot accept drops`}},render:e=>(0,$e.jsx)(Xe,{...e})},nt=[`Props`,`Default`,`Disabled`,`FileUpload`,`DropTargetLabel`,`Playground`]})))()}export{J as a,Z as i,X as n,Qe as o,Q as r,$ as s,Y as t};
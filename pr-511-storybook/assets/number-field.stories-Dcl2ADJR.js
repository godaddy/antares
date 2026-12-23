import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./react-DlPsW1c0.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,t as a}from"./src-DZR4akMW.js";import{r as o,t as s}from"./group-CuM17z-F.js";import{i as c,n as l}from"./src-CHhpjbQH.js";import{a as u,t as d}from"./button-BtS-q_Jg.js";import{r as f,t as p}from"./src-PaCBtQ_q.js";import{n as m,t as h}from"./src-DH8eFCFB.js";import{r as g,t as _}from"./src-oD4D_lE7.js";import{n as v,t as y}from"./src-DXNQRYDa.js";function ee({defaultValue:e=0}={}){return(0,b.jsxs)(a,{defaultValue:e,minValue:0,maxValue:100,children:[(0,b.jsx)(p,{children:`Quantity`}),(0,b.jsxs)(s,{children:[(0,b.jsx)(d,{slot:`decrement`}),(0,b.jsx)(_,{}),(0,b.jsx)(d,{slot:`increment`})]})]})}var b;function x(){return(x=e((()=>{u(),o(),g(),f(),i(),b=r()})))()}function te(){let[e,t]=(0,S.useState)(10);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsxs)(a,{minValue:0,maxValue:100,value:e,onChange:t,children:[(0,C.jsx)(p,{children:`Quantity`}),(0,C.jsxs)(s,{children:[(0,C.jsx)(d,{slot:`decrement`}),(0,C.jsx)(_,{}),(0,C.jsx)(d,{slot:`increment`})]})]}),(0,C.jsxs)(l,{children:[(0,C.jsx)(`strong`,{children:`Value:`}),` `,e??`(empty)`]})]})}var S,C;function w(){return(w=e((()=>{S=n(),u(),o(),g(),f(),i(),c(),C=r()})))()}function ne(){return(0,T.jsxs)(a,{minValue:0,maxValue:100,isInvalid:!0,isRequired:!0,children:[(0,T.jsx)(p,{children:`Quantity`}),(0,T.jsxs)(s,{children:[(0,T.jsx)(d,{slot:`decrement`}),(0,T.jsx)(_,{}),(0,T.jsx)(d,{slot:`increment`})]}),(0,T.jsx)(y,{children:`Please enter a value between 0 and 100`})]})}var T;function E(){return(E=e((()=>{u(),v(),o(),g(),f(),i(),T=r()})))()}function re(){return(0,D.jsxs)(a,{defaultValue:42,minValue:0,maxValue:100,isDisabled:!0,children:[(0,D.jsx)(p,{children:`Quantity`}),(0,D.jsxs)(s,{children:[(0,D.jsx)(d,{slot:`decrement`}),(0,D.jsx)(_,{}),(0,D.jsx)(d,{slot:`increment`})]})]})}var D;function O(){return(O=e((()=>{u(),o(),g(),f(),i(),D=r()})))()}function ie(){return(0,k.jsxs)(a,{minValue:0,maxValue:100,children:[(0,k.jsx)(p,{children:`Quantity`}),(0,k.jsx)(_,{placeholder:`0`}),(0,k.jsx)(l,{slot:`description`,children:`Enter a value between 0 and 100.`})]})}var k;function ae(){return(ae=e((()=>{g(),f(),i(),c(),k=r()})))()}function oe(){return(0,A.jsxs)(a,{minValue:2,maxValue:20,step:3,children:[(0,A.jsx)(p,{children:`Step value`}),(0,A.jsxs)(s,{children:[(0,A.jsx)(d,{slot:`decrement`}),(0,A.jsx)(_,{}),(0,A.jsx)(d,{slot:`increment`})]}),(0,A.jsxs)(l,{slot:`description`,children:[`Steps are from the minimum: minValue=`,`{2}`,`, step=`,`{3}`,` gives 2, 5, 8, 11, …`]})]})}var A;function j(){return(j=e((()=>{u(),o(),g(),f(),i(),c(),A=r()})))()}function se(){return(0,M.jsxs)(a,{value:1024,formatOptions:N,children:[(0,M.jsx)(p,{children:`Number (Devanagari)`}),(0,M.jsx)(_,{}),(0,M.jsx)(l,{slot:`description`,children:`By default, NumberField uses the user's locale. Use formatOptions to override with a Unicode numbering system locale extension (e.g. nu-deva).`})]})}var M,N;function P(){return(P=e((()=>{g(),f(),i(),c(),M=r(),N=Intl.NumberFormat(`hi-IN-u-nu-deva`).resolvedOptions()})))()}function ce(){return(0,F.jsx)(h,{direction:`column`,gap:`md`,children:I.map(function(e){return(0,F.jsxs)(a,{minValue:0,maxValue:100,size:e,children:[(0,F.jsxs)(p,{children:[`Quantity (`,e,`)`]}),(0,F.jsxs)(s,{children:[(0,F.jsx)(d,{slot:`decrement`}),(0,F.jsx)(_,{}),(0,F.jsx)(d,{slot:`increment`})]})]},e)})})}var F,I;function L(){return(L=e((()=>{u(),m(),o(),g(),f(),i(),F=r(),I=[`sm`,`md`,`lg`]})))()}function le(){return(0,R.jsxs)(a,{defaultValue:1,minValue:0,children:[(0,R.jsx)(p,{children:`Quantity`}),(0,R.jsxs)(s,{children:[(0,R.jsx)(d,{slot:`decrement`,children:`decrement`}),(0,R.jsx)(_,{}),(0,R.jsx)(d,{slot:`increment`,children:`increment`})]}),(0,R.jsx)(l,{slot:`description`,children:`Use decrement and increment to change the value.`})]})}var R;function z(){return(z=e((()=>{u(),o(),g(),f(),i(),c(),R=r()})))()}function ue({description:e,errorMessage:t,hideStepper:n,isDisabled:r,isInvalid:i,isRequired:o,label:c=`Quantity`,maxValue:u,minValue:f,placeholder:m,size:h=`md`,step:g}){return(0,B.jsxs)(a,{isDisabled:r,isInvalid:i,isRequired:o,maxValue:u,minValue:f,size:h,step:g,children:[(0,B.jsx)(p,{children:c}),(0,B.jsxs)(s,{children:[n?null:(0,B.jsx)(d,{slot:`decrement`}),(0,B.jsx)(_,{placeholder:m}),n?null:(0,B.jsx)(d,{slot:`increment`})]}),e?(0,B.jsx)(l,{slot:`description`,children:e}):null,(0,B.jsx)(y,{children:t})]})}var B;function V(){return(V=e((()=>{u(),v(),o(),g(),f(),i(),c(),B=r()})))()}var de=t({Controlled:()=>K,Default:()=>G,Disabled:()=>J,FormatOptions:()=>Z,HideStepper:()=>Y,Invalid:()=>q,Playground:()=>fe,Props:()=>W,Sizes:()=>Q,TextSteppers:()=>$,ValueScale:()=>X,__namedExportsOrder:()=>pe,default:()=>U}),H,U,W,G,K,q,J,Y,X,Z,Q,$,fe,pe;function me(){return(me=e((()=>{x(),w(),E(),O(),ae(),j(),P(),L(),z(),H=r(),V(),U={title:`components/NumberField`},W={tags:[`!dev`],argTypes:{onChange:{name:`onChange`,description:`Handler that is called when the value changes.`,type:{name:`other`,value:`(value: C) => void`,required:!1},table:{type:{summary:`(value: C) => void`},defaultValue:{summary:null},category:`Events`}},onFocus:{name:`onFocus`,description:`Handler that is called when the element receives focus.`,type:{name:`other`,value:`(e: FocusEvent<Target>) => void`,required:!1},table:{type:{summary:`(e: FocusEvent<Target>) => void`},defaultValue:{summary:null},category:`Events`}},onBlur:{name:`onBlur`,description:`Handler that is called when the element loses focus.`,type:{name:`other`,value:`(e: FocusEvent<Target>) => void`,required:!1},table:{type:{summary:`(e: FocusEvent<Target>) => void`},defaultValue:{summary:null},category:`Events`}},onFocusChange:{name:`onFocusChange`,description:`Handler that is called when the element's focus status changes.`,type:{name:`other`,value:`(isFocused: boolean) => void`,required:!1},table:{type:{summary:`(isFocused: boolean) => void`},defaultValue:{summary:null},category:`Events`}},onKeyDown:{name:`onKeyDown`,description:`Handler that is called when a key is pressed.`,type:{name:`other`,value:`(e: KeyboardEvent) => void`,required:!1},table:{type:{summary:`(e: KeyboardEvent) => void`},defaultValue:{summary:null},category:`Events`}},onKeyUp:{name:`onKeyUp`,description:`Handler that is called when a key is released.`,type:{name:`other`,value:`(e: KeyboardEvent) => void`,required:!1},table:{type:{summary:`(e: KeyboardEvent) => void`},defaultValue:{summary:null},category:`Events`}},onCopy:{name:`onCopy`,description:`Handler that is called when the user copies text. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/oncopy).`,type:{name:`other`,value:`ClipboardEventHandler<T>`,required:!1},table:{type:{summary:`ClipboardEventHandler<T>`},defaultValue:{summary:null},category:`Events`}},onCut:{name:`onCut`,description:`Handler that is called when the user cuts text. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/oncut).`,type:{name:`other`,value:`ClipboardEventHandler<T>`,required:!1},table:{type:{summary:`ClipboardEventHandler<T>`},defaultValue:{summary:null},category:`Events`}},onPaste:{name:`onPaste`,description:`Handler that is called when the user pastes text. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/onpaste).`,type:{name:`other`,value:`ClipboardEventHandler<T>`,required:!1},table:{type:{summary:`ClipboardEventHandler<T>`},defaultValue:{summary:null},category:`Events`}},onCompositionStart:{name:`onCompositionStart`,description:`Handler that is called when a text composition system starts a new text composition session.
See [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/compositionstart_event).`,type:{name:`other`,value:`CompositionEventHandler<T>`,required:!1},table:{type:{summary:`CompositionEventHandler<T>`},defaultValue:{summary:null},category:`Events`}},onCompositionEnd:{name:`onCompositionEnd`,description:`Handler that is called when a text composition system completes or cancels the current text
composition session. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/compositionend_event).`,type:{name:`other`,value:`CompositionEventHandler<T>`,required:!1},table:{type:{summary:`CompositionEventHandler<T>`},defaultValue:{summary:null},category:`Events`}},onCompositionUpdate:{name:`onCompositionUpdate`,description:`Handler that is called when a new character is received in the current text composition
session. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/compositionupdate_event).`,type:{name:`other`,value:`CompositionEventHandler<T>`,required:!1},table:{type:{summary:`CompositionEventHandler<T>`},defaultValue:{summary:null},category:`Events`}},onSelect:{name:`onSelect`,description:`Handler that is called when text in the input is selected. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/select_event).`,type:{name:`other`,value:`ReactEventHandler<T>`,required:!1},table:{type:{summary:`ReactEventHandler<T>`},defaultValue:{summary:null},category:`Events`}},onBeforeInput:{name:`onBeforeInput`,description:`Handler that is called when the input value is about to be modified. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/beforeinput_event).`,type:{name:`other`,value:`FormEventHandler<T>`,required:!1},table:{type:{summary:`FormEventHandler<T>`},defaultValue:{summary:null},category:`Events`}},onInput:{name:`onInput`,description:`Handler that is called when the input value is modified. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/input_event).`,type:{name:`other`,value:`FormEventHandler<T>`,required:!1},table:{type:{summary:`FormEventHandler<T>`},defaultValue:{summary:null},category:`Events`}},onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},display:{name:`display`,description:`The display property for the flex container.`,type:{name:`other`,value:`'flex' | 'inline-flex'`,required:!1},table:{type:{summary:`'flex' | 'inline-flex'`},defaultValue:{summary:`'flex'`},category:`Layout`}},justifyContent:{name:`justifyContent`,description:`The distribution of space around children along the main axis in flex or inline axis in grid`,type:{name:`other`,value:`| 'normal'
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
object.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null},category:`Aria`}},children:{name:`children`,description:`Field interior. Pass a function to read field state.`,type:{name:`other`,value:`RACNumberFieldProps['children']`,required:!0},table:{type:{summary:`RACNumberFieldProps['children']`},defaultValue:{summary:null}}},size:{name:`size`,description:`Size of the field and everything inside it. Follows the size scope when omitted.`,type:{name:`other`,value:`'sm' | 'md' | 'lg'`,required:!1},table:{type:{summary:`'sm' | 'md' | 'lg'`},defaultValue:{summary:null}}},className:{name:`className`,description:`The CSS [className](https://developer.mozilla.org/en-US/docs/Web/API/Element/className) for the
element. A function may be provided to compute the class based on component state.`,type:{name:`other`,value:`ClassNameOrFunction<NumberFieldRenderProps>`,required:!1},table:{type:{summary:`ClassNameOrFunction<NumberFieldRenderProps>`},defaultValue:{summary:`'react-aria-NumberField'`}}},decrementAriaLabel:{name:`decrementAriaLabel`,description:`A custom aria-label for the decrement button. If not provided, the localized string "Decrement"
is used.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},incrementAriaLabel:{name:`incrementAriaLabel`,description:`A custom aria-label for the increment button. If not provided, the localized string "Increment"
is used.`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},isWheelDisabled:{name:`isWheelDisabled`,description:`Enables or disables changing the value with scroll.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},formatOptions:{name:`formatOptions`,description:`Formatting options for the value displayed in the number field.
This also affects what characters are allowed to be typed by the user.`,type:{name:`other`,value:`Intl.NumberFormatOptions`,required:!1},table:{type:{summary:`Intl.NumberFormatOptions`},defaultValue:{summary:null}}},commitBehavior:{name:`commitBehavior`,description:`Controls the behavior of the number field when the user blurs the field after editing. 'snap'
will clamp the value to the min/max values, and snap to the nearest step value. 'validate' will
not clamp the value, and will validate that the value is within the min/max range and on a
valid step.`,type:{name:`other`,value:`'snap' | 'validate'`,required:!1},table:{type:{summary:`'snap' | 'validate'`},defaultValue:{summary:`'snap'`}}},isDisabled:{name:`isDisabled`,description:`Whether the input is disabled.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},isReadOnly:{name:`isReadOnly`,description:`Whether the input can be selected but not changed by the user.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},isRequired:{name:`isRequired`,description:`Whether user input is required on the input before form submission.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},isInvalid:{name:`isInvalid`,description:`Whether the input value is invalid.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},validate:{name:`validate`,description:'A function that returns an error message if a given value is invalid.\nValidation errors are displayed to the user when the form is submitted\nif `validationBehavior="native"`. For realtime validation, use the `isInvalid`\nprop instead.',type:{name:`other`,value:`(value: T) => ValidationError | true | null | undefined`,required:!1},table:{type:{summary:`(value: T) => ValidationError | true | null | undefined`},defaultValue:{summary:null}}},autoFocus:{name:`autoFocus`,description:`Whether the element should receive focus on render.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},value:{name:`value`,description:`The current value (controlled).`,type:{name:`other`,value:`T`,required:!1},table:{type:{summary:`T`},defaultValue:{summary:null}}},defaultValue:{name:`defaultValue`,description:`The default value (uncontrolled).`,type:{name:`other`,value:`T`,required:!1},table:{type:{summary:`T`},defaultValue:{summary:null}}},minValue:{name:`minValue`,description:`The smallest value allowed for the input.`,type:{name:`other`,value:`T`,required:!1},table:{type:{summary:`T`},defaultValue:{summary:null}}},maxValue:{name:`maxValue`,description:`The largest value allowed for the input.`,type:{name:`other`,value:`T`,required:!1},table:{type:{summary:`T`},defaultValue:{summary:null}}},step:{name:`step`,description:`The amount that the input value changes with each increment or decrement "tick".`,type:{name:`other`,value:`T`,required:!1},table:{type:{summary:`T`},defaultValue:{summary:null}}},id:{name:`id`,description:`The element's unique identifier. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Global_attributes/id).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},validationBehavior:{name:`validationBehavior`,description:`Whether to use native HTML form validation to prevent form submission
when the value is missing or invalid, or mark the field as required
or invalid via ARIA.`,type:{name:`other`,value:`'native' | 'aria'`,required:!1},table:{type:{summary:`'native' | 'aria'`},defaultValue:{summary:`'native'`}}},name:{name:`name`,description:`The name of the input element, used when submitting an HTML form. See
[MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#htmlattrdefname).`,type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},form:{name:`form`,description:"The `<form>` element to associate the input with.\nThe value of this attribute must be the id of a `<form>` in the same document.\nSee [MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#form).",type:{name:`other`,value:`string`,required:!1},table:{type:{summary:`string`},defaultValue:{summary:null}}},style:{name:`style`,description:`The inline [style](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style) for the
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
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},elevation:{name:`elevation`,description:`Elevation levels for visual depth.`,type:{name:`other`,value:`Elevation`,required:!1},table:{type:{summary:`Elevation`},defaultValue:{summary:null}}},rounding:{name:`rounding`,description:`Rounding values for border radius.`,type:{name:`other`,value:`Rounding`,required:!1},table:{type:{summary:`Rounding`},defaultValue:{summary:null}}}}},G={render:ee,parameters:{docs:{source:{code:`import { Button, Group, Input, Label, NumberField, type NumberFieldProps } from '@godaddy/antares';

export function DefaultExample({ defaultValue = 0 }: Pick<NumberFieldProps, 'defaultValue'> = {}) {
  return (
    <NumberField defaultValue={defaultValue} minValue={0} maxValue={100}>
      <Label>Quantity</Label>
      <Group>
        <Button slot="decrement" />
        <Input />
        <Button slot="increment" />
      </Group>
    </NumberField>
  );
}`,language:`tsx`}}}},K={render:te,parameters:{docs:{source:{code:`import { useState } from 'react';
import { Button, Group, Input, Label, NumberField, Text } from '@godaddy/antares';

export function ControlledExample() {
  const [value, setValue] = useState(10);

  return (
    <>
      <NumberField minValue={0} maxValue={100} value={value} onChange={setValue}>
        <Label>Quantity</Label>
        <Group>
          <Button slot="decrement" />
          <Input />
          <Button slot="increment" />
        </Group>
      </NumberField>
      <Text>
        <strong>Value:</strong> {value ?? '(empty)'}
      </Text>
    </>
  );
}`,language:`tsx`}}}},q={render:ne,parameters:{docs:{source:{code:`import { Button, FieldError, Group, Input, Label, NumberField } from '@godaddy/antares';

export function InvalidExample() {
  return (
    <NumberField minValue={0} maxValue={100} isInvalid isRequired>
      <Label>Quantity</Label>
      <Group>
        <Button slot="decrement" />
        <Input />
        <Button slot="increment" />
      </Group>
      <FieldError>Please enter a value between 0 and 100</FieldError>
    </NumberField>
  );
}`,language:`tsx`}}}},J={render:re,parameters:{docs:{source:{code:`import { Button, Group, Input, Label, NumberField } from '@godaddy/antares';

export function DisabledExample() {
  return (
    <NumberField defaultValue={42} minValue={0} maxValue={100} isDisabled>
      <Label>Quantity</Label>
      <Group>
        <Button slot="decrement" />
        <Input />
        <Button slot="increment" />
      </Group>
    </NumberField>
  );
}`,language:`tsx`}}}},Y={render:ie,parameters:{docs:{source:{code:`import { Input, Label, NumberField, Text } from '@godaddy/antares';

export function HideStepperExample() {
  return (
    <NumberField minValue={0} maxValue={100}>
      <Label>Quantity</Label>
      <Input placeholder="0" />
      <Text slot="description">Enter a value between 0 and 100.</Text>
    </NumberField>
  );
}`,language:`tsx`}}}},X={render:oe,parameters:{docs:{source:{code:`import { Button, Group, Input, Label, NumberField, Text } from '@godaddy/antares';

export function ValueScaleExample() {
  return (
    <NumberField minValue={2} maxValue={20} step={3}>
      <Label>Step value</Label>
      <Group>
        <Button slot="decrement" />
        <Input />
        <Button slot="increment" />
      </Group>
      <Text slot="description">
        Steps are from the minimum: minValue={'{2}'}, step={'{3}'} gives 2, 5, 8, 11, …
      </Text>
    </NumberField>
  );
}`,language:`tsx`}}}},Z={render:se,parameters:{docs:{source:{code:`import { Input, Label, NumberField, Text } from '@godaddy/antares';

const devanagariFormatOptions = Intl.NumberFormat('hi-IN-u-nu-deva').resolvedOptions();

export function FormatOptionsExample() {
  return (
    <NumberField value={1024} formatOptions={devanagariFormatOptions}>
      <Label>Number (Devanagari)</Label>
      <Input />
      <Text slot="description">
        By default, NumberField uses the user's locale. Use formatOptions to override with a Unicode numbering system
        locale extension (e.g. nu-deva).
      </Text>
    </NumberField>
  );
}`,language:`tsx`}}}},Q={render:ce,parameters:{docs:{source:{code:`import { Button, Flex, Group, Input, Label, NumberField } from '@godaddy/antares';

const SIZES = ['sm', 'md', 'lg'] as const;

export function SizesExample() {
  return (
    <Flex direction="column" gap="md">
      {SIZES.map(function field(size) {
        return (
          <NumberField key={size} minValue={0} maxValue={100} size={size}>
            <Label>Quantity ({size})</Label>
            <Group>
              <Button slot="decrement" />
              <Input />
              <Button slot="increment" />
            </Group>
          </NumberField>
        );
      })}
    </Flex>
  );
}`,language:`tsx`}}}},$={render:le,parameters:{docs:{source:{code:`import { Button, Group, Input, Label, NumberField, Text } from '@godaddy/antares';

export function TextSteppersExample() {
  return (
    <NumberField defaultValue={1} minValue={0}>
      <Label>Quantity</Label>
      <Group>
        <Button slot="decrement">decrement</Button>
        <Input />
        <Button slot="increment">increment</Button>
      </Group>
      <Text slot="description">Use decrement and increment to change the value.</Text>
    </NumberField>
  );
}`,language:`tsx`}}}},fe={args:{label:`Quantity`,minValue:0,maxValue:100,placeholder:`0`,size:`md`},argTypes:{label:{control:`text`,description:`Label text shown above the frame`},description:{control:`text`,description:`Helper text shown below the frame`},errorMessage:{control:`text`,description:`Error message when invalid`},placeholder:{control:`text`,description:`Placeholder when empty`},minValue:{control:`number`,description:`Minimum value`},maxValue:{control:`number`,description:`Maximum value`},step:{control:`number`,description:`Step for increment/decrement`},hideStepper:{control:`boolean`,description:`Hide +/- stepper buttons`},isDisabled:{control:`boolean`,description:`Disable the input`},isInvalid:{control:`boolean`,description:`Show invalid state`},isRequired:{control:`boolean`,description:`Mark as required`},size:{control:`select`,options:[`sm`,`md`,`lg`],description:`Size of the field and its parts`}},render:e=>(0,H.jsx)(ue,{...e})},pe=[`Props`,`Default`,`Controlled`,`Invalid`,`Disabled`,`HideStepper`,`ValueScale`,`FormatOptions`,`Sizes`,`TextSteppers`,`Playground`]})))()}export{Y as a,Q as c,me as d,de as f,Z as i,$ as l,G as n,q as o,J as r,W as s,K as t,X as u};
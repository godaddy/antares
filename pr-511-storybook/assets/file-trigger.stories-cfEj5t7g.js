import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./FileTrigger-B-ryf3JH.js";import{a,t as o}from"./button-BtS-q_Jg.js";function s(){return(0,c.jsx)(i,{onSelect:function(e){e&&console.log(`Selected files:`,Array.from(e))},children:(0,c.jsx)(o,{children:`Select a file`})})}var c;function l(){return(l=e((()=>{a(),r(),c=n()})))()}function u(){return(0,d.jsx)(i,{acceptedFileTypes:[`image/jpeg`,`image/png`,`image/gif`],allowsMultiple:!0,onSelect:function(e){e&&console.log(`Selected images:`,Array.from(e))},children:(0,d.jsx)(o,{children:`Select images`})})}var d;function f(){return(f=e((()=>{a(),r(),d=n()})))()}function p({allowsMultiple:e=!1,acceptDirectory:t=!1}){return(0,m.jsx)(i,{allowsMultiple:e,acceptDirectory:t,onSelect:function(e){e&&console.log(`Selected:`,Array.from(e))},children:(0,m.jsx)(o,{children:t?`Select a folder`:`Select a file`})})}var m;function h(){return(h=e((()=>{a(),r(),m=n()})))()}var g=t({AcceptedTypes:()=>x,Default:()=>b,Playground:()=>S,Props:()=>y,__namedExportsOrder:()=>C,default:()=>v}),_,v,y,b,x,S,C;function w(){return(w=e((()=>{l(),f(),_=n(),h(),v={title:`components/FileTrigger`},y={tags:[`!dev`],argTypes:{onSelect:{name:`onSelect`,description:`Handler when a user selects a file.`,type:{name:`other`,value:`(files: FileList | null) => void`,required:!1},table:{type:{summary:`(files: FileList | null) => void`},defaultValue:{summary:null},category:`Events`}},onClick:{name:`onClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},onDoubleClick:{name:`onDoubleClick`,description:null,type:{name:`other`,value:`MouseEventHandler<T> | undefined`,required:!1},table:{type:{summary:`MouseEventHandler<T> | undefined`},defaultValue:{summary:null},category:`Events`}},acceptedFileTypes:{name:`acceptedFileTypes`,description:`Specifies what mime type of files are allowed.`,type:{name:`other`,value:`ReadonlyArray<string>`,required:!1},table:{type:{summary:`ReadonlyArray<string>`},defaultValue:{summary:null}}},allowsMultiple:{name:`allowsMultiple`,description:`Whether multiple files can be selected.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},defaultCamera:{name:`defaultCamera`,description:`Specifies the use of a media capture mechanism to capture the media on the spot.`,type:{name:`other`,value:`'user' | 'environment'`,required:!1},table:{type:{summary:`'user' | 'environment'`},defaultValue:{summary:null}}},children:{name:`children`,description:`The children of the component.`,type:{name:`other`,value:`ReactNode`,required:!1},table:{type:{summary:`ReactNode`},defaultValue:{summary:null}}},acceptDirectory:{name:`acceptDirectory`,description:`Enables the selection of directories instead of individual files.`,type:{name:`other`,value:`boolean`,required:!1},table:{type:{summary:`boolean`},defaultValue:{summary:null}}},dir:{name:`dir`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},lang:{name:`lang`,description:null,type:{name:`other`,value:`string | undefined`,required:!1},table:{type:{summary:`string | undefined`},defaultValue:{summary:null}}},hidden:{name:`hidden`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},inert:{name:`inert`,description:null,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}},suppressHydrationWarning:{name:`suppressHydrationWarning`,description:`A React-only flag that suppresses the warning React normally logs when an element's
server-rendered content doesn't match the client render during hydration. See [React
docs](https://react.dev/reference/react-dom/client/hydrateRoot#suppressing-unavoidable-hydration-mismatch-errors).`,type:{name:`other`,value:`boolean | undefined`,required:!1},table:{type:{summary:`boolean | undefined`},defaultValue:{summary:null}}}}},b={render:s,parameters:{docs:{source:{code:`import { Button, FileTrigger } from '@godaddy/antares';

export function DefaultExample() {
  return (
    <FileTrigger
      onSelect={function handleSelect(files) {
        if (!files) return;
        console.log('Selected files:', Array.from(files));
      }}
    >
      <Button>Select a file</Button>
    </FileTrigger>
  );
}`,language:`tsx`}}}},x={render:u,parameters:{docs:{source:{code:`import { Button, FileTrigger } from '@godaddy/antares';

export function AcceptedTypesExample() {
  return (
    <FileTrigger
      acceptedFileTypes={['image/jpeg', 'image/png', 'image/gif']}
      allowsMultiple
      onSelect={function handleSelect(files) {
        if (!files) return;
        console.log('Selected images:', Array.from(files));
      }}
    >
      <Button>Select images</Button>
    </FileTrigger>
  );
}`,language:`tsx`}}}},S={args:{allowsMultiple:!1,acceptDirectory:!1},argTypes:{allowsMultiple:{control:`boolean`,description:`Whether multiple files can be selected at once`},acceptDirectory:{control:`boolean`,description:`Whether directories can be selected instead of individual files`}},render:e=>(0,_.jsx)(p,{...e})},C=[`Props`,`Default`,`AcceptedTypes`,`Playground`]})))()}export{w as a,g as i,b as n,y as r,x as t};
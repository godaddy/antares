import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{N as n,P as r,c as i,l as a,n as o,s,u as c}from"./blocks-W_UI-LCV.js";import{n as l}from"./runtime-CQ0MPfW7.js";import{a as u,i as d,n as f,o as p,r as m,s as h,t as g}from"./drop-zone.stories-DMtqBtbY.js";function _(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r(),...e.components};return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)(s,{of:p,name:`Overview`}),`
`,(0,y.jsx)(t.h1,{id:`dropzone`,children:`DropZone`}),`
`,(0,y.jsx)(t.p,{children:`A standalone region that accepts drag-and-drop file interactions, rendering a clearly defined target area where users can drop files.`}),`
`,(0,y.jsx)(t.h2,{id:`installation`,children:`Installation`}),`
`,(0,y.jsx)(t.pre,{children:(0,y.jsx)(t.code,{className:`language-bash`,children:`npm install --save @godaddy/antares
`})}),`
`,(0,y.jsx)(t.h2,{id:`examples`,children:`Examples`}),`
`,(0,y.jsx)(t.h3,{id:`default`,children:`Default`}),`
`,(0,y.jsxs)(t.p,{children:[`A minimal drop zone. The `,(0,y.jsx)(t.code,{children:`onDrop`}),` callback receives the dropped items; use the exported `,(0,y.jsx)(t.code,{children:`isFileDropItem`}),` guard to narrow them to files. Wrap the instructional text in `,(0,y.jsx)(t.code,{children:`<Text slot="label">`}),` so it labels the visually hidden drop button for screen readers.`]}),`
`,(0,y.jsx)(a,{of:g,inline:!0}),`
`,(0,y.jsx)(i,{code:`import { DropZone, isFileDropItem, Text } from '@godaddy/antares';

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
}`,language:`tsx`}),`
`,(0,y.jsx)(t.h3,{id:`disabled`,children:`Disabled`}),`
`,(0,y.jsxs)(t.p,{children:[`Set `,(0,y.jsx)(t.code,{children:`isDisabled`}),` to prevent the drop zone from accepting interactions. The zone is dimmed and the cursor indicates it is not interactive.`]}),`
`,(0,y.jsx)(a,{of:f,inline:!0}),`
`,(0,y.jsx)(i,{code:`import { DropZone, Text } from '@godaddy/antares';

export function DisabledExample() {
  return (
    <DropZone isDisabled>
      <Text slot="label">Drop files to upload.</Text>
    </DropZone>
  );
}`,language:`tsx`}),`
`,(0,y.jsx)(t.h3,{id:`file-upload`,children:`File Upload`}),`
`,(0,y.jsxs)(t.p,{children:[`A reference composition combining `,(0,y.jsx)(t.code,{children:`DropZone`}),` with `,(0,y.jsx)(t.code,{children:`FileTrigger`}),` to support both click-to-browse and drag-and-drop. Selections append to a horizontal thumbnail list with remove buttons. Use this as a starting point and adapt the accepted formats, size limit, and handlers to your product's requirements.`]}),`
`,(0,y.jsx)(a,{of:d,inline:!0}),`
`,(0,y.jsx)(i,{code:`import { useEffect, useRef, useState } from 'react';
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
}`,language:`tsx`}),`
`,(0,y.jsx)(t.h3,{id:`drop-target-label`,children:`Drop Target Label`}),`
`,(0,y.jsxs)(t.p,{children:[`Pass a render-prop function as `,(0,y.jsx)(t.code,{children:`children`}),` to change the zone's content while a valid drag is active. Branching on `,(0,y.jsx)(t.code,{children:`isDropTarget`}),` requires no extra state. Pair it with `,(0,y.jsx)(t.code,{children:`getDropOperation`}),` to reject unsupported types - the label only appears when the drag is accepted.`]}),`
`,(0,y.jsx)(a,{of:m,inline:!0}),`
`,(0,y.jsx)(i,{code:`import { DropZone, type DropZoneRenderProps, isFileDropItem, Text } from '@godaddy/antares';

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
}`,language:`tsx`}),`
`,(0,y.jsx)(t.h2,{id:`blocks`,children:`Blocks`}),`
`,(0,y.jsx)(`a`,{href:`./?path=/docs/blocks-project-inquiry-form--overview`,target:`_top`,children:`project-inquiry-form`}),`
`,(0,y.jsx)(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,(0,y.jsx)(t.h3,{id:`keyboard`,children:`Keyboard`}),`
`,(0,y.jsxs)(t.table,{children:[(0,y.jsx)(t.thead,{children:(0,y.jsxs)(t.tr,{children:[(0,y.jsx)(t.th,{children:`Key`}),(0,y.jsx)(t.th,{children:`Description`})]})}),(0,y.jsxs)(t.tbody,{children:[(0,y.jsxs)(t.tr,{children:[(0,y.jsx)(t.td,{children:(0,y.jsx)(t.code,{children:`Tab`})}),(0,y.jsx)(t.td,{children:`Moves focus to the drop zone`})]}),(0,y.jsxs)(t.tr,{children:[(0,y.jsxs)(t.td,{children:[(0,y.jsx)(t.code,{children:`Enter`}),` / `,(0,y.jsx)(t.code,{children:`Space`})]}),(0,y.jsx)(t.td,{children:`Opens the file picker so files can be selected without a pointer`})]})]})]}),`
`,(0,y.jsx)(t.h3,{id:`screen-readers`,children:`Screen readers`}),`
`,(0,y.jsxs)(t.p,{children:[`The drop zone renders a visually hidden `,(0,y.jsx)(t.code,{children:`<button>`}),` inside the container. Assistive technology discovers and announces this button as an interactive element — activating it opens the native file picker without a pointer.`]}),`
`,(0,y.jsx)(t.p,{children:`The button's accessible name is built from two sources, combined in order:`}),`
`,(0,y.jsxs)(t.ol,{children:[`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.strong,{children:(0,y.jsx)(t.code,{children:`<Text slot="label">`})}),` — any `,(0,y.jsx)(t.code,{children:`Text`}),` child with `,(0,y.jsx)(t.code,{children:`slot="label"`}),` has its `,(0,y.jsx)(t.code,{children:`id`}),` linked to the button via `,(0,y.jsx)(t.code,{children:`aria-labelledby`}),`. This is the recommended way to provide a contextual label that is also visible to sighted users.`]}),`
`,(0,y.jsxs)(t.li,{children:[(0,y.jsx)(t.strong,{children:(0,y.jsx)(t.code,{children:`aria-label`})}),` — pass `,(0,y.jsx)(t.code,{children:`aria-label`}),` on the `,(0,y.jsx)(t.code,{children:`DropZone`}),` component to override or supplement the label (e.g. `,(0,y.jsx)(t.code,{children:`aria-label="Upload profile photo"`}),`). When no `,(0,y.jsx)(t.code,{children:`Text slot="label"`}),` is present and no `,(0,y.jsx)(t.code,{children:`aria-label`}),` is set, the button falls back to the default "DropZone" label provided by React Aria.`]}),`
`]}),`
`,(0,y.jsx)(t.pre,{children:(0,y.jsx)(t.code,{className:`language-tsx`,children:`<DropZone onDrop={handleDrop}>
  <Text slot="label">Drop files to upload.</Text>
</DropZone>
`})}),`
`,(0,y.jsx)(t.h2,{id:`best-practices`,children:`Best Practices`}),`
`,(0,y.jsxs)(t.ul,{children:[`
`,(0,y.jsx)(t.li,{children:`Use the drop zone alongside a button-based file picker — drag-and-drop is a convenience, never the only way to upload.`}),`
`,(0,y.jsxs)(t.li,{children:[`Replace the default text with `,(0,y.jsx)(t.code,{children:`children`}),` to communicate the accepted file types and size limits up front.`]}),`
`,(0,y.jsx)(t.li,{children:`Let the drop zone fill its container; constrain it with the surrounding layout rather than setting a fixed width on the component itself.`}),`
`,(0,y.jsx)(t.li,{children:`Reflect upload state (validating, uploading, error) outside the drop zone so the target area stays clear and predictable.`}),`
`]}),`
`,(0,y.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,y.jsx)(t.h3,{id:`dropzone-1`,children:`DropZone`}),`
`,(0,y.jsx)(o,{of:u})]})}function v(e={}){let{wrapper:t}={...r(),...e.components};return t?(0,y.jsx)(t,{...e,children:(0,y.jsx)(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=t(),n(),c(),l(),h()})))()}b();export{v as default};
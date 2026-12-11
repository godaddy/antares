import { useEffect, useRef, useState } from 'react';
import { Button, CloseButton, DropZone, FileTrigger, Flex, Icon, isFileDropItem, Text } from '@godaddy/antares';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];

type FileEntry = { id: number; file: File };
type Preview = { id: number; name: string; url?: string };

/**
 * A reference composition combining `DropZone` with `FileTrigger` to support both click-to-browse and drag-and-drop. Selections append to a horizontal thumbnail list with remove buttons. Use this as a starting point and adapt the accepted formats, size limit, and handlers to your product's requirements.
 * @order 3
 */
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
}

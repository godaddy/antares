import { useEffect, useState } from 'react';
import { Button, DropZone, FileTrigger, Flex, Icon, isFileDropItem, Text } from '@godaddy/antares';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];

type Preview = { name: string; url?: string };

/**
 * Display selected files as thumbnails in a horizontal list beneath the drop zone. Each file shows an image preview or a file-type label, with a remove button to discard it.
 * @title Horizontal File List
 * @order 5
 */
export function HorizontalFileListExample() {
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<Preview[]>([]);

  useEffect(
    function buildPreviews() {
      const next: Preview[] = files.map(function toPreview(file) {
        return {
          name: file.name,
          url: file.type.startsWith('image/') ? URL.createObjectURL(file) : undefined
        };
      });
      setPreviews(next);

      return function revoke() {
        for (const preview of next) {
          if (preview.url) URL.revokeObjectURL(preview.url);
        }
      };
    },
    [files]
  );

  function handleFiles(list: FileList | File[] | null) {
    if (!list) return;
    setFiles(function merge(prev) {
      return [...prev, ...Array.from(list)];
    });
  }

  function removeFile(name: string) {
    setFiles(function filter(prev) {
      return prev.filter(function keep(f) {
        return f.name !== name;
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
      </DropZone>

      {previews.length > 0 ? (
        <Flex gap="sm" wrap="wrap" aria-label="Selected files">
          {previews.map(function renderPreview(preview) {
            return (
              <Flex key={preview.name} direction="column" alignItems="center" gap="xs" style={{ position: 'relative' }}>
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
                <Button
                  variant="minimal"
                  size="sm"
                  aria-label={'Remove ' + preview.name}
                  onPress={function remove() {
                    removeFile(preview.name);
                  }}
                  style={{ position: 'absolute', top: -4, right: -4 }}
                >
                  <Icon icon="close" aria-hidden="true" />
                </Button>
              </Flex>
            );
          })}
        </Flex>
      ) : null}
    </Flex>
  );
}

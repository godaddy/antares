import { Flex, Text } from '@godaddy/antares';
import { ScrollArea } from '#components/_internal/scroll-area';

const items = ['Domains', 'Hosting', 'Email', 'Websites', 'Security', 'Marketing', 'Commerce'];

/**
 * Content wider than the area fades at each edge with more to reveal and gets previous and next controls.
 * @order 1
 */
export function DefaultExample({ width = '320px' }: { width?: string }) {
  return (
    <ScrollArea labels={{ previous: 'Previous items', next: 'Next items' }} style={{ width }}>
      <Flex gap="md" padding="sm" wrap="nowrap">
        {items.map((item) => (
          <Text key={item} wrap="nowrap">
            {item}
          </Text>
        ))}
      </Flex>
    </ScrollArea>
  );
}

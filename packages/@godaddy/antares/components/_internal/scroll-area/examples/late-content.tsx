import { useState } from 'react';
import { Button, Flex, Text } from '@godaddy/antares';
import { ScrollArea } from '#components/_internal/scroll-area';

const items = ['Domains', 'Hosting', 'Email', 'Websites', 'Security', 'Marketing', 'Commerce'];

/**
 * Content swapped in after the first render keeps updating the fade and controls as it grows.
 * @order 3
 */
export function LateContentExample() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [count, setCount] = useState(2);
  return (
    <Flex direction="column" gap="sm">
      <Flex gap="sm">
        <Button onPress={() => setIsLoaded(true)}>Load items</Button>
        <Button onPress={() => setCount(items.length)}>Add items</Button>
      </Flex>
      <ScrollArea labels={{ previous: 'Previous items', next: 'Next items' }} style={{ width: '320px' }}>
        {isLoaded ? (
          <Flex gap="md" padding="sm" wrap="nowrap">
            {items.slice(0, count).map((item) => (
              <Text key={item} wrap="nowrap">
                {item}
              </Text>
            ))}
          </Flex>
        ) : (
          <Text>Loading</Text>
        )}
      </ScrollArea>
    </Flex>
  );
}

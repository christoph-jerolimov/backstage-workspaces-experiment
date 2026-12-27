import { useEntity } from '@backstage/plugin-catalog-react';
import { Flex, Text } from '@backstage/ui';
import { TodoContent } from '../TodoContent';

// DEMO NOTE:
// This tab is demo content. It shows the same todos as the standalone
// todo page, the list is not filtered by the current entity (yet).
export const TodoEntityContent = () => {
  const { entity } = useEntity();

  return (
    <Flex direction="column" gap="4">
      <Text>
        Todos for {entity.metadata.title ?? entity.metadata.name} (demo
        content, not filtered by entity)
      </Text>
      <TodoContent />
    </Flex>
  );
};

import { Header, Container } from '@backstage/ui';
import { TodoContent } from '../TodoContent';

export const TodoPage = () => (
  <>
    <Header title="Welcome to todo!" />
    <Container>
      <TodoContent />
    </Container>
  </>
);

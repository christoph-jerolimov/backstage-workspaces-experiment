import { screen } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import {
  registerMswTestHooks,
  renderInTestApp,
} from '@backstage/frontend-test-utils';
import { EntityProvider } from '@backstage/plugin-catalog-react';
import { TodoEntityContent } from './TodoEntityContent';

const entity = {
  apiVersion: 'backstage.io/v1alpha1',
  kind: 'Component',
  metadata: { name: 'example-website' },
};

describe('TodoEntityContent', () => {
  const server = setupServer();
  registerMswTestHooks(server);

  it('renders the todos for an entity', async () => {
    server.use(
      http.get('*/api/todo/todos', () =>
        HttpResponse.json({
          items: [
            { id: '1', title: 'Mocked task', createdBy: 'user:default/guest', createdAt: '2025-01-01T00:00:00.000Z' },
          ],
        }),
      ),
    );

    await renderInTestApp(
      <EntityProvider entity={entity}>
        <TodoEntityContent />
      </EntityProvider>,
    );

    expect(await screen.findByText('Mocked task')).toBeInTheDocument();
    expect(screen.getByText(/Todos for example-website/)).toBeInTheDocument();
  });
});

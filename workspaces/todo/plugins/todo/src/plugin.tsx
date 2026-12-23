import {
  createFrontendPlugin,
  PageBlueprint,
} from '@backstage/frontend-plugin-api';
import { EntityContentBlueprint } from '@backstage/plugin-catalog-react/alpha';
import { RiTodoLine } from '@remixicon/react';

import { rootRouteRef } from './routes';

export const page = PageBlueprint.make({
  params: {
    title: 'Todo',
    icon:  <RiTodoLine />,
    path: '/todo',
    routeRef: rootRouteRef,
    loader: () =>
      import('./components/TodoPage').then(m => (
        <m.TodoPage />
      )),
  },
});

export const entityContent = EntityContentBlueprint.make({
  params: {
    path: 'todo',
    title: 'Todo',
    icon: <RiTodoLine />,
    loader: () =>
      import('./components/TodoEntityContent').then(m => (
        <m.TodoEntityContent />
      )),
  },
});

export const todoPlugin = createFrontendPlugin({
  pluginId: 'todo',
  info: { packageJson: () => import('../package.json') },
  title: 'Todo',
  icon:  <RiTodoLine />,
  extensions: [page, entityContent],
  routes: {
    root: rootRouteRef,
  }
});

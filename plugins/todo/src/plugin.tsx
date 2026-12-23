import {
  createFrontendPlugin,
  PageBlueprint,
} from '@backstage/frontend-plugin-api';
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

export const todoPlugin = createFrontendPlugin({
  pluginId: 'todo',
  info: { packageJson: () => import('../package.json') },
  title: 'Todo',
  icon:  <RiTodoLine />,
  extensions: [page],
  routes: {
    root: rootRouteRef,
  }
});

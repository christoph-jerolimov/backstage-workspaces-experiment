# todo

This plugin backend was templated using the Backstage CLI. You should replace this text with a description of your plugin backend.

## Installation

This plugin is installed via the `@internal/backstage-plugin-todo-backend` package. To install it to your backend package, run the following command:

```bash
# From your root directory
yarn --cwd packages/backend add @internal/backstage-plugin-todo-backend
```

Then add the plugin to your backend in `packages/backend/src/index.ts`:

```ts
const backend = createBackend();
// ...
backend.add(import('@internal/backstage-plugin-todo-backend'));
```

## Development

This plugin backend can be started in a standalone mode from directly in this
package with `yarn start` in the
[`plugins/todo-backend-dev`](../todo-backend-dev) directory, which is its own Yarn
project with its own `yarn.lock` file. It is a limited setup that is most convenient when
developing the plugin backend itself.

If you want to run the entire project, including the frontend, run `yarn start` from the root directory.

# [Backstage](https://backstage.io)

This is your newly scaffolded Backstage App, Good Luck!

To start the app, run:

```sh
yarn install
yarn start
```

## Repository layout

This repository contains five independent Yarn projects, each with its own
`yarn.lock` file:

| Yarn project               | Content                            | Lockfile                             |
| -------------------------- | ---------------------------------- | ------------------------------------ |
| `.` (app)                  | `packages/app`, `packages/backend` | `yarn.lock`                          |
| `plugins/todo`             | the frontend plugin                | `plugins/todo/yarn.lock`             |
| `plugins/todo-dev`         | dev app of the frontend plugin     | `plugins/todo-dev/yarn.lock`         |
| `plugins/todo-backend`     | the backend plugin                 | `plugins/todo-backend/yarn.lock`     |
| `plugins/todo-backend-dev` | dev backend of the backend plugin  | `plugins/todo-backend-dev/yarn.lock` |

The app consumes the todo plugins via the `portal:` protocol. `yarn start`
links the frontend plugin with `backstage-cli repo start --link plugins/todo`,
so the plugin shares `react`, `react-dom` and `react-router` with the app
instead of loading a second copy from `plugins/todo/node_modules`.

The dev apps consume their plugin via the `portal:` protocol as well, and the
frontend dev app links it with `--link ../todo`. Run `yarn install` and
`yarn start` in `plugins/todo-dev` or `plugins/todo-backend-dev` to start a
plugin in isolation. The plugins themselves have no `yarn start` script.

Each plugin and dev app declares `"workspaces": ["."]` in its `package.json`. The Backstage
CLI uses that field to detect the project root, without it the CLI would
treat the app in the root directory as the project of the package.

Each project is installed, tested and linted on its own:

```sh
# App
yarn install
yarn tsc && yarn test && yarn lint:all

# Todo frontend plugin (same for plugins/todo-backend)
cd plugins/todo
yarn install
yarn tsc && yarn test && yarn lint
```

Known limitations of this experiment:

- The `--link` option only applies to `yarn start`. A production build of
  the app (`yarn workspace app build`) bundles a second copy of `react` and
  other shared packages when `plugins/todo` is installed.
- The backend image built with `yarn build:backend` does not contain the todo
  backend plugin, because `portal:` dependencies are not part of the dist
  workspace.
- `yarn new` in the root directory creates new plugins in `plugins/`, but they
  are not picked up automatically. They need the same project setup as the
  todo plugins.

## Dependencies

Number of dependencies declared by the todo plugins and the number of
packages resolved in the `yarn.lock` file of each Yarn project.

| Package                                                     | Dependencies | Dev dependencies | Resolved packages in its `yarn.lock` |
| ----------------------------------------------------------- | -----------: | ---------------: | -----------------------------------: |
| Frontend plugin (`plugins/todo`)                            |            7 |               18 |                                 2005 |
| Frontend dev app (`plugins/todo-dev`)                       |            5 |                4 |                                 1778 |
| Backend plugin (`plugins/todo-backend`)                     |            8 |               10 |                                 1884 |
| Backend dev app (`plugins/todo-backend-dev`)                |            4 |                4 |                                 1718 |
| App (root `yarn.lock`, `packages/app` + `packages/backend`) |            - |                - |                                 2842 |

The frontend plugin also declares 1 peer dependency (`react`). The dev
dependencies of the plugins include the tooling that the root project used to
provide (TypeScript, Jest, Prettier). Each lockfile count includes all direct
and transitive dependencies and the workspace packages of the project. Most
packages are resolved in more than one lockfile. The lockfiles of the plugins
barely shrank when the dev apps were separated, because the test utilities
pull in mostly the same packages as the dev apps.

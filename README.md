# [Backstage](https://backstage.io)

This is your newly scaffolded Backstage App, Good Luck!

To start the app, run:

```sh
yarn install
yarn start
```

## Repository layout

This repository contains three independent Yarn projects, each with its own
`yarn.lock` file:

| Yarn project           | Workspaces                         | Lockfile                         |
| ---------------------- | ---------------------------------- | -------------------------------- |
| `.` (app)              | `packages/app`, `packages/backend` | `yarn.lock`                      |
| `plugins/todo`         | the frontend plugin itself         | `plugins/todo/yarn.lock`         |
| `plugins/todo-backend` | the backend plugin itself          | `plugins/todo-backend/yarn.lock` |

The app consumes the todo plugins via the `portal:` protocol. `yarn start`
links the frontend plugin with `backstage-cli repo start --link plugins/todo`,
so the plugin shares `react`, `react-dom` and `react-router` with the app
instead of loading a second copy from `plugins/todo/node_modules`.

Each plugin declares `"workspaces": ["."]` in its `package.json`. The Backstage
CLI uses that field to detect the project root, without it the CLI would
treat the app in the root directory as the project of the plugin.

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
| Frontend plugin (`@internal/backstage-plugin-todo`)         |            7 |               20 |                                 2006 |
| Backend plugin (`@internal/backstage-plugin-todo-backend`)  |            9 |               10 |                                 1884 |
| App (root `yarn.lock`, `packages/app` + `packages/backend`) |            - |                - |                                 2842 |

The frontend plugin also declares 1 peer dependency (`react`). The dev
dependencies of the plugins include the tooling that the root project used to
provide (TypeScript, Jest, Prettier). Each lockfile count includes all direct
and transitive dependencies and the workspace packages of the project. Most
packages are resolved in more than one lockfile.

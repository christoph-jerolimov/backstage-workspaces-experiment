# [Backstage](https://backstage.io)

This is your newly scaffolded Backstage App, Good Luck!

To start the app, run:

```sh
yarn install
yarn start
```

## Repository layout

This repository contains two independent Yarn projects, each with its own
Yarn workspaces and its own `yarn.lock` file:

| Yarn project      | Workspaces                             | Lockfile                    |
| ----------------- | -------------------------------------- | --------------------------- |
| `.` (app)         | `packages/app`, `packages/backend`     | `yarn.lock`                 |
| `workspaces/todo` | `plugins/todo`, `plugins/todo-backend` | `workspaces/todo/yarn.lock` |

The app consumes the todo plugins from the `workspaces/todo` project via the
`portal:` protocol. `yarn start` links that project with
`backstage-cli repo start --link workspaces/todo`, so the plugins share
packages like `react` with the app instead of loading a second copy from
`workspaces/todo/node_modules`.

Each project is installed, tested and linted on its own:

```sh
# App
yarn install
yarn tsc && yarn test && yarn lint:all

# Todo plugins
cd workspaces/todo
yarn install
yarn tsc && yarn test && yarn lint:all
```

Known limitations of this experiment:

- The `--link` option only applies to `yarn start`. A production build of
  the app (`yarn workspace app build`) bundles a second copy of `react` and
  other shared packages when `workspaces/todo` is installed.
- The backend image built with `yarn build:backend` does not contain the todo
  backend plugin, because `portal:` dependencies are not part of the dist
  workspace.

## Dependencies

Number of dependencies declared by the todo plugins and the number of
packages resolved in the `yarn.lock` file of each Yarn project.

| Package                                                    | Dependencies | Dev dependencies |
| ---------------------------------------------------------- | -----------: | ---------------: |
| Frontend plugin (`@internal/backstage-plugin-todo`)        |            7 |               13 |
| Backend plugin (`@internal/backstage-plugin-todo-backend`) |            9 |                5 |

| Lockfile                    | Resolved packages |
| --------------------------- | ----------------: |
| `yarn.lock`                 |              2842 |
| `workspaces/todo/yarn.lock` |              2268 |

The frontend plugin also declares 1 peer dependency (`react`). Each count
includes all direct and transitive dependencies and the 3 workspace packages
of the project. Most packages are resolved in both lockfiles.

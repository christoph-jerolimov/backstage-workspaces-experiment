# [Backstage](https://backstage.io) workspaces experiment 🧪

An experiment that splits a Backstage app and its todo plugins into independent
Yarn projects, each with its own `yarn.lock` file, to see how that affects
dependencies and tooling.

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
| Frontend plugin (`plugins/todo`)                            |            6 |               16 |                                 2003 |
| Frontend dev app (`plugins/todo-dev`)                       |            5 |                4 |                                 1778 |
| Backend plugin (`plugins/todo-backend`)                     |            7 |               12 |                                 1921 |
| Backend dev app (`plugins/todo-backend-dev`)                |            4 |                4 |                                 1718 |
| App (root `yarn.lock`, `packages/app` + `packages/backend`) |            - |                - |                                 2842 |

The frontend plugin also declares 1 peer dependency (`react`). The dev
dependencies of the plugins include the tooling that the root project used to
provide (TypeScript, Jest, Prettier). Each lockfile count includes all direct
and transitive dependencies and the workspace packages of the project. Most
packages are resolved in more than one lockfile. The lockfiles of the plugins
barely shrank when the dev apps were separated, because the test utilities
pull in mostly the same packages as the dev apps.

### Lockfiles compared to `main`

On `main` there is a single root `yarn.lock` with 2910 resolved packages
and the plugins have no lockfile of their own. The table compares the
resolved packages of each lockfile on this branch with that file. The counts
leave out the workspace and `portal:` entries, so they are slightly lower than
in the table above.

| Lockfile                             | Resolved packages | Also in the `yarn.lock` on `main` | Not on `main` |
| ------------------------------------ | ----------------: | --------------------------------: | ------------: |
| `yarn.lock`                          |              2836 |                              2836 |             0 |
| `plugins/todo/yarn.lock`             |              2002 |                              2000 |             2 |
| `plugins/todo-backend/yarn.lock`     |              1920 |                              1917 |             3 |
| `plugins/todo-dev/yarn.lock`         |              1776 |                              1774 |             2 |
| `plugins/todo-backend-dev/yarn.lock` |              1716 |                              1714 |             2 |

- The root `yarn.lock` shrank by 74 packages. It no longer contains the test
  and dev tooling of the plugins or `embedded-postgres`, and nothing new was
  added to it.
- Three versions in the lockfiles of the plugins and dev apps differ from
  `main`:
  - `@yarnpkg/core` resolves to 4.9.3 instead of 4.9.1, because the root
    project pins 4.9.1 with a `resolutions` entry that the other projects do
    not have.
  - `memfs` 3.5.3 is resolved in addition to the versions on `main`.
  - `lru-cache` 11.6.6 is resolved in addition to 11.6.3, only in
    `plugins/todo-backend/yarn.lock`.
- The five lockfiles together contain about 10,250 entries but only 2903
  distinct packages, so most packages are recorded up to five times and can
  drift apart on future updates.

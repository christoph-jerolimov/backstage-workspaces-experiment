# [Backstage](https://backstage.io)

This is your newly scaffolded Backstage App, Good Luck!

To start the app, run:

```sh
yarn install
yarn start
```

## Dependencies

Number of dependencies declared by the todo plugins and the number of
packages resolved in the `yarn.lock` file of the whole workspace.

| Package                                                    | Dependencies | Dev dependencies |
| ---------------------------------------------------------- | -----------: | ---------------: |
| Frontend plugin (`@internal/backstage-plugin-todo`)        |            7 |               10 |
| Backend plugin (`@internal/backstage-plugin-todo-backend`) |            9 |                5 |

| Lockfile    | Resolved packages |
| ----------- | ----------------: |
| `yarn.lock` |              2906 |

The frontend plugin also declares 1 peer dependency (`react`). The `yarn.lock`
count includes all direct and transitive dependencies of the app, the backend
and both plugins, including the 5 workspace packages of this repository.

# todo

Welcome to the todo plugin!

_This plugin was created through the Backstage CLI_

## Getting started

Your plugin has been added to the app in this repository, meaning you'll be able
to access it by running `yarn start` in the root directory of the repository, and then navigating
to [/todo](http://localhost:3000/todo).

The plugin also adds a demo **Todo** tab to the catalog entity pages. For now it
shows the same todo list as the standalone page.

This plugin is built with Backstage's [frontend
system](https://backstage.io/docs/frontend-system/architecture/index), and you
can find more information about building plugins in the [plugin builder
documentation](https://backstage.io/docs/frontend-system/building-plugins/index).

You can also serve the plugin in isolation by running `yarn start` in the
[`plugins/todo-dev`](../todo-dev) directory. The dev app is its own Yarn project
with its own `yarn.lock` file. It provides quicker iteration speed, a faster
startup and hot reloads, and is only meant for local development.

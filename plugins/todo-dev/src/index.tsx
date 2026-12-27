import { createDevApp } from '@backstage/frontend-dev-utils';

import plugin from '@internal/backstage-plugin-todo';

createDevApp({ features: [plugin] });

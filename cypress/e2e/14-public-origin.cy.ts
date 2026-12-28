import {
  createRegistryConfig,
  prefixedPublicOriginTests,
  publicOriginTests,
} from '@verdaccio/e2e-ui';

const registryUrl = Cypress.expose('VERDACCIO_URL') || 'http://localhost:4873';

const config = createRegistryConfig({
  registryUrl,
  title: 'Verdaccio e2e',
  credentials: { user: 'test', password: 'test' },
  features: { publicOrigin: { rewrittenHost: true, prefixed: true, publicUrlPath: true } },
});

publicOriginTests(config);
prefixedPublicOriginTests(config);

import { buildImage } from '../../scripts/build-common.js'

await buildImage({
  major: 24,
  image: 'baseline-node24-alpine',
  variant: 'alpine',
  description: 'node@$NODE_VERSION(alpine) pnpm@$PNPM_VERSION npm@$NPM_VERSION',
  readme: '24/baseline-node24-alpine/README.md',
})

import { buildImage } from '../../scripts/build-common.js'

await buildImage({
  major: 20,
  image: 'baseline-node20-alpine',
  variant: 'alpine',
  description: 'node@$NODE_VERSION(alpine) pnpm@$PNPM_VERSION npm@$NPM_VERSION',
  readme: '20/baseline-node20-alpine/README.md',
})

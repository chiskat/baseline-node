import { buildImage } from '../../scripts/build-common.js'

await buildImage({
  major: 22,
  image: 'baseline-node22-alpine',
  variant: 'alpine',
  description: 'node@$NODE_VERSION(alpine) pnpm@$PNPM_VERSION npm@$NPM_VERSION',
  readme: '22/baseline-node22-alpine/README.md',
})

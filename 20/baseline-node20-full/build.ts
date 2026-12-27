import { buildImage } from '../../scripts/build-common.js'

await buildImage({
  major: 20,
  image: 'baseline-node20-full',
  variant: 'full',
  description: 'node@$NODE_VERSION pnpm@$PNPM_VERSION npm@$NPM_VERSION',
  readme: '20/baseline-node20-full/README.md',
})

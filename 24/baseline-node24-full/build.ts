import { buildImage } from '../../scripts/build-common.js'

await buildImage({
  major: 24,
  image: 'baseline-node24-full',
  variant: 'full',
  description: 'node@$NODE_VERSION pnpm@$PNPM_VERSION npm@$NPM_VERSION',
  readme: '24/baseline-node24-full/README.md',
})

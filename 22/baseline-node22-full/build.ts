import { buildImage } from '../../scripts/build-common.js'

await buildImage({
  major: 22,
  image: 'baseline-node22-full',
  variant: 'full',
  description: 'node@$NODE_VERSION pnpm@$PNPM_VERSION npm@$NPM_VERSION',
  readme: '22/baseline-node22-full/README.md',
})

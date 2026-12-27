import { buildImage } from '../../scripts/build-common.js'

await buildImage({
  major: 24,
  image: 'baseline-node24',
  variant: 'slim',
  description: 'node@$NODE_VERSION(slim) pnpm@$PNPM_VERSION npm@$NPM_VERSION',
  readme: '24/baseline-node24/README.md',
})

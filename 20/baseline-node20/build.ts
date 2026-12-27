import { buildImage } from '../../scripts/build-common.js'

await buildImage({
  major: 20,
  image: 'baseline-node20',
  variant: 'slim',
  description: 'node@$NODE_VERSION(slim) pnpm@$PNPM_VERSION npm@$NPM_VERSION',
  readme: '20/baseline-node20/README.md',
})

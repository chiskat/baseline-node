import { buildImage } from '../../scripts/build-common.js'

await buildImage({
  major: 22,
  image: 'baseline-node22',
  variant: 'slim',
  description: 'node@$NODE_VERSION(slim) pnpm@$PNPM_VERSION npm@$NPM_VERSION',
  readme: '22/baseline-node22/README.md',
})

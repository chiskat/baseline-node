import { buildImage } from '../../scripts/build-common.js'

await buildImage({
  major: 20,
  image: 'baseline-node20-puppeteer',
  variant: 'puppeteer',
  description: 'node@$NODE_VERSION(slim) +pnpm +chromium',
  readme: '20/baseline-node20-puppeteer/README.md',
})

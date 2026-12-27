import { buildImage } from '../../scripts/build-common.js'

await buildImage({
  major: 24,
  image: 'baseline-node24-puppeteer',
  variant: 'puppeteer',
  description: 'node@$NODE_VERSION(slim) +pnpm +chromium',
  readme: '24/baseline-node24-puppeteer/README.md',
})

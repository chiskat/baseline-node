import { buildImage } from '../../scripts/build-common.js'

await buildImage({
  major: 24,
  image: 'baseline-node24-full-puppeteer',
  variant: 'full-puppeteer',
  description: 'node@$NODE_VERSION +pnpm +chromium',
  readme: '24/baseline-node24-full-puppeteer/README.md',
})

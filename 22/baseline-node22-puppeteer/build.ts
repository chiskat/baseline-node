import { buildImage } from '../../scripts/build-common.js'

await buildImage({
  major: 22,
  image: 'baseline-node22-puppeteer',
  variant: 'puppeteer',
  description: 'node@$NODE_VERSION(slim) +pnpm +chromium',
  readme: '22/baseline-node22-puppeteer/README.md',
})

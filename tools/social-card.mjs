// Render social-card.html to ../assets/social-card.png, the 1200x630
// link-preview image (og:image / twitter:image).
//
//   cd tools && npm install && node social-card.mjs
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(new URL('social-card.html', import.meta.url).href);
await page.waitForLoadState('load');
await page.screenshot({ path: fileURLToPath(new URL('../assets/social-card.png', import.meta.url)) });
await browser.close();

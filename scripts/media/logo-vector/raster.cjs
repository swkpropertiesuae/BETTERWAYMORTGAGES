/* eslint-disable @typescript-eslint/no-require-imports -- Playwright is loaded from the preinstalled CommonJS build. */
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const b = await chromium.launch();
  for (const [svg, out, w, h] of jobs) {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    const src = 'data:image/svg+xml;base64,' + fs.readFileSync(svg).toString('base64');
    await p.setContent(`<html><body style="margin:0;background:transparent"><img src="${src}" style="display:block;width:${w}px;height:${h}px"></body></html>`);
    await p.waitForTimeout(50);
    await p.screenshot({ path: out, omitBackground: true, clip: { x: 0, y: 0, width: w, height: h } });
    await p.close();
  }
  await b.close();
})();

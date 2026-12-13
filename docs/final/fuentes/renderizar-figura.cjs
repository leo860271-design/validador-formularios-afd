const { chromium } = require('playwright');
(async () => { const [inp, out] = process.argv.slice(2); const b = await chromium.launch();
 const p = await b.newPage({ deviceScaleFactor: 2 }); await p.goto('file://' + inp);
 await p.locator('#fig').screenshot({ path: out }); await b.close(); })();

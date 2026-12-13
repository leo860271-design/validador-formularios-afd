/**
 * Captura la interfaz para las figuras del informe (docs/final/figuras/).
 * 1) npm run build   2) npx vite preview --port 4176   3) node docs/final/fuentes/capturar-interfaz.cjs
 * Requiere Playwright con Chromium. Con el núcleo implementado, se puede pasar una cadena por campo:
 *   node docs/final/fuentes/capturar-interfaz.cjs "2026"
 */
const path = require('path');
const { chromium } = require('playwright');
const SALIDA = path.resolve(__dirname, '..', 'figuras');
const URL = process.env.URL_APP || 'http://localhost:4176';
const numero = process.argv[2] || '2026';
(async () => {
  const b = await chromium.launch();
  let p = await b.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2 });
  await p.goto(URL);
  await p.fill('#campo-numero', numero);
  const aviso = p.locator('details.aviso summary');
  if (await aviso.count()) await aviso.click();
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(SALIDA, 'interfaz-escritorio.png'), fullPage: true });
  p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  await p.goto(URL);
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(SALIDA, 'interfaz-movil.png') });
  await b.close();
  console.log('Capturas guardadas en', SALIDA);
})();

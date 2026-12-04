// Depois do build: coloca o HTML da página já montada dentro de <div id="root">.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const entry = fs.readdirSync(ssrDir).find((f) => /^entry-server\.(m?js)$/.test(f));
const { render } = await import(pathToFileURL(path.join(ssrDir, entry)).href);

const { renderV2 } = await import(pathToFileURL(path.join(ssrDir, entry)).href);
const marcador = '<div id="root"></div>';
for (const [arquivo, montar] of [['index.html', render], [path.join('v2', 'index.html'), renderV2]]) {
  const htmlPath = path.join(dist, arquivo);
  const html = fs.readFileSync(htmlPath, 'utf8');
  if (!html.includes(marcador)) throw new Error('Nao achei <div id="root"></div> no dist/' + arquivo);
  fs.writeFileSync(htmlPath, html.replace(marcador, `<div id="root">${montar()}</div>`));
}
fs.rmSync(ssrDir, { recursive: true, force: true });
console.log('Pre-renderizado: dist/index.html e dist/v2/index.html');

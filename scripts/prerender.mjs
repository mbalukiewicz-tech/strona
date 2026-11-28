// Wstawia wyrenderowany HTML aplikacji do dist/index.html,
// żeby Google i podglądy linków widziały pełną treść bez uruchamiania JavaScriptu.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href);

const file = 'dist/index.html';
const template = readFileSync(file, 'utf-8');
if (!template.includes('<!--app-html-->')) {
  throw new Error('Brak znacznika <!--app-html--> w dist/index.html');
}
writeFileSync(file, template.replace('<!--app-html-->', render()));
rmSync('dist-ssr', { recursive: true, force: true });
console.log('Prerender: dist/index.html gotowy.');

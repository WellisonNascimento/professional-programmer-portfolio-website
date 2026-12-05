// Injeta o HTML pré-renderizado no dist/index.html depois do build.
// Assim buscadores e prévias de link (LinkedIn, WhatsApp) leem o conteúdo
// sem precisar executar JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const raiz = path.resolve(import.meta.dirname, "..");
const { render } = await import(pathToFileURL(path.join(raiz, "dist-ssr/entry-server.js")).href);

const arquivo = path.join(raiz, "dist/index.html");
const html = await readFile(arquivo, "utf8");
const marcador = '<div id="root"></div>';
if (!html.includes(marcador)) throw new Error("Marcador #root não encontrado em dist/index.html");

// O build SSR gera caminhos "/assets/..."; o site usa base relativa ("./"),
// então ajustamos para funcionar no subcaminho do GitHub Pages.
const conteudo = render()
  .replaceAll('="/assets/', '="./assets/')
  .replaceAll("url(/assets/", "url(./assets/");
await writeFile(arquivo, html.replace(marcador, `<div id="root">${conteudo}</div>`));
await rm(path.join(raiz, "dist-ssr"), { recursive: true, force: true });
console.log("Pré-render concluído: dist/index.html");

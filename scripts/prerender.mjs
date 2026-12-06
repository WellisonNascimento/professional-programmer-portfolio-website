// Injeta o HTML pré-renderizado no dist/index.html depois do build.
// Assim buscadores e prévias de link (LinkedIn, WhatsApp) leem o conteúdo
// sem precisar executar JavaScript.
import { readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const raiz = path.resolve(import.meta.dirname, "..");
const { render, dadosEstruturados } = await import(pathToFileURL(path.join(raiz, "dist-ssr/entry-server.js")).href);

const arquivo = path.join(raiz, "dist/index.html");
const html = await readFile(arquivo, "utf8");
const marcador = '<div id="root"></div>';
if (!html.includes(marcador)) throw new Error("Marcador #root não encontrado em dist/index.html");

// O build SSR gera caminhos "/assets/..."; o site usa base relativa ("./"),
// então ajustamos para funcionar no subcaminho do GitHub Pages.
const conteudo = render()
  .replaceAll('="/assets/', '="./assets/')
  .replaceAll("url(/assets/", "url(./assets/");
// O React coloca o <link rel="preload"> da foto dentro do <body>; movemos
// para o <head>, onde o navegador o encontra mais cedo.
const preloads = [];
const corpo = conteudo.replace(/<link rel="preload"[^>]*>/g, (tag) => {
  preloads.push(tag);
  return "";
});

// JSON-LD dos projetos e das perguntas frequentes, a partir dos dados do site.
const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
if (!canonical) throw new Error("Canonical não encontrado em dist/index.html");
const jsonLd = dadosEstruturados(canonical)
  .map((dados) => `<script type="application/ld+json">${JSON.stringify(dados).replaceAll("<", "\\u003c")}</script>`)
  .join("\n    ");

const final = html
  .replace("</head>", `    ${[...preloads, jsonLd].join("\n    ")}\n  </head>`)
  .replace(marcador, `<div id="root">${corpo}</div>`);
await writeFile(arquivo, final);
await rm(path.join(raiz, "dist-ssr"), { recursive: true, force: true });
console.log("Pré-render concluído: dist/index.html");

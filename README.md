# Portfólio — Wellison Nascimento

Portfólio profissional de programação, criado para apresentar os trabalhos e
conseguir oportunidades como freelancer.

Tudo o que aparece no site (textos, contatos, links, habilidades e projetos)
fica em **um único arquivo de dados**, fácil de editar: `src/data/profile.ts`.

---

## 1. Como rodar o projeto na sua máquina

```bash
npm install     # instala as dependências (uma única vez)
npm run dev     # abre o site em http://localhost:5173
npm run build   # gera a versão final de publicação
```

O `npm run build` verifica os tipos (TypeScript) e cria a pasta `dist/` com o
`index.html` e a pasta `assets/` (JS, CSS e imagens em arquivos separados, que o
navegador guarda em cache) — pronta para publicar no GitHub Pages.

---

## 2. Onde editar os seus dados

Abra **`src/data/profile.ts`**. Lá estão:

| O quê | Onde |
| --- | --- |
| Nome, título, selo de disponibilidade e frase de apresentação | `perfil.nome`, `perfil.titulo`, `perfil.disponibilidade`, `perfil.chamada`, `perfil.resumoHero` |
| Texto da seção "Sobre mim" | `perfil.sobre` — cada item da lista é um parágrafo. É só escrever por cima. |
| Habilidades | lista `habilidades` — adicione ou remova objetos `{ nome, etiqueta, descricao }` |
| Projetos | lista `projetos` — nome, tipo, descrição, imagem, tecnologias, links. O primeiro aparece em destaque e os três primeiros formam a pilha de janelas da tela inicial. |
| Textos de contato, GitHub, LinkedIn, e-mail e WhatsApp | objeto `contato` |
| Itens do menu | lista `secoes` (o menu é gerado a partir dela) |

### Dicas importantes

- **Link de projeto ainda não existe?** Use `null` no lugar:
  `site: null` ou `codigo: null`.
  No lugar do link aparece **"Site em breve"** — nenhum link falso é criado.
- **Link do WhatsApp:** altere `contato.whatsapp.link` para o endereço direto
  no formato `https://wa.me/55DDDNÚMERO`, com código do país, DDD e número,
  sem espaços ou símbolos. O número não aparece no texto da seção de contato.
- **Não usa WhatsApp?** Troque `whatsapp: { ... }` por `whatsapp: null`.
  A chamada principal passa a abrir o e-mail.
- Nenhum texto sobre clientes, cursos, prêmios ou números foi inventado.
  Os projetos são identificados como **fictícios, criados para portfólio**.

### Como adicionar tecnologias

Na lista `habilidades`, acrescente um objeto para cada tecnologia que você
conhece. Substitua os textos de exemplo pelos seus dados reais:

```ts
{
  nome: "Nome da tecnologia",
  etiqueta: "Categoria",
  descricao: "Como você usa essa tecnologia.",
},
```

A lista aparece na seção de habilidades. Remova um objeto para deixar de
mostrar a tecnologia correspondente.

---

## 3. Como trocar as imagens

As imagens ficam na pasta **`src/assets/`**. As imagens estão em **WebP** (bem mais leves que JPG).
Basta substituir o arquivo
mantendo o **mesmo nome** (ou apontar para um nome novo no `profile.ts`).

| Arquivo | Uso | Tamanho sugerido |
| --- | --- | --- |
| `foto-perfil.webp` | Foto da seção "Sobre mim" | Retrato, 1200 × 1600 px |
| `projeto-brava-burger.webp` | Captura do projeto 1 | 1366 × 768 px (16:9) |
| `projeto-clinica-sorriso.webp` | Captura do projeto 2 | 1366 × 768 px (16:9) |
| `projeto-mendes-silva.webp` | Captura do projeto 3 | 1366 × 768 px (16:9) |
| `projeto-ironfit.webp` | Captura do projeto 4 | 1366 × 768 px (16:9) |
| `projeto-urbanwear.webp` | Captura do projeto 5 | 1366 × 768 px (16:9) |

As capturas aparecem dentro de uma moldura de navegador que mostra o endereço
do site (tirado do campo `site` do projeto).

### Substituindo as prévias por capturas reais dos projetos

1. Abra o projeto publicado no navegador.
2. Tire uma captura da parte principal da página (a chamada do topo fica ótima).
3. Salve com o nome correspondente em `src/assets/` (por exemplo
   `projeto-brava-burger.webp`).
4. Rode `npm run build` de novo.

Prefere outro nome de arquivo? Altere o `import` no topo de
`src/data/profile.ts` e o campo `imagem` do projeto correspondente.
Lembre-se também de ajustar o texto alternativo (`imagemAlt`) para descrever a
nova imagem — isso é importante para acessibilidade.


---

## 4. Como publicar de graça no GitHub Pages

### Passo 1 — Suba o código para o GitHub

```bash
git init
git add .
git commit -m "Portfólio"
git branch -M main
git remote add origin https://github.com/WellisonNascimento/portifolio.git
git push -u origin main
```

### Passo 2 — Gere a versão final

```bash
npm run build
```

Isso cria a pasta `dist/`.

### Passo 3 — Publique a pasta `dist/`

**Opção A (mais simples, sem terminal extra):** use o GitHub Actions.

1. No repositório, vá em **Settings → Pages → Build and deployment**.
2. Em **Source**, escolha **GitHub Actions**.
3. Pronto: o workflow já está no projeto, em
   `.github/workflows/deploy.yml`. A cada `git push` na branch `main` ele
   verifica os tipos, gera o build e publica a pasta `dist/`. Também dá para
   rodar manualmente na aba **Actions → Deploy no GitHub Pages → Run workflow**.

**Opção B (manual):** copie o conteúdo da pasta `dist/` para uma branch chamada
`gh-pages` e configure **Settings → Pages → Deploy from a branch → gh-pages**.

### Passo 4 — Endereço do site

O endereço fica no formato:

`https://wellisonnascimento.github.io/nome-do-repositorio/`

Todos os caminhos do projeto são relativos (`base: "./"` no `vite.config.ts`),
então o site funciona nesse endereço sem alteração extra.

Se publicar em outro endereço, atualize as URLs de `canonical`, `og:url`,
`og:image`, `twitter:image` e do bloco JSON-LD no `index.html`, e também
`public/robots.txt` e `public/sitemap.xml` — elas definem a prévia do link no WhatsApp e no
LinkedIn (imagem em `public/og-image.jpg`).

---

## 5. Estrutura dos arquivos

```
index.html                  Página base (título, SEO, dados estruturados)
public/                     Favicon, imagem de compartilhamento, robots.txt e sitemap.xml
src/data/profile.ts         ★ TODOS os seus dados ficam aqui
src/components/Header.tsx   Cabeçalho fixo + menu do celular
src/components/Hero.tsx     Seção "Início" (pilha de janelas com os projetos)
src/components/Projects.tsx Seção "Projetos"
src/components/About.tsx    Seção "Sobre mim"
src/components/Skills.tsx   Seção "Habilidades"
src/components/Contact.tsx  Seção "Contato" + rodapé
src/components/ui.tsx       Botões, ícones, moldura de navegador e títulos reutilizáveis
src/lib/motion.ts           Seção ativa do menu e estado de rolagem
src/index.css               Cores, tipografia e animação de entrada
src/assets/                 Imagens do site
```

---

## 6. Acessibilidade, desempenho e segurança

- **Movimento reduzido:** todo o site respeita a opção
  "reduzir movimento" do navegador — as animações são desligadas sozinhas.
- **Menu do celular:** foca o primeiro link ao abrir, fecha com `Esc`
  (devolvendo o foco ao botão) e trava a rolagem da página enquanto aberto.
- **Teclado:** menu, botões e links funcionam com `Tab`; há um link
  "Pular para o conteúdo" no topo e contorno visível de foco.
- **Imagens:** todas têm texto alternativo descritivo.
- **Contraste:** cores de texto e botões dentro do nível AA da WCAG; nenhum
  texto abaixo de 12 px.
- **Responsivo:** adaptado para celular, tablet e computador.
- **Segurança:** sem senhas, tokens ou chaves de API no código; sem formulários,
  cookies ou banco de dados; nenhum dado do visitante é coletado. Os links
  externos abrem em nova aba com `rel="noopener noreferrer"`.
- **Conteúdo dinâmico:** os textos entram na página com `textContent`/JSX
  (sem `innerHTML`), evitando injeção de código.

---

## 7. Tecnologias

- HTML semântico + CSS moderno (variáveis, grid, animações leves)
- JavaScript/TypeScript com React, sem bibliotecas de animação ou efeitos 3D
- Tailwind CSS para os estilos utilitários
- Fontes Bricolage Grotesque e Figtree hospedadas junto com o site
  (pacotes `@fontsource-variable`), sem depender do Google Fonts
- Imagens em WebP, carregadas sob demanda (`loading="lazy"`)

Feito por **Wellison Nascimento — Programador**.

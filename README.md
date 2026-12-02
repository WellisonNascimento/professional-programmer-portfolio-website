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
| Nome, título e frase de apresentação | `perfil.nome`, `perfil.titulo`, `perfil.chamada`, `perfil.resumoHero` |
| Texto da seção "Sobre mim" | `perfil.sobre` — cada item da lista é um parágrafo. É só escrever por cima. |
| Habilidades | lista `habilidades` — adicione ou remova objetos `{ nome, etiqueta, descricao }` |
| Projetos | lista `projetos` — nome, descrição, imagem, etiquetas, links |
| Textos de contato, GitHub, LinkedIn, e-mail e WhatsApp | objeto `contato` |
| Itens do menu | lista `secoes` (o menu e o trilho lateral são gerados a partir dela) |

### Dicas importantes

- **Link de projeto ainda não existe?** Use `null` no lugar:
  `site: null` ou `codigo: null`.
  O botão vira **"Em breve"** automaticamente — nenhum link falso é criado.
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

A lista aparece na seção de habilidades e também é atualizada no início, na
seção "Sobre mim" e no rodapé. Remova um objeto para deixar de mostrar a
tecnologia correspondente.

---

## 3. Como trocar as imagens

As imagens ficam na pasta **`src/assets/`**. As imagens estão em **WebP** (bem mais leves que JPG).
Basta substituir o arquivo
mantendo o **mesmo nome** (ou apontar para um nome novo no `profile.ts`).

| Arquivo | Uso | Tamanho sugerido |
| --- | --- | --- |
| `foto-perfil.webp` | Foto da seção "Sobre mim" | Retrato, 1200 × 1600 px |
| `painel-fundo.webp` | Fundo da tela inicial | 1920 × 1080 px |
| `projeto-brava-burger.webp` | Prévia do projeto 1 | 1600 × 1000 px |
| `projeto-clinica-sorriso.webp` | Prévia do projeto 2 | 1600 × 1000 px |
| `projeto-mendes-silva.webp` | Prévia do projeto 3 | 1600 × 1000 px |
| `projeto-ironfit.webp` | Prévia do projeto 4 | 1600 × 1000 px |
| `projeto-urbanwear.webp` | Prévia do projeto 5 | 1600 × 1000 px |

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

As imagens atuais são **ilustrativas**, criadas para este portfólio enquanto as
capturas reais não são adicionadas. A seção de projetos avisa isso na página.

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
3. Crie o arquivo `.github/workflows/publicar.yml` com o conteúdo abaixo:

```yaml
name: Publicar portfólio
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

**Opção B (manual):** copie o conteúdo da pasta `dist/` para uma branch chamada
`gh-pages` e configure **Settings → Pages → Deploy from a branch → gh-pages**.

### Passo 4 — Endereço do site

O endereço fica no formato:

`https://wellisonnascimento.github.io/nome-do-repositorio/`

Todos os caminhos do projeto são relativos (`base: "./"` no `vite.config.ts`),
então o site funciona nesse endereço sem alteração extra.

Se publicar em outro endereço, atualize as URLs de `canonical`, `og:url` e
`og:image` no `index.html` — elas definem a prévia do link no WhatsApp e no
LinkedIn (imagem em `public/og-image.jpg`).

---

## 5. Estrutura dos arquivos

```
index.html                  Página base (título, idioma, fontes)
src/data/profile.ts         ★ TODOS os seus dados ficam aqui
src/components/Nav.tsx      Menu superior + barra de progresso
src/components/Rail.tsx     Índice lateral 01–05 (telas grandes)
src/components/Hero.tsx     Seção "Início"
src/components/About.tsx    Seção "Sobre mim"
src/components/Skills.tsx   Seção "Habilidades"
src/components/Projects.tsx Seção "Projetos" (cards com efeito 3D)
src/components/Contact.tsx  Seção "Contato" + rodapé
src/components/ui.tsx       Botões, ícones e títulos reutilizáveis
src/lib/motion.ts           Animações e efeito 3D (sem bibliotecas)
src/index.css               Cores, tipografia e animações
src/assets/                 Imagens do site
```

---

## 6. Acessibilidade, desempenho e segurança

- **Movimento reduzido:** todo o site respeita a opção
  "reduzir movimento" do navegador — as animações são desligadas sozinhas.
- **Teclado:** menu, botões e links funcionam com `Tab`; há um link
  "Pular para o conteúdo" no topo e contorno visível de foco.
- **Imagens:** todas têm texto alternativo descritivo.
- **Contraste:** texto claro sobre fundo escuro, com testes de leitura em
  tamanhos pequenos.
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
- Imagens em WebP, carregadas sob demanda (`loading="lazy"`)

Feito por **Wellison Nascimento — Programador**.

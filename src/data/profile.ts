/* =========================================================
   ARQUIVO DE DADOS — EDITE TUDO AQUI
   ---------------------------------------------------------
   Este é o único arquivo que você precisa mexer para alterar
   textos, contatos, links, habilidades e projetos do site.
   Nada de senha, token ou chave de API fica neste arquivo.
   ========================================================= */

import fotoPerfil from "@/assets/foto-perfil.webp";
import projetoBravaBurger from "@/assets/projeto-brava-burger.webp";
import projetoClinicaSorriso from "@/assets/projeto-clinica-sorriso.webp";
import projetoMendesSilva from "@/assets/projeto-mendes-silva.webp";
import projetoIronFit from "@/assets/projeto-ironfit.webp";
import projetoUrbanWear from "@/assets/projeto-urbanwear.webp";
import videoBravaBurger from "@/assets/videos/projeto-brava-burger.mp4";
import videoAuroraOdontoPrime from "@/assets/videos/projeto-aurora-odontoprime.mp4";
import videoMendesSilva from "@/assets/videos/projeto-mendes-silva.mp4";
import videoIronFit from "@/assets/videos/projeto-ironfit.mp4";
import videoUrbanWear from "@/assets/videos/projeto-urbanwear.mp4";

/* Foto recortada (sem fundo), opcional: se o arquivo existir, é usada
   no início e no "Sobre". Se for apagado, o site volta para a foto normal.
   Usa o WebP (1644×2560, 2x o PNG, com nitidez extra para telas de alta
   densidade); o PNG original (822×1280) fica só como fonte. */
const recortes = import.meta.glob<string>("../assets/foto-recorte.webp", { eager: true, import: "default" });

export type Secao = {
  id: string;
  rotulo: string;
};

export type Habilidade = {
  nome: string;
  /** Categoria curta, exibida acima do nome. */
  etiqueta: string;
  descricao: string;
};

export type Projeto = {
  nome: string;
  /** Tipo do site (ex.: "Landing page"). Aparece como etiqueta no card. */
  tipo: string;
  descricao: string;
  imagem: string;
  imagemAlt: string;
  /** Vídeo curto do site (MP4, sem som). Toca quando o mouse passa sobre o card aberto. Use null para não ter vídeo. */
  video: string | null;
  /** Tecnologias usadas. */
  tecnologias: string[];
  /** Link do site publicado. Use null quando ainda não existir. */
  site: string | null;
  /** Link do código no GitHub. Use null quando ainda não existir. */
  codigo: string | null;
};

export type Canal = {
  rotulo: string;
  valor: string;
  link: string;
};

/* ---------- MENU (a ordem aqui é a ordem das seções na página) ---------- */
export const secoes: Secao[] = [
  { id: "inicio", rotulo: "Início" },
  { id: "projetos", rotulo: "Projetos" },
  { id: "sobre", rotulo: "Sobre" },
  { id: "habilidades", rotulo: "Habilidades" },
  { id: "contato", rotulo: "Contato" },
];

/* ---------- SEUS DADOS ---------- */
export const perfil = {
  nome: "Wellison Nascimento",
  /** Aparece na marca do cabeçalho e no lugar da foto, se ela faltar. */
  iniciais: "WN",
  titulo: "Programador Front-End",
  /** Objetivo profissional (do currículo). */
  objetivo: "Atuar como Programador Front-End ou Desenvolvedor Web Júnior.",
  disponibilidade: "Disponível para projetos freelancer",
  chamada: "Transformo ideias em sites modernos, responsivos e funcionais.",
  /* A mesma chamada quebrada em até 3 linhas para o título grande.
     A linha com destaque: true fica azul. */
  /* Nome em duas partes para o título grande do início. */
  primeiroNome: "Wellison",
  sobrenome: "Nascimento",
  /* Texto à direita do início: etiqueta azul + duas palavras grandes. */
  papelEtiqueta: "Front-End",
  papelPrincipal: ["Criação", "de sites"],
  /* Palavras que se revezam ao lado de "SOBRE MIM." */
  palavrasRotativas: ["Programador.", "Freelancer.", "Criador de sites."],
  /* Link do currículo (PDF). Enquanto for null, o botão não aparece. */
  curriculo: "./curriculo-wellison-nascimento.pdf" as string | null,
  resumoHero:
    "Crio interfaces modernas, responsivas e acessíveis com HTML5, CSS3, JavaScript e React, prontas para funcionar no celular, no tablet e no computador.",

  /* Foto do perfil: substitua o arquivo src/assets/foto-perfil.webp
     pela sua foto (mesmo nome) e pronto. */
  /* Para usar uma foto recortada (sem fundo) no início, salve-a em
     src/assets/foto-recorte.webp. Ela é detectada automaticamente. */
  fotoRecorte: Object.values(recortes)[0] ?? null,
  foto: {
    src: fotoPerfil,
    alt: "Wellison Nascimento em pé, usando um terno azul.",
  },

  /* Texto da seção "Sobre mim". Cada item da lista é um parágrafo. */
  sobre: [
    "Programador front-end em desenvolvimento, com experiência prática na criação de interfaces modernas, responsivas e acessíveis usando HTML5, CSS3 e JavaScript.",
    "Desenvolvo projetos que simulam demandas reais do mercado, aplicando boas práticas de segurança, LGPD, SEO básico e consumo de APIs REST.",
    "Busco oportunidades como freelancer e como programador front-end júnior.",
  ],
  idiomas: [{ nome: "Português", nivel: "Nativo" }],
};

/* ---------- HABILIDADES ----------
   Adicione ou remova objetos desta lista. */
export const habilidades: Habilidade[] = [
  {
    nome: "HTML",
    etiqueta: "Estrutura",
    descricao:
      "Marcação semântica e organizada, com textos alternativos e foco em acessibilidade.",
  },
  {
    nome: "CSS",
    etiqueta: "Visual",
    descricao:
      "Layouts responsivos para celular, tablet e computador, com animações suaves e leves.",
  },
  {
    nome: "JavaScript",
    etiqueta: "Interação",
    descricao:
      "Interatividade no navegador: menus, animações e comportamentos que melhoram a navegação.",
  },
  {
    nome: "Git e GitHub",
    etiqueta: "Versionamento",
    descricao:
      "Controle de versão com Git e organização dos projetos em repositórios no GitHub.",
  },
  {
    nome: "Layout responsivo",
    etiqueta: "Interfaces",
    descricao:
      "Criação de layouts que se adaptam a celulares, tablets e computadores.",
  },
  {
    nome: "Publicação web",
    etiqueta: "Deploy",
    descricao:
      "Publicação de sites na web, incluindo projetos hospedados no GitHub Pages e na Vercel.",
  },
];

/* ---------- HABILIDADES POR CATEGORIA ----------
   Cards da seção "Habilidades". Só tecnologias que aparecem nos
   seus projetos ou neste site. Acrescente aqui o que mais você souber. */
export type Categoria = {
  nome: string;
  icone: "codigo" | "documento" | "camadas" | "ramo" | "foguete" | "tela" | "varinha" | "banco" | "nuvem";
  itens: string[];
};

export const categorias: Categoria[] = [
  { nome: "Marcação e estilo", icone: "documento", itens: ["HTML5", "CSS3"] },
  { nome: "Linguagens de programação", icone: "codigo", itens: ["JavaScript ES6+", "TypeScript"] },
  { nome: "Bibliotecas e frameworks", icone: "camadas", itens: ["React (em estudo)", "Tailwind CSS", "Bootstrap"] },
  { nome: "Interfaces e boas práticas", icone: "tela", itens: ["Layout responsivo", "Acessibilidade", "SEO básico", "LGPD"] },
  { nome: "Integrações", icone: "codigo", itens: ["APIs REST"] },
  { nome: "Controle de versão", icone: "ramo", itens: ["Git", "GitHub"] },
  { nome: "Publicação", icone: "foguete", itens: ["GitHub Pages", "Vercel", "Netlify"] },
  { nome: "UI/UX e Design", icone: "varinha", itens: ["Figma", "Webflow", "Canva"] },
  { nome: "Bancos de dados", icone: "banco", itens: ["MySQL", "PostgreSQL", "MongoDB"] },
  { nome: "Plataformas de nuvem", icone: "nuvem", itens: ["Google Cloud", "Firebase"] },
];

/* ---------- PROJETOS ----------
   O primeiro projeto aparece em destaque.
   Para esconder um botão, troque o link por null. */
export const projetos: Projeto[] = [
  {
    nome: "Brava Burger",
    tipo: "Cardápio digital",
    descricao:
      "Cardápio digital 3D para uma hamburgueria fictícia, com categorias, carrinho de compras e checkout integrado ao WhatsApp.",
    imagem: projetoBravaBurger,
    imagemAlt:
      "Página inicial do Brava Burger, com o título \"Oito camadas. Nenhuma pressa.\" e um hambúrguer em destaque.",
    video: videoBravaBurger,
    tecnologias: ["HTML", "CSS", "JavaScript"],
    site: "https://brava-burger-digital-menu.vercel.app/",
    codigo: "https://github.com/WellisonNascimento/Brava-Burger-Digital-Menu",
  },
  {
    nome: "Aurora OdontoPrime",
    tipo: "Landing page",
    descricao:
      "Landing page de uma clínica odontológica fictícia, com pré-agendamento, slider antes/depois, FAQ em acordeão e consentimento LGPD.",
    imagem: projetoClinicaSorriso,
    imagemAlt:
      "Página inicial da Aurora OdontoPrime, com o título \"Seu sorriso merece um cuidado especial\" e uma paciente sorrindo.",
    video: videoAuroraOdontoPrime,
    tecnologias: ["HTML", "CSS", "JavaScript"],
    site: "https://wellisonnascimento.github.io/aurora-odontoprime-landing-page/",
    codigo: "https://github.com/WellisonNascimento/aurora-odontoprime-landing-page",
  },
  {
    nome: "Mendes & Silva Advocacia",
    tipo: "Site institucional",
    descricao:
      "Site institucional de um escritório de advocacia fictício, com esfera 3D em Canvas, glassmorphism, contadores animados e formulário seguro.",
    imagem: projetoMendesSilva,
    imagemAlt: "Página inicial do site do escritório Mendes & Silva Advocacia.",
    video: videoMendesSilva,
    tecnologias: ["HTML", "CSS", "JavaScript", "Canvas"],
    site: "https://wellisonnascimento.github.io/Mendes-Silva-website/",
    codigo: "https://github.com/WellisonNascimento/Mendes-Silva-website",
  },
  {
    nome: "IronFit Academia",
    tipo: "Landing page",
    descricao: "Página de apresentação de uma academia fictícia, com treinos e planos.",
    imagem: projetoIronFit,
    imagemAlt:
      "Página inicial da IronFit Academia, com informações sobre treinos e planos.",
    video: videoIronFit,
    tecnologias: ["HTML", "CSS", "JavaScript"],
    site: "https://wellisonnascimento.github.io/Premium-3d-gym-landing-page/",
    codigo: "https://github.com/WellisonNascimento/Premium-3d-gym-landing-page",
  },
  {
    nome: "UrbanWear Store",
    tipo: "Loja virtual",
    descricao: "Loja virtual demonstrativa de roupas e tênis.",
    imagem: projetoUrbanWear,
    imagemAlt:
      "Página inicial da UrbanWear Store, uma loja virtual de roupas e tênis.",
    video: videoUrbanWear,
    tecnologias: ["HTML", "CSS", "JavaScript"],
    site: "https://wellisonnascimento.github.io/Urbanwear-3d-sneaker-store/",
    codigo: "https://github.com/WellisonNascimento/Urbanwear-3d-sneaker-store",
  },
];

/* ---------- FERRAMENTAS ----------
   Faixa de tecnologias. Tudo aqui aparece nos projetos,
   nas habilidades ou no próprio portfólio (React + Tailwind). */
export const ferramentas: string[] = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "GitHub Pages",
  "Vercel",
];

export const avisoProjetos =
  "Projetos fictícios, criados para o portfólio. Todos estão publicados e você pode abrir cada um.";

/* ---------- FORMAÇÃO ---------- */
/* ---------- PERGUNTAS FREQUENTES ----------
   Aparecem na seção "Dúvidas" e também viram dados estruturados (FAQPage)
   para o Google. Revise as respostas para que reflitam como você trabalha. */
export type Pergunta = { pergunta: string; resposta: string };

export const perguntas: Pergunta[] = [
  {
    pergunta: "Quanto custa um site ou uma landing page?",
    resposta:
      "Depende do tipo de site, da quantidade de seções e das funcionalidades, como formulário, carrinho ou pedido pelo WhatsApp. Me conte sobre o seu projeto pelo WhatsApp e eu envio um orçamento sem compromisso.",
  },
  {
    pergunta: "Quanto tempo leva para o site ficar pronto?",
    resposta:
      "O prazo depende do tamanho do projeto: uma landing page costuma ser bem mais rápida que um site com várias páginas ou uma loja virtual. Combinamos o prazo antes de começar.",
  },
  {
    pergunta: "O site funciona bem no celular?",
    resposta:
      "Sim. Todos os sites são feitos para funcionar no celular, no tablet e no computador, como você pode ver nos projetos desta página.",
  },
  {
    pergunta: "Você faz cardápio digital com pedido pelo WhatsApp?",
    resposta:
      "Sim. O Brava Burger, nos projetos acima, é um exemplo: cardápio com categorias, carrinho de compras e pedido finalizado direto no WhatsApp.",
  },
  {
    pergunta: "Onde o site fica hospedado?",
    resposta:
      "Posso publicar em serviços como GitHub Pages, Vercel ou Netlify, que têm planos gratuitos para sites como esses, ou na hospedagem que você já usa.",
  },
  {
    pergunta: "O site fica de acordo com a LGPD?",
    resposta:
      "Quando o site coleta dados, posso incluir aviso de privacidade e consentimento de cookies, como fiz no projeto Aurora OdontoPrime.",
  },
  {
    pergunta: "O site vai aparecer no Google?",
    resposta:
      "O site é entregue com as bases de SEO: títulos e descrições, dados estruturados, mapa do site e carregamento rápido. A posição no Google também depende de conteúdo e de tempo, mas o site já sai pronto para ser encontrado.",
  },
];

export type Formacao = { curso: string; instituicao: string; periodo: string; descricao: string };

export const formacao: Formacao[] = [
  {
    curso: "Análise e Desenvolvimento de Sistemas",
    instituicao: "Estácio",
    periodo: "Cursando",
    descricao:
      "Redes, infraestrutura, cloud, sistemas operacionais, arquitetura de sistemas e desenvolvimento web.",
  },
  {
    curso: "Formação em Desenvolvimento Full Stack",
    instituicao: "Dev Club",
    periodo: "jan. 2025 – ago. 2025",
    descricao: "Projetos práticos com React, JavaScript, HTML e CSS.",
  },
];

/* ---------- CONTATO ---------- */
type Contato = {
  titulo: string;
  descricao: string;
  github: Canal;
  linkedin: Canal;
  email: Canal;
  /** Link wa.me com código do país, DDD e número. Para ocultar, use null. */
  whatsapp: { rotulo: string; telefone: string; link: string } | null;
};

export const contato: Contato = {
  titulo: "Vamos tirar sua ideia do papel?",
  descricao:
    "Tem um projeto em mente? Me conte o que você precisa e vamos conversar sobre como colocá-lo online.",
  github: {
    rotulo: "GitHub",
    valor: "github.com/WellisonNascimento",
    link: "https://github.com/WellisonNascimento",
  },
  linkedin: {
    rotulo: "LinkedIn",
    valor: "linkedin.com/in/wellisonnascimento",
    link: "https://www.linkedin.com/in/wellisonnascimento/",
  },
  email: {
    rotulo: "E-mail",
    valor: "wellison.nascimento.1997@gmail.com",
    link: "mailto:wellison.nascimento.1997@gmail.com",
  },
  whatsapp: {
    rotulo: "Conversar no WhatsApp",
    telefone: "(65) 99917-3260",
    link: "https://wa.me/5565999173260",
  },
};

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
  { id: "sobre", rotulo: "Sobre mim" },
  { id: "habilidades", rotulo: "Habilidades" },
  { id: "contato", rotulo: "Contato" },
];

/* ---------- SEUS DADOS ---------- */
export const perfil = {
  nome: "Wellison Nascimento",
  titulo: "Programador",
  disponibilidade: "Disponível para projetos freelancer",
  chamada: "Transformo ideias em sites modernos, responsivos e funcionais.",
  resumoHero:
    "Crio páginas leves e bem estruturadas com HTML, CSS e JavaScript, prontas para funcionar no celular, no tablet e no computador.",

  /* Foto do perfil: substitua o arquivo src/assets/foto-perfil.webp
     pela sua foto (mesmo nome) e pronto. */
  foto: {
    src: fotoPerfil,
    alt: "Wellison Nascimento em pé, usando um terno azul.",
  },

  /* Texto da seção "Sobre mim". Cada item da lista é um parágrafo. */
  sobre: [
    "Sou programador e gosto de criar sites modernos, responsivos e funcionais.",
    "Estou desenvolvendo projetos para meu portfólio e buscando oportunidades como freelancer para transformar ideias em soluções digitais.",
  ],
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

/* ---------- PROJETOS ----------
   O primeiro projeto aparece em destaque.
   Para esconder um botão, troque o link por null. */
export const projetos: Projeto[] = [
  {
    nome: "Brava Burger",
    tipo: "Cardápio digital",
    descricao:
      "Cardápio digital para uma hamburgueria fictícia, com os produtos organizados por categoria.",
    imagem: projetoBravaBurger,
    imagemAlt:
      "Página inicial do Brava Burger, com o título \"Oito camadas. Nenhuma pressa.\" e um hambúrguer em destaque.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    site: "https://brava-burger-digital-menu.vercel.app/",
    codigo: "https://github.com/WellisonNascimento/brava-burger-cardapio-digital",
  },
  {
    nome: "Clínica Sorriso Premium",
    tipo: "Landing page",
    descricao: "Página de apresentação para uma clínica odontológica fictícia.",
    imagem: projetoClinicaSorriso,
    imagemAlt:
      "Página inicial da Clínica Sorriso Premium, com apresentação de serviços odontológicos.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    site: "https://wellisonnascimento.github.io/clinica-sorriso-premium-landing-page/",
    codigo: "https://github.com/WellisonNascimento/clinica-sorriso-premium-landing-page",
  },
  {
    nome: "Mendes e Silva Advocacia",
    tipo: "Site institucional",
    descricao: "Site institucional para um escritório de advocacia empresarial fictício.",
    imagem: projetoMendesSilva,
    imagemAlt: "Página inicial do site do escritório Mendes e Silva Advocacia.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    site: "https://wellisonnascimento.github.io/mendes-silva-advocacia-site/",
    codigo: "https://github.com/WellisonNascimento/mendes-silva-advocacia-site",
  },
  {
    nome: "IronFit Academia",
    tipo: "Landing page",
    descricao: "Página de apresentação de uma academia fictícia, com treinos e planos.",
    imagem: projetoIronFit,
    imagemAlt:
      "Página inicial da IronFit Academia, com informações sobre treinos e planos.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    site: "https://wellisonnascimento.github.io/ironfit-academia-landing-page/",
    codigo: "https://github.com/WellisonNascimento/ironfit-academia-landing-page",
  },
  {
    nome: "UrbanWear Store",
    tipo: "Loja virtual",
    descricao: "Loja virtual demonstrativa de roupas e tênis.",
    imagem: projetoUrbanWear,
    imagemAlt:
      "Página inicial da UrbanWear Store, uma loja virtual de roupas e tênis.",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    site: "https://wellisonnascimento.github.io/urbanwear-loja-virtual/",
    codigo: "https://github.com/WellisonNascimento/urbanwear-loja-virtual",
  },
];

export const avisoProjetos =
  "Projetos fictícios, criados para o portfólio. Todos estão publicados e você pode abrir cada um.";

/* ---------- CONTATO ---------- */
type Contato = {
  titulo: string;
  descricao: string;
  github: Canal;
  linkedin: Canal;
  email: Canal;
  /** Link wa.me com código do país, DDD e número. Para ocultar, use null. */
  whatsapp: { rotulo: string; link: string } | null;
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
    link: "https://wa.me/5565999173260",
  },
};

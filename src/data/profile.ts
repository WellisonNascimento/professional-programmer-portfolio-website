/* =========================================================
   ARQUIVO DE DADOS — EDITE TUDO AQUI
   ---------------------------------------------------------
   Este é o único arquivo que você precisa mexer para alterar
   textos, contatos, links, habilidades e projetos do site.
   Nada de senha, token ou chave de API fica neste arquivo.
   ========================================================= */

import fotoPerfil from "@/assets/foto-perfil.webp";
import painelFundo from "@/assets/painel-fundo.webp";
import projetoBravaBurger from "@/assets/projeto-brava-burger.webp";
import projetoClinicaSorriso from "@/assets/projeto-clinica-sorriso.webp";
import projetoMendesSilva from "@/assets/projeto-mendes-silva.webp";
import projetoIronFit from "@/assets/projeto-ironfit.webp";
import projetoUrbanWear from "@/assets/projeto-urbanwear.webp";

export type Secao = {
  id: string;
  numero: string;
  rotulo: string;
};

export type Habilidade = {
  nome: string;
  descricao: string;
  etiqueta: string;
};

export type Projeto = {
  nome: string;
  descricao: string;
  imagem: string;
  imagemAlt: string;
  etiquetas: string[];
  /** Link do site publicado. Use null quando ainda não existir. */
  site: string | null;
  /** Link do código no GitHub. Use null quando ainda não existir. */
  codigo: string | null;
};

/* ---------- MENU (aparece no topo e no trilho lateral) ---------- */
export const secoes: Secao[] = [
  { id: "inicio", numero: "01", rotulo: "Início" },
  { id: "sobre", numero: "02", rotulo: "Sobre mim" },
  { id: "habilidades", numero: "03", rotulo: "Habilidades" },
  { id: "projetos", numero: "04", rotulo: "Projetos" },
  { id: "contato", numero: "05", rotulo: "Contato" },
];

/* ---------- SEUS DADOS ---------- */
export const perfil = {
  nome: "Wellison Nascimento",
  titulo: "Programador",
  chamada: "Transformo ideias em sites modernos, responsivos e funcionais.",
  resumoHero:
    "Crio páginas leves e bem estruturadas com HTML, CSS e JavaScript — e estou disponível para projetos freelancer.",

  /* Foto do perfil: substitua o arquivo src/assets/foto-perfil.jpg
     pela sua foto (mesmo nome) e pronto. */
  foto: {
    src: fotoPerfil,
    alt: "Wellison Nascimento em pé, usando um terno azul.",
    legenda: "Wellison Nascimento",
  },

  /* Texto da seção "Sobre mim" — escreva/editar livremente.
     Cada item da lista é um parágrafo. */
  sobre: [
    "Sou programador e gosto de criar sites modernos, responsivos e funcionais. Estou desenvolvendo projetos para meu portfólio e buscando oportunidades como freelancer para transformar ideias em soluções digitais.",
  ],

  fundoHero: painelFundo,
};

/* ---------- HABILIDADES ----------
   Adicione ou remova objetos desta lista. As tecnologias também são
   atualizadas automaticamente no início, no sobre mim e no rodapé. */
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
    nome: "Layout Responsivo",
    etiqueta: "Interfaces",
    descricao:
      "Criação de layouts que se adaptam a celulares, tablets e computadores.",
  },
  {
    nome: "Publicação Web",
    etiqueta: "Deploy",
    descricao:
      "Publicação de sites na web, incluindo projetos hospedados no GitHub Pages.",
  },
];

/* ---------- PROJETOS ----------
   Para esconder um botão, troque o link por null.
   O site mostra "Em breve" no lugar do botão ausente. */
export const projetos: Projeto[] = [
  {
    nome: "Brava Burger",
    descricao: "Cardápio digital para uma hamburgueria fictícia.",
    imagem: projetoBravaBurger,
    imagemAlt:
      "Captura da página inicial do Brava Burger, com o cardápio digital da hamburgueria.",
    etiquetas: ["Cardápio digital", "HTML", "CSS", "JavaScript"],
    site: "https://brava-burger-digital-menu.vercel.app/",
    codigo: "https://github.com/WellisonNascimento/Brava-Burger-Digital-Menu",
  },
  {
    nome: "Clínica Sorriso Premium",
    descricao: "Página de apresentação para uma clínica odontológica fictícia.",
    imagem: projetoClinicaSorriso,
    imagemAlt:
      "Captura da página inicial da Clínica Sorriso Premium, com apresentação de serviços odontológicos.",
    etiquetas: ["Landing page", "HTML", "CSS", "JavaScript"],
    site: "https://wellisonnascimento.github.io/aurora-odontoprime-landing-page/",
    codigo: "https://github.com/WellisonNascimento/aurora-odontoprime-landing-page",
  },
  {
    nome: "Mendes e Silva — Advocacia empresarial",
    descricao: "Site institucional para uma empresa de contabilidade fictícia.",
    imagem: projetoMendesSilva,
    imagemAlt:
      "Captura da página inicial do site Mendes e Silva — Advocacia empresarial.",
    etiquetas: ["Site institucional", "HTML", "CSS", "JavaScript"],
    site: "https://wellisonnascimento.github.io/Mendes-Silva-website/",
    codigo: "https://github.com/WellisonNascimento/Mendes-Silva-website",
  },
  {
    nome: "IronFit Academia",
    descricao: "Página de apresentação de uma academia fictícia.",
    imagem: projetoIronFit,
    imagemAlt:
      "Captura da página inicial da IronFit Academia, com informações sobre treinos e planos.",
    etiquetas: ["Landing page", "HTML", "CSS", "JavaScript"],
    site: "https://wellisonnascimento.github.io/Premium-3d-gym-landing-page/",
    codigo: "https://github.com/WellisonNascimento/Premium-3d-gym-landing-page",
  },
  {
    nome: "UrbanWear Store",
    descricao: "Loja virtual demonstrativa de roupas e tênis.",
    imagem: projetoUrbanWear,
    imagemAlt:
      "Captura da página inicial da UrbanWear Store, uma loja virtual de roupas e tênis.",
    etiquetas: ["Loja virtual", "HTML", "CSS", "JavaScript"],
    site: "https://wellisonnascimento.github.io/Urbanwear-3d-sneaker-store/",
    codigo: "https://github.com/WellisonNascimento/Urbanwear-3d-sneaker-store",
  },
];

export const avisoProjetos =
  "Projetos fictícios, criados para portfólio. As imagens mostram capturas das páginas iniciais.";

/* ---------- CONTATO ---------- */
export type Canal = {
  rotulo: string;
  valor: string;
  link: string;
};

type Contato = {
  chamada: string;
  destaque: string;
  descricao: string;
  github: Canal;
  linkedin: Canal;
  email: Canal;
  whatsapp: { rotulo: string; link: string } | null;
};

export const contato: Contato = {
  chamada: "Vamos tirar sua ideia",
  destaque: "do papel?",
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
  /* Use um link wa.me com código do país, DDD e número. Para ocultar, use null. */
  whatsapp: {
    rotulo: "Conversar no WhatsApp",
    link: "https://wa.me/5565999173260",
  },
};

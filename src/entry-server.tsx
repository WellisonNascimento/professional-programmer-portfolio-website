import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { perfil, perguntas, projetos } from "./data/profile";

/** Usado só no build: gera o HTML da página para buscadores e prévias de link. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

/** Dados estruturados (JSON-LD) gerados a partir de src/data/profile.ts,
    para não ficarem desatualizados. `url` é o endereço canônico do site. */
export function dadosEstruturados(url: string) {
  const nome = `${perfil.primeiroNome} ${perfil.sobrenome}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: nome,
      url,
      inLanguage: "pt-BR",
      author: { "@type": "Person", name: nome },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Projetos em destaque",
      itemListElement: projetos.map((projeto, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: projeto.nome,
          description: projeto.descricao,
          genre: projeto.tipo,
          ...(projeto.site ? { url: projeto.site } : {}),
          ...(projeto.codigo ? { codeRepository: projeto.codigo } : {}),
          creator: { "@type": "Person", name: nome },
        },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: perguntas.map((item) => ({
        "@type": "Question",
        name: item.pergunta,
        acceptedAnswer: { "@type": "Answer", text: item.resposta },
      })),
    },
  ];
}

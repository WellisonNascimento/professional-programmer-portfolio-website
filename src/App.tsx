import { secoes } from "@/data/profile";
import { useReveal, useSecaoAtiva } from "@/lib/motion";
import { Nav } from "@/components/Nav";
import { Rail } from "@/components/Rail";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Contact, Footer } from "@/components/Contact";

const ids = secoes.map((secao) => secao.id);

export default function App() {
  useReveal();
  const secaoAtiva = useSecaoAtiva(ids);

  return (
    <div className="grao relative min-h-screen bg-ink">
      <a
        href="#conteudo"
        className="rotulo sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-[3px] focus:bg-violeta focus:px-5 focus:py-3 focus:text-ink"
      >
        Pular para o conteúdo
      </a>

      <Nav secaoAtiva={secaoAtiva} />
      <Rail secaoAtiva={secaoAtiva} />

      <main id="conteudo">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

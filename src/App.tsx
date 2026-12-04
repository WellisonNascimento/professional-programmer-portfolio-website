import { secoes } from "@/data/profile";
import { useSecaoAtiva } from "@/lib/motion";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Contact, Footer } from "@/components/Contact";

const ids = secoes.map((secao) => secao.id);

export default function App() {
  const secaoAtiva = useSecaoAtiva(ids);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-tinta focus:px-4 focus:py-3 focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <Header secaoAtiva={secaoAtiva} />

      <main id="conteudo">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

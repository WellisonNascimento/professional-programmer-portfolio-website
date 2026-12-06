import { secoes } from "@/data/profile";
import { useSecaoAtiva } from "@/lib/motion";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Formacao } from "@/components/Formacao";
import { Faq } from "@/components/Faq";
import { Contact, Footer } from "@/components/Contact";
import { BarraProgresso, CursorAzul, FundoAnimado, RevelarSecoes, RolagemEParalaxe, SeletorCor } from "@/components/Efeitos";

const ids = secoes.map((secao) => secao.id);

export default function App() {
  const secaoAtiva = useSecaoAtiva(ids);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-lg focus:bg-azul focus:px-4 focus:py-3 focus:text-white"
      >
        Pular para o conteúdo
      </a>

      <FundoAnimado />
      <BarraProgresso />
      <Header secaoAtiva={secaoAtiva} />

      <main id="conteudo">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Formacao />
        <Faq />
        <Contact />
      </main>

      <Footer />
      <SeletorCor />
      <CursorAzul />

      <RevelarSecoes />
      <RolagemEParalaxe />
    </>
  );
}

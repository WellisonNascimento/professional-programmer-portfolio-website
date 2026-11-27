import { useEffect, useState } from "react";

/** Respeita a configuração "movimento reduzido" do navegador. */
export function movimentoReduzido(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Ponteiro fino (mouse) — só aplicamos o efeito 3D nesse caso. */
export function ponteiroFino(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/** Revela elementos [data-reveal] conforme entram na tela. */
export function useReveal() {
  useEffect(() => {
    const alvos = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (movimentoReduzido() || typeof IntersectionObserver === "undefined") {
      alvos.forEach((el) => el.classList.add("visivel"));
      return;
    }

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("visivel");
            observer.unobserve(entrada.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 },
    );

    alvos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/** Descobre qual seção está visível no momento. */
export function useSecaoAtiva(ids: string[]): string {
  const [ativa, setAtiva] = useState<string>(ids[0] ?? "");

  useEffect(() => {
    const alvos = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (typeof IntersectionObserver === "undefined" || alvos.length === 0) return;

    const observer = new IntersectionObserver(
      (entradas) => {
        const visiveis = entradas
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visiveis[0]) setAtiva(visiveis[0].target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.5, 1] },
    );

    alvos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join("|")]);

  return ativa;
}

/** Aplica o tilt 3D (CSS puro via variáveis) em um card. */
export function usarTilt<T extends HTMLElement>() {
  const [ref, setRef] = useState<T | null>(null);

  useEffect(() => {
    if (!ref) return;

    const aoMover = (evento: PointerEvent) => {
      if (!ponteiroFino() || movimentoReduzido()) return;
      const retangulo = ref.getBoundingClientRect();
      const px = (evento.clientX - retangulo.left) / retangulo.width;
      const py = (evento.clientY - retangulo.top) / retangulo.height;
      ref.style.setProperty("--ry", `${(px - 0.5) * 9}deg`);
      ref.style.setProperty("--rx", `${(0.5 - py) * 9}deg`);
      ref.style.setProperty("--mx", `${px * 100}%`);
      ref.style.setProperty("--my", `${py * 100}%`);
    };

    const aoSair = () => {
      ref.style.setProperty("--rx", "0deg");
      ref.style.setProperty("--ry", "0deg");
      ref.style.setProperty("--mx", "50%");
      ref.style.setProperty("--my", "50%");
    };

    ref.addEventListener("pointermove", aoMover);
    ref.addEventListener("pointerleave", aoSair);
    return () => {
      ref.removeEventListener("pointermove", aoMover);
      ref.removeEventListener("pointerleave", aoSair);
    };
  }, [ref]);

  return setRef;
}

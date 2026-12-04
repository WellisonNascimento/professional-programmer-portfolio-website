import { useEffect, useState } from "react";

/** Devolve o id da seção que está no meio da tela (para marcar o menu). */
export function useSecaoAtiva(ids: readonly string[]): string {
  const [ativa, setAtiva] = useState(ids[0] ?? "");
  const chave = ids.join("|");

  useEffect(() => {
    const alvos = chave
      .split("|")
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (typeof IntersectionObserver === "undefined" || alvos.length === 0) return;

    const observer = new IntersectionObserver(
      (entradas) => {
        const visivel = entradas.find((entrada) => entrada.isIntersecting);
        if (visivel) setAtiva(visivel.target.id);
      },
      // Faixa fina no meio da tela: só uma seção cruza por vez.
      { rootMargin: "-45% 0px -54% 0px" },
    );

    alvos.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [chave]);

  return ativa;
}

/** Verdadeiro depois que a página rolou além de `limite` pixels. */
export function useRolou(limite = 8): boolean {
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const atualizar = () => setRolou(window.scrollY > limite);
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    return () => window.removeEventListener("scroll", atualizar);
  }, [limite]);

  return rolou;
}

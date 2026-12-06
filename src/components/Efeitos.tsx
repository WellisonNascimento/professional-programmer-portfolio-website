import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Icone } from "@/components/ui";

const semMovimento = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* =========================================================
   ROLAGEM SUAVE (Lenis) + PARALAXE (GSAP ScrollTrigger)
   Carregados sob demanda: não pesam no primeiro carregamento
   e ficam desligados para quem pede menos movimento.
   ========================================================= */
export function RolagemEParalaxe() {
  useEffect(() => {
    if (semMovimento()) return;
    let desfazer = () => {};
    let cancelado = false;

    Promise.all([import("lenis"), import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
        if (cancelado) return;
        gsap.registerPlugin(ScrollTrigger);

        const lenis = new Lenis({
          duration: 1.4,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          // No celular, o toque também rola com suavidade e inércia,
          // como a roda do mouse no computador.
          syncTouch: true,
          syncTouchLerp: 0.085,
          touchInertiaExponent: 1.6,
        });
        lenis.on("scroll", ScrollTrigger.update);
        const tique = (tempo: number) => lenis.raf(tempo * 1000);
        gsap.ticker.add(tique);
        gsap.ticker.lagSmoothing(0);
        window.dispatchEvent(new CustomEvent("lenis-pronto", { detail: lenis }));

        // Links internos (#secao) rolam com a mesma suavidade.
        const aoClicar = (evento: MouseEvent) => {
          const link = (evento.target as Element).closest?.('a[href^="#"]');
          if (!link) return;
          const id = link.getAttribute("href")!;
          const alvo = id === "#" ? null : document.querySelector<HTMLElement>(id);
          if (!alvo) return;
          evento.preventDefault();
          lenis.scrollTo(alvo, { offset: id === "#inicio" ? 0 : -72, duration: 1.2 });
          history.replaceState(null, "", id);
          alvo.focus({ preventScroll: true });
        };
        document.addEventListener("click", aoClicar);

        const mm = gsap.matchMedia();
        const gatilho = { trigger: "#inicio", start: "top top", end: "bottom top", scrub: 1.2 };

        // "SOBRE" gigante atravessa a seção e a foto sobe devagar (celular e computador).
        const sempre = gsap.context(() => {
          gsap.fromTo(
            "[data-paralaxe='sobre-fantasma']",
            { xPercent: 12 },
            { xPercent: -12, ease: "none", scrollTrigger: { trigger: "#sobre", start: "top bottom", end: "bottom top", scrub: 1.5 } },
          );
          gsap.fromTo(
            "[data-paralaxe='sobre-retrato']",
            { yPercent: 8 },
            { yPercent: -8, ease: "none", scrollTrigger: { trigger: "#sobre", start: "top bottom", end: "bottom top", scrub: 1.2 } },
          );
        });

        mm.add("(min-width: 769px)", () => {
          // Camadas do início andam em velocidades diferentes.
          // "PORTFÓLIO" sai pela direita, de trás da foto.
          gsap.to("[data-paralaxe='fantasma']", { scrollTrigger: gatilho, yPercent: -20, xPercent: 45, opacity: 0.1, ease: "none" });
          gsap.to("[data-paralaxe='retrato']", { scrollTrigger: gatilho, yPercent: 12, scale: 0.94, ease: "none" });
          gsap.to("[data-paralaxe='esquerda']", { scrollTrigger: gatilho, yPercent: -30, opacity: 0, ease: "none" });
          gsap.to("[data-paralaxe='direita']", { scrollTrigger: gatilho, yPercent: -45, opacity: 0, ease: "none" });
        });

        // No celular o texto do início fica em coluna com a foto, então só
        // "PORTFÓLIO" e a foto ganham paralaxe (movimentos mais curtos).
        mm.add("(max-width: 768px)", () => {
          gsap.to("[data-paralaxe='fantasma']", { scrollTrigger: gatilho, xPercent: 35, opacity: 0.15, ease: "none" });
          gsap.to("[data-paralaxe='retrato']", { scrollTrigger: gatilho, yPercent: 10, scale: 0.95, ease: "none" });
        });

        desfazer = () => {
          document.removeEventListener("click", aoClicar);
          mm.revert();
          sempre.revert();
          gsap.ticker.remove(tique);
          lenis.destroy();
        };
      },
    );

    return () => {
      cancelado = true;
      desfazer();
    };
  }, []);

  return null;
}

/* =========================================================
   REVELAÇÃO DAS SEÇÕES
   ========================================================= */
export function RevelarSecoes() {
  useEffect(() => {
    const secoes = document.querySelectorAll("main section");
    if (typeof IntersectionObserver === "undefined") {
      secoes.forEach((s) => s.classList.add("revelada"));
      return;
    }
    const observer = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add("revelada");
          observer.unobserve(entrada.target);
        }),
      { threshold: 0.08 },
    );
    secoes.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);
  return null;
}

/* =========================================================
   FUNDO: grade que acende no cursor, partículas e formas
   geométricas que flutuam com a rolagem.
   ========================================================= */
const formas = [
  { topo: "12%", lado: "left-[3%]", tamanho: 90, velocidade: 0.06 },
  { topo: "34%", lado: "right-[4%]", tamanho: 120, velocidade: -0.05 },
  { topo: "58%", lado: "left-[6%]", tamanho: 70, velocidade: 0.08 },
  { topo: "78%", lado: "right-[8%]", tamanho: 100, velocidade: 0.04 },
];

export function FundoAnimado() {
  const gradeRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const formasRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const grade = gradeRef.current;
    const canvas = canvasRef.current;
    if (!grade || !canvas) return;
    const reduzido = semMovimento();

    const mouse = { x: -9999, y: -9999 };
    const aoMover = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      grade.style.setProperty("--mouse-x", `${e.clientX}px`);
      grade.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", aoMover, { passive: true });

    // Formas geométricas: deslocam e giram conforme a rolagem.
    const aoRolar = () => {
      const y = window.scrollY;
      formasRef.current.forEach((el, i) => {
        if (!el) return;
        const v = formas[i]!.velocidade;
        el.style.transform = `translateY(${y * v}px) rotate(${y * v * 0.3}deg)`;
      });
    };
    if (!reduzido) {
      window.addEventListener("scroll", aoRolar, { passive: true });
      aoRolar();
    }

    // Partículas de poeira que fogem do cursor.
    const ctx = canvas.getContext("2d");
    let quadro = 0;
    const redimensionar = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    redimensionar();
    window.addEventListener("resize", redimensionar);

    type P = { x: number; y: number; vx: number; vy: number; r: number };
    // No celular (toque), menos partículas e metade dos quadros: poupa bateria e rolagem.
    const toque = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    const total = Math.min(toque ? 30 : 90, Math.floor((window.innerWidth * window.innerHeight) / 16000));
    let pular = false;
    const particulas: P[] = Array.from({ length: total }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: 0,
      vy: 0,
      r: Math.random() * 1.1 + 0.5,
    }));

    const desenhar = (t: number) => {
      if (!ctx) return;
      if (toque) {
        pular = !pular;
        if (pular) {
          quadro = requestAnimationFrame(desenhar);
          return;
        }
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#ffffff";
      for (const p of particulas) {
        // Campo de fluxo suave + repulsão do mouse.
        const angulo = Math.sin(p.x * 0.004 + t * 0.0002) + Math.cos(p.y * 0.004);
        p.vx += Math.cos(angulo) * 0.02;
        p.vy += Math.sin(angulo) * 0.02;
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 150 && d > 0) {
          p.vx += (dx / d) * 0.6;
          p.vy += (dy / d) * 0.6;
        }
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.x = (p.x + p.vx + canvas.width) % canvas.width;
        p.y = (p.y + p.vy + canvas.height) % canvas.height;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (!reduzido) quadro = requestAnimationFrame(desenhar);
    };
    quadro = requestAnimationFrame(desenhar);

    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("pointermove", aoMover);
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("resize", redimensionar);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,color-mix(in_oklab,var(--color-azul)_10%,transparent),transparent_60%)]" />
      {/* Aurora: manchas de luz que se movem devagar atrás de tudo. */}
      <div className="aurora absolute inset-0">
        <span className="aurora-mancha aurora-1" />
        <span className="aurora-mancha aurora-2" />
        <span className="aurora-mancha aurora-3" />
      </div>
      <div ref={gradeRef} className="grade-magnetica absolute inset-0" />
      <canvas ref={canvasRef} className="absolute inset-0 opacity-20 mix-blend-screen" />
      {formas.map((f, i) => (
        <div
          key={i}
          ref={(el) => {
            formasRef.current[i] = el;
          }}
          className={clsx("absolute hidden rounded-md border border-azul/25 md:block", f.lado)}
          style={{ top: f.topo, width: f.tamanho, height: f.tamanho }}
        />
      ))}
    </div>
  );
}

/* =========================================================
   BARRA DE PROGRESSO DA ROLAGEM
   ========================================================= */
export function BarraProgresso() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const atualizar = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`;
    };
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    window.addEventListener("resize", atualizar);
    return () => {
      window.removeEventListener("scroll", atualizar);
      window.removeEventListener("resize", atualizar);
    };
  }, []);
  return (
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-[60] h-0.5">
      <div
        ref={ref}
        className="h-full origin-left scale-x-0 bg-azul shadow-[0_0_10px_var(--color-azul)]"
      />
    </div>
  );
}

/* =========================================================
   SELETOR DE COR DE DESTAQUE (canto inferior direito)
   ========================================================= */
const cores = [
  { nome: "Azul elétrico", valor: "#0056ff" },
  { nome: "Violeta", valor: "#6d4bff" },
  { nome: "Esmeralda", valor: "#10b981" },
  { nome: "Rosa", valor: "#f43f7a" },
  { nome: "Terracota", valor: "#e07252" },
];

export function SeletorCor() {
  const [aberto, setAberto] = useState(false);
  const [atual, setAtual] = useState(cores[0]!.valor);

  useEffect(() => {
    const salva = localStorage.getItem("cor-destaque");
    if (salva && cores.some((c) => c.valor === salva)) setAtual(salva);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--acento", atual);
  }, [atual]);

  const escolher = (valor: string) => {
    setAtual(valor);
    localStorage.setItem("cor-destaque", valor);
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-2 sm:right-6 sm:bottom-6">
      <div
        id="paleta-cores"
        hidden={!aberto}
        role="group"
        aria-label="Cor de destaque"
        className="vidro rounded-2xl p-2"
      >
        <ul className="flex gap-2">
          {cores.map((cor) => (
            <li key={cor.valor}>
              <button
                type="button"
                onClick={() => escolher(cor.valor)}
                aria-pressed={atual === cor.valor}
                title={cor.nome}
                className={clsx(
                  "block size-8 rounded-full ring-2 ring-offset-2 ring-offset-fundo transition-transform hover:scale-110",
                  atual === cor.valor ? "ring-white" : "ring-transparent",
                )}
                style={{ background: cor.valor }}
              >
                <span className="sr-only">{cor.nome}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <button
        type="button"
        onClick={() => setAberto((v) => !v)}
        aria-expanded={aberto}
        aria-controls="paleta-cores"
        className="vidro grid size-12 place-items-center rounded-full text-tinta transition-transform hover:scale-105"
      >
        <Icone nome="paleta" />
        <span className="sr-only">Trocar cor de destaque</span>
      </button>
    </div>
  );
}

/* =========================================================
   CURSOR AZUL + TOQUE
   No computador: ponto azul no cursor, um aro que o segue com
   atraso (e cresce sobre links e botões) e um brilho suave.
   Em qualquer aparelho: uma onda azul onde se clica ou toca.
   Com o cursor azul ativo, o cursor normal do sistema fica escondido.
   ========================================================= */
export function CursorAzul() {
  const ponto = useRef<HTMLDivElement>(null);
  const aro = useRef<HTMLDivElement>(null);
  const halo = useRef<HTMLDivElement>(null);
  const ondas = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (semMovimento()) return;
    const mouseFino = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const alvo = { x: -100, y: -100 };
    const atual = { x: -100, y: -100 };
    let quadro = 0;
    let visivel = false;

    const mostrar = (sim: boolean) => {
      if (visivel === sim) return;
      visivel = sim;
      for (const el of [ponto.current, aro.current, halo.current]) el?.classList.toggle("cursor-visivel", sim);
    };

    const mover = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      alvo.x = e.clientX;
      alvo.y = e.clientY;
      if (!visivel) {
        atual.x = alvo.x;
        atual.y = alvo.y;
      }
      mostrar(true);
      const sobreClicavel = !!(e.target as Element | null)?.closest?.("a, button, [role='button'], input, textarea, select, label, .acordeao-item");
      aro.current?.classList.toggle("cursor-sobre", sobreClicavel);
      if (ponto.current) ponto.current.style.transform = `translate3d(${alvo.x}px, ${alvo.y}px, 0)`;
    };

    const animar = () => {
      atual.x += (alvo.x - atual.x) * 0.18;
      atual.y += (alvo.y - atual.y) * 0.18;
      const t = `translate3d(${atual.x}px, ${atual.y}px, 0)`;
      if (aro.current) aro.current.style.transform = t;
      if (halo.current) halo.current.style.transform = t;
      quadro = requestAnimationFrame(animar);
    };

    const onda = (e: PointerEvent) => {
      const caixa = ondas.current;
      if (!caixa) return;
      const el = document.createElement("span");
      el.className = "onda-toque";
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      caixa.appendChild(el);
      el.addEventListener("animationend", () => el.remove(), { once: true });
      if (e.pointerType === "mouse") aro.current?.classList.add("cursor-apertado");
    };
    const soltar = () => aro.current?.classList.remove("cursor-apertado");
    const sair = () => mostrar(false);

    window.addEventListener("pointerdown", onda, { passive: true });
    window.addEventListener("pointerup", soltar, { passive: true });
    if (mouseFino) {
      // Esconde o cursor do sistema só quando o cursor azul está funcionando.
      document.documentElement.classList.add("cursor-proprio");
      window.addEventListener("pointermove", mover, { passive: true });
      document.documentElement.addEventListener("mouseleave", sair);
      quadro = requestAnimationFrame(animar);
    }
    return () => {
      document.documentElement.classList.remove("cursor-proprio");
      cancelAnimationFrame(quadro);
      window.removeEventListener("pointerdown", onda);
      window.removeEventListener("pointerup", soltar);
      window.removeEventListener("pointermove", mover);
      document.documentElement.removeEventListener("mouseleave", sair);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[65] overflow-hidden">
      <div ref={halo} className="cursor-halo" />
      <div ref={aro} className="cursor-aro" />
      <div ref={ponto} className="cursor-ponto" />
      <div ref={ondas} />
    </div>
  );
}

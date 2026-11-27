import type { ReactNode } from "react";
import clsx from "clsx";

/* ---------- Ícones (SVG embutido, sem bibliotecas) ---------- */
export function IconeExterno({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconeGithub({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 1.7a10.3 10.3 0 0 0-3.26 20.07c.52.1.71-.22.71-.5v-1.9c-2.88.62-3.49-1.22-3.49-1.22-.47-1.2-1.16-1.52-1.16-1.52-.94-.65.07-.63.07-.63 1.04.07 1.59 1.07 1.59 1.07.93 1.59 2.43 1.13 3.02.86.1-.67.36-1.13.66-1.39-2.3-.26-4.72-1.15-4.72-5.11 0-1.13.4-2.05 1.06-2.77-.1-.26-.46-1.3.1-2.72 0 0 .87-.28 2.84 1.06a9.8 9.8 0 0 1 5.18 0c1.97-1.34 2.83-1.06 2.83-1.06.57 1.42.21 2.46.1 2.72.67.72 1.06 1.64 1.06 2.77 0 3.97-2.42 4.85-4.73 5.1.37.32.71.96.71 1.94v2.88c0 .28.19.61.72.5A10.3 10.3 0 0 0 12 1.7Z" />
    </svg>
  );
}

export function IconeLinkedin({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9.5 9h3.83v1.64h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.75c0-1.37-.03-3.14-1.98-3.14-1.98 0-2.28 1.5-2.28 3.04V21h-4z" />
    </svg>
  );
}

export function IconeEmail({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect
        x="2.75"
        y="5"
        width="18.5"
        height="14"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m3.5 7 7.4 5.32a2 2 0 0 0 2.2 0L20.5 7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconeWhatsapp({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.83c0 1.94.52 3.76 1.42 5.32L2 22l4.98-1.58a9.8 9.8 0 0 0 5.06 1.4h.01c5.43 0 9.83-4.4 9.83-9.83 0-2.63-1.02-5.1-2.88-6.96A9.76 9.76 0 0 0 12.04 2Zm0 17.99h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.1.98 1-3.02-.2-.31a8.13 8.13 0 0 1-1.25-4.35c0-4.5 3.67-8.16 8.18-8.16 2.18 0 4.24.86 5.79 2.4a8.12 8.12 0 0 1 2.4 5.78c0 4.5-3.67 8-8.18 8Zm4.49-6.02c-.25-.13-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.15.16-.29.18-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.4 7.4 0 0 1-1.36-1.7c-.15-.24-.02-.37.11-.5.11-.11.25-.29.37-.44.12-.15.16-.25.25-.42.08-.16.04-.3-.02-.43-.06-.12-.56-1.35-.77-1.84-.2-.49-.4-.42-.56-.43h-.47c-.16 0-.43.06-.65.3-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.13.16 1.73 2.64 4.2 3.7.59.26 1.04.41 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

/* ---------- Cabeçalho de seção (número + título + linha) ---------- */
export function CabecalhoSecao({
  id,
  numero,
  titulo,
  chamada,
}: {
  id: string;
  numero: string;
  titulo: string;
  chamada?: ReactNode;
}) {
  return (
    <header data-reveal className="mb-12 lg:mb-16">
      <div className="flex items-center gap-4">
        <span className="num text-xs text-sinal">{numero}</span>
        <span className="h-px flex-1 bg-line sm:flex-none sm:w-16" />
        <span className="rotulo text-nevoa">Seção</span>
      </div>
      <h2
        id={id}
        className="mt-6 text-[clamp(2.25rem,6vw,4.25rem)] leading-[0.95] font-extrabold tracking-[-0.03em]"
      >
        {titulo}
      </h2>
      {chamada ? (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-nevoa sm:text-xl">
          {chamada}
        </p>
      ) : null}
    </header>
  );
}

/* ---------- Botões ---------- */
type BotaoProps = {
  href: string;
  children: ReactNode;
  variante?: "primario" | "secundario";
  externo?: boolean;
  className?: string;
};

export function Botao({
  href,
  children,
  variante = "primario",
  externo = false,
  className,
}: BotaoProps) {
  return (
    <a
      href={href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={clsx(
        "rotulo group inline-flex items-center gap-3 rounded-[3px] px-6 py-4 transition-colors duration-200",
        variante === "primario" &&
          "bg-violeta text-ink hover:bg-lilas focus-visible:bg-lilas",
        variante === "secundario" &&
          "border border-line text-papel hover:border-violeta hover:bg-panel",
        className,
      )}
    >
      {children}
      <IconeExterno className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

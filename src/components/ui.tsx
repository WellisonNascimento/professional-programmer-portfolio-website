import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";

/** Ordem na revelação em sequência ([data-revelar]). */
export const ordem = (n: number) => ({ "--ordem": n }) as CSSProperties;

/* ---------- Ícones (SVG embutido, sem bibliotecas) ---------- */
type IconeProps = { className?: string };

export function IconeExterno({ className = "h-4 w-4" }: IconeProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IconeGithub({ className = "h-5 w-5" }: IconeProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 1.7a10.3 10.3 0 0 0-3.26 20.07c.52.1.71-.22.71-.5v-1.9c-2.88.62-3.49-1.22-3.49-1.22-.47-1.2-1.16-1.52-1.16-1.52-.94-.65.07-.63.07-.63 1.04.07 1.59 1.07 1.59 1.07.93 1.59 2.43 1.13 3.02.86.1-.67.36-1.13.66-1.39-2.3-.26-4.72-1.15-4.72-5.11 0-1.13.4-2.05 1.06-2.77-.1-.26-.46-1.3.1-2.72 0 0 .87-.28 2.84 1.06a9.8 9.8 0 0 1 5.18 0c1.97-1.34 2.83-1.06 2.83-1.06.57 1.42.21 2.46.1 2.72.67.72 1.06 1.64 1.06 2.77 0 3.97-2.42 4.85-4.73 5.1.37.32.71.96.71 1.94v2.88c0 .28.19.61.72.5A10.3 10.3 0 0 0 12 1.7Z" />
    </svg>
  );
}

export function IconeLinkedin({ className = "h-5 w-5" }: IconeProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9.5 9h3.83v1.64h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.75c0-1.37-.03-3.14-1.98-3.14-1.98 0-2.28 1.5-2.28 3.04V21h-4z" />
    </svg>
  );
}

export function IconeEmail({ className = "h-5 w-5" }: IconeProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="2.75" y="5" width="18.5" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="m3.5 7 7.4 5.32a2 2 0 0 0 2.2 0L20.5 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconeWhatsapp({ className = "h-5 w-5" }: IconeProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.83c0 1.94.52 3.76 1.42 5.32L2 22l4.98-1.58a9.8 9.8 0 0 0 5.06 1.4h.01c5.43 0 9.83-4.4 9.83-9.83 0-2.63-1.02-5.1-2.88-6.96A9.76 9.76 0 0 0 12.04 2Zm0 17.99h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.1.98 1-3.02-.2-.31a8.13 8.13 0 0 1-1.25-4.35c0-4.5 3.67-8.16 8.18-8.16 2.18 0 4.24.86 5.79 2.4a8.12 8.12 0 0 1 2.4 5.78c0 4.5-3.67 8-8.18 8Zm4.49-6.02c-.25-.13-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.15.16-.29.18-.53.06a6.7 6.7 0 0 1-1.97-1.22 7.4 7.4 0 0 1-1.36-1.7c-.15-.24-.02-.37.11-.5.11-.11.25-.29.37-.44.12-.15.16-.25.25-.42.08-.16.04-.3-.02-.43-.06-.12-.56-1.35-.77-1.84-.2-.49-.4-.42-.56-.43h-.47c-.16 0-.43.06-.65.3-.22.25-.86.84-.86 2.05s.88 2.38 1 2.55c.13.16 1.73 2.64 4.2 3.7.59.26 1.04.41 1.4.52.59.19 1.12.16 1.55.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

/* ---------- Link (interno ou externo) ---------- */
type LinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  externo?: boolean;
  onClick?: () => void;
};

/** Abre em nova aba quando `externo` e avisa leitores de tela. */
export function Link({ href, children, className, externo, onClick }: LinkProps) {
  return (
    <a
      href={href}
      className={className}
      onClick={onClick}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {externo ? <span className="sr-only"> (abre em nova aba)</span> : null}
    </a>
  );
}

/* ---------- Cabeçalho de seção ("// EXPERTISE" + título) ---------- */
export function TituloSecao({
  id,
  rotulo,
  titulo,
  descricao,
  className,
}: {
  id: string;
  rotulo: string;
  titulo: ReactNode;
  descricao?: ReactNode;
  className?: string;
}) {
  return (
    <header className={clsx("max-w-2xl", className)}>
      <p className="rotulo" data-revelar style={ordem(0)}>
        // {rotulo}
      </p>
      <h2
        id={id}
        data-revelar
        style={ordem(1)}
        className="mt-3 text-[clamp(2rem,4vw,2.75rem)] leading-tight font-bold tracking-[-0.03em]"
      >
        {titulo}
      </h2>
      {descricao ? (
        <p data-revelar style={ordem(2)} className="mt-3 text-suave">
          {descricao}
        </p>
      ) : null}
    </header>
  );
}

/** Ícones de traço simples, desenhados em 24×24. */
const tracos = {
  codigo: "m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14",
  pasta: "M3 7.5A1.5 1.5 0 0 1 4.5 6H9l2 2h8.5A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z",
  camadas: "m12 3 9 5-9 5-9-5zM3 13l9 5 9-5",
  tela: "M3 5h18v11H3zM8 20h8M12 16v4",
  foguete: "M5 15c-1.5 1.5-2 4-2 6 2 0 4.5-.5 6-2M9 15l-3-3c2-6 7-9 14-9 0 7-3 12-9 14zM14.5 9.5h.01",
  ramo: "M6 3v12M18 9a3 3 0 1 0 0-.01M6 21a3 3 0 1 0 0-.01M18 12c0 4-6 3-12 6",
  maleta: "M4 8h16v11H4zM9 8V5h6v3M4 13h16",
  documento: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6",
  aspas: "M10 7H6a2 2 0 0 0-2 2v3h5v5H4M20 7h-4a2 2 0 0 0-2 2v3h5v5h-5",
  enviar: "M21 3 10 14M21 3l-7 18-4-7-7-4z",
  varinha: "m4 20 11-11M13 7l4 4M18 3v3M16.5 4.5h3M20 9v2M19 10h2M9 3v2M8 4h2",
  banco: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3ZM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  nuvem: "M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z",
  paleta: "M12 3a9 9 0 1 0 0 18c1.1 0 1.5-.9 1.5-1.6 0-1.4 1-2.4 2.4-2.4H18a3 3 0 0 0 3-3A9 9 0 0 0 12 3ZM7.5 11h.01M10 7.5h.01M14 7.5h.01",
} as const;

export type NomeIcone = keyof typeof tracos;

export function Icone({ nome, className = "h-5 w-5" }: { nome: NomeIcone; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d={tracos[nome]} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

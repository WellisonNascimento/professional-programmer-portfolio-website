import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";

/** Atraso de animação (usado pela classe .entrada). */
export const atraso = (ms: number) => ({ "--atraso": `${ms}ms` }) as CSSProperties;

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

/* ---------- Botões ---------- */
type Variante = "primario" | "secundario" | "claro";

const variantes: Record<Variante, string> = {
  primario:
    "bg-violeta text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.18),0_8px_20px_-8px_rgb(90_61_240/0.7)] hover:bg-violeta-escuro",
  secundario: "bg-superficie text-tinta ring-1 ring-linha hover:ring-tinta/35",
  claro: "bg-white text-tinta hover:bg-violeta-claro",
};

type BotaoProps = LinkProps & { variante?: Variante; icone?: ReactNode };

export function Botao({ variante = "primario", icone, className, children, ...link }: BotaoProps) {
  return (
    <Link
      {...link}
      className={clsx(
        "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-5.5 text-[0.9375rem] font-semibold",
        "transition-[background-color,box-shadow,translate] duration-200 ease-out hover:-translate-y-px active:translate-y-0",
        "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        variantes[variante],
        className,
      )}
    >
      {icone}
      {children}
    </Link>
  );
}

/* ---------- Janela de navegador (moldura das capturas) ---------- */
function enderecoCurto(url: string | null) {
  if (!url) return "";
  const { host, pathname } = new URL(url);
  return (host + pathname).replace(/\/$/, "");
}

type JanelaProps = {
  url: string | null;
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  prioridade?: boolean;
};

export function Janela({ url, src, alt, className, imgClassName, prioridade }: JanelaProps) {
  return (
    <div
      className={clsx(
        "overflow-hidden rounded-xl bg-superficie shadow-janela ring-1 ring-tinta/10",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-linha bg-barra px-3 py-2" aria-hidden="true">
        <span className="flex shrink-0 gap-1.5">
          <span className="size-2.5 rounded-full bg-[#ff6159]" />
          <span className="size-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="size-2.5 rounded-full bg-[#28c941]" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md bg-superficie px-2.5 py-0.5 text-center text-xs text-suave ring-1 ring-linha">
          {enderecoCurto(url)}
        </span>
        <span className="w-[2.625rem] shrink-0" />
      </div>
      <div className="overflow-hidden bg-linha">
        <img
          src={src}
          alt={alt}
          width={1366}
          height={768}
          decoding="async"
          loading={prioridade ? "eager" : "lazy"}
          fetchPriority={prioridade ? "high" : undefined}
          className={clsx("aspect-[16/9] w-full object-cover object-top", imgClassName)}
        />
      </div>
    </div>
  );
}

/* ---------- Cabeçalho de seção ---------- */
export function TituloSecao({
  id,
  titulo,
  descricao,
  claro = false,
}: {
  id: string;
  titulo: string;
  descricao?: ReactNode;
  claro?: boolean;
}) {
  return (
    <header className="max-w-2xl">
      <h2
        id={id}
        className="text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] font-bold tracking-[-0.03em]"
      >
        {titulo}
      </h2>
      {descricao ? (
        <p className={clsx("mt-4 text-lg", claro ? "text-white/75" : "text-suave")}>{descricao}</p>
      ) : null}
    </header>
  );
}

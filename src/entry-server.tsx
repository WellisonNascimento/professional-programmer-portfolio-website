import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

/** Usado só no build: gera o HTML da página para buscadores e prévias de link. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

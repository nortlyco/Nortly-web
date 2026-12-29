import { renderToString } from "react-dom/server";
import { PAGES } from "./pages";
export function render(path: string) {
  (globalThis as { __NT_PATH?: string; __NT_CC?: string }).__NT_PATH = path;
  (globalThis as { __NT_CC?: string }).__NT_CC = "ES";
  const R = PAGES[path];
  const C = R.component;
  const h = R.head();
  return { html: renderToString(<C />), head: h };
}
export const paths = Object.keys(PAGES);

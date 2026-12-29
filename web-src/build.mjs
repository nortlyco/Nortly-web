// Genera la web estática de nortly.co: una página HTML por pestaña + un JS.
// Uso: cd web-src && npm install && npm run build
import { build } from "esbuild";
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync, readdirSync, unlinkSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..");
const alias = {
  "@tanstack/react-router": join(here, "shims/router.ts"),
  "@tanstack/react-start/server": join(here, "shims/start-server.ts"),
  "@tanstack/react-start": join(here, "shims/start.ts"),
};
const common = { bundle: true, jsx: "automatic", alias, logLevel: "warning", define: { "process.env.NODE_ENV": '"production"' } };

// 1) JS del navegador
const out = await build({ ...common, entryPoints: [join(here, "src/client.tsx")], write: false, minify: true, format: "iife", target: "es2020", outfile: "app.js" });
const js = out.outputFiles[0].contents;
const hash = createHash("sha256").update(js).digest("hex").slice(0, 10);
const jsDir = join(root, "assets/web");
mkdirSync(jsDir, { recursive: true });
for (const f of readdirSync(jsDir)) if (/^app-.*\.js$/.test(f)) unlinkSync(join(jsDir, f));
writeFileSync(join(jsDir, `app-${hash}.js`), js);

// 2) Prerender de cada página
const ssr = join(here, ".ssr.mjs");
await build({ ...common, entryPoints: [join(here, "src/prerender.tsx")], outfile: ssr, platform: "node", format: "esm", external: ["react", "react-dom"] });
const { render, paths } = await import(pathToFileURL(ssr).href + "?" + Date.now());
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const OG = "https://d2ol7oe51mr4n9.cloudfront.net/user_3O6ru5htN7RLXi0OZ3hH9VOGTZ0/fda2d7c4-e13f-44ee-9cd2-6005056d6c83.webp";
for (const p of paths) {
  const { html, head } = render(p);
  const title = head.meta.find((m) => m.title).title;
  const desc = head.meta.find((m) => m.name === "description").content;
  const url = "https://nortly.co" + (p === "/" ? "/" : p);
  const robots = p === "/gracias" ? '<meta name="robots" content="noindex">' : "";
  const doc = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${robots}<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Nortly">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${OG}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${head.links.find((l) => l.rel === "stylesheet").href}">
<script>try{if(sessionStorage.getItem("nt-intro"))document.documentElement.classList.add("nt-seen")}catch(e){}</script>
<script defer src="/assets/analytics.js"></script>
</head>
<body>
<div id="root">${html}</div>
<script defer src="/assets/web/app-${hash}.js"></script>
</body>
</html>
`;
  const file = p === "/" ? join(root, "index.html") : join(root, p.slice(1), "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, doc);
  console.log("ok", p, Math.round(doc.length / 1024) + " KB");
}
if (existsSync(ssr)) unlinkSync(ssr);
console.log("js", `assets/web/app-${hash}.js`, Math.round(js.length / 1024) + " KB");

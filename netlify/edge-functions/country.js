// Añade el país del visitante (lo calcula Netlify a partir de la IP) a la página,
// para mostrar precios y datos de la calculadora de su mercado. No se guarda nada.
export default async (request, context) => {
  const res = await context.next();
  if (!(res.headers.get("content-type") || "").includes("text/html")) return res;
  const cc = (context.geo?.country?.code || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 2);
  const html = (await res.text()).replace('<html lang="es">', `<html lang="es" data-cc="${cc}">`);
  const headers = new Headers(res.headers);
  headers.delete("content-length");
  headers.set("cache-control", "private, no-store");
  return new Response(html, { status: res.status, headers });
};

export const config = { path: ["/", "/index.html", "/servicios", "/servicios/", "/como-funciona", "/como-funciona/", "/precios", "/precios/", "/garantias", "/garantias/", "/datos", "/datos/", "/preguntas", "/preguntas/", "/nosotros", "/nosotros/", "/agendar", "/agendar/", "/gracias", "/gracias/"] };

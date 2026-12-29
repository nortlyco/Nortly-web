import { createFileRoute } from "@tanstack/react-router";
import { getMarket } from "../components/market";
import { Arrow, Page, head, useMk, useT } from "../components/nortly";
import { Agenda, SEC_CSS } from "../components/sections";

export const Route = createFileRoute("/datos")({
  loader: () => getMarket(),
  head: () => head("Nortly Data · Empresas de tu mercado, en un Excel listo para vender", "Bases de datos de empresas por país y sector, de fuentes públicas y oficiales. Pide una muestra gratis de 50 empresas."),
  component: Datos,
});

const PAGE = `
.dh{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:56px;align-items:center;padding-top:72px;padding-bottom:110px}
.dh h1{margin:0 0 18px;font-size:clamp(40px,4.8vw,70px);line-height:.96}
.dimg{position:relative}
.dimg img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:4px;display:block}
.dimg .tag{position:absolute;left:-20px;bottom:40px;background:#151827;color:#F4F5F8;padding:16px 18px;border-radius:3px;box-shadow:0 30px 60px rgba(0,0,0,.35);font-size:14px}
.packs{border-bottom:1px solid rgba(255,255,255,.1)}
.pk{display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:8px 28px;align-items:baseline;padding:26px 0;border-top:1px solid rgba(255,255,255,.1)}
.pk .n{font-size:11px;color:#C9B8F5}
.pk b{display:block;font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:26px;font-weight:500;letter-spacing:-.03em;margin-bottom:4px}
.pk p{margin:0;font-size:15px;line-height:1.55;color:#A9AEBF;max-width:60ch}
.pk em{font-style:normal;font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:24px;white-space:nowrap}
.ds{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:48px;align-items:start}
.dform{background:#F4F2EC;color:#151827;padding:32px;display:flex;flex-direction:column;gap:12px;clip-path:polygon(0 0,calc(100% - 26px) 0,100% 26px,100% 100%,26px 100%,0 calc(100% - 26px))}
.dform .fld{color:#4A4F63}.dform .fld input{background:#fff;color:#151827;border-color:#DDD9CF}.dform .chk{color:#4A4F63}
.dform ul{margin:0 0 8px;padding:0;list-style:none;font-size:14px;line-height:1.9;color:#4A4F63}
.two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
@media (max-width:980px){.dh,.ds{grid-template-columns:1fr}.dimg .tag{left:12px}.pk{grid-template-columns:36px 1fr}.pk em{grid-column:2}}
`;

function Datos() {
  const { cc } = Route.useLoaderData();
  return (
    <Page cc={cc} extraCss={SEC_CSS + PAGE}>
      <DatosBody cc={cc} />
    </Page>
  );
}

function DatosBody({ cc }: { cc: string }) {
  const t = useT();
  const { mk, f } = useMk(cc);
  return (
    <>
      <section className="paper">
        <div className="w dh">
          <div className="rv">
            <p className="eb mo">{t("Nortly Data")}</p>
            <h1 className="fd">{t("Las empresas de tu mercado,") + " "}<em>{t("en un Excel listo para vender.")}</em></h1>
            <p className="lead">{t("Si tu equipo prefiere prospectar por su cuenta, te damos la materia prima: empresas verificadas y al día, de cualquier país y sector, de fuentes públicas y oficiales.")}</p>
            <div className="ctas" style={{ marginTop: "30px" }}>
              <a href="#muestra" className="btn-n"><span>{t("Pedir muestra gratis")}</span><Arrow /></a>
            </div>
          </div>
          <div className="dimg rv">
            <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3O6ru5htN7RLXi0OZ3hH9VOGTZ0/f1b709b4-c785-4851-9c3c-a7a3dc306266.webp" alt="Listado de empresas impreso con una fila marcada en violeta" />
            <div className="tag"><span className="mo" style={{ fontSize: "10px", color: "#C9B8F5" }}>{t("MUESTRA GRATIS")}</span><br />{t("50 empresas de tu mercado")}</div>
          </div>
        </div>
      </section>
      <section className="sec dark2 lift">
        <div className="w ds">
          <div className="packs rv">
            {[
              ["Base de datos por sector y país", "Todas las empresas de un sector en el país que elijas: nombre, web, sector, tamaño, ubicación, teléfono público y datos del registro mercantil.", t("desde") + " " + f(mk.d)],
              ["Mapa de mercado a medida", "Definimos contigo tu cliente ideal y te entregamos solo las empresas que encajan, ordenadas por potencial.", t("desde") + " " + f(mk.dm)],
              ["Limpieza y enriquecimiento", "Completamos y limpiamos la lista que ya tienes: webs, sectores, tamaños, empresas cerradas y duplicados.", f(mk.e) + " / 1.000"],
              ["Actualización mensual", "Cada mes te enviamos las empresas nuevas, los cambios y las bajas.", f(mk.u) + " / " + t("mes")],
            ].map(([b, p, e], i) => (
              <div key={b} className="pk"><span className="n mo">{"0" + (i + 1)}</span><div><b>{t(b)}</b><p>{t(p)}</p></div><em>{e}</em></div>
            ))}
            <p style={{ margin: "16px 0 0", fontSize: "12px", color: "#6B7080" }}>{t("Precios sin IVA para tu país. Solo datos de empresas, sin datos personales: cumple el RGPD.")}</p>
          </div>
          <form id="muestra" className="dform rv" name="datos" method="POST" action="/gracias" data-netlify="true" netlify-honeypot="bot-field">
            <input type="hidden" name="form-name" value="datos" />
            <input type="hidden" name="producto" value="muestra" />
            <p className="hp"><label>{"No rellenar"}<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
            <p className="fd" style={{ margin: 0, fontSize: "26px", lineHeight: 1.1 }}>{t("Pide una muestra gratis de 50 empresas.")}</p>
            <ul><li>{t("Fuentes oficiales y públicas")}</li><li>{t("En Excel o CSV, listo para tu CRM")}</li><li>{t("Tuyos para siempre, sin licencias")}</li></ul>
            <label className="fld">{t("Email de empresa")}<input type="email" name="email" required placeholder={t("nombre@empresa.com")} autoComplete="email" /></label>
            <div className="two">
              <label className="fld">{t("País")}<input type="text" name="paises" placeholder={t("Reino Unido")} /></label>
              <label className="fld">{t("Sector")}<input type="text" name="sector" placeholder={t("Logística")} /></label>
            </div>
            <label className="chk"><input type="checkbox" name="privacidad" value="si" required />{t("Acepto la") + " "}<a href="https://nortly.co/legal.html#privacidad" style={{ textDecoration: "underline" }}>{t("política de privacidad")}</a></label>
            <button type="submit" className="btn-n" style={{ alignSelf: "flex-start" }}><span>{t("Pedir muestra gratis")}</span><Arrow /></button>
          </form>
        </div>
      </section>
      <Agenda />
    </>
  );
}

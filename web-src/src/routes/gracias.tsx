import { createFileRoute } from "@tanstack/react-router";
import { getMarket } from "../components/market";
import { Arrow, Page, PageHead, head, useT } from "../components/nortly";
import { SEC_CSS } from "../components/sections";

export const Route = createFileRoute("/gracias")({
  loader: () => getMarket(),
  head: () => head("Gracias · Nortly", "Hemos recibido tus datos. Te contactamos el siguiente día laborable."),
  component: P,
});

function Back() {
  const t = useT();
  return (
    <section className="sec dark2" style={{ paddingTop: "0" }}>
      <div className="w"><div className="ctas"><a href="/" className="btn-n"><span>{t("Volver al inicio")}</span><Arrow /></a></div></div>
    </section>
  );
}

function P() {
  const { cc } = Route.useLoaderData();
  return (
    <Page cc={cc} extraCss={SEC_CSS}>
      <PageHead eb="Gracias" title="Recibido." em="Te contactamos muy pronto." lead="Hemos recibido tus datos. Te contactamos el siguiente día laborable, por el medio que elegiste." />
      <Back />
    </Page>
  );
}

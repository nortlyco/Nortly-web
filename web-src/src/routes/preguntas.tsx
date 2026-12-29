import { createFileRoute } from "@tanstack/react-router";
import { getMarket } from "../components/market";
import { Page, head, PageHead } from "../components/nortly";
import { SEC_CSS, Agenda, FAQ } from "../components/sections";

export const Route = createFileRoute("/preguntas")({
  loader: () => getMarket(),
  head: () => head("Preguntas frecuentes · Nortly", "Qué cuenta como reunión celebrada, legalidad por país, plazos y cómo empezar."),
  component: P,
});

function P() {
  const { cc } = Route.useLoaderData();
  return (
    <Page cc={cc} extraCss={SEC_CSS}>
      <PageHead eb="Preguntas" title="Lo que nos preguntan" em="antes de empezar." lead="Y si tu duda no está aquí, pregúntanos en una llamada de 20 minutos." />
      <FAQ cc={cc} head={false} />
      <Agenda />
    </Page>
  );
}

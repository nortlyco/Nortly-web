import { createFileRoute } from "@tanstack/react-router";
import { getMarket } from "../components/market";
import { Page, head, PageHead } from "../components/nortly";
import { SEC_CSS, Agenda, Calc, Pricing } from "../components/sections";

export const Route = createFileRoute("/precios")({
  loader: () => getMarket(),
  head: () => head("Precios · Nortly", "Pago por reunión celebrada o plan mensual con mínimo garantizado. Precios para tu país."),
  component: P,
});

function P() {
  const { cc } = Route.useLoaderData();
  return (
    <Page cc={cc} extraCss={SEC_CSS}>
      <PageHead eb="Precios" title="Pagas por reuniones," em="no por intentos." lead="Empieza por una reunión. Cuando funcione, pasa al plan mensual con mínimo garantizado." />
      <Pricing cc={cc} head={false} table />
      <Calc cc={cc} />
      <Agenda />
    </Page>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { getMarket } from "../components/market";
import { Page, head, PageHead } from "../components/nortly";
import { SEC_CSS, Agenda, FAQ, Guarantees } from "../components/sections";

export const Route = createFileRoute("/garantias")({
  loader: () => getMarket(),
  head: () => head("Garantías · Nortly", "Solo pagas reuniones celebradas, mínimo garantizado en el plan mensual y contacto legal en cada país. Todo por escrito."),
  component: P,
});

function P() {
  const { cc } = Route.useLoaderData();
  return (
    <Page cc={cc} extraCss={SEC_CSS}>
      <PageHead eb="Garantías" title="Todo por escrito," em="sin letra pequeña." lead="Lo que te prometemos está en el contrato." />
      <Guarantees head={false} />
      <FAQ cc={cc} />
      <Agenda />
    </Page>
  );
}

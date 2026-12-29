import { createFileRoute } from "@tanstack/react-router";
import { getMarket } from "../components/market";
import { Page, head, PageHead } from "../components/nortly";
import { SEC_CSS, Agenda, Services } from "../components/sections";

export const Route = createFileRoute("/servicios")({
  loader: () => getMarket(),
  head: () => head("Servicios · Nortly", "Pago por reunión, plan mensual gestionado, sistema de prospección para tu equipo y bases de datos de empresas."),
  component: P,
});

function P() {
  const { cc } = Route.useLoaderData();
  return (
    <Page cc={cc} extraCss={SEC_CSS}>
      <PageHead eb="Servicios" title="Todo lo que hacemos para" em="llenar tu agenda." lead="Reuniones con quien decide, un sistema de prospección para tu equipo o los datos de tu mercado." img="https://d2ol7oe51mr4n9.cloudfront.net/user_3O6ru5htN7RLXi0OZ3hH9VOGTZ0/14cbf41d-c0e6-4b61-9b7d-1ffcb995248f.webp" />
      <Services cc={cc} />
      <Agenda />
    </Page>
  );
}

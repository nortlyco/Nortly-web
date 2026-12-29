import { createFileRoute } from "@tanstack/react-router";
import { getMarket } from "../components/market";
import { Page, head, PageHead } from "../components/nortly";
import { SEC_CSS, Agenda, Story } from "../components/sections";

export const Route = createFileRoute("/como-funciona")({
  loader: () => getMarket(),
  head: () => head("Cómo funciona · Nortly", "De tu mercado a tu agenda en cuatro pasos: elegimos a quién venderle, contactamos con cada empresa, la reunión llega a tu agenda y tu equipo cierra la venta."),
  component: P,
});

function P() {
  const { cc } = Route.useLoaderData();
  return (
    <Page cc={cc} extraCss={SEC_CSS}>
      <PageHead eb="Cómo funciona" title="De tu mercado a tu agenda," em="en cuatro pasos." lead="Nosotros buscamos, contactamos y agendamos. Tu equipo se sienta con quien decide." img="https://d2ol7oe51mr4n9.cloudfront.net/user_3O6ru5htN7RLXi0OZ3hH9VOGTZ0/c71f64ee-7ce2-4350-830a-2bceb7632188.webp" />
      <Story head={false} />
      <Agenda />
    </Page>
  );
}

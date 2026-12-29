import { createFileRoute } from "@tanstack/react-router";
import { getMarket } from "../components/market";
import { Page, head } from "../components/nortly";
import { SEC_CSS, Agenda, Analysis } from "../components/sections";

export const Route = createFileRoute("/agendar")({
  loader: () => getMarket(),
  head: () => head("Contacto · Nortly", "Déjanos tus datos y cuándo prefieres que te contactemos. Te llamamos el siguiente día laborable."),
  component: P,
});

function P() {
  const { cc } = Route.useLoaderData();
  return (
    <Page cc={cc} extraCss={SEC_CSS}>
      <Agenda lift={false} h1 />
      <Analysis />
    </Page>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { getMarket } from "../components/market";
import { Page, head, PageHead } from "../components/nortly";
import { SEC_CSS, About, Agenda } from "../components/sections";

export const Route = createFileRoute("/nosotros")({
  loader: () => getMarket(),
  head: () => head("Nosotros · Nortly", "Nortly es una agencia de prospección B2B con sede en Barcelona, España. Operamos desde 2024 con empresas de varios países."),
  component: P,
});

function P() {
  const { cc } = Route.useLoaderData();
  return (
    <Page cc={cc} extraCss={SEC_CSS}>
      <PageHead eb="Nosotros" title="Desde Barcelona," em="para empresas de cualquier país." lead="Una agencia de prospección B2B que cobra por resultados." img="https://d2ol7oe51mr4n9.cloudfront.net/user_3O6ru5htN7RLXi0OZ3hH9VOGTZ0/14cbf41d-c0e6-4b61-9b7d-1ffcb995248f.webp" />
      <About />
      <Agenda />
    </Page>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { getMarket } from "../components/market";
import { Page, head } from "../components/nortly";
import { SEC_CSS, Agenda, Analysis, Calc, FAQ, Fit, Guarantees, Hero, Pricing, Risk, Story } from "../components/sections";

export const Route = createFileRoute("/")({
  loader: () => getMarket(),
  head: () => head("Nortly · Reuniones B2B con quien decide. Solo pagas las que se celebran.", "Encontramos a las empresas que pueden comprarte, contactamos con quien decide y te dejamos la reunión en la agenda. Pagas solo las reuniones celebradas."),
  component: P,
});

function P() {
  const { cc } = Route.useLoaderData();
  return (
    <Page cc={cc} extraCss={SEC_CSS}>
      <Hero cc={cc} />
      <Risk cc={cc} />
      <Calc cc={cc} />
      <Story />
      <Pricing cc={cc} />
      <Guarantees />
      <Analysis />
      <Fit />
      <FAQ cc={cc} />
      <Agenda />
    </Page>
  );
}

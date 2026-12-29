import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

export type MarketKey = "es" | "eu" | "uk" | "us";
export type Market = { cur: "EUR" | "GBP" | "USD"; m: number; mo: number; i: number; d: number; dm: number; e: number; u: number };

export const MARKETS: Record<MarketKey, Market> = {
  es: { cur: "EUR", m: 149, mo: 1990, i: 690, d: 490, dm: 790, e: 190, u: 290 },
  eu: { cur: "EUR", m: 290, mo: 2490, i: 990, d: 690, dm: 990, e: 290, u: 390 },
  uk: { cur: "GBP", m: 275, mo: 2490, i: 890, d: 590, dm: 890, e: 250, u: 350 },
  us: { cur: "USD", m: 350, mo: 3900, i: 1490, d: 790, dm: 1290, e: 350, u: 490 },
};

// Valores de partida de la calculadora por país (mismas cifras y fuentes que nortly.co).
export const COUNTRY: Record<string, { sal: number; ss: number; tools: number }> = {
  ES: { sal: 25000, ss: 32, tools: 250 },
  GB: { sal: 29500, ss: 15, tools: 200 },
  US: { sal: 51000, ss: 43, tools: 250 },
  IE: { sal: 32000, ss: 11.4, tools: 250 },
  NL: { sal: 36500, ss: 27.65, tools: 250 },
  FR: { sal: 38000, ss: 43, tools: 250 },
  DE: { sal: 36000, ss: 21, tools: 250 },
  IT: { sal: 36000, ss: 30, tools: 250 },
  MX: { sal: 13800, ss: 28, tools: 250 },
};
const TIER_DEFAULT: Record<MarketKey, string> = { es: "ES", eu: "FR", uk: "GB", us: "US" };
const EU_CC = "IE NL FR DE IT BE LU AT PT DK SE FI NO CH PL CZ SK HU SI HR RO BG GR CY MT EE LV LT IS LI MC".split(" ");

export function marketFor(cc: string): MarketKey {
  const c = (cc || "").toUpperCase();
  if (c === "GB") return "uk";
  if (c === "US" || c === "CA" || c === "PR") return "us";
  if (EU_CC.includes(c)) return "eu";
  return "es";
}
export function countryDefaults(cc: string) {
  return COUNTRY[(cc || "").toUpperCase()] || COUNTRY[TIER_DEFAULT[marketFor(cc)]];
}
export const getMarket = createServerFn({ method: "GET" }).handler(async () => {
  let cc = "";
  try {
    cc = (getRequestHeader("cf-ipcountry") || "").toUpperCase();
  } catch {
    cc = "";
  }
  return { cc: /^[A-Z]{2}$/.test(cc) && cc !== "XX" ? cc : "ES" };
});

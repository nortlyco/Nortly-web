import { Link } from "@tanstack/react-router";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { DICT } from "./i18n";
import { MARKETS, marketFor, type Market } from "./market";

export const CAL = "https://cal.com/nortly/20min";
export type To = "/" | "/servicios" | "/como-funciona" | "/precios" | "/garantias" | "/datos" | "/preguntas" | "/nosotros" | "/agendar";
export const LEGAL = "https://nortly.co/legal.html";
export const FONTS = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..700&family=Geist:wght@400..600&family=Geist+Mono:wght@400;500&display=swap";
export const head = (title: string, description: string) => ({
  meta: [{ title }, { name: "description", content: description }],
  links: [{ rel: "preconnect", href: "https://fonts.googleapis.com" }, { rel: "stylesheet", href: FONTS }],
});

export const CSS = `
body{margin:0;background:#07080D}
.nt{position:relative;font-family:'Geist',system-ui,sans-serif;color:#F4F5F8;background:#07080D;overflow-x:clip;-webkit-font-smoothing:antialiased}
.nt *{box-sizing:border-box}
.nt a{color:inherit;text-decoration:none}
.nt :focus-visible{outline:2px solid #C9B8F5;outline-offset:3px}
.fd{font-family:'Bricolage Grotesque','Geist',system-ui,sans-serif;font-weight:500;letter-spacing:-.035em;font-optical-sizing:auto}
.fd em{font-style:normal;color:#B9A4F0}
.paper .fd em{color:#6945B8}
.mo{font-family:'Geist Mono',ui-monospace,monospace;letter-spacing:.04em}
.w{max-width:1200px;margin:0 auto;padding:0 24px;position:relative}
.sec{padding:120px 0;position:relative}
.h2{margin:0;font-size:clamp(34px,4.2vw,58px);line-height:1}
.lead{font-size:17px;line-height:1.65;color:#A9AEBF;max-width:52ch;margin:18px 0 0}
.eb{margin:0 0 20px;font-size:11px;color:#C9B8F5;text-transform:uppercase}
.paper{background:#F4F2EC;color:#151827}
.paper .lead{color:#4A4F63}.paper .eb{color:#6945B8}
.dark2{background:#0D0F17}
/* section transitions: each block rises over the previous one */
.lift{position:relative;z-index:1;margin-top:-48px;border-radius:40px 40px 0 0}
@supports (animation-timeline:view()){
.lift{animation:liftIn linear both;animation-timeline:view();animation-range:entry 0% entry 70%}
@keyframes liftIn{from{transform:translateY(90px) scale(.955);border-radius:90px 90px 0 0}}
.rv{animation:fadeUp linear both;animation-timeline:view();animation-range:entry 0% entry 40%}
@keyframes fadeUp{from{opacity:0;transform:translateY(34px);filter:blur(6px)}}
}
.page{animation:pageIn .7s cubic-bezier(.2,.8,.2,1) both}
@keyframes pageIn{from{opacity:0;transform:translateY(18px)}}
.progress{position:fixed;left:0;top:0;height:2px;width:100%;background:#8B6BD9;z-index:120;transform-origin:0 50%;transform:scaleX(0);pointer-events:none}
/* intro */
.intro{position:fixed;inset:0;z-index:200;background:#07080D;display:grid;place-items:center;animation:introOut .9s cubic-bezier(.6,0,.2,1) 2.4s forwards;pointer-events:none}
.intro-logo{position:relative;width:min(220px,50vw);display:grid;place-items:center}
.intro-logo::before{content:"";position:absolute;inset:-60%;border-radius:50%;background:radial-gradient(circle,rgba(138,107,218,.45),rgba(105,69,184,.15) 40%,transparent 68%);animation:halo 2.6s ease-in-out infinite;filter:blur(10px)}
.intro-logo img{position:relative;width:100%;height:auto;animation:logoIn 1.2s cubic-bezier(.2,.8,.2,1) both,glow 2.6s ease-in-out 1.2s infinite}
@keyframes logoIn{from{opacity:0;transform:scale(.92);filter:blur(10px) drop-shadow(0 0 0 rgba(185,164,240,0))}to{opacity:1;transform:none;filter:blur(0) drop-shadow(0 0 18px rgba(185,164,240,.45))}}
@keyframes glow{0%,100%{filter:drop-shadow(0 0 18px rgba(185,164,240,.45)) drop-shadow(0 0 2px rgba(244,245,248,.5))}50%{filter:drop-shadow(0 0 40px rgba(138,107,218,.85)) drop-shadow(0 0 6px rgba(244,245,248,.8))}}
@keyframes halo{0%,100%{opacity:.55;transform:scale(.9)}50%{opacity:1;transform:scale(1.05)}}
@keyframes introOut{to{opacity:0;visibility:hidden}}
/* buttons */
.btn-n{position:relative;display:inline-flex;align-items:stretch;min-height:54px;background:#6945B8;color:#fff !important;font:500 15px 'Geist',system-ui,sans-serif;border:0;border-radius:3px;padding:0;cursor:pointer;overflow:hidden;transition:background .25s}
.btn-n>span{display:inline-flex;align-items:center;padding:0 22px;white-space:nowrap}
.btn-n .ar{display:inline-flex;align-items:center;justify-content:center;width:54px;background:#5A39A3;border-left:1px solid rgba(255,255,255,.18);font-style:normal}
.btn-n .ar svg{transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.btn-n:hover{background:#7650CC}.btn-n:hover .ar svg{transform:rotate(-45deg)}
.btn-n.sm{min-height:42px}.btn-n.sm .ar{width:42px}.btn-n.sm>span{padding:0 16px;font-size:14px}
.btn-l{position:relative;display:inline-flex;align-items:center;min-height:54px;padding:0 24px;background:#F4F5F8;color:#07080D !important;font:600 15px 'Geist',system-ui,sans-serif;border:0;border-radius:3px;cursor:pointer;transition:background .25s}
.btn-l::before,.btn-l::after{content:"";position:absolute;width:10px;height:10px;border:solid #8B6BD9;transition:all .3s cubic-bezier(.2,.8,.2,1)}
.btn-l::before{left:-4px;top:-4px;border-width:1px 0 0 1px}.btn-l::after{right:-4px;bottom:-4px;border-width:0 1px 1px 0}
.btn-l:hover{background:#fff}.btn-l:hover::before,.btn-l:hover::after{width:calc(100% + 8px);height:calc(100% + 8px)}
.paper .btn-l,.light .btn-l{background:#151827;color:#F4F5F8 !important}
.lnk{display:inline-flex;align-items:center;gap:8px;min-height:44px;color:#C9B8F5 !important;border-bottom:1px solid rgba(201,184,245,.4)}
.paper .lnk{color:#5A39A3 !important;border-color:rgba(90,57,163,.4)}
.ctas{display:flex;gap:14px;flex-wrap:wrap;align-items:center}
/* header */
.hd{position:sticky;top:0;z-index:90;background:rgba(7,8,13,.94);border-bottom:1px solid rgba(255,255,255,.07)}
.hd>.w{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:68px}
.logo{display:flex;align-items:center;gap:10px;min-height:44px}
.logo img:first-child{height:24px;width:auto}.logo img:last-child{height:19px;width:auto}
.nav{display:flex;gap:2px;font-size:14px;align-items:center}
.nav>a,.nav>button{min-height:44px;display:inline-flex;align-items:center;gap:6px;padding:0 9px;white-space:nowrap;color:#A9AEBF;background:none;border:0;font:inherit;cursor:pointer}
.nav>a:hover,.nav>button:hover,.nav>a.on{color:#F4F5F8}
.nav>button svg{transition:transform .25s}.nav>button[aria-expanded=true] svg{transform:rotate(180deg)}
.hd-r{display:flex;align-items:center;gap:14px}
.hd-free{font-size:14px;min-height:44px;display:inline-flex;align-items:center}
.mega{position:absolute;left:0;right:0;top:100%;background:#0C0E16;border-bottom:1px solid rgba(255,255,255,.1);box-shadow:0 40px 80px rgba(0,0,0,.6);animation:megaIn .3s cubic-bezier(.2,.8,.2,1)}
@keyframes megaIn{from{opacity:0;transform:translateY(-8px)}}
.mega .w{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) minmax(0,1.1fr);gap:6px 18px;padding-top:26px;padding-bottom:30px}
.mega a.it{display:block;padding:14px;border-radius:4px}.mega a.it:hover{background:rgba(255,255,255,.04)}
.mega a.it b{display:block;font-weight:500;margin-bottom:3px}.mega a.it span{font-size:13px;color:#8D93A8;line-height:1.45}
.mega a.it em{display:block;font-style:normal;font-size:12px;color:#C9B8F5;margin-top:6px}
.mega .hl{display:flex;flex-direction:column;justify-content:space-between;gap:14px;padding:22px;border-radius:4px;background:#F4F2EC;color:#151827}
.burger{display:none;width:44px;height:44px;border:1px solid rgba(255,255,255,.16);border-radius:3px;background:none;color:#F4F5F8;cursor:pointer}
.mnav{display:none}
@media (max-width:1380px){.hd-free{display:none !important}}
@media (max-width:1180px){.nav,.hd-free{display:none}.burger{display:inline-flex;align-items:center;justify-content:center}.hd .btn-n .ar{display:none}
.mnav{display:flex;flex-direction:column;padding:8px 24px 20px;border-top:1px solid rgba(255,255,255,.07)}.mnav a{min-height:48px;display:flex;align-items:center;border-bottom:1px solid rgba(255,255,255,.06);font-size:17px}}
/* footer */
.ft{border-top:1px solid rgba(255,255,255,.07);padding:64px 0 28px;font-size:14px;color:#8D93A8;position:relative;z-index:2;background:#07080D}
.ft-g{display:grid;grid-template-columns:2fr repeat(3,minmax(0,1fr));gap:28px}
.ft h4{margin:0 0 12px;color:#F4F5F8;font-size:14px;font-weight:500}
.ft a{display:block;line-height:2.2}.ft a:hover{color:#F4F5F8}
.ft-b{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-top:48px;padding-top:20px;border-top:1px solid rgba(255,255,255,.07);font-size:11px}
@media (max-width:820px){.ft-g{grid-template-columns:1fr 1fr}.ft-g>div:first-child{grid-column:1/-1}}
/* chat */
.fab{position:fixed;right:22px;bottom:22px;z-index:80;display:flex;flex-direction:column;align-items:flex-end;gap:12px}
.fab-b{display:flex;align-items:center;gap:10px;font:500 15px 'Geist',system-ui,sans-serif;color:#fff;background:#151827;border:1px solid rgba(201,184,245,.35);border-radius:999px;min-height:52px;padding:0 20px 0 16px;cursor:pointer;box-shadow:0 14px 34px rgba(0,0,0,.45)}
.chat{width:min(380px,calc(100vw - 44px));background:#0D0F17;border:1px solid rgba(255,255,255,.12);border-radius:14px;box-shadow:0 40px 80px rgba(0,0,0,.6);overflow:hidden}
.chat-h{display:flex;align-items:center;gap:12px;padding:14px 16px;border-bottom:1px solid rgba(255,255,255,.08)}
.chat-b{padding:16px;display:flex;flex-direction:column;gap:10px;max-height:320px;overflow-y:auto;font-size:14px;line-height:1.5}
.msg{max-width:86%;padding:10px 12px;border-radius:12px 12px 12px 3px;background:#1A1D2B;align-self:flex-start}
.msg.me{background:#6945B8;align-self:flex-end;border-radius:12px 12px 3px 12px}
.chips{display:flex;flex-wrap:wrap;gap:8px;padding:12px 16px 16px;border-top:1px solid rgba(255,255,255,.06)}
.chips button{font:500 13px 'Geist',system-ui,sans-serif;color:#C9B8F5;background:rgba(105,69,184,.12);border:1px solid rgba(139,107,217,.4);border-radius:999px;min-height:36px;padding:0 12px;cursor:pointer}
.x{width:44px;height:44px;border:0;background:none;color:#A9AEBF;font-size:22px;cursor:pointer}
/* forms */
.fld{display:flex;flex-direction:column;gap:6px;font-size:13px;color:#A9AEBF}
.fld input{font:15px 'Geist',system-ui,sans-serif;min-height:48px;padding:0 14px;border-radius:3px;border:1px solid rgba(255,255,255,.16);background:#07080D;color:#F4F5F8;width:100%}
.chk{display:flex;gap:10px;align-items:center;font-size:13px;color:#A9AEBF;min-height:44px}
.chk input{width:18px;height:18px;accent-color:#6945B8}
.hp{position:absolute;left:-9999px}
/* page head for inner tabs */
.ph{padding:96px 0 56px;position:relative;overflow:hidden}
.ph h1{margin:0;font-size:clamp(42px,5.4vw,78px);line-height:.96;max-width:16ch}
.ph .lead{font-size:18px}
.ph-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55;pointer-events:none}
.ph-veil{position:absolute;inset:0;background:linear-gradient(90deg,#07080D 30%,rgba(7,8,13,.4));pointer-events:none}
@media (max-width:820px){.sec{padding:84px 0}.lift{border-radius:26px 26px 0 0;margin-top:-30px}.ph{padding:64px 0 40px}}
@media (prefers-reduced-motion:reduce){.nt *{animation:none !important;transition:none !important}.intro{display:none}}
`;

export const LANG_CSS = `
.nt-seen .intro{display:none}
.lang{position:relative}
.lang>button{display:inline-flex;align-items:center;gap:8px;background:transparent;border:1px solid rgba(255,255,255,.16);border-radius:3px;color:#F4F5F8;font:500 12px 'Geist Mono',monospace;letter-spacing:.06em;min-height:40px;padding:0 10px;cursor:pointer}
.lang>button:hover{border-color:rgba(255,255,255,.32)}
.lang .chev{width:6px;height:6px;border-right:1.5px solid #A9AEBF;border-bottom:1.5px solid #A9AEBF;transform:translateY(-2px) rotate(45deg);margin-left:2px}
.flag{width:20px;height:14px;border-radius:2px;display:block;flex:0 0 auto;box-shadow:0 0 0 1px rgba(255,255,255,.14)}
.lang ul{position:absolute;right:0;top:calc(100% + 6px);margin:0;padding:6px;list-style:none;background:#0D0F17;border:1px solid rgba(255,255,255,.12);border-radius:4px;box-shadow:0 20px 40px rgba(0,0,0,.5);min-width:168px;z-index:60}
.lang li button{display:flex;align-items:center;gap:10px;width:100%;min-height:40px;padding:0 10px;background:none;border:0;border-radius:3px;color:#C4C8D4;font:400 14px 'Geist',system-ui,sans-serif;cursor:pointer;text-align:left}
.lang li button:hover,.lang li button[aria-selected=true]{background:rgba(185,164,240,.12);color:#F4F5F8}
@media (max-width:560px){.hd-r .btn-n.sm{display:none}}
.lang li b{font:500 11px 'Geist Mono',monospace;color:#8D93A8;margin-left:auto}
`;

export type Lang = "es" | "en" | "fr" | "it" | "de";
export const LANGS: Lang[] = ["es", "en", "fr", "it", "de"];
const LangCtx = createContext<Lang>("es");
export function useT() {
  const l = useContext(LangCtx);
  return (s: string) => (l === "es" ? s : (DICT[l] && DICT[l][s]) || s);
}
export function useMk(cc: string) {
  const l = useContext(LangCtx);
  const k = marketFor(cc);
  const mk = MARKETS[k];
  const f = (v: number) => money(v, mk.cur, l);
  return { k, mk, f };
}
export function money(v: number, cur: Market["cur"], l: Lang = "es") {
  const sep = l === "en" ? "," : l === "fr" ? "\u202f" : ".";
  const n = String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  if (cur === "GBP") return "£" + n;
  if (cur === "USD") return "$" + n;
  return l === "en" ? "€" + n : n + (l === "fr" ? "\u00a0€" : " €");
}
export function fill(s: string, v: Record<string, string>) {
  return s.replace(/\{(\w+)\}/g, (m, k: string) => (k in v ? v[k] : m));
}

const LANG_NAME: Record<Lang, string> = { es: "Español", en: "English", fr: "Français", it: "Italiano", de: "Deutsch" };
function Flag({ l }: { l: Lang }) {
  if (l === "es") return <svg className="flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="14" fill="#AA151B" /><rect y="3.5" width="20" height="7" fill="#F1BF00" /></svg>;
  if (l === "fr") return <svg className="flag" viewBox="0 0 21 14" aria-hidden="true"><rect width="7" height="14" fill="#002654" /><rect x="7" width="7" height="14" fill="#FFFFFF" /><rect x="14" width="7" height="14" fill="#CE1126" /></svg>;
  if (l === "it") return <svg className="flag" viewBox="0 0 21 14" aria-hidden="true"><rect width="7" height="14" fill="#009246" /><rect x="7" width="7" height="14" fill="#FFFFFF" /><rect x="14" width="7" height="14" fill="#CE2B37" /></svg>;
  if (l === "de") return <svg className="flag" viewBox="0 0 20 14" aria-hidden="true"><rect width="20" height="4.67" fill="#000000" /><rect y="4.67" width="20" height="4.67" fill="#DD0000" /><rect y="9.33" width="20" height="4.67" fill="#FFCE00" /></svg>;
  return (
    <svg className="flag" viewBox="0 0 60 30" preserveAspectRatio="none" aria-hidden="true">
      <clipPath id="ukc"><path d="M30 15h30v15zv15H0zH0V0zV0h30z" /></clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0l60 30m0-30L0 30" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M0 0l60 30m0-30L0 30" clipPath="url(#ukc)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v30M0 15h60" stroke="#FFFFFF" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}
function LangPick({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", off);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("mousedown", off); document.removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <div className="lang" ref={ref}>
      <button type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={t("Idioma") + ": " + LANG_NAME[lang]} onClick={() => setOpen(!open)}>
        <Flag l={lang} />{lang.toUpperCase()}<span className="chev" aria-hidden="true" />
      </button>
      {open && (
        <ul role="listbox" aria-label={t("Idioma")}>
          {LANGS.map((l) => (
            <li key={l}><button type="button" role="option" aria-selected={l === lang} onClick={() => { setLang(l); setOpen(false); }}><Flag l={l} />{LANG_NAME[l]}<b>{l.toUpperCase()}</b></button></li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Arrow() {
  return (
    <i className="ar" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M7 17 17 7M9 7h8v8" /></svg>
    </i>
  );
}

declare global { interface Window { __ntIntro?: boolean } }
function Intro() {
  const [show] = useState(() => {
    if (typeof window === "undefined") return true;
    try { return !sessionStorage.getItem("nt-intro"); } catch { return !window.__ntIntro; }
  });
  useEffect(() => { window.__ntIntro = true; try { sessionStorage.setItem("nt-intro", "1"); } catch { /* ignore */ } }, []);
  if (!show) return null;
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-logo"><img src="/logo-simbolo.png" alt="" width={640} height={450} /></div>
    </div>
  );
}

const NAV: [To, string][] = [["/como-funciona", "Cómo funciona"], ["/precios", "Precios"], ["/garantias", "Garantías"], ["/datos", "Nortly Data"], ["/preguntas", "Preguntas"], ["/nosotros", "Nosotros"]];

function Header({ cc, lang, setLang }: { cc: string; lang: Lang; setLang: (l: Lang) => void }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const { mk, f } = useMk(cc);
  const S: [To, string, string, string][] = [
    ["/precios", "Pago por reunión", "Para probar sin riesgo: un mercado y solo pagas las reuniones celebradas.", f(mk.m) + " / " + t("reunión")],
    ["/precios", "Plan mensual gestionado", "Hasta 3 países, reuniones sin límite y exclusividad en tu sector.", f(mk.mo) + " / " + t("mes")],
    ["/servicios", "¿Tienes equipo comercial?", "Montamos tu sistema de prospección. Tu equipo lo usa.", t("Desde") + " " + f(mk.i)],
    ["/datos", "¿Solo necesitas datos?", "Nortly Data: las empresas de tu mercado, en Excel.", t("Desde") + " " + f(mk.d)],
  ];
  const sel = <LangPick lang={lang} setLang={setLang} />;
  return (
    <header className="hd" onMouseLeave={() => setMega(false)}>
      <div className="w">
        <Link to="/" className="logo" aria-label={t("Nortly, inicio")}><img src="/assets/web/logo-symbol.png" alt="" /><img src="/assets/web/logo-text-paper.png" alt="Nortly" /></Link>
        <nav className="nav" aria-label={t("Principal")}>
          <button type="button" aria-expanded={mega} onClick={() => setMega(!mega)} onMouseEnter={() => setMega(true)}>{t("Servicios")}<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
          {NAV.map(([h, l]) => <Link key={h} to={h} activeProps={{ className: "on" }} onMouseEnter={() => setMega(false)}>{t(l)}</Link>)}
        </nav>
        <div className="hd-r">
          {sel}
          <Link to="/" hash="analisis" className="hd-free">{t("Análisis gratis")}</Link>
          <Link to="/agendar" className="btn-n sm"><span>{t("Te llamamos")}</span><Arrow /></Link>
          <button type="button" className="burger" aria-expanded={open} aria-label={t("Menú")} onClick={() => setOpen(!open)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">{open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}</svg>
          </button>
        </div>
      </div>
      {mega && (
        <div className="mega">
          <div className="w">
            {S.map(([h, b, s, p]) => <Link key={b} to={h} className="it" onClick={() => setMega(false)}><b>{t(b)}</b><span>{t(s)}</span><em>{p}</em></Link>)}
            <Link to="/" hash="analisis" className="hl" onClick={() => setMega(false)} style={{ gridColumn: "4", gridRow: "1 / span 2" }}>
              <span className="mo" style={{ fontSize: "10px", color: "#6945B8" }}>{t("GRATIS · EN 24 H")}</span>
              <span className="fd" style={{ fontSize: "26px", lineHeight: 1.1 }}>{t("Análisis de tu mercado antes de pagar nada.")}</span>
              <span style={{ fontWeight: 600, color: "#6945B8" }}>{t("Pídelo →")}</span>
            </Link>
          </div>
        </div>
      )}
      {open && (
        <nav className="mnav" aria-label={t("Menú móvil")}>
          <Link to="/servicios" onClick={() => setOpen(false)}>{t("Servicios")}</Link>
          {NAV.map(([h, l]) => <Link key={h} to={h} onClick={() => setOpen(false)}>{t(l)}</Link>)}
          <Link to="/" hash="analisis" onClick={() => setOpen(false)}>{t("Análisis gratis")}</Link>
          <Link to="/agendar" onClick={() => setOpen(false)}>{t("Te llamamos")}</Link>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className="ft">
      <div className="w">
        <div className="ft-g">
          <div>
            <Link to="/" className="logo" aria-label={t("Nortly, inicio")}><img src="/assets/web/logo-symbol.png" alt="" /><img src="/assets/web/logo-text-paper.png" alt="Nortly" /></Link>
            <p style={{ margin: "14px 0 0", maxWidth: "320px", lineHeight: 1.6 }}>{t("Reuniones B2B con quien decide. Desde Barcelona, para empresas de cualquier país.")}</p>
          </div>
          <div><h4>{t("Servicio")}</h4><Link to="/servicios">{t("Servicios")}</Link><Link to="/como-funciona">{t("Cómo funciona")}</Link><Link to="/precios">{t("Precios")}</Link><Link to="/datos">{"Nortly Data"}</Link></div>
          <div><h4>{t("Empresa")}</h4><Link to="/nosotros">{t("Nosotros")}</Link><Link to="/garantias">{t("Garantías")}</Link><Link to="/preguntas">{t("Preguntas")}</Link><a href="https://nortly.co/guia-email-b2b">{t("Guía legal email B2B")}</a></div>
          <div><h4>{t("Legal")}</h4><a href={LEGAL + "#aviso"}>{t("Aviso legal")}</a><a href={LEGAL + "#privacidad"}>{t("Privacidad")}</a><a href={LEGAL + "#cookies"}>{t("Cookies")}</a></div>
        </div>
        <div className="ft-b mo"><span>{t("© 2027 NORTLY · BARCELONA, ESPAÑA")}</span><span>{"LINKEDIN · INSTAGRAM · X · TIKTOK"}</span></div>
      </div>
    </footer>
  );
}

function Chat({ cc }: { cc: string }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<{ me: boolean; t: string }[]>([]);
  const { mk, f } = useMk(cc);
  const v = { M: f(mk.m), MO: f(mk.mo) };
  const QA: [string, string][] = [
    ["¿Cuánto cuesta?", "Desde {M} por reunión celebrada. El plan mensual cuesta {MO} e incluye reuniones sin límite, exclusividad en tu sector y un mínimo garantizado."],
    ["¿Es legal?", "Sí. Seguimos las reglas de cada país en el que trabajamos y usamos en cada mercado el canal que la ley permite."],
    ["¿Qué es una reunión celebrada?", "Una reunión con una persona que decide, que encaja con el perfil de cliente acordado y que se presenta. Solo cobramos esas."],
    ["¿En qué idioma son las llamadas?", "Nuestras llamadas son en español o en inglés. Contactamos con empresas en 5 idiomas."],
    ["¿Cómo empiezo?", "Déjanos tus datos y te llamamos el siguiente día laborable, o pide tu análisis y valoración gratis de tu empresa."],
  ];
  return (
    <div className="fab">
      {open && (
        <div className="chat" role="dialog" aria-label={t("Asistente de Nortly")}>
          <div className="chat-h"><img src="/assets/web/logo-symbol.png" alt="" style={{ height: "16px", width: "auto" }} /><b style={{ flex: 1, fontWeight: 500 }}>{t("Asistente Nortly")}</b><button type="button" className="x" aria-label={t("Cerrar chat")} onClick={() => setOpen(false)}>{"×"}</button></div>
          <div className="chat-b">
            <div className="msg">{t("Hola. ¿Qué quieres saber?")}</div>
            {msgs.map((m, i) => <div key={i} className={m.me ? "msg me" : "msg"}>{m.t}</div>)}
          </div>
          <div className="chips">
            {QA.map(([q, a]) => <button key={q} type="button" onClick={() => setMsgs((x) => x.concat([{ me: true, t: t(q) }, { me: false, t: fill(t(a), v) }]))}>{t(q)}</button>)}
            <Link to="/agendar" style={{ fontSize: "13px", color: "#A9AEBF", minHeight: "36px", display: "inline-flex", alignItems: "center" }}>{t("Hablar con una persona →")}</Link>
          </div>
        </div>
      )}
      <button type="button" className="fab-b" aria-expanded={open} onClick={() => setOpen(!open)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /></svg>{t("¿Preguntas?")}
      </button>
    </div>
  );
}

export function Page({ cc, children, extraCss = "" }: { cc: string; children: ReactNode; extraCss?: string }) {
  const bar = useRef<HTMLDivElement>(null);
  const [lang, setLangState] = useState<Lang>("es");
  useEffect(() => {
    let l: string = "es";
    try { l = localStorage.getItem("nortly-lang") || (navigator.language || "es").slice(0, 2); } catch { l = "es"; }
    if ((LANGS as string[]).includes(l)) setLangState(l as Lang);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const setLang = (l: Lang) => { setLangState(l); try { localStorage.setItem("nortly-lang", l); } catch { /* ignore */ } };
  useEffect(() => {
    const on = () => {
      const d = document.documentElement;
      const p = d.scrollTop / Math.max(1, d.scrollHeight - d.clientHeight);
      if (bar.current) bar.current.style.transform = "scaleX(" + p.toFixed(4) + ")";
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <LangCtx.Provider value={lang}>
      <div className="nt">
        <style>{CSS + LANG_CSS + extraCss}</style>
        <Intro />
        <div ref={bar} className="progress" aria-hidden="true" />
        <Header cc={cc} lang={lang} setLang={setLang} />
        <main className="page">{children}</main>
        <Footer />
        <Chat cc={cc} />
      </div>
    </LangCtx.Provider>
  );
}

export function PageHead({ eb, title, em, lead, img }: { eb: string; title: string; em?: string; lead: string; img?: string }) {
  const t = useT();
  return (
    <section className="ph">
      {img && <img src={img} alt="" aria-hidden="true" className="ph-bg" />}
      {img && <div className="ph-veil" aria-hidden="true" />}
      <div className="w">
        <p className="eb mo">{t(eb)}</p>
        <h1 className="fd">{t(title)}{em && <>{" "}<em>{t(em)}</em></>}</h1>
        <p className="lead">{t(lead)}</p>
      </div>
    </section>
  );
}

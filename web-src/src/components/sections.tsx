import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ChangeEvent, type MouseEvent as RMouseEvent } from "react";
import { countryDefaults } from "./market";
import { Arrow, fill, useMk, useT, type To } from "./nortly";

export const SEC_CSS = `
/* hero */
.hero{position:relative;overflow:hidden}
.hero-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:70% 50%;pointer-events:none}
.hero-veil{position:absolute;inset:0;background:linear-gradient(90deg,rgba(7,8,13,.96) 0%,rgba(7,8,13,.82) 42%,rgba(7,8,13,.35) 100%);pointer-events:none}
.hero>.w{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:40px;align-items:center;padding-top:56px;padding-bottom:104px}
.hero h1{margin:0 0 22px;font-size:clamp(42px,4.8vw,70px);line-height:.95}
.hero .sub{margin:0 0 32px;max-width:470px;font-size:17px;line-height:1.6;color:#A9AEBF}
.hero .eb{color:#A9AEBF;letter-spacing:.14em}
.proof{margin:24px 0 0;font-size:13px;color:#8D93A8}
.proof b{color:#F4F5F8;font-weight:500}
.scene{position:relative;height:580px;--mx:0;--my:0}
.ly{position:absolute;will-change:transform;transition:transform .4s cubic-bezier(.2,.8,.2,1)}
.ly-photo{right:0;top:0;width:84%;transform:translate3d(calc(var(--mx)*-10px),calc(var(--my)*-8px),0)}
.ly-photo img{display:block;width:100%;aspect-ratio:1/1;object-fit:cover;object-position:46% 50%;border-radius:4px}
.ly-photo .chair{position:absolute;right:14px;bottom:14px;background:#07080D;color:#F4F5F8;font-size:10px;letter-spacing:.12em;padding:8px 10px;border-left:2px solid #B9A4F0}
.ly-week{left:0;top:200px;width:210px;transform:translate3d(calc(var(--mx)*22px),calc(var(--my)*16px),0)}
.wk{background:#0D0F17;border:1px solid rgba(255,255,255,.12);border-radius:4px;padding:16px;box-shadow:0 30px 60px rgba(0,0,0,.55)}
.wk p{margin:0 0 12px;font-size:9px;letter-spacing:.12em;color:#8D93A8;display:flex;justify-content:space-between}
.wk ul{margin:0;padding:0;list-style:none;display:flex;flex-direction:column;gap:7px}
.wk li{display:grid;grid-template-columns:34px 1fr;gap:8px;align-items:center;font-size:10px;color:#5F6478}
.wk li span{height:26px;border:1px dashed rgba(255,255,255,.1);border-radius:3px;position:relative;overflow:hidden}
.wk li span i{position:absolute;inset:0;background:#6945B8;color:#fff;font-style:normal;font-size:11px;display:flex;align-items:center;padding:0 8px;transform-origin:0 50%;animation:slot .7s cubic-bezier(.2,.8,.2,1) both}
@keyframes slot{from{transform:scaleX(0);opacity:0}}
.ly-inv{left:10%;bottom:0;width:300px;transform:translate3d(calc(var(--mx)*40px),calc(var(--my)*28px),0)}
.inv{background:#F4F2EC;color:#151827;border-radius:4px;padding:20px;box-shadow:0 40px 80px rgba(0,0,0,.6);animation:invIn .9s cubic-bezier(.2,.8,.2,1) 3.6s both}
@keyframes invIn{from{opacity:0;transform:translateY(-26px) rotate(-3deg)}}
.inv .t{display:flex;justify-content:space-between;align-items:center;font-size:9px;letter-spacing:.12em;color:#6945B8;margin-bottom:12px}
.inv h4{margin:0 0 8px;font-size:20px;line-height:1.15}
.inv p{margin:0 0 4px;font-size:13px;color:#4A4F63}
.inv .b{display:flex;gap:8px;margin-top:14px}
.inv .b span{font-size:12px;font-weight:600;padding:8px 12px;border-radius:3px;border:1px solid rgba(21,24,39,.18)}
.inv .b span:first-child{background:#6945B8;color:#fff;border-color:#6945B8}
/* risk */
.risk{background:#0A0B12;border-top:1px solid rgba(255,255,255,.07);border-bottom:1px solid rgba(255,255,255,.07);position:relative;z-index:1}
.risk .w{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.risk div{padding:30px 24px 30px 0}
.risk div+div{padding-left:24px;border-left:1px solid rgba(255,255,255,.07)}
.risk b{display:block;font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:34px;font-weight:500;letter-spacing:-.03em;margin-bottom:4px}
.risk span{font-size:14px;color:#8D93A8}
/* calculator */
.calc-h{max-width:1000px;margin:0 auto 40px}
.calc{max-width:1000px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);background:#0D0F17;color:#F4F5F8;clip-path:polygon(0 0,calc(100% - 30px) 0,100% 30px,100% 100%,30px 100%,0 calc(100% - 30px))}
.calc-in{padding:34px;display:flex;flex-direction:column;gap:16px;border-right:1px solid rgba(255,255,255,.08);background-image:radial-gradient(rgba(255,255,255,.06) 1px,transparent 1px);background-size:18px 18px}
.cl{margin:0 0 4px;font-size:10px;letter-spacing:.12em;color:#C9B8F5}
.calc-in label{display:flex;flex-direction:column;gap:7px;font-size:13px;color:#A9AEBF}
.calc-in .lb{display:flex;justify-content:space-between;gap:12px}
.calc-in output{font-family:'Geist Mono',monospace;color:#F4F5F8}
.calc-in input[type=number]{font:500 16px 'Geist',system-ui,sans-serif;background:#07080D;color:#F4F5F8;border:1px solid rgba(255,255,255,.14);border-radius:3px;min-height:46px;padding:0 12px;width:100%}
.calc-in input[type=range]{width:100%;accent-color:#8B6BD9;min-height:28px}
.calc-out{padding:34px;display:flex;flex-direction:column;gap:22px}
.bars{display:flex;flex-direction:column;gap:14px}
.bar{display:grid;grid-template-columns:120px minmax(0,1fr);gap:8px 14px;align-items:center;font-size:13px;color:#A9AEBF}
.bar .tr{position:relative;height:44px;background:rgba(255,255,255,.035);border-radius:2px;overflow:hidden}
.bar .fl{position:absolute;left:0;top:0;bottom:0;background:#3B3F55;border-radius:2px;display:flex;align-items:center;justify-content:flex-end;padding:0 12px;transition:width .6s cubic-bezier(.2,.8,.2,1);min-width:96px}
.bar .fl b{font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:22px;font-weight:500;color:#F4F5F8;white-space:nowrap}
.bar.us{color:#F4F5F8}.bar.us .fl{background:#6945B8}
.ratio{display:flex;align-items:center;gap:16px;border-top:1px solid rgba(255,255,255,.08);border-bottom:1px solid rgba(255,255,255,.08);padding:18px 0}
.ratio b{font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:64px;line-height:.9;letter-spacing:-.04em;font-weight:500;color:#B9A4F0}
.ratio span{font-size:14px;line-height:1.45;color:#A9AEBF;max-width:240px}
.calc-out dl{margin:0}
.calc-out dl div{display:flex;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px dashed rgba(255,255,255,.1);font-size:14px}
.calc-out dt{color:#A9AEBF}.calc-out dd{margin:0;font-weight:600}
.calc-note{max-width:1000px;margin:18px auto 0;font-size:12px;line-height:1.65;color:#6B7080}
/* story */
.story-h{margin-bottom:24px}
.story{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:64px}
.stage{position:sticky;top:110px;height:calc(100vh - 160px);max-height:600px;min-height:460px}
.frame{position:absolute;inset:0;opacity:0;transform:translateY(26px) scale(.98);transition:opacity .6s cubic-bezier(.2,.8,.2,1),transform .6s cubic-bezier(.2,.8,.2,1);pointer-events:none}
.frame.on{opacity:1;transform:none}
.f-box{position:absolute;inset:0;border-radius:6px;overflow:hidden;background:#11131C;border:1px solid rgba(255,255,255,.08)}
.f-box>img{width:100%;height:100%;object-fit:cover}
.f-tag{position:absolute;left:16px;top:16px;font-size:10px;letter-spacing:.1em;color:#07080D;background:#C9B8F5;padding:5px 8px;z-index:2}
.f-card{position:absolute;background:#151827;border:1px solid rgba(255,255,255,.12);border-radius:4px;padding:16px;box-shadow:0 30px 60px rgba(0,0,0,.5);z-index:2}
.f-card .k{margin:0 0 6px;font-size:9px;letter-spacing:.1em;color:#C9B8F5}
.f-card .v{margin:0;font-size:14px;line-height:1.55;color:#C4C8D4}
.steps{display:flex;flex-direction:column}
.step{min-height:66vh;display:flex;flex-direction:column;justify-content:center;padding:40px 0;border-top:1px solid rgba(255,255,255,.08);opacity:.3;transition:opacity .4s}
.step.on{opacity:1}
.step .n{font-size:11px;letter-spacing:.1em;color:#C9B8F5;margin:0 0 16px}
.step h3{margin:0 0 12px;font-size:34px;line-height:1.02}
.step p{margin:0;font-size:16px;line-height:1.65;color:#A9AEBF;max-width:44ch}
.step .det{margin-top:18px;font-size:13px;color:#C4C8D4}
.inl{display:none}
.inl .frame{display:none}.inl .frame.on{display:block}
.cal{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;position:absolute;inset:60px 24px 24px}
.cal div{border:1px solid rgba(255,255,255,.08);border-radius:4px;padding:8px;font-size:10px;color:#5F6478;display:flex;flex-direction:column;gap:6px}
.cal span{border-radius:3px;padding:7px;font-size:11px;color:#F4F5F8;background:rgba(105,69,184,.25);border:1px solid #8B6BD9}
.cal span.s{background:#6945B8}
/* pricing */
.plans{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:20px;margin-top:52px;align-items:stretch}
.plan{padding:38px;display:flex;flex-direction:column;gap:18px;border-radius:4px}
.plan.a{background:#FFFFFF;color:#151827;border:1px solid #DDD9CF}
.plan.b{background:#151827;color:#F4F5F8}
.plan .tg{align-self:flex-start;font-size:10px;letter-spacing:.1em;padding:5px 9px;border-radius:2px}
.plan.a .tg{background:#151827;color:#F4F2EC}.plan.b .tg{background:#C9B8F5;color:#07080D}
.plan h3{margin:0;font-size:30px}
.price{margin:0;font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:70px;line-height:.9;letter-spacing:-.045em;font-weight:500}
.price small{display:block;margin-top:10px;font-family:'Geist',system-ui,sans-serif;font-size:15px;letter-spacing:0;opacity:.65;font-weight:400}
.plan ul{margin:0;padding:0;list-style:none;font-size:15px;line-height:1.5;flex-grow:1}
.plan li{padding:11px 0;border-top:1px solid rgba(21,24,39,.1);display:flex;gap:10px}
.plan.b li{border-color:rgba(255,255,255,.08)}
.plan li::before{content:"✓";color:#6945B8;font-weight:600}.plan.b li::before{color:#C9B8F5}
.plan.a .btn-l{background:#151827;color:#F4F5F8 !important}
.gbox{margin:0;padding:14px 16px;border-radius:3px;background:rgba(185,164,240,.1);border:1px solid rgba(185,164,240,.3);font-size:14px;color:#DCD2F7}
.extra{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px;margin-top:20px}
.extra a{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:22px 24px;border:1px solid #DDD9CF;border-radius:4px;transition:border-color .25s;background:rgba(255,255,255,.4)}
.extra a:hover{border-color:#6945B8}
.extra b{display:block;font-weight:500;font-size:16px}.extra span{font-size:14px;color:#4A4F63}
.extra em{font-style:normal;font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:24px;white-space:nowrap}
/* guarantees */
.gar{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:64px;align-items:start}
.contract{background:#F4F2EC;color:#151827;padding:40px 44px 34px;border-radius:2px;box-shadow:0 50px 100px rgba(0,0,0,.5);position:relative}
.contract .lhd{display:flex;justify-content:space-between;align-items:center;padding-bottom:18px;border-bottom:2px solid #151827;margin-bottom:24px}
.contract .lhd img:first-child{height:22px}.contract .lhd .wm{height:16px;margin-left:8px}
.contract .lhd span{font-size:10px;letter-spacing:.1em;color:#6B7080;text-align:right;line-height:1.5}
.contract h3{margin:0 0 22px;font-size:26px}
.cl-i{display:grid;grid-template-columns:44px 1fr;gap:12px;padding:16px 0;border-top:1px solid rgba(21,24,39,.12)}
.cl-i span{font-size:12px;color:#6945B8;padding-top:4px}
.cl-i b{display:block;font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:20px;font-weight:500;margin-bottom:3px;letter-spacing:-.02em}
.cl-i p{margin:0;font-size:14px;line-height:1.55;color:#4A4F63}
.sign{display:flex;justify-content:space-between;align-items:flex-end;margin-top:22px;padding-top:18px;border-top:1px solid rgba(21,24,39,.2)}
.sign small{display:block;font-size:10px;letter-spacing:.1em;color:#6B7080;margin-top:6px}
.seal{width:92px;height:92px;transform:rotate(-12deg)}
.mq{overflow:hidden;border-top:1px solid rgba(255,255,255,.07);border-bottom:1px solid rgba(255,255,255,.07);margin-top:96px}
.mq-t{display:flex;width:max-content;animation:mq 46s linear infinite}
.mq-t span{display:inline-flex;align-items:center;gap:14px;padding:18px 28px;font-family:'Geist Mono',monospace;font-size:11px;letter-spacing:.08em;color:#8D93A8;white-space:nowrap;border-right:1px solid rgba(255,255,255,.06)}
.mq-t b{font-weight:500;color:#F4F5F8}.mq-t em{font-style:normal;color:#C9B8F5}
@keyframes mq{to{transform:translateX(-50%)}}
/* analysis */
.ana{position:relative;overflow:hidden;background:#0D0F17;border:1px solid rgba(255,255,255,.08);border-radius:6px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
.ana-l{padding:56px}
.ana-l ol{margin:24px 0 28px;padding:0;list-style:none;counter-reset:a}
.ana-l li{counter-increment:a;display:flex;gap:14px;padding:12px 0;border-top:1px solid rgba(255,255,255,.08);font-size:15px;color:#C4C8D4}
.ana-l li::before{content:"0" counter(a);font-family:'Geist Mono',monospace;font-size:11px;color:#C9B8F5;padding-top:3px}
.ana form{display:flex;flex-direction:column;gap:12px;max-width:440px}
.col3{position:relative;min-height:520px}
.col3 img{position:absolute;object-fit:cover;border:6px solid #0D0F17;border-radius:4px;box-shadow:0 30px 60px rgba(0,0,0,.5)}
.col3 .c1{left:6%;top:16%;width:44%;aspect-ratio:3/4;transform:rotate(-3deg)}
.col3 .c2{left:34%;top:4%;width:40%;aspect-ratio:3/4;z-index:2}
.col3 .c3{right:4%;top:36%;width:38%;aspect-ratio:3/4;transform:rotate(4deg);z-index:3}
.col3 .lbl{position:absolute;left:8%;bottom:8%;z-index:4;font-size:10px;letter-spacing:.1em;color:#07080D;background:#C9B8F5;padding:6px 9px}
/* fit */
.fit{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:20px}
.fit>div{padding:40px;border-radius:4px}
.fit .y{background:#F4F2EC;color:#151827}.fit .n{border:1px dashed rgba(255,255,255,.18);color:#8D93A8}
.fit h3{margin:0 0 18px;font-size:30px}
.fit ul{margin:0;padding:0;list-style:none;font-size:16px;line-height:1.5}
.fit li{padding:12px 0;border-top:1px solid rgba(21,24,39,.1);display:flex;gap:12px}
.fit .n li{border-color:rgba(255,255,255,.08)}
/* faq */
.faq{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:64px}
.qa{border-top:1px solid rgba(255,255,255,.1)}
.qa button{display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;font:500 18px 'Geist',system-ui,sans-serif;color:#F4F5F8;background:none;border:0;border-bottom:1px solid rgba(255,255,255,.1);text-align:left;min-height:70px;padding:0;cursor:pointer}
.qa .sg{width:28px;height:28px;border:1px solid rgba(255,255,255,.16);border-radius:3px;display:inline-flex;align-items:center;justify-content:center;color:#C9B8F5;flex:0 0 auto}
.qa p{margin:0;padding:18px 0 24px;font-size:16px;line-height:1.65;color:#A9AEBF;border-bottom:1px solid rgba(255,255,255,.1);max-width:62ch}
/* agenda */
.agenda{display:grid;grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr);gap:48px;align-items:start}
.cal-inline{width:100%;min-height:600px;border-radius:6px;overflow:auto;background:#0A0B12;border:1px solid rgba(255,255,255,.08)}
.agenda ul{margin:28px 0 0;padding:0;list-style:none}
.agenda li{padding:14px 0;border-top:1px solid rgba(255,255,255,.08);font-size:15px;color:#C4C8D4;display:flex;gap:12px}
.agenda li b{font-family:'Geist Mono',monospace;font-size:11px;color:#C9B8F5;padding-top:3px;font-weight:400}
/* services list */
.svc{border-bottom:1px solid #DDD9CF;margin-top:40px}
.svc a{display:grid;grid-template-columns:56px minmax(0,1fr) auto 40px;gap:8px 28px;align-items:center;padding:28px 0;border-top:1px solid #DDD9CF;transition:padding .3s}
.svc a:hover{padding-left:12px}
.svc .n{font-size:11px;color:#6945B8}
.svc b{display:block;font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:28px;font-weight:500;letter-spacing:-.03em;margin-bottom:4px}
.svc p{margin:0;font-size:15px;line-height:1.55;color:#4A4F63;max-width:62ch}
.svc em{font-style:normal;font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:22px;white-space:nowrap}
.svc i{font-style:normal;color:#6945B8;font-size:22px}
/* about */
.about{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:64px;align-items:center}
.about .mark{aspect-ratio:1;display:grid;place-items:center;background:#0D0F17;border:1px solid rgba(255,255,255,.08);border-radius:6px;position:relative;overflow:hidden}
.about .mark img{width:58%;height:auto;position:relative}
.about .mark::before{content:"";position:absolute;inset:-20%;background:radial-gradient(circle,rgba(138,107,218,.28),transparent 60%)}
.about p.t{font-size:19px;line-height:1.65;color:#C4C8D4;margin:0 0 18px;max-width:58ch}
.facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin-top:36px;border-top:1px solid rgba(255,255,255,.1)}
.facts div{padding:20px 16px 0 0}
.facts b{display:block;font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:26px;font-weight:500;letter-spacing:-.03em}
.facts span{font-size:13px;color:#8D93A8}
@media (max-width:980px){
.hero>.w{grid-template-columns:1fr;padding-top:36px}
.scene{height:520px;max-width:520px;width:100%;margin:0 auto}.ly-photo{width:88%}.ly-week{width:180px;top:170px}.ly-inv{width:260px;left:0}
.risk .w{grid-template-columns:1fr 1fr}.risk div:nth-child(3){padding-left:0;border-left:0}.risk div{border-bottom:1px solid rgba(255,255,255,.07)}
.story{grid-template-columns:1fr}.stage{display:none}.step{min-height:0;opacity:1}.inl{display:block;position:relative;height:340px;margin-bottom:24px}.inl .frame{opacity:1;transform:none}
.calc,.plans,.extra,.gar,.ana,.fit,.faq,.agenda,.about{grid-template-columns:1fr}.calc-in{border-right:0;border-bottom:1px solid rgba(255,255,255,.08);padding:24px}.calc-out{padding:24px}.bar{grid-template-columns:1fr}
.ana-l{padding:32px 24px}.col3{min-height:380px}.contract{padding:30px 22px}.svc a{grid-template-columns:36px 1fr}.svc em{grid-column:2}.svc i{display:none}.facts{grid-template-columns:1fr 1fr}.about .mark{max-width:220px}
}
.plan.b{position:relative;box-shadow:0 0 0 1px #6945B8 inset}
.p-eff{margin:0;font-size:14px;color:#BFC5D3}
.thr{margin:0;padding:12px 14px;border-left:2px solid #B9A4F0;background:rgba(185,164,240,.08);font-size:14px;color:#E4DCFA}
.cmp-t{width:100%;border-collapse:collapse;margin-top:40px;font-size:14px;background:#fff;border:1px solid #DDD9CF}
.cmp-t th,.cmp-t td{padding:14px 18px;text-align:left;border-top:1px solid #EEEAE0;vertical-align:top;line-height:1.45}
.cmp-t thead th{background:#151827;color:#F4F5F8;font-weight:500;border:0}
.cmp-t thead th:last-child{background:#6945B8}
.cmp-t td:first-child{color:#6B7080;width:22%}
.cmp-t td:last-child{font-weight:500;background:rgba(105,69,184,.05)}
.rec{margin:0;display:flex;justify-content:space-between;gap:12px;align-items:center;padding:14px 16px;border-radius:3px;background:rgba(185,164,240,.1);border:1px solid rgba(185,164,240,.3);font-size:14px;color:#C4C8D4}
.rec b{color:#E4DCFA;font-weight:600}
.agenda2-h{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px 48px;align-items:end;margin-bottom:32px}
.agenda2-h ul{margin:0;padding:0;list-style:none}
.agenda2-h li{padding:10px 0;border-top:1px solid rgba(255,255,255,.08);font-size:15px;color:#C4C8D4;display:flex;gap:12px}
.agenda2-h li b{font-family:'Geist Mono',monospace;font-size:11px;color:#C9B8F5;padding-top:3px;font-weight:400}
.cal-wrap{background:#0A0B12;border:1px solid rgba(255,255,255,.08);border-radius:6px;padding:8px;max-width:1000px;margin:0 auto}
.cal-wrap .cal-inline{width:100%;min-height:520px;max-height:640px;overflow:auto;border:0;background:none}
.cal-note{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;max-width:1000px;margin:14px auto 0;font-size:13px;color:#8D93A8}
#analisis,#contacto,#calculadora,#precios,#garantias,#preguntas,#como{scroll-margin-top:72px}
.ana2-h{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:24px 56px;align-items:end;margin-bottom:36px}
.ana-g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid rgba(255,255,255,.1);border-left:1px solid rgba(255,255,255,.1);margin-bottom:28px}
.ana-g div{padding:24px 22px 26px;border-right:1px solid rgba(255,255,255,.1);border-bottom:1px solid rgba(255,255,255,.1);transition:background .25s}
.ana-g div:hover{background:rgba(185,164,240,.05)}
.ana-g span{display:block;font-size:11px;color:#C9B8F5;margin-bottom:14px}
.ana-g b{display:block;font-family:'Bricolage Grotesque',system-ui,sans-serif;font-size:19px;font-weight:500;letter-spacing:-.02em;margin-bottom:8px;color:#F4F5F8}
.ana-g p{margin:0;font-size:14px;line-height:1.55;color:#A9AEBF}
.ana-free{display:flex;align-items:center;gap:18px;margin:0 0 24px;padding-bottom:22px;border-bottom:1px solid rgba(255,255,255,.08)}
.ana-free b{font-size:56px;line-height:.9;letter-spacing:-.04em;font-weight:500;color:#B9A4F0;white-space:nowrap}
.ana-free span{font-size:15px;line-height:1.55;color:#C4C8D4;max-width:40ch}
.two2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.ctc{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:56px;align-items:start}
.ctc-s{margin:28px 0 0;padding:0;list-style:none}
.ctc-s li{padding:14px 0;border-top:1px solid rgba(255,255,255,.08);font-size:15px;color:#C4C8D4;display:flex;gap:12px}
.ctc-s li b{font-family:'Geist Mono',monospace;font-size:11px;color:#C9B8F5;padding-top:3px;font-weight:400}
.ctc-n{margin:18px 0 0;font-size:13px;color:#8D93A8}
.ctc-f{background:#0D0F17;border:1px solid rgba(255,255,255,.08);border-radius:6px;padding:32px;display:flex;flex-direction:column;gap:16px}
.ctc-f textarea{font:15px 'Geist',system-ui,sans-serif;padding:12px 14px;border-radius:3px;border:1px solid rgba(255,255,255,.16);background:#07080D;color:#F4F5F8;width:100%;resize:vertical}
.opt{border:0;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:8px}
.opt legend{font-size:13px;color:#A9AEBF;margin-bottom:8px;padding:0}
.opt label{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border:1px solid rgba(255,255,255,.16);border-radius:3px;font-size:14px;color:#C4C8D4;cursor:pointer;transition:border-color .2s,background .2s}
.opt label:hover{border-color:rgba(255,255,255,.32)}
.opt label.on{border-color:#8B6BD9;background:rgba(105,69,184,.18);color:#F4F5F8}
.opt input{position:absolute;opacity:0;width:1px;height:1px}
.opt label:focus-within{outline:2px solid #B9A4F0;outline-offset:2px}
.ctc-h{margin:0;font-size:12px;color:#6B7080}
@media (max-width:980px){.ana2-h,.ctc{grid-template-columns:1fr}.ana-g{grid-template-columns:1fr 1fr}.two2{grid-template-columns:1fr}.ctc-f{padding:22px}.ana-free b{font-size:44px}}
@media (max-width:560px){.ana-g{grid-template-columns:1fr}}
@media (max-width:980px){.agenda2-h{grid-template-columns:1fr}.cmp-t{font-size:13px}.cmp-t th,.cmp-t td{padding:10px}}
`;

/* ---------- hero ---------- */
export function Hero({ cc }: { cc: string }) {
  const t = useT();
  const { mk, f } = useMk(cc);
  const sceneRef = useRef<HTMLDivElement>(null);
  const wRef = useRef<HTMLDivElement>(null);
  const onMove = (e: RMouseEvent<HTMLDivElement>) => {
    const b = wRef.current?.getBoundingClientRect();
    const s = sceneRef.current;
    if (!b || !s) return;
    s.style.setProperty("--mx", (((e.clientX - b.left) / b.width) * 2 - 1).toFixed(3));
    s.style.setProperty("--my", (((e.clientY - b.top) / b.height) * 2 - 1).toFixed(3));
  };
  const days: [string, string, number][] = [["LUN", "", 0], ["MAR", "10:00 · CEO", 2.9], ["MIÉ", "", 0], ["JUE", "10:00 · COO", 3.3], ["VIE", "12:30 · Head of Sales", 3.7]];
  return (
    <section className="hero">
      <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3O6ru5htN7RLXi0OZ3hH9VOGTZ0/14cbf41d-c0e6-4b61-9b7d-1ffcb995248f.webp" alt="" aria-hidden="true" className="hero-bg" />
      <div className="hero-veil" aria-hidden="true" />
      <div className="w" ref={wRef} onMouseMove={onMove}>
        <div>
          <p className="eb mo">{t("Prospección B2B con revisión humana")}</p>
          <h1 className="fd">{t("Reuniones con quien decide.") + " "}<em>{t("Solo pagas las que se celebran.")}</em></h1>
          <p className="sub">{t("Encontramos a las empresas que pueden comprarte, contactamos con la persona que decide y te dejamos la reunión en la agenda.")}</p>
          <div className="ctas">
            <Link to="/agendar" className="btn-n"><span>{t("Te llamamos")}</span><Arrow /></Link>
            <Link to="/" hash="analisis" className="btn-l">{t("Pide tu análisis gratis")}</Link>
          </div>
          <p className="proof">{fill(t("Desde {M} por reunión celebrada."), { M: f(mk.m) })}</p>
        </div>
        <div className="scene" ref={sceneRef} aria-hidden="true">
          <div className="ly ly-photo"><img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3O6ru5htN7RLXi0OZ3hH9VOGTZ0/419e5f79-b57c-412d-8426-80de58f99df9.webp" alt="" /><span className="chair mo">{t("REUNIÓN CON QUIEN DECIDE")}</span></div>
          <div className="ly ly-week"><div className="wk"><p className="mo"><span>{t("TU SEMANA")}</span><span>{t("EJEMPLO")}</span></p>
            <ul>{days.map(([d, x, delay]) => <li key={d}><b className="mo" style={{ fontWeight: 400 }}>{t(d)}</b><span>{x && <i style={{ animationDelay: delay + "s" }}>{x}</i>}</span></li>)}</ul>
          </div></div>
          <div className="ly ly-inv"><div className="inv">
            <div className="t mo"><span>{t("NUEVA REUNIÓN")}</span><span>{t("EJEMPLO")}</span></div>
            <h4 className="fd">{t("Reunión con la Directora de Operaciones")}</h4>
            <p>{t("Jueves · 10:00 a 10:30")}</p>
            <p>{t("Logística · 180 empleados · Madrid")}</p>
            <div className="b"><span>{t("Aceptar")}</span><span>{t("Ver ficha")}</span></div>
          </div></div>
        </div>
      </div>
    </section>
  );
}

export function Risk({ cc }: { cc: string }) {
  const t = useT();
  const { mk, f } = useMk(cc);
  return (
    <section className="risk" aria-label={t("Lo esencial")}>
      <div className="w">
        <div><b>{f(mk.m)}</b><span>{t("solo por reunión celebrada")}</span></div>
        <div><b>{"100 %"}</b><span>{t("de contactos revisados por una persona")}</span></div>
        <div><b>{"13"}</b><span>{t("países, cada uno con su canal legal")}</span></div>
        <div><b>{"24 h"}</b><span>{t("para tu análisis de mercado gratis")}</span></div>
      </div>
    </section>
  );
}

/* ---------- calculator ---------- */
type K = "sal" | "ss" | "tools" | "mtg" | "val" | "rate";
export function Calc({ cc, lift = true }: { cc: string; lift?: boolean }) {
  const t = useT();
  const { mk, f } = useMk(cc);
  const d0 = countryDefaults(cc);
  const [c, setC] = useState({ sal: d0.sal, ss: d0.ss, tools: d0.tools, mtg: 10, val: 6000, rate: 15 });
  const P = mk.m;
  const month = (c.sal * (1 + c.ss / 100)) / 12 + c.tools;
  const mtgs = c.mtg * 9 + c.mtg * 0.5 * 3;
  const cpm = mtgs > 0 ? (month * 12) / mtgs : 0;
  const sales = mtgs * (c.rate / 100) * c.val;
  const top = Math.max(cpm, P) || 1;
  const thr = Math.ceil(mk.mo / mk.m);
  const sym = mk.cur === "GBP" ? "£" : mk.cur === "USD" ? "$" : "€";
  const fields: [K, string, number, number, number, boolean][] = [
    ["sal", fill(t("Salario bruto anual del comercial ({C})"), { C: sym }), 10000, 120000, 500, false],
    ["ss", t("Cargas sociales de la empresa (%)"), 0, 50, 0.1, false],
    ["tools", fill(t("Herramientas al mes ({C})"), { C: sym }), 0, 2000, 10, false],
    ["mtg", t("Reuniones al mes cuando ya rinde"), 2, 30, 1, true],
    ["val", fill(t("Valor medio de un cliente ({C})"), { C: sym }), 500, 100000, 500, false],
    ["rate", t("Reuniones que acaban en venta"), 1, 50, 1, true],
  ];
  const set = (k: K) => (e: ChangeEvent<HTMLInputElement>) => setC((o) => ({ ...o, [k]: Math.max(0, Number(e.target.value) || 0) }));
  return (
    <section id="calculadora" className={"sec paper" + (lift ? " lift" : "")}>
      <div className="w">
        <div className="calc-h rv"><p className="eb mo">{t("Haz la cuenta")}</p><h2 className="h2 fd">{t("¿Cuánto te cuesta hoy") + " "}<em>{t("cada reunión?")}</em></h2><p className="lead">{t("Compara un comercial propio con pagar solo por reunión celebrada. Los valores de partida son los de tu país; cámbialos por los tuyos.")}</p></div>
        <div className="calc rv">
          <div className="calc-in">
            <p className="cl mo">{t("TUS NÚMEROS")}</p>
            {fields.map(([k, label, min, max, st, rng]) => (
              <label key={k}><span className="lb"><span>{label}</span>{rng && <output>{k === "rate" ? c[k] + " %" : c[k]}</output>}</span>
                {rng ? <input type="range" min={min} max={max} step={st} value={c[k]} onChange={set(k)} /> : <input type="number" inputMode="decimal" min={min} max={max} step={st} value={c[k]} onChange={set(k)} />}
              </label>
            ))}
          </div>
          <div className="calc-out">
            <p className="cl mo">{t("COSTE POR REUNIÓN · PRIMER AÑO")}</p>
            <div className="bars">
              <div className="bar"><span>{t("Comercial propio")}</span><div className="tr"><div className="fl" style={{ width: ((cpm / top) * 100).toFixed(1) + "%" }}><b>{f(cpm)}</b></div></div></div>
              <div className="bar us"><span>{"Nortly"}</span><div className="tr"><div className="fl" style={{ width: ((P / top) * 100).toFixed(1) + "%" }}><b>{f(P)}</b></div></div></div>
            </div>
            <div className="ratio"><b>{(cpm / P).toLocaleString("es-ES", { maximumFractionDigits: 1 }) + "×"}</b><span>{t("lo que te cuesta cada reunión con un comercial propio, frente a Nortly.")}</span></div>
            <dl>
              <div><dt>{t("Coste al mes del comercial")}</dt><dd>{f(month)}</dd></div>
              <div><dt>{t("Reuniones el primer año")}</dt><dd>{Math.round(mtgs)}</dd></div>
              <div><dt>{t("Ahorro el primer año")}</dt><dd>{f(Math.max(0, (cpm - P) * mtgs))}</dd></div>
              <div><dt>{t("Ventas posibles con esas reuniones")}</dt><dd>{f(sales)}</dd></div>
            </dl>
            <p className="rec"><span>{t("Plan recomendado para ti")}</span><b>{c.mtg >= thr ? t("Plan mensual gestionado") : t("Pago por reunión")}</b></p>
            <Link to="/agendar" className="btn-n" style={{ alignSelf: "flex-start" }}><span>{t("Hablar de mis números")}</span><Arrow /></Link>
          </div>
        </div>
        <p className="calc-note">{t("Cómo calculamos: (salario + cargas sociales de la empresa) ÷ 12 + herramientas. El primer año cuenta 3 meses de arranque a medio rendimiento. Es una estimación, no una promesa de resultados.")}</p>
        <p className="calc-note">{t("Fuentes de los valores de partida. Salario medio de un SDR: España 24.729 €, Francia 37.974 €, Países Bajos 36.562 €, Irlanda 32.085 €, Reino Unido £29.462, EE. UU. $51.244 (Payscale, 2026); Alemania 36.000 € (JOIN, 2026); Italia 36.020 € (WorldSalaries, 2026). Cargas de la empresa: España 32 % (Orden PJC/297/2026); Reino Unido 15 % de National Insurance por encima de £5.000 (HMRC); EE. UU. ≈43 % en prestaciones (BLS); Francia ≈43 % (TopSource, 2026); Italia ≈30 % (TopSource, 2026); Países Bajos ≈27,65 %, Alemania ≈21 % e Irlanda 11,4 % de PRSI (HTLC, 2026). Arranque de 3 meses y mediana de 10 reuniones al mes: The Bridge Group, 2025. México: sueldo base de unos 25.000 MXN al mes (Glassdoor, 2026), ≈13.800 € al año al cambio de diciembre de 2026, y ≈28 % de cargas (IMSS, INFONAVIT e ISN).")}</p>
      </div>
    </section>
  );
}

/* ---------- how it works ---------- */
function Frames({ i }: { i: number }) {
  const t = useT();
  const f = [
    <div className="f-box" key="0">
      <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3O6ru5htN7RLXi0OZ3hH9VOGTZ0/c71f64ee-7ce2-4350-830a-2bceb7632188.webp" alt="" />
      <span className="f-tag mo">{t("PASO 1 · TU MERCADO")}</span>
      <div className="f-card" style={{ right: "6%", bottom: "8%", width: "260px" }}><p className="k mo">{t("CLIENTE IDEAL · EJEMPLO")}</p><p className="v">{t("Logística · 50 a 500 empleados · España y Reino Unido · decide: Operaciones")}</p></div>
    </div>,
    <div className="f-box" key="1">
      <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3O6ru5htN7RLXi0OZ3hH9VOGTZ0/33507ebb-f151-4582-b9d6-7286d6079bde.webp" alt="" />
      <span className="f-tag mo">{t("PASO 2 · CONTACTO PERSONALIZADO")}</span>
      <div className="f-card" style={{ left: "6%", bottom: "8%", width: "280px" }}><p className="k mo">{t("MOTIVO PARA HABLAR · EJEMPLO")}</p><p className="v">{t("Abre un almacén en Madrid este trimestre. Lo ha publicado la propia empresa.")}</p></div>
    </div>,
    <div className="f-box" key="2">
      <span className="f-tag mo">{t("PASO 3 · TU AGENDA")}</span>
      <div className="cal">
        <div>{t("LUN")}</div><div>{t("MAR")}<span>{"10:00"}</span></div><div>{t("MIÉ")}</div><div>{t("JUE")}<span className="s">{"10:00 · Laura M."}</span><span>{"16:30"}</span></div><div>{t("VIE")}<span style={{ marginTop: "60px" }}>{"12:00"}</span></div>
      </div>
      <div className="f-card" style={{ left: "8%", bottom: "8%", width: "270px", borderColor: "rgba(185,164,240,.45)" }}><p className="k mo">{t("REUNIÓN CONFIRMADA · CON FICHA")}</p><p className="fd" style={{ margin: "0 0 4px", fontSize: "20px" }}>{t("Jue 10:00 · 30 min")}</p><p className="v">{t("COO · empresa de logística · 180 empleados")}</p></div>
    </div>,
    <div className="f-box" key="3">
      <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3O6ru5htN7RLXi0OZ3hH9VOGTZ0/3546f73b-0dab-40b3-b5ab-d47c6e63effd.webp" alt="" />
      <span className="f-tag mo">{t("PASO 4 · LA VENTA")}</span>
      <div className="f-card" style={{ right: "6%", bottom: "8%", width: "250px" }}><p className="k mo">{t("REUNIÓN CELEBRADA")}</p><p className="v">{t("Tu equipo se sienta con quien decide. El resto es vender.")}</p></div>
    </div>,
  ];
  return <>{f.map((el, k) => <div key={k} className={"frame" + (i === k ? " on" : "")}>{el}</div>)}</>;
}
const STEPS = [
  ["Elegimos a quién venderle", "Definimos contigo el cliente ideal en una llamada de 45 minutos y mapeamos tu mercado: empresas reales y la persona que decide en cada una, verificadas una a una.", "Empresas y decisores reales"],
  ["Contactamos con cada empresa, de forma personalizada", "Cada contacto se prepara para una empresa concreta, con un motivo real y actual para hablar. Nada de envíos masivos ni mensajes genéricos.", "Un motivo real por empresa"],
  ["La reunión aparece en tu agenda", "Cuando alguien responde con interés, cerramos la cita y te llega al calendario con la ficha del prospecto: quién es, qué hace su empresa y por qué hablar ahora.", "Con la ficha de cada prospecto"],
  ["Tu equipo cierra la venta", "Tú o tu equipo comercial vais a la reunión con todo preparado. Mientras, nosotros seguimos llenando la agenda.", "Solo pagas las reuniones celebradas"],
];
export function Story({ lift = true, head = true }: { lift?: boolean; head?: boolean }) {
  const t = useT();
  const [step, setStep] = useState(0);
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      es.forEach((en) => { if (en.isIntersecting) setStep(Number((en.target as HTMLElement).dataset.i)); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    document.querySelectorAll(".step").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return (
    <section id="como" className={"sec dark2" + (lift ? " lift" : "")}>
      <div className="w">
        {head && <div className="story-h rv"><p className="eb mo">{t("Cómo funciona")}</p><h2 className="h2 fd">{t("De tu mercado a tu agenda,") + " "}<em>{t("en cuatro pasos.")}</em></h2></div>}
        <div className="story">
          <div className="stage" aria-hidden="true"><Frames i={step} /></div>
          <div className="steps">
            {STEPS.map(([h, p, d], i) => (
              <div key={h} className={"step" + (step === i ? " on" : "")} data-i={i}>
                <div className="inl" aria-hidden="true"><Frames i={i} /></div>
                <p className="n mo">{"0" + (i + 1) + " / 04"}</p>
                <h3 className="fd">{t(h)}</h3>
                <p>{t(p)}</p>
                <p className="det mo">{"→ " + t(d)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- pricing (plans from the approved plan proposal) ---------- */
export function Pricing({ cc, lift = true, head = true, table = false }: { cc: string; lift?: boolean; head?: boolean; table?: boolean }) {
  const t = useT();
  const { mk, f } = useMk(cc);
  const thr = Math.ceil(mk.mo / mk.m);
  const rows: [string, string, string][] = [
    ["Para quién", "Quieres probar sin riesgo", "Quieres un flujo constante y crecer"],
    ["Mercados", "1 país", "Hasta 3 países a la vez"],
    ["Reuniones", "Hasta 8 al mes", "Sin límite: tu precio por reunión baja cuanto mejor funciona"],
    ["Exclusividad", "No", "Un solo cliente por sector en cada mercado"],
    ["Datos de tu mercado", "No incluidos", "Base de datos completa de tu mercado, entregada en las primeras semanas"],
    ["Infraestructura", "Dominios y buzones aparte", "Dominios, buzones y calentamiento incluidos"],
    ["Ficha de cada reunión", "Básica: quién es y qué hace la empresa", "Ampliada: señales, motivo de la reunión y preguntas sugeridas"],
    ["Después de la reunión", "No incluido", "Email de seguimiento redactado para ti"],
    ["Interesados «más adelante»", "No", "Lista con fecha para volver a escribirles"],
    ["Aprendizajes", "No incluidos", "Guía trimestral: qué mensajes y sectores funcionan en tu mercado"],
    ["Seguimiento", "Informe mensual", "Informe semanal y llamada de estrategia cada 15 días"],
    ["Arranque", "Según disponibilidad", "Prioritario"],
    ["Precio", "Puede cambiar", "Bloqueado 12 meses"],
  ];
  return (
    <section id="precios" className={"sec paper" + (lift ? " lift" : "")}>
      <div className="w">
        {head && <div className="rv"><p className="eb mo">{t("Precios")}</p><h2 className="h2 fd">{t("Empieza por una reunión.") + " "}<em>{t("Escala cuando funcione.")}</em></h2></div>}
        <div className="plans">
          <div className="plan a rv">
            <span className="tg mo">{t("PARA PROBAR")}</span>
            <h3 className="fd">{t("Pago por reunión")}</h3>
            <p className="price">{f(mk.m)}<small>{t("por reunión celebrada")}</small></p>
            <ul><li>{t("Un mercado")}</li><li>{t("Hasta 8 reuniones al mes")}</li><li>{t("Pagas solo las reuniones que se celebran")}</li><li>{t("Análisis de mercado gratis al empezar")}</li></ul>
            <Link to="/agendar" className="btn-l">{t("Empezar por reunión")}</Link>
          </div>
          <div className="plan b rv">
            <span className="tg mo">{t("MÁS ELEGIDO")}</span>
            <h3 className="fd">{t("Plan mensual gestionado")}</h3>
            <p className="price">{f(mk.mo)}<small>{fill(t("al mes · primer mes a mitad de precio: {H}"), { H: f(mk.mo / 2) })}</small></p>
            <p className="p-eff">{fill(t("Con 15 reuniones, cada una te sale a {A}; con 20, a {B}."), { A: f(mk.mo / 15), B: f(mk.mo / 20) })}</p>
            <ul>
              <li>{t("Hasta 3 países a la vez, en todos los canales")}</li>
              <li>{t("Reuniones sin límite")}</li>
              <li>{t("Exclusividad: un solo cliente por sector en cada mercado")}</li>
              <li>{t("Base de datos completa de tu mercado incluida")}</li>
              <li>{t("Ficha ampliada de cada reunión y email de seguimiento")}</li>
              <li>{t("Informe semanal y llamada de estrategia cada 15 días")}</li>
              <li>{t("Precio bloqueado 12 meses")}</li>
            </ul>
            <p className="thr">{fill(t("Si esperas {N} reuniones o más al mes, te sale más barato que pagar por reunión."), { N: String(thr) })}</p>
            <p className="gbox">{t("Mínimo garantizado: 5 reuniones al mes desde el segundo mes. Si falta alguna, te la abonamos.")}</p>
            <Link to="/agendar" className="btn-n" style={{ alignSelf: "flex-start" }}><span>{t("Quiero el plan mensual")}</span><Arrow /></Link>
          </div>
        </div>
        {table && (
          <table className="cmp-t rv">
            <thead><tr><th>{""}</th><th>{t("Pago por reunión")}</th><th>{t("Plan mensual gestionado")}</th></tr></thead>
            <tbody>{rows.map(([a, b, c]) => <tr key={a}><td>{t(a)}</td><td>{t(b)}</td><td>{t(c)}</td></tr>)}</tbody>
          </table>
        )}
        <div className="extra">
          <Link to="/servicios" className="rv"><div><b>{t("¿Tienes equipo comercial?")}</b><span>{t("Montamos tu sistema de prospección y tu equipo lo usa.")}</span></div><em>{t("desde") + " " + f(mk.i)}</em></Link>
          <Link to="/datos" className="rv"><div><b>{t("¿Solo necesitas datos?")}</b><span>{t("Nortly Data: empresas por país y sector, en Excel.")}</span></div><em>{t("desde") + " " + f(mk.d)}</em></Link>
        </div>
        <p style={{ margin: "18px 0 0", fontSize: "12px", color: "#6B7080" }}>{t("Precios sin IVA para tu país.")}</p>
      </div>
    </section>
  );
}

export function Services({ cc }: { cc: string }) {
  const t = useT();
  const { mk, f } = useMk(cc);
  const S: [To, string, string, string][] = [
    ["/precios", "Pago por reunión", "Para probar sin riesgo: un mercado, hasta 8 reuniones al mes y solo pagas las que se celebran.", f(mk.m) + " / " + t("reunión")],
    ["/precios", "Plan mensual gestionado", "Para crecer: hasta 3 países, reuniones sin límite, exclusividad en tu sector y la base de datos de tu mercado incluida.", f(mk.mo) + " / " + t("mes")],
    ["/agendar", "¿Tienes equipo comercial?", "Montamos tu sistema de prospección: dominios, buzones, calentamiento, herramienta y dos secuencias. Tu equipo lo usa.", t("Desde") + " " + f(mk.i)],
    ["/datos", "¿Solo necesitas datos?", "Nortly Data: todas las empresas de tu mercado que encajan con tu cliente ideal, en Excel y listas para trabajar.", t("Desde") + " " + f(mk.d)],
  ];
  return (
    <section className="sec paper lift">
      <div className="w">
        <div className="rv"><p className="eb mo">{t("Servicios")}</p><h2 className="h2 fd">{t("Elige cómo quieres") + " "}<em>{t("llenar tu agenda.")}</em></h2><p className="lead">{t("Todos los servicios empiezan igual: con un análisis gratis de tu mercado.")}</p></div>
        <div className="svc">
          {S.map(([h, b, p, e], i) => (
            <Link key={b} to={h} className="rv"><span className="n mo">{"0" + (i + 1)}</span><div><b>{t(b)}</b><p>{t(p)}</p></div><em>{e}</em><i aria-hidden="true">{"↗"}</i></Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- guarantees ---------- */
export function Guarantees({ lift = true, head = true }: { lift?: boolean; head?: boolean }) {
  const t = useT();
  return (
    <section id="garantias" className={"sec" + (lift ? " lift" : "")} style={{ background: "#07080D" }}>
      <div className="w gar">
        <div className="rv">
          {head && <p className="eb mo">{t("Garantías")}</p>}
          <h2 className="h2 fd">{t("El riesgo lo asumimos") + " "}<em>{t("nosotros.")}</em></h2>
          <p className="lead">{t("Lo que te prometemos queda por escrito en el contrato.")}</p>
          <div className="ctas" style={{ marginTop: "30px" }}><Link to="/agendar" className="btn-n"><span>{t("Te llamamos")}</span><Arrow /></Link></div>
        </div>
        <div className="contract rv">
          <div className="lhd"><div style={{ display: "flex", alignItems: "center" }}><img src="/assets/web/logo-symbol.png" alt="" /><img src="/assets/web/logo-text-ink.png" alt="Nortly" className="wm" /></div><span className="mo">{t("CONDICIONES DEL SERVICIO")}<br />{t("BARCELONA · ESPAÑA")}</span></div>
          <h3 className="fd">{t("Lo que firmamos contigo")}</h3>
          {[
            ["Solo pagas reuniones celebradas", "Reuniones con una persona que decide, que encaja con el perfil de cliente acordado y que se presenta. Ninguna otra se factura."],
            ["Mínimo garantizado en el plan mensual", "Desde el segundo mes, 5 reuniones al mes como mínimo. Si falta alguna, te la abonamos."],
            ["Cada contacto, revisado por una persona", "Nuestro equipo prepara y revisa cada contacto antes de que salga."],
            ["Legal en cada país", "Seguimos las reglas de cada país en el que trabajamos, nos identificamos y respetamos cada baja."],
          ].map(([b, p], i) => (
            <div key={b} className="cl-i"><span className="mo">{["I", "II", "III", "IV"][i] + "."}</span><div><b>{t(b)}</b><p>{t(p)}</p></div></div>
          ))}
          <div className="sign">
            <div><svg width="150" height="44" viewBox="0 0 150 44" aria-hidden="true"><path d="M4 30c10-18 18-24 22-20s-6 22-2 22 12-26 18-24-2 20 4 20 10-16 16-14 0 12 6 12 12-10 20-10 14 6 24 4 18-8 30-10" fill="none" stroke="#151827" strokeWidth="1.6" strokeLinecap="round" /></svg><small className="mo">{t("POR NORTLY")}</small></div>
            <svg className="seal" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="none" stroke="#6945B8" strokeWidth="2" /><circle cx="50" cy="50" r="38" fill="none" stroke="#6945B8" strokeWidth="1" strokeDasharray="2 3" /><path id="sealp" d="M50 50 m-30 0 a30 30 0 1 1 60 0 a30 30 0 1 1 -60 0" fill="none" /><text fill="#6945B8" fontSize="9" fontFamily="Geist Mono, monospace" letterSpacing="2"><textPath href="#sealp">{"NORTLY · BARCELONA · NORTLY · "}</textPath></text><path d="M40 52l7 7 14-16" fill="none" stroke="#6945B8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        </div>
      </div>
      <div className="mq" aria-label={t("Canal por país")}>
        <div className="mq-t">
          {[0, 1].map((r) => [["UK", "EMAIL + LINKEDIN", "LTD Y LLP"], ["US", "EMAIL + LINKEDIN", "CAN-SPAM"], ["IE", "EMAIL + LINKEDIN", "B2B"], ["FR", "EMAIL + LINKEDIN", "B2B"], ["MX", "EMAIL + LINKEDIN", "B2B"], ["ES", "LINKEDIN", "LSSI"], ["DE", "LINKEDIN", "UWG"], ["IT", "LINKEDIN", "B2B"], ["NL", "LINKEDIN", "B2B"], ["CO", "LINKEDIN", "B2B"]].map(([a, b, d]) => (
            <span key={r + a} aria-hidden={r === 1}><b>{a}</b><em>{b}</em>{d}</span>
          )))}
        </div>
      </div>
    </section>
  );
}

/* ---------- analysis ---------- */
const ANA: [string, string][] = [
  ["Valoración comercial de tu empresa", "Tu propuesta de valor, tu web y tu mensaje, vistos con los ojos de un comprador: qué convence, qué frena y qué cambiaríamos."],
  ["Tu cliente ideal", "Los sectores, tamaños de empresa y cargos con más probabilidades de comprarte."],
  ["El tamaño real de tu mercado", "Cuántas empresas encajan contigo, en cada país y sector que te interesa."],
  ["Quién decide", "Los cargos que deciden la compra en cada tipo de empresa y cómo llegar a ellos."],
  ["Tu competencia", "Cómo se presentan tus competidores y dónde puedes diferenciarte."],
  ["Canales y legalidad por país", "Qué canal permite la ley en cada mercado al que quieres vender."],
  ["Previsión de reuniones", "Cuántas reuniones puedes esperar al mes y cuánto te costaría cada una."],
  ["Plan de acción", "Los primeros pasos y mensajes recomendados. Te lo quedas aunque no trabajes con nosotros."],
];
export function Analysis() {
  const t = useT();
  return (
    <section id="analisis" className="sec dark2 lift">
      <div className="w">
        <div className="ana2-h rv">
          <div>
            <p className="eb mo">{t("Análisis y valoración gratis")}</p>
            <h2 className="h2 fd">{t("Un análisis profundo de tu empresa") + " "}<em>{t("y de tu mercado. Gratis.")}</em></h2>
          </div>
          <p className="lead">{t("Antes de pagar nada, nuestro equipo estudia a fondo tu empresa y tu mercado y te entrega por escrito una valoración comercial completa. Sin coste y sin compromiso.")}</p>
        </div>
        <div className="ana-g rv">
          {ANA.map(([b, p], i) => <div key={b}><span className="mo">{(i < 9 ? "0" : "") + (i + 1)}</span><b>{t(b)}</b><p>{t(p)}</p></div>)}
        </div>
        <div className="ana rv">
          <div className="ana-l">
            <p className="ana-free"><b className="fd">{"0 €"}</b><span>{t("El análisis y la valoración son totalmente gratuitos. Los prepara una persona de nuestro equipo, no una herramienta automática.")}</span></p>
            <form name="analisis" method="POST" action="/gracias" data-netlify="true" netlify-honeypot="bot-field">
              <input type="hidden" name="form-name" value="analisis" />
              <p className="hp"><label>{"No rellenar"}<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
              <div className="two2">
                <label className="fld">{t("Nombre")}<input type="text" name="nombre" required autoComplete="name" /></label>
                <label className="fld">{t("Email de empresa")}<input type="email" name="email" required placeholder={t("nombre@empresa.com")} autoComplete="email" /></label>
              </div>
              <label className="fld">{t("Tu web")}<input type="text" name="web" required placeholder={t("tuempresa.com")} /></label>
              <label className="fld">{t("¿A quién quieres venderle? (opcional)")}<input type="text" name="cliente_ideal" placeholder={t("Ej.: empresas de logística en España y Reino Unido")} /></label>
              <label className="chk"><input type="checkbox" name="privacidad" value="si" required />{t("Acepto la") + " "}<a href="https://nortly.co/legal.html#privacidad" style={{ textDecoration: "underline" }}>{t("política de privacidad")}</a></label>
              <button type="submit" className="btn-n" style={{ alignSelf: "flex-start" }}><span>{t("Pedir mi análisis gratis")}</span><Arrow /></button>
            </form>
          </div>
          <div className="col3" aria-hidden="true">
            <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3O6ru5htN7RLXi0OZ3hH9VOGTZ0/2170cda0-cd13-44cd-b0c3-4561adf7b0ff.webp" alt="" className="c1" loading="lazy" />
            <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3O6ru5htN7RLXi0OZ3hH9VOGTZ0/44ac6ef0-a0da-4ea3-8e40-ec2adf6d9fc1.webp" alt="" className="c2" loading="lazy" />
            <img src="https://d2ol7oe51mr4n9.cloudfront.net/user_3O6ru5htN7RLXi0OZ3hH9VOGTZ0/3546f73b-0dab-40b3-b5ab-d47c6e63effd.webp" alt="" className="c3" loading="lazy" />
            <span className="lbl mo">{t("UNA PERSONA PREPARA TU ANÁLISIS")}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Fit() {
  const t = useT();
  return (
    <section className="sec" style={{ background: "#07080D", paddingTop: "40px" }}>
      <div className="w fit">
        <div className="y rv"><h3 className="fd">{t("Encaja contigo si…")}</h3><ul>{["Vendes a empresas (B2B)", "Tu venta media supera los 2.000 €", "Puedes atender al menos 5 reuniones nuevas al mes", "Quieres crecer en tu país o fuera"].map((x) => <li key={x}><span style={{ color: "#6945B8" }}>{"✓"}</span>{t(x)}</li>)}</ul></div>
        <div className="n rv"><h3 className="fd" style={{ color: "#A9AEBF" }}>{t("No encaja si…")}</h3><ul>{["Vendes a particulares", "Buscas miles de contactos baratos", "Aún no tienes una oferta clara", "Quieres envíos masivos sin revisar"].map((x) => <li key={x}><span>{"✕"}</span>{t(x)}</li>)}</ul></div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export function FAQ({ cc, lift = true, head = true }: { cc: string; lift?: boolean; head?: boolean }) {
  const t = useT();
  const { mk, f } = useMk(cc);
  const [open, setOpen] = useState(0);
  const v = { M: f(mk.m), MO: f(mk.mo), N: String(Math.ceil(mk.mo / mk.m)) };
  const Q: [string, string][] = [
    ["¿Qué cuenta como reunión celebrada?", "Una reunión con una persona que decide, que encaja con el perfil de cliente que acordamos y que se presenta. Solo facturamos esas."],
    ["¿Es legal contactar con empresas de mi país?", "Sí. Antes de contactar con nadie estudiamos las reglas de cada país en el que trabajamos y las cumplimos todas: usamos el canal que la ley permite en cada mercado, nos identificamos desde el primer contacto y respetamos cada baja."],
    ["¿Quién prepara cada contacto?", "Nortly prepara cada contacto de forma profesional. Nuestro equipo estudia cada empresa, encuentra un motivo real para hablar y revisa cada mensaje antes de que salga. La tecnología nos ayuda a investigar más rápido; el criterio y el trabajo son nuestros."],
    ["¿Pago por reunión o plan mensual?", "El pago por reunión ({M}) es para probar sin riesgo: un mercado, hasta 8 reuniones al mes y solo pagas las que se celebran. El plan mensual ({MO}) es para crecer: hasta 3 países, reuniones sin límite, exclusividad en tu sector, la base de datos de tu mercado incluida y un mínimo garantizado de 5 reuniones al mes desde el segundo mes. Si esperas {N} reuniones o más al mes, el plan mensual te sale más barato, y cuantas más reuniones llegan, menos te cuesta cada una."],
    ["¿Cuánto tardan en llegar las primeras reuniones?", "Las dos primeras semanas preparamos tu mercado y los contactos. Después empiezan los envíos y, con ellos, las primeras respuestas."],
    ["¿Qué necesito para empezar?", "Solo contratar el servicio. A partir de ese momento nos ponemos en contacto contigo y empezamos sin ningún inconveniente, por el medio en el que te sientas más cómodo."],
    ["¿En qué idiomas trabajáis?", "Contactamos con empresas en 5 idiomas: español, inglés, francés, italiano y alemán. Nuestras llamadas contigo son en español o en inglés."],
  ];
  return (
    <section id="preguntas" className={"sec" + (lift ? " lift" : "")} style={{ background: "#07080D", borderTop: "1px solid rgba(255,255,255,.07)" }}>
      <div className="w faq">
        <div className="rv">{head && <p className="eb mo">{t("Preguntas")}</p>}<h2 className="h2 fd">{t("Lo que nos preguntan") + " "}<em>{t("antes de empezar.")}</em></h2></div>
        <div className="qa rv">
          {Q.map(([q, a], i) => (
            <div key={q}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}><span>{t(q)}</span><span className="sg mo" aria-hidden="true">{open === i ? "−" : "+"}</span></button>
              {open === i && <p>{fill(t(a), v)}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- contact: callback request ---------- */
export function Agenda({ lift = true, h1 = false }: { lift?: boolean; h1?: boolean }) {
  const t = useT();
  const H = h1 ? "h1" : "h2";
  const [via, setVia] = useState("llamada");
  const [slot, setSlot] = useState("mañana");
  const vias: [string, string][] = [["llamada", "Llamada"], ["whatsapp", "WhatsApp"], ["email", "Email"]];
  const slots: [string, string][] = [["mañana", "Mañana · 9 a 13 h"], ["mediodia", "Mediodía · 13 a 16 h"], ["tarde", "Tarde · 16 a 19 h"]];
  return (
    <section id="contacto" className={"sec dark2" + (lift ? " lift" : "")}>
      <div className="w ctc">
        <div className="rv">
          <p className="eb mo">{t("Contacto")}</p>
          <H className="h2 fd">{t("Déjanos tus datos.") + " "}<em>{t("Te llamamos nosotros.")}</em></H>
          <p className="lead">{t("Dinos cómo y cuándo prefieres que te contactemos. Te contactamos el siguiente día laborable, en la franja que elijas.")}</p>
          <ul className="ctc-s"><li><b>{"01"}</b>{t("Nos dejas tus datos y cuándo te va bien")}</li><li><b>{"02"}</b>{t("Te contactamos el siguiente día laborable por el medio que elijas")}</li><li><b>{"03"}</b>{t("En 20 minutos vemos tu mercado y si encajamos")}</li></ul>
          <p className="ctc-n">{t("Llamadas en español o en inglés.")}</p>
        </div>
        <form className="ctc-f rv" name="contacto" method="POST" action="/gracias" data-netlify="true" netlify-honeypot="bot-field">
          <input type="hidden" name="form-name" value="contacto" />
          <p className="hp"><label>{"No rellenar"}<input name="bot-field" tabIndex={-1} autoComplete="off" /></label></p>
          <div className="two2">
            <label className="fld">{t("Nombre")}<input type="text" name="nombre" required autoComplete="name" /></label>
            <label className="fld">{t("Empresa")}<input type="text" name="empresa" required autoComplete="organization" /></label>
          </div>
          <div className="two2">
            <label className="fld">{t("Email de empresa")}<input type="email" name="email" required placeholder={t("nombre@empresa.com")} autoComplete="email" /></label>
            <label className="fld">{t("Teléfono o WhatsApp")}<input type="tel" name="telefono" required placeholder={"+34 600 000 000"} autoComplete="tel" /></label>
          </div>
          <fieldset className="opt"><legend>{t("¿Cómo prefieres que te contactemos?")}</legend>
            {vias.map(([v, l]) => <label key={v} className={via === v ? "on" : ""}><input type="radio" name="medio" value={v} checked={via === v} onChange={() => setVia(v)} />{t(l)}</label>)}
          </fieldset>
          <fieldset className="opt"><legend>{t("¿Cuándo te va mejor?")}</legend>
            {slots.map(([v, l]) => <label key={v} className={slot === v ? "on" : ""}><input type="radio" name="franja" value={v} checked={slot === v} onChange={() => setSlot(v)} />{t(l)}</label>)}
          </fieldset>
          <label className="fld">{t("¿Algo que debamos saber? (opcional)")}<textarea name="mensaje" rows={3} placeholder={t("Qué vendes, a quién o en qué países")} /></label>
          <label className="chk"><input type="checkbox" name="privacidad" value="si" required />{t("Acepto la") + " "}<a href="https://nortly.co/legal.html#privacidad" style={{ textDecoration: "underline" }}>{t("política de privacidad")}</a></label>
          <button type="submit" className="btn-n" style={{ alignSelf: "flex-start" }}><span>{t(via === "llamada" ? "Quiero que me llaméis" : "Quiero que me escribáis")}</span><Arrow /></button>
          <p className="ctc-h">{t("Horario de Barcelona (CET). Si estás en otro país, te llamamos en tu franja horaria.")}</p>
        </form>
      </div>
    </section>
  );
}

/* ---------- about ---------- */
export function About() {
  const t = useT();
  return (
    <section className="sec dark2 lift">
      <div className="w about">
        <div className="mark rv"><img src="/logo-simbolo.png" alt="Nortly" /></div>
        <div className="rv">
          <p className="t">{t("Nortly empezó a operar en 2024 en Barcelona con una idea sencilla: que las empresas B2B dediquen su tiempo a vender, no a buscar a quién venderle.")}</p>
          <p className="t">{t("Desde entonces trabajamos con empresas de España y de otros países. Nuestro equipo investiga cada mercado y prepara cada contacto, porque una reunión que no encaja no le sirve a nadie.")}</p>
          <div className="facts">
            <div><b>{"Barcelona"}</b><span>{t("España")}</span></div>
            <div><b>{"2024"}</b><span>{t("empezamos a operar")}</span></div>
            <div><b>{"5"}</b><span>{t("idiomas en los que contactamos")}</span></div>
            <div><b>{"ES · EN"}</b><span>{t("idiomas de nuestras llamadas")}</span></div>
          </div>
          <div className="ctas" style={{ marginTop: "34px" }}><Link to="/agendar" className="btn-n"><span>{t("Hablemos")}</span><Arrow /></Link></div>
        </div>
      </div>
    </section>
  );
}

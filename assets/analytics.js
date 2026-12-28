// Analítica de visitas sin cookies (Cloudflare Web Analytics, gratis).
// Pega tu token entre las comillas: Cloudflare → Analytics & Logs → Web Analytics → Add a site → nortly.co
(function () {
  var TOKEN = "";
  if (!TOKEN) return;
  var s = document.createElement("script");
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.setAttribute("data-cf-beacon", JSON.stringify({ token: TOKEN }));
  document.head.appendChild(s);
})();

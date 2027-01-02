/* =====================================================================
   COMPANY DETAILS — edit ONLY here. Every [placeholder] on the footer and
   on the legal pages (personvern.html, vilkar.html, cookies.html) is filled
   from this file automatically.
   Leave a value starting with "[" to keep showing the placeholder.
   ===================================================================== */
window.COMPANY = {
  name:    "BABOI SIKTNORGE ENK",   // legal company name, e.g. the ENK registered in Brønnøysund
  orgnr:   "938 774 188",     // organisation number
  address: "Ekornrudvegen 30, 2052 Jessheim, Norge",     // official registered address (shown in footer and on legal pages)
  phone:   "+47 409 66 449",
  email:   "hei@sidevev.no",
  brand:   "Sidevev",       // service / brand name

  /* Google Ads / Google Analytics – leave empty until the accounts exist.
     googleAdsId: "AW-XXXXXXXXXX"  (Google Ads > Goals > Conversions > Tag setup)
     googleAdsConversionLabel: the label after the slash in the conversion snippet
        (send_to: 'AW-XXXXXXXXXX/AbCdEfGhIj'), for the contact form (#intake-form).
     googleAdsLeadMagnetLabel: optional separate conversion label for the free checklist form.
     ga4Id: "G-XXXXXXXXXX"  (optional Google Analytics 4 measurement ID)
     Tags load with Google Consent Mode v2 (see consent.js); nothing is stored
     on the visitor's device before consent. */
  /* NOTE: the Google Ads tag AW-18657119863 is installed directly in <head> of every
     page. Leave googleAdsId empty here so the tag is not loaded twice.
     googleAdsConversionLabel stays empty on purpose: the conversion is codeless
     (URL-based) and is counted when the visitor reaches takk.html. */
  googleAdsId: "",
  googleAdsConversionLabel: "",
  googleAdsLeadMagnetLabel: "",
  ga4Id: "G-2T6H5RS92H"
};

(function () {
  var c = window.COMPANY || {};
  document.querySelectorAll("[data-company]").forEach(function (el) {
    var v = c[el.getAttribute("data-company")];
    if (v) el.textContent = v;
  });
  // email / phone links only become clickable once a real value is filled in
  document.querySelectorAll("[data-company-link]").forEach(function (el) {
    var k = el.getAttribute("data-company-link"), v = c[k] || "";
    if (v && v.charAt(0) !== "[") el.setAttribute("href", (k === "email" ? "mailto:" : "tel:") + v.replace(/\s+/g, ""));
  });
})();

/* schema.org JSON-LD (ProfessionalService + LocalBusiness) built from the values above; placeholders "[...]" are left out */
(function () {
  var c = window.COMPANY || {}, ok = function (v) { return v && String(v).charAt(0) !== '['; };
  var ld = { '@context': 'https://schema.org', '@type': ['ProfessionalService', 'LocalBusiness'], '@id': 'https://sidevev.no/#business',
    name: c.brand || 'Sidevev', alternateName: c.brand || 'Sidevev',
    description: 'Norsk webstudio som lager nettsider for bedrifter og småbedrifter til fastpris – webdesign i Oslo, Akershus og hele Norge, også for håndverkere.',
    url: 'https://sidevev.no/', image: 'https://sidevev.no/assets/og-preview.png', logo: 'https://sidevev.no/assets/icon-512.png',
    areaServed: [{ '@type': 'City', name: 'Oslo' }, { '@type': 'AdministrativeArea', name: 'Akershus' }, { '@type': 'Country', name: 'Norge' }],
    knowsLanguage: ['nb', 'en'], priceRange: '20000-35000+ NOK',
    makesOffer: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Nettside for bedrift', serviceType: 'Webdesign og nettsideutvikling' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Nettside for håndverkere' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Webdesign Oslo og Akershus' } }
    ] };
  if (ok(c.name)) ld.legalName = c.name;
  if (ok(c.phone)) ld.telephone = c.phone;
  if (ok(c.email)) ld.email = c.email;
  // Location only at city/county level; the home street address is never published in schema.
  ld.address = { '@type': 'PostalAddress', addressLocality: 'Jessheim', addressRegion: 'Akershus', addressCountry: 'NO' };
  ld.sameAs = ['https://www.proff.no/selskap/baboi-siktnorge/jessheim/dataprogramvare-og-utvikling/IFIX6SS009O', 'https://www.trustpilot.com/review/sidevev.no'];
  if (ok(c.orgnr)) ld.identifier = { '@type': 'PropertyValue', propertyID: 'Organisasjonsnummer', value: c.orgnr };
  var s = document.createElement('script'); s.type = 'application/ld+json'; s.textContent = JSON.stringify(ld); document.head.appendChild(s);
})();

/* =====================================================================
   SPECIAL OFFER + CARE-PLAN DISCOUNTS — edit ONLY the numbers here.
   Amounts in kr (NOK). Savings and badge texts are calculated from these.
   ===================================================================== */
window.SIDEV_PRICES = {
  special: {
    setupNormal: 80000,   // ordinary setup price (struck through)
    setupOffer:  52000,   // SPECIAL setup price (35 % off)
    monthNormal: 1689,    // ordinary monthly price (struck through)
    monthOffer:  1290     // SPECIAL monthly price
  },
  careDiscount: {         // discount on the package when the care plan runs >= 12 months
    Launch: 2000,
    Enterprise: 10000
  }
};

(function () {
  var P = window.SIDEV_PRICES; if (!P) return;
  var CARE = { Launch: 'Launch Care', Enterprise: 'Enterprise Care' };
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'nb'; }
  function kr(n) { return fmt(n) + ' kr'; }
  function fill() {
    var en = lang() === 'en', S = P.special;
    var saveSetup = S.setupNormal - S.setupOffer, saveMonth = S.monthNormal - S.monthOffer;
    var vals = {
      setupNormal: kr(S.setupNormal), setupOffer: kr(S.setupOffer),
      monthNormal: kr(S.monthNormal), monthOffer: kr(S.monthOffer),
      saveSetup: (en ? 'You save ' : 'Du sparer ') + kr(saveSetup),
      saveMonth: (en ? 'You save ' : 'Du sparer ') + fmt(saveMonth) + (en ? ' kr/month' : ' kr/mnd'),
      specialFull: kr(S.setupOffer) + (en ? ' setup + ' : ' oppstart + ') + fmt(S.monthOffer) + (en ? ' kr/month' : ' kr/mnd.')
    };
    document.querySelectorAll('[data-price]').forEach(function (el) { var v = vals[el.getAttribute('data-price')]; if (v != null) el.textContent = v; });
    document.querySelectorAll('[data-care-discount]').forEach(function (el) {
      var k = el.getAttribute('data-care-discount'), n = P.careDiscount[k]; if (n == null) return;
      el.textContent = (en ? 'Save ' : 'Spar ') + kr(n) + (en ? ' with ' : ' med ') + CARE[k];
    });
  }
  fill();
  document.addEventListener('sidevev:lang', fill);
})();

/* 35 % discount countdown. Fixed deadline; hides the discount tag, countdown and savings line when it ends. */
(function () {
  var END = Date.parse('2027-01-12T23:59:59+01:00');
  var timer = null;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var left = END - Date.now();
    var tags = document.querySelectorAll('[data-deal]');
    if (left <= 0) {
      tags.forEach(function (el) { el.hidden = true; });
      if (timer) { clearInterval(timer); timer = null; }
      return;
    }
    var t = Math.floor(left / 1000);
    var d = Math.floor(t / 86400), h = Math.floor(t % 86400 / 3600), m = Math.floor(t % 3600 / 60), sec = t % 60;
    var en = document.documentElement.lang === 'en';
    var txt = d + 'd ' + pad(h) + (en ? 'h ' : 't ') + pad(m) + 'm ' + pad(sec) + 's';
    document.querySelectorAll('[data-countdown]').forEach(function (el) {
      if (el.textContent !== txt) el.textContent = txt;
      el.setAttribute('aria-label', (en ? 'Offer ends in ' : 'Tilbudet varer i ') + txt);
    });
  }
  if (!document.querySelector('[data-countdown]')) return;
  tick();
  if (Date.now() < END) timer = setInterval(tick, 1000);
  document.addEventListener('sidevev:lang', tick);
})();

/* =====================================================================
   Sidevev – cookie consent + Google Consent Mode v2
   Loaded in <head> on every page, BEFORE any Google tag.
   - Sets consent defaults to "denied" (Consent Mode v2: ad_storage,
     analytics_storage, ad_user_data, ad_personalization).
   - Remembers the visitor's choice in localStorage ('sidevev_consent_v1').
   - Shows a bokmål/English banner: Godta alle / Kun nødvendige / Innstillinger.
   - The Google Ads tag AW-18657119863 is installed statically in <head> on
     every page (right after this file). Otherwise loads gtag.js only when
     company.js defines googleAdsId ("AW-...") and/or ga4Id ("G-...").
   - The lead conversion "Trimiteți un formular de client potențial" is a
     codeless (URL-based) Google Ads conversion counted on takk.html, so no
     conversion event snippet is fired on form submit (avoids double counting). With Consent Mode v2 the tag may load before a choice
     (cookieless pings); nothing is stored on the device until consent.
   - Fires a conversion when the contact form (#intake-form) or the lead
     magnet form is sent successfully (events 'sidevev:conversion').
   - Reopen any time via "Cookie-innstillinger" (footer) or
     window.SidevevConsent.open().
   ===================================================================== */
(function () {
  'use strict';
  var KEY = 'sidevev_consent_v1';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  function read() {
    try { var v = JSON.parse(localStorage.getItem(KEY) || 'null'); return v && typeof v === 'object' ? v : null; } catch (e) { return null; }
  }
  function write(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }

  var saved = read();
  gtag('consent', 'default', {
    ad_storage: 'denied', analytics_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
    functionality_storage: 'granted', security_storage: 'granted', wait_for_update: 500
  });
  gtag('set', 'ads_data_redaction', true);
  gtag('set', 'url_passthrough', true);
  if (saved) applyConsent(saved, false);

  function applyConsent(c, update) {
    var a = c.analytics ? 'granted' : 'denied', m = c.marketing ? 'granted' : 'denied';
    gtag('consent', 'update', { analytics_storage: a, ad_storage: m, ad_user_data: m, ad_personalization: m });
    if (update) document.dispatchEvent(new CustomEvent('sidevev:consent', { detail: c }));
  }

  /* ---------- Google tag (only if IDs are configured in company.js) ---------- */
  var loaded = false, pending = [];
  function ids() {
    var c = window.COMPANY || {};
    var ads = String(c.googleAdsId || '').trim(), ga = String(c.ga4Id || '').trim();
    return { ads: /^AW-\d+$/.test(ads) ? ads : '', ga: /^G-[A-Z0-9]+$/.test(ga) ? ga : '', label: String(c.googleAdsConversionLabel || '').trim(), leadLabel: String(c.googleAdsLeadMagnetLabel || '').trim() };
  }
  function loadTag() {
    if (loaded) return;
    var i = ids(); if (!i.ads && !i.ga) return;
    loaded = true;
    /* The Google Ads tag (AW-...) is installed statically in <head> on every page.
       If it is already there, do not load gtag.js or send config a second time. */
    if (document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) {
      pending.splice(0).forEach(function (fn) { fn(); });
      return;
    }
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(i.ads || i.ga);
    document.head.appendChild(s);
    gtag('js', new Date());
    if (i.ads) gtag('config', i.ads);
    if (i.ga) gtag('config', i.ga, { anonymize_ip: true });
    pending.splice(0).forEach(function (fn) { fn(); });
  }

  /* conversion events: detail = { type: 'intake' | 'leadmagnet' } */
  document.addEventListener('sidevev:conversion', function (e) {
    var type = (e.detail && e.detail.type) || 'intake';
    var run = function () {
      var i = ids(); if (!i.ads && !i.ga) return;
      if (i.ga) gtag('event', 'generate_lead', { lead_type: type });
      if (i.ads) {
        var label = type === 'leadmagnet' ? i.leadLabel : i.label;
        if (label) gtag('event', 'conversion', { send_to: i.ads + '/' + label });

      }
    };
    if (loaded) run(); else { pending.push(run); loadTag(); }
  });
  /* phone / e-mail clicks as secondary signals (only when a tag is configured) */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="tel:"],a[href^="mailto:"]') : null;
    if (!a || !loaded) return;
    var i = ids(); if (i.ga) gtag('event', a.href.indexOf('tel:') === 0 ? 'phone_click' : 'email_click');
  }, true);

  /* ---------- Banner UI ---------- */
  var T = {
    nb: { title: 'Vi bruker informasjonskapsler', text: 'Vi bruker nødvendige funksjoner for at nettsiden skal virke. Med ditt samtykke bruker vi også Google Analytics og Google Ads for å måle besøk og annonser. Du kan endre valget når som helst.',
      accept: 'Godta alle', reject: 'Kun nødvendige', settings: 'Innstillinger', save: 'Lagre valg',
      nec: 'Nødvendige', necD: 'Språkvalg, samtykkevalg og kopi av skjemaet du selv sender. Alltid på.',
      ana: 'Statistikk', anaD: 'Google Analytics – viser oss hvordan nettsiden brukes.',
      mar: 'Markedsføring', marD: 'Google Ads – måler om annonsene våre gir henvendelser.',
      more: 'Les mer om informasjonskapsler', label: 'Samtykke til informasjonskapsler', on: 'Alltid på' },
    en: { title: 'We use cookies', text: 'We use necessary functions to make the website work. With your consent we also use Google Analytics and Google Ads to measure visits and ads. You can change your choice at any time.',
      accept: 'Accept all', reject: 'Only necessary', settings: 'Settings', save: 'Save choices',
      nec: 'Necessary', necD: 'Language choice, consent choice and a copy of the form you submit yourself. Always on.',
      ana: 'Statistics', anaD: 'Google Analytics – shows us how the website is used.',
      mar: 'Marketing', marD: 'Google Ads – measures whether our ads lead to enquiries.',
      more: 'Read more about cookies', label: 'Cookie consent', on: 'Always on' }
  };
  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'nb'; }
  var box = null, lastFocus = null;

  function css() {
    if (document.getElementById('svc-css')) return;
    var st = document.createElement('style'); st.id = 'svc-css';
    st.textContent = [
      '.svc{position:fixed;z-index:2147483000;left:16px;bottom:16px;width:min(440px,calc(100vw - 32px));background:rgba(16,26,22,.94);color:#f3f1ec;border:1px solid rgba(205,242,63,.22);border-radius:18px;box-shadow:0 30px 70px -24px rgba(0,0,0,.6);backdrop-filter:blur(18px) saturate(1.2);-webkit-backdrop-filter:blur(18px) saturate(1.2);padding:20px 20px 18px;font:400 14.5px/1.55 "Schibsted Grotesk",ui-sans-serif,system-ui,sans-serif;transform:translateY(12px);opacity:0;transition:opacity .35s ease,transform .35s ease}',
      '.svc.in{transform:none;opacity:1}',
      '.svc[hidden]{display:none}',
      '.svc h2{font:500 18px/1.25 "Schibsted Grotesk",ui-sans-serif,system-ui,sans-serif;letter-spacing:-.02em;margin:0 0 6px;color:#f6f1e6}',
      '.svc p{margin:0 0 14px;color:rgba(243,241,236,.8)}',
      '.svc a{color:#cdf23f;text-underline-offset:3px}',
      '.svc-btns{display:flex;flex-wrap:wrap;gap:8px}',
      '.svc-b{flex:1 1 auto;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(243,241,236,.32);background:transparent;color:#f6f1e6;font:500 14.5px/1 "Schibsted Grotesk",ui-sans-serif,system-ui,sans-serif;cursor:pointer}',
      '.svc-b:hover{border-color:#f6f1e6}',
      '.svc-b.pri{background:#cdf23f;border-color:#cdf23f;color:#14210a}',
      '.svc-b.pri:hover{background:#dcf96a}',
      '.svc-b.txt{flex:0 0 auto;border-color:transparent;text-decoration:underline;text-underline-offset:4px;color:rgba(243,241,236,.85)}',
      '.svc :focus-visible{outline:2px solid #cdf23f;outline-offset:2px}',
      '.svc-opts{margin:4px 0 14px;border-top:1px solid rgba(243,241,236,.14)}',
      '.svc-opt{display:grid;grid-template-columns:1fr auto;gap:4px 14px;padding:12px 0;border-bottom:1px solid rgba(243,241,236,.14);align-items:center}',
      '.svc-opt b{font-weight:500;color:#f6f1e6}',
      '.svc-opt small{grid-column:1;color:rgba(243,241,236,.68);font-size:13px;line-height:1.45}',
      '.svc-opt .always{grid-column:2;grid-row:1/3;font:500 11.5px/1 "Geist Mono",ui-monospace,monospace;letter-spacing:.06em;text-transform:uppercase;color:#cdf23f}',
      '.svc-sw{grid-column:2;grid-row:1/3;position:relative;width:46px;height:26px}',
      '.svc-sw input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer;width:100%;height:100%}',
      '.svc-sw i{position:absolute;inset:0;border-radius:999px;background:rgba(243,241,236,.22);transition:background .2s;pointer-events:none}',
      '.svc-sw i::after{content:"";position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#f6f1e6;transition:transform .2s}',
      '.svc-sw input:checked+i{background:#cdf23f}.svc-sw input:checked+i::after{transform:translateX(20px);background:#14210a}',
      '.svc-sw input:focus-visible+i{outline:2px solid #cdf23f;outline-offset:2px}',
      '@media (max-width:520px){.svc{left:10px;right:10px;bottom:10px;width:auto;padding:18px 16px 14px}.svc-b{flex:1 1 40%}}',
      '@media (prefers-reduced-motion:reduce){.svc{transition:none}}',
      '@media print{.svc{display:none!important}}'
    ].join('');
    document.head.appendChild(st);
  }

  function render(showSettings) {
    css();
    var t = T[lang()], c = read() || { analytics: false, marketing: false };
    if (!box) {
      box = document.createElement('section');
      box.className = 'svc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'false');
      document.body.appendChild(box);
    }
    box.setAttribute('aria-label', t.label);
    box.innerHTML =
      '<h2 id="svc-h">' + t.title + '</h2>' +
      '<p>' + t.text + ' <a href="' + (location.pathname.indexOf('/cookies.html') >= 0 ? '#' : 'cookies.html') + '">' + t.more + '</a></p>' +
      (showSettings ?
        '<div class="svc-opts">' +
        '<div class="svc-opt"><b>' + t.nec + '</b><small>' + t.necD + '</small><span class="always">' + t.on + '</span></div>' +
        '<div class="svc-opt"><b>' + t.ana + '</b><small>' + t.anaD + '</small><label class="svc-sw"><input type="checkbox" data-k="analytics"' + (c.analytics ? ' checked' : '') + ' aria-label="' + t.ana + '"><i></i></label></div>' +
        '<div class="svc-opt"><b>' + t.mar + '</b><small>' + t.marD + '</small><label class="svc-sw"><input type="checkbox" data-k="marketing"' + (c.marketing ? ' checked' : '') + ' aria-label="' + t.mar + '"><i></i></label></div>' +
        '</div>' : '') +
      '<div class="svc-btns">' +
        '<button type="button" class="svc-b pri" data-a="all">' + t.accept + '</button>' +
        '<button type="button" class="svc-b" data-a="none">' + t.reject + '</button>' +
        (showSettings ? '<button type="button" class="svc-b" data-a="save">' + t.save + '</button>'
                      : '<button type="button" class="svc-b txt" data-a="settings">' + t.settings + '</button>') +
      '</div>';
    box.hidden = false;
    requestAnimationFrame(function () { box.classList.add('in'); });
    box.onclick = function (ev) {
      var b = ev.target.closest('button[data-a]'); if (!b) return;
      var a = b.getAttribute('data-a');
      if (a === 'settings') { render(true); var f = box.querySelector('input'); if (f) f.focus(); return; }
      var choice = { v: 1, necessary: true, analytics: false, marketing: false, at: new Date().toISOString() };
      if (a === 'all') { choice.analytics = true; choice.marketing = true; }
      if (a === 'save') {
        var an = box.querySelector('input[data-k=analytics]'), mk = box.querySelector('input[data-k=marketing]');
        choice.analytics = !!(an && an.checked); choice.marketing = !!(mk && mk.checked);
      }
      choose(choice);
    };
  }

  function choose(c) {
    write(c); saved = c; applyConsent(c, true);
    if (box) { box.classList.remove('in'); box.hidden = true; }
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus({ preventScroll: true }); } catch (e) {} }
    lastFocus = null;
    loadTag();
  }
  function open() { lastFocus = document.activeElement; render(true); var b = box.querySelector('button'); if (b) b.focus({ preventScroll: true }); }
  function close() { if (box) { box.hidden = true; box.classList.remove('in'); } }

  window.SidevevConsent = { open: open, close: close, get: read, reset: function () { try { localStorage.removeItem(KEY); } catch (e) {} saved = null; render(false); } };

  function bindLinks() {
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('[data-consent-open]') : null;
      if (!a) return;
      e.preventDefault(); open();
    });
  }
  function init() {
    bindLinks();
    if (!saved) render(false);
    loadTag();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();

  document.addEventListener('sidevev:lang', function () { if (box && !box.hidden) render(!!box.querySelector('.svc-opts')); });
  /* legal pages switch language by setting <html lang> */
  if (window.MutationObserver) new MutationObserver(function () { if (box && !box.hidden) render(!!box.querySelector('.svc-opts')); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

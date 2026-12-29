/* New Year 2027 popup (NEWYEAR2027): once per visitor after ~6 s or 40% scroll, and from the floating "Rabatt" button.
   Sends name + email to hei@sidevev.no via Web3Forms and adds the visitor to Brevo (Sidevev Leads), only after explicit consent. */
(function () {
  var pop = document.getElementById('ny-pop'); if (!pop) return;
  var fab = document.getElementById('ny-fab');
  var KEY = 'sidevev-ny2027';
  var BREVO_FORM_URL = 'https://9e510c30.sibforms.com/serve/MUIFAP78KJYIWv2C5rEWaR1Ee8dWAu74WGlqD03NuO-DHHZqmRNSwfwx_NLCg6oQlcahWDf4yx-XryotIdArk6NXX-4vkhY_wOfdaSBIMfy5y-Ojz4JMnezSMVrq2e4pAR62C2DP33hPcIf7KA0GLaEh8PTFXJ79Bs7NoYC1CKiuk2JndtKRS_Z3NEep-H-Ca_xThD_E1YLeaajf1A==';
  var END = Date.parse('2027-01-12T23:59:59+01:00');
  function en() { return document.documentElement.lang === 'en'; }
  function seen() { try { return localStorage.getItem(KEY) === '1'; } catch (_) { return false; } }
  function remember() { try { localStorage.setItem(KEY, '1'); } catch (_) {} }
  var expired = Date.now() >= END;
  if (fab && expired) fab.hidden = true;
  var card = pop.querySelector('.ny-card'), lastFocus = null, autoDone = false;
  function fitViewport() {
    var vv = window.visualViewport;
    var visibleBottom = vv ? vv.height + vv.offsetTop : document.documentElement.clientHeight;
    var shift = Math.max(0, Math.round(window.innerHeight - visibleBottom));
    pop.style.setProperty('--ny-shift', shift + 'px');
    if (fab) fab.style.setProperty('--ny-shift', shift + 'px');
  }
  fitViewport();
  window.addEventListener('resize', fitViewport);
  if (window.visualViewport) { window.visualViewport.addEventListener('resize', fitViewport); window.visualViewport.addEventListener('scroll', fitViewport); }
  function open(auto) {
    if (!pop.hidden) return;
    fitViewport();
    if (auto && document.querySelector('dialog[open]')) { setTimeout(function () { open(true); }, 3000); return; }
    remember();
    window.removeEventListener('scroll', onScroll);
    lastFocus = document.activeElement;
    if (fab && !fab.hidden) { var fr = fab.getBoundingClientRect(); pop.style.setProperty('--pill-w', Math.round(fr.width) + 'px'); pop.style.setProperty('--pill-h', Math.round(fr.height) + 'px'); }
    pop.hidden = false;
    document.body.classList.add('ny-open');
    void pop.offsetWidth;
    requestAnimationFrame(function () { pop.classList.add('is-open'); });
    try { card.focus({ preventScroll: true }); } catch (_) {}
  }
  function close() {
    pop.classList.remove('is-open');
    setTimeout(function () { pop.hidden = true; document.body.classList.remove('ny-open'); }, 560);
    var back = (lastFocus && lastFocus !== document.body && lastFocus.focus) ? lastFocus : fab;
    if (back && back.focus && !back.hidden) { try { back.focus({ preventScroll: true }); } catch (_) {} }
  }
  function autoOpen() { if (autoDone || seen() || expired) return; autoDone = true; open(true); }
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max > 0 && window.scrollY / max >= 0.4) autoOpen();
  }
  if (!seen() && !expired) {
    setTimeout(autoOpen, 6000);
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  if (fab) fab.addEventListener('click', function () { if (!expired) open(false); });
  pop.querySelectorAll('[data-ny-close]').forEach(function (b) { b.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) {
    if (pop.hidden) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'Tab') {
      var f = Array.prototype.filter.call(card.querySelectorAll('button, input, a[href]'), function (el) { return !el.disabled && el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === card)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  var form = document.getElementById('ny-form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var err = form.querySelector('.ny-err'), btn = form.querySelector('button[type=submit]'), label = btn.querySelector('span');
    if (String(form.elements.botcheck.value || '').trim() !== '') return;
    var name = String(form.elements.name.value || '').trim();
    var email = String(form.elements.email.value || '').trim();
    var consent = form.elements.consent;
    function fail(el, msg) { el.setAttribute('aria-invalid', 'true'); err.textContent = msg; err.hidden = false; el.focus(); }
    form.querySelectorAll('[aria-invalid]').forEach(function (el) { el.removeAttribute('aria-invalid'); });
    if (!name) { fail(form.elements.name, en() ? 'Please enter your name.' : 'Skriv inn navnet ditt.'); return; }
    if (!/.+@.+\..+/.test(email)) { fail(form.elements.email, en() ? 'Please enter a valid email address.' : 'Oppgi en gyldig e-postadresse.'); return; }
    if (!consent.checked) { fail(consent, en() ? 'Please tick the box to receive the code and offers by email.' : 'Kryss av i boksen for å få koden og tilbud på e-post.'); return; }
    err.hidden = true;
    var reveal = function () {
      form.hidden = true;
      var done = pop.querySelector('.ny-done'); done.hidden = false;
      try { done.focus({ preventScroll: true }); } catch (_) {}
    };
    btn.disabled = true; label.removeAttribute('data-i18n'); label.textContent = en() ? 'Sending…' : 'Sender…';
    var ctrl = window.AbortController ? new AbortController() : null;
    var t = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    /* Best-effort subscription in parallel: Web3Forms alone decides when the code is revealed. */
    try {
      var brevoData = new FormData();
      brevoData.append('FIRSTNAME', name);
      brevoData.append('EMAIL', email);
      brevoData.append('email_address_check', '');
      brevoData.append('locale', 'en');
      brevoData.append('html_type', 'simple');
      fetch(BREVO_FORM_URL, { method: 'POST', mode: 'no-cors', body: brevoData }).catch(function () {});
    } catch (_) {}
    fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, signal: ctrl ? ctrl.signal : undefined,
      body: JSON.stringify({ access_key: '8f4a49cb-a910-456e-a73a-186e0ec91dfc', from_name: 'Sidevev Nettside', Navn: name, 'E-post': email, Samtykke: 'Ja – e-post om kode NEWYEAR2027 og tilbud/oppfølging (GDPR art. 6(1)(a), mfl. § 15)', lead_source: 'NEWYEAR2027 Popup', Side: location.href, Sprak: en() ? 'en' : 'nb', subject: 'Nyttårskode NEWYEAR2027 – ny e-post fra sidevev.no', replyto: email, botcheck: false }) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && (j.success === true || j.success === 'true'); }); })
      .catch(function () { return false; })
      .then(function (ok) {
        clearTimeout(t);
        btn.disabled = false; label.setAttribute('data-i18n', 'ny_btn'); label.textContent = en() ? 'Get code NEWYEAR2027' : 'Få koden NEWYEAR2027';
        if (!ok) { err.textContent = en() ? 'Sorry, something went wrong. Please try again.' : 'Beklager, noe gikk galt. Prøv igjen.'; err.hidden = false; return; }
        reveal();
      });
  });
  document.getElementById('ny-copy').addEventListener('click', function () {
    var span = this.querySelector('span');
    var done = function () { span.removeAttribute('data-i18n'); span.textContent = en() ? 'Copied' : 'Kopiert'; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText('NEWYEAR2027').then(done, done); else done();
  });
  document.getElementById('ny-use').addEventListener('click', function () {
    close();
    if (window.SidevevSetDiscountCode) window.SidevevSetDiscountCode('NEWYEAR2027');
    if (window.SidevevGoContact) window.SidevevGoContact();
    else { var c = document.getElementById('contact'); if (c) c.scrollIntoView({ behavior: 'smooth' }); }
    setTimeout(function () { var i = document.getElementById('discount-code'); if (i) { try { i.focus({ preventScroll: true }); } catch (_) {} } }, 1400);
  });
})();


/* lead magnet form: sends the email to hei@sidevev.no via Web3Forms, then unlocks the checklist right away */
(function () {
  var form = document.getElementById('leadmagnet-form'); if (!form) return;
  var ENDPOINT = 'https://api.web3forms.com/submit';
  function en() { return document.documentElement.lang === 'en'; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var err = form.querySelector('.lm-err'), input = form.elements.email, btn = form.querySelector('button[type=submit]'), label = btn.querySelector('span');
    var done = form.querySelector('.lm-done');
    if (String(form.elements.botcheck.value || '').trim() !== '') return;
    var email = String(input.value || '').trim();
    if (!/.+@.+\..+/.test(email)) { input.setAttribute('aria-invalid', 'true'); err.textContent = en() ? 'Please enter a valid email address.' : 'Oppgi en gyldig e-postadresse.'; err.hidden = false; input.focus(); return; }
    input.removeAttribute('aria-invalid'); err.hidden = true;
    var unlock = function () {
      form.querySelector('.fld').hidden = true; btn.hidden = true; form.querySelector('.lm-note').hidden = true;
      done.hidden = false; done.focus({ preventScroll: true });
    };
    btn.disabled = true; label.removeAttribute('data-i18n'); label.textContent = en() ? 'Sending…' : 'Sender…';
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, signal: ctrl ? ctrl.signal : undefined,
      body: JSON.stringify({ access_key: '8f4a49cb-a910-456e-a73a-186e0ec91dfc', from_name: 'Sidevev Nettside', 'E-post': email, Side: location.href, Sprak: en() ? 'en' : 'nb', subject: 'Ny lead magnet-nedlasting – sidevev.no', replyto: email, botcheck: false }) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && (j.success === true || j.success === 'true'); }); })
      .catch(function () { return false; })
      .then(function (ok) {
        clearTimeout(timer);
        btn.disabled = false; label.setAttribute('data-i18n', 'lm_btn'); label.textContent = en() ? 'Send me the checklist' : 'Send meg sjekklisten';
        try { localStorage.setItem('sidevev-leadmagnet', JSON.stringify({ email: email, at: new Date().toISOString(), sent: ok })); } catch (_) {}
        unlock();
        if (ok) document.dispatchEvent(new CustomEvent('sidevev:conversion', { detail: { type: 'leadmagnet' } }));
      });
  });
})();

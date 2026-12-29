/* Sidevev AI chat assistant – rule-based, runs fully in the browser (no API keys, 0 kr/month).
   Bottom-left launcher with an animated AI face; leads go to hei@sidevev.no via Web3Forms. */
(function () {
  if (window.__sidevevAI || document.getElementById('svai-launch')) return;
  window.__sidevevAI = true;

  var W3F = 'https://api.web3forms.com/submit';
  var W3F_KEY = '8f4a49cb-a910-456e-a73a-186e0ec91dfc';
  var END = Date.parse('2027-01-12T23:59:59+01:00');
  var lang = document.documentElement.lang === 'en' ? 'en' : 'nb';

  /* ---------- styles ---------- */
  var css = [
    '#svai-launch,#svai-panel{--lime:#d4f352;font-family:"Schibsted Grotesk",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;box-sizing:border-box}',
    '#svai-launch *,#svai-panel *{box-sizing:border-box}',
    '#svai-launch{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom) + var(--svai-shift,0px) + var(--svai-lift,0px));z-index:1100;display:inline-flex;align-items:center;gap:9px;height:48px;padding:5px 16px 5px 5px;border-radius:999px;cursor:pointer;',
    'background:linear-gradient(160deg,rgba(22,34,30,.82),rgba(8,14,12,.78));-webkit-backdrop-filter:blur(18px) saturate(150%);backdrop-filter:blur(18px) saturate(150%);',
    'border:1px solid rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 0 0 1px rgba(212,243,82,.10),0 16px 36px -14px rgba(0,0,0,.55),0 0 22px -8px rgba(212,243,82,.35);',
    'color:#f4f7f2;font-weight:500;font-size:13.5px;line-height:1;letter-spacing:.01em;transition:transform .3s cubic-bezier(.22,1,.36,1),box-shadow .3s,bottom .3s ease}',
    '#svai-launch:hover{transform:translateY(-2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 0 0 1px rgba(212,243,82,.28),0 20px 40px -14px rgba(0,0,0,.6),0 0 28px -6px rgba(212,243,82,.5)}',
    '#svai-launch:focus-visible,#svai-panel :focus-visible{outline:2px solid var(--lime);outline-offset:2px}',
    '.svai-orb{position:relative;width:38px;height:38px;border-radius:50%;flex:none;display:grid;place-items:center;background:radial-gradient(circle at 35% 28%,rgba(255,255,255,.16),rgba(255,255,255,.03) 55%,rgba(0,0,0,.25));border:1px solid rgba(255,255,255,.14);box-shadow:inset 0 0 12px rgba(212,243,82,.10)}',
    '.svai-dot{position:absolute;right:-1px;bottom:0;width:10px;height:10px;border-radius:50%;background:#3ddc84;border:2px solid #0c1512;box-shadow:0 0 8px rgba(61,220,132,.8)}',
    '.svai-face{width:30px;height:30px;display:block;overflow:visible}',
    '.svai-eyes{animation:svai-glance 9s ease-in-out infinite;transform-box:fill-box;transform-origin:center}',
    '.svai-look{transition:transform .18s ease-out}',
    '.svai-eye{transform-box:fill-box;transform-origin:center;animation:svai-blink 9s ease-in-out infinite}',
    '@keyframes svai-glance{0%,12%{transform:translateX(0)}20%,32%{transform:translateX(-3.2px)}40%,50%{transform:translateX(0)}58%,70%{transform:translateX(3.2px)}78%,100%{transform:translateX(0)}}',
    '@keyframes svai-blink{0%,84%,92%,100%{transform:scaleY(1)}87%,89%{transform:scaleY(.08)}}',
    '#svai-launch.is-open .svai-eyes{animation:none}',
    /* panel */
    '#svai-panel{position:fixed;left:16px;bottom:calc(76px + env(safe-area-inset-bottom) + var(--svai-shift,0px) + var(--svai-lift,0px));z-index:1150;width:min(360px,calc(100vw - 24px));height:min(520px,calc(100dvh - 100px - var(--svai-lift,0px)));',
    'display:flex;flex-direction:column;overflow:hidden;border-radius:22px;color:#eef3ee;',
    'background:linear-gradient(165deg,rgba(20,31,27,.86),rgba(7,12,10,.84));-webkit-backdrop-filter:blur(22px) saturate(150%);backdrop-filter:blur(22px) saturate(150%);',
    'border:1px solid rgba(255,255,255,.14);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 0 0 1px rgba(212,243,82,.08),0 40px 80px -24px rgba(0,0,0,.65);',
    'opacity:0;transform:translateY(14px) scale(.97);transform-origin:bottom left;pointer-events:none;transition:opacity .28s ease,transform .32s cubic-bezier(.22,1,.36,1),bottom .3s ease}',
    '#svai-panel[hidden]{display:none}',
    '#svai-panel.is-open{opacity:1;transform:none;pointer-events:auto}',
    '.svai-hd{display:flex;align-items:center;gap:10px;padding:12px 12px 12px 14px;border-bottom:1px solid rgba(255,255,255,.08);background:linear-gradient(180deg,rgba(255,255,255,.05),transparent)}',
    '.svai-hd .svai-orb{width:40px;height:40px}',
    '.svai-hd-t{flex:1;min-width:0}',
    '.svai-hd-t strong{display:block;font-size:15px;font-weight:600;color:#fff;letter-spacing:.01em}',
    '.svai-hd-t span{display:block;font-size:12px;color:rgba(238,243,238,.66);margin-top:2px}',
    '.svai-x{flex:none;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:#eef3ee;font-size:20px;line-height:1;cursor:pointer;display:grid;place-items:center;transition:background .2s}',
    '.svai-x:hover{background:rgba(255,255,255,.14)}',
    '.svai-msgs{flex:1;overflow-y:auto;padding:14px 12px 6px;display:flex;flex-direction:column;gap:8px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.2) transparent;overscroll-behavior:contain}',
    '.svai-m{max-width:86%;padding:10px 13px;border-radius:16px;font-size:14px;line-height:1.48;white-space:pre-line;word-wrap:break-word;animation:svai-in .25s ease both}',
    '@keyframes svai-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}',
    '.svai-m.bot{align-self:flex-start;background:rgba(255,255,255,.075);border:1px solid rgba(255,255,255,.09);border-bottom-left-radius:6px;color:#eef3ee}',
    '.svai-m.bot strong{color:#fff;font-weight:600}',
    '.svai-m.user{align-self:flex-end;background:var(--lime);color:#0d1f1a;border-bottom-right-radius:6px;font-weight:500}',
    '.svai-m a{color:var(--lime);text-decoration:underline}',
    '.svai-typing{display:inline-flex;gap:4px;align-items:center;padding:12px 14px}',
    '.svai-typing i{width:6px;height:6px;border-radius:50%;background:rgba(238,243,238,.7);animation:svai-tp 1s infinite ease-in-out}',
    '.svai-typing i:nth-child(2){animation-delay:.15s}.svai-typing i:nth-child(3){animation-delay:.3s}',
    '@keyframes svai-tp{0%,80%,100%{transform:translateY(0);opacity:.5}40%{transform:translateY(-4px);opacity:1}}',
    '.svai-chips{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:100%;animation:svai-in .3s ease both}',
    '.svai-chip{border:1px solid rgba(212,243,82,.38);background:rgba(212,243,82,.08);color:#e9f7b8;border-radius:999px;padding:7px 11px;font:500 12.5px/1.2 inherit;cursor:pointer;transition:background .2s,border-color .2s}',
    '.svai-chip:hover{background:rgba(212,243,82,.2);border-color:rgba(212,243,82,.7)}',
    '.svai-form{align-self:stretch;max-width:100%;display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:16px;background:rgba(255,255,255,.06);border:1px solid rgba(212,243,82,.22);animation:svai-in .3s ease both}',
    '.svai-form label{display:flex;flex-direction:column;gap:4px;font-size:12px;color:rgba(238,243,238,.78)}',
    '.svai-form input,.svai-form textarea{width:100%;border-radius:10px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.28);color:#fff;padding:9px 11px;font:400 16px/1.3 inherit;outline:none}',
    '.svai-form textarea{resize:none;min-height:58px}',
    '.svai-form input:focus,.svai-form textarea:focus{border-color:rgba(212,243,82,.7);box-shadow:0 0 0 3px rgba(212,243,82,.14)}',
    '.svai-form input[aria-invalid=true]{border-color:#ff7a6b}',
    '.svai-hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;opacity:0}',
    '.svai-note{font-size:11px;line-height:1.4;color:rgba(238,243,238,.6);margin:0}',
    '.svai-note a{color:rgba(238,243,238,.85)}',
    '.svai-send{border:0;border-radius:999px;background:var(--lime);color:#0d1f1a;font:600 13.5px/1 inherit;padding:11px 14px;cursor:pointer;transition:filter .2s}',
    '.svai-send:hover{filter:brightness(1.06)}.svai-send:disabled{opacity:.6;cursor:default}',
    '.svai-err{font-size:12px;color:#ff9b8f;margin:0}',
    '.svai-in{display:flex;gap:8px;padding:10px 10px 8px;border-top:1px solid rgba(255,255,255,.08)}',
    '.svai-in input{flex:1;min-width:0;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(0,0,0,.28);color:#fff;padding:10px 14px;font:400 16px/1.3 inherit;outline:none}',
    '.svai-in input::placeholder{color:rgba(238,243,238,.45)}',
    '.svai-in input:focus{border-color:rgba(212,243,82,.6)}',
    '.svai-go{flex:none;width:40px;height:40px;border-radius:50%;border:0;background:var(--lime);color:#0d1f1a;cursor:pointer;display:grid;place-items:center}',
    '.svai-go svg{width:18px;height:18px}',
    '.svai-ft{padding:0 12px 8px;font-size:10.5px;color:rgba(238,243,238,.42);text-align:center}',
    '@media (max-width:600px){#svai-launch{left:12px;bottom:calc(12px + env(safe-area-inset-bottom) + var(--svai-shift,0px) + var(--svai-lift,0px))}#svai-panel{left:12px;bottom:calc(70px + env(safe-area-inset-bottom) + var(--svai-shift,0px) + var(--svai-lift,0px));height:min(520px,calc(100dvh - 92px - var(--svai-lift,0px)))}}',
    '@media (max-width:379px){#svai-launch{height:44px;padding:4px 12px 4px 4px;gap:7px;font-size:12.5px}#svai-launch .svai-orb{width:34px;height:34px}#svai-launch .svai-face{width:27px;height:27px}}',
    '@media (max-width:339px){#svai-launch .svai-lbl-long{display:none}}',
    "#svai-panel input,#svai-panel textarea{font-size:16px!important;max-width:100%;min-width:0;box-sizing:border-box;-webkit-text-size-adjust:100%}",
    "#svai-panel .svai-in{display:flex;flex-wrap:nowrap;align-items:center;box-sizing:border-box;width:100%;min-width:0}",
    "#svai-panel .svai-in input{flex:1 1 auto;min-width:0;width:100%;height:auto;margin:0}",
    "#svai-panel .svai-go{flex:0 0 auto}",
    "#svai-panel{height:min(400px,50vh);max-height:min(400px,50vh);min-height:0}",
    "#svai-panel .svai-hd,#svai-panel .svai-in,#svai-panel .svai-ft{flex-shrink:0}",
    "#svai-panel .svai-hd{margin:0;padding:8px 10px 8px 12px}",
    "#svai-panel .svai-hd .svai-orb{width:32px;height:32px}",
    "#svai-panel .svai-msgs{flex:1 1 auto;min-height:0;min-width:0;overflow-x:hidden;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:10px 12px 8px;position:relative}",
    "#svai-panel .svai-msgs>*{flex-shrink:0}",
    "#svai-panel .svai-m{overflow-wrap:anywhere}",
    "#svai-panel .svai-hp{position:absolute!important;left:0!important;top:0!important;width:1px!important;max-width:1px!important;clip-path:inset(50%)}",
    "#svai-panel .svai-in{padding:7px 10px}",
    "#svai-panel .svai-in input{padding:8px 12px}",
    "@media (max-width:640px){",
    "#svai-panel{left:12px;right:12px;width:auto;height:min(340px,46vh);max-height:min(340px,46vh);margin:0;border-radius:18px;transition:opacity .28s ease,transform .32s cubic-bezier(.22,1,.36,1)}",
    "#svai-panel .svai-hd{padding:5px 8px 5px 12px}",
    "#svai-panel .svai-hd .svai-orb{width:30px;height:30px}",
    "#svai-panel .svai-hd-t strong{font-size:14px;line-height:1.2}",
    "#svai-panel .svai-hd-t span{display:none}",
    "#svai-panel .svai-x{width:32px;height:32px;padding:0}",
    "#svai-panel .svai-ft{display:none}",
    "#svai-panel .svai-in{padding:6px 8px}",
    "#svai-panel .svai-in input{min-height:40px;padding:6px 12px}",
    "#svai-launch.svai-keyboard-hidden{visibility:hidden;pointer-events:none}",
    "}",
    "@media (min-width:601px) and (max-width:640px){#svai-launch{left:12px;bottom:calc(12px + env(safe-area-inset-bottom) + var(--svai-shift,0px) + var(--svai-lift,0px))}}",
    '@media (prefers-reduced-motion:reduce){.svai-eyes,.svai-eye,.svai-m,.svai-chips,.svai-form,.svai-typing i{animation:none!important}#svai-launch,#svai-panel,.svai-look{transition:none!important}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'svai-css'; st.textContent = css; document.head.appendChild(st);

  function faceSVG() {
    return '<svg class="svai-face" viewBox="0 0 40 40" aria-hidden="true" focusable="false">' +
      '<rect x="4" y="9" width="32" height="22" rx="11" fill="rgba(0,0,0,.38)" stroke="rgba(255,255,255,.14)"/>' +
      '<g class="svai-eyes"><g class="svai-look">' +
      '<rect class="svai-eye" x="12.2" y="14.5" width="5" height="11" rx="2.5" fill="#d4f352"/>' +
      '<rect class="svai-eye" x="22.8" y="14.5" width="5" height="11" rx="2.5" fill="#fff8ea"/>' +
      '</g></g>' +
      '<path d="M17.5 28.2c1.6 1 3.4 1 5 0" stroke="rgba(255,255,255,.35)" stroke-width="1.2" stroke-linecap="round" fill="none"/>' +
      '</svg>';
  }
  function orb() { return '<span class="svai-orb">' + faceSVG() + '<span class="svai-dot"></span></span>'; }

  /* ---------- DOM ---------- */
  var launch = document.createElement('button');
  launch.type = 'button'; launch.id = 'svai-launch';
  launch.setAttribute('aria-expanded', 'false'); launch.setAttribute('aria-controls', 'svai-panel');
  launch.innerHTML = orb() + '<span class="svai-lbl"></span>';

  var panel = document.createElement('section');
  panel.id = 'svai-panel'; panel.hidden = true;
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'false'); panel.setAttribute('aria-labelledby', 'svai-title');
  panel.innerHTML =
    '<header class="svai-hd">' + orb() +
      '<div class="svai-hd-t"><strong id="svai-title">Sidevev AI</strong><span class="svai-sub"></span></div>' +
      '<button type="button" class="svai-x" aria-label="Lukk">×</button></header>' +
    '<div class="svai-msgs" role="log" aria-live="polite" aria-relevant="additions"></div>' +
    '<form class="svai-in" autocomplete="off"><input type="text" maxlength="400" enterkeyhint="send">' +
      '<button type="submit" class="svai-go" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>' +
    '<div class="svai-ft"></div>';
  document.body.appendChild(launch);
  document.body.appendChild(panel);

  var msgs = panel.querySelector('.svai-msgs');
  var input = panel.querySelector('.svai-in input');
  var lbl = launch.querySelector('.svai-lbl');

  var T = {
    nb: { label: 'Spør Sidevev AI', labelShort: 'Spør AI', open: 'Åpne Sidevev AI-chat', close: 'Lukk chatten', sub: 'Svarer på sekunder', ph: 'Skriv spørsmålet ditt…', send: 'Send',
      foot: 'Automatisk assistent · Sidevev, Jessheim',
      hello: 'Hei! 👋 Jeg er Sidevev AI. Spør meg om priser, pakker, rabatter, leveringstid eller hva som helst om nettsider.',
      chips: [['prices', 'Hva koster en nettside?'], ['compare', 'Launch vs Enterprise'], ['fifty', 'Hvordan får jeg 50 % rabatt?'], ['lead', 'Book gratis prat']],
      c_compare: 'Se Launch vs Enterprise', c_fifty: 'Hvordan får jeg 50 % rabatt?', c_lead: 'Book gratis prat / Få tilbud', c_prices: 'Se priser', c_shop: 'Nettbutikk SPECIAL', c_contact: 'Kontaktinfo',
      f_title: 'Legg igjen kontaktinfo, så tar vi kontakt med deg:', f_name: 'Navn', f_contact: 'E-post eller telefon', f_proj: 'Kort om prosjektet', f_send: 'Send forespørsel', f_sending: 'Sender…',
      f_note: 'Vi bruker opplysningene bare til å svare på henvendelsen din. ', f_priv: 'Personvern',
      f_req: 'Fyll inn navn og e-post eller telefon.', f_fail: 'Beklager, noe gikk galt. Prøv igjen, eller skriv til hei@sidevev.no.',
      f_ok: 'Takk! 🙌 Vi har mottatt henvendelsen din og tar kontakt så snart som mulig.',
      fallback: 'Det kan jeg ikke svare sikkert på ennå. Jeg kan hjelpe med priser, pakker, rabattkoder, leveringstid, Vipps, booking, nettbutikk og kontakt. Vil du heller at en av oss svarer deg personlig?' },
    en: { label: 'Ask Sidevev AI', labelShort: 'Ask AI', open: 'Open Sidevev AI chat', close: 'Close chat', sub: 'Replies in seconds', ph: 'Type your question…', send: 'Send',
      foot: 'Automated assistant · Sidevev, Jessheim',
      hello: 'Hi! 👋 I’m Sidevev AI. Ask me about prices, packages, discounts, delivery time or anything about websites.',
      chips: [['prices', 'What does a website cost?'], ['compare', 'Launch vs Enterprise'], ['fifty', 'How do I get 50% off?'], ['lead', 'Book a free call']],
      c_compare: 'See Launch vs Enterprise', c_fifty: 'How do I get 50% off?', c_lead: 'Book a free call / Get a quote', c_prices: 'See prices', c_shop: 'Online store SPECIAL', c_contact: 'Contact info',
      f_title: 'Leave your contact details and we’ll get back to you:', f_name: 'Name', f_contact: 'Email or phone', f_proj: 'Briefly about the project', f_send: 'Send request', f_sending: 'Sending…',
      f_note: 'We only use your details to answer your enquiry. ', f_priv: 'Privacy',
      f_req: 'Please enter your name and an email or phone number.', f_fail: 'Sorry, something went wrong. Try again or email hei@sidevev.no.',
      f_ok: 'Thank you! 🙌 We’ve received your enquiry and will get back to you as soon as possible.',
      fallback: 'I’m not sure about that yet. I can help with prices, packages, discount codes, delivery time, Vipps, booking, online stores and contact. Would you rather have one of us reply personally?' }
  };
  function t() { return T[lang]; }

  function applyUI() {
    var d = t();
    var narrow = window.innerWidth < 380;
    lbl.innerHTML = narrow ? '<span class="svai-lbl-long">' + d.label + '</span><span class="svai-lbl-short" style="display:none">' + d.labelShort + '</span>' : d.label;
    if (narrow && window.innerWidth < 340) { lbl.querySelector('.svai-lbl-long').style.display = 'none'; lbl.querySelector('.svai-lbl-short').style.display = ''; }
    launch.setAttribute('aria-label', d.open);
    panel.querySelector('.svai-sub').textContent = d.sub;
    panel.querySelector('.svai-x').setAttribute('aria-label', d.close);
    input.placeholder = d.ph; input.setAttribute('aria-label', d.ph);
    panel.querySelector('.svai-go').setAttribute('aria-label', d.send);
    panel.querySelector('.svai-ft').textContent = d.foot;
  }

  /* ---------- knowledge / engine ---------- */
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9æøåäöéü\s-]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function lev(a, b) {
    if (a === b) return 0;
    var m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    var prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      var tmp = prev; prev = cur; cur = tmp;
    }
    return prev[n];
  }
  function detectLang(q) {
    var s = ' ' + norm(q) + ' ';
    var no = ['hva','koster','pris','prisen','priser','nettside','nettsiden','hjemmeside','jeg','dere','vi','og','ikke','hvordan','hvor','lang','tid','rabatt','kode','kan','vil','hei','takk','har','er','en','et','for','til','med','på','av','som','om','får','mye','billig','når','hvem','oss','meg','deg','lager','lage','trenger','bestille','timebestilling','nettbutikk','avdrag','delbetaling','levering','uker','bedrift','kjapt','hei','god dag','tusen takk','ha det','snakkes'];
    var en = ['what','how','much','cost','costs','price','prices','website','websites','the','you','your','do','does','can','i','is','are','discount','code','hello','hi','thanks','thank','and','for','with','need','want','long','time','delivery','store','shop','booking','who','where','contact','about','please','get','offer','quote','call','have','my','me','vs','versus','difference','installments','cheap'];
    var toks = s.trim().split(' ');
    var a = 0, b = 0;
    toks.forEach(function (w) { if (no.indexOf(w) >= 0) a++; if (en.indexOf(w) >= 0) b++; });
    if (/[æøå]/.test(s)) a += 2;
    if (a > b) return 'nb';
    if (b > a) return 'en';
    return null;
  }

  // keyword: [text, weight]; multiword phrases match as substrings, single words match tokens (fuzzy for len>=5)
  var INTENTS = [
    { id: 'lead', kw: [['tilbud', 3], ['fa tilbud', 4], ['be om tilbud', 4], ['gratis prat', 5], ['book', 2], ['ring meg', 4], ['kontakt meg', 4], ['snakke med', 3], ['snakk med', 3], ['menneske', 3], ['konsulent', 3], ['quote', 4], ['get a quote', 5], ['free call', 5], ['call me', 4], ['contact me', 4], ['talk to', 3], ['human', 3], ['person', 1], ['komme i gang', 3], ['starte prosjekt', 4], ['start project', 4], ['get started', 3], ['bestille nettside', 4], ['kjop', 2]] },
    { id: 'fifty', kw: [['50', 4], ['50%', 4], ['newyear2027', 6], ['nyttarskode', 4], ['ekstra rabatt', 4], ['extra discount', 4], ['extra 15', 4], ['15 ekstra', 4], ['rabatt knappen', 3], ['rabattknappen', 3]] },
    { id: 'discount', kw: [['rabatt', 3], ['rabatten', 3], ['rabattkode', 5], ['kode', 3], ['koden', 3], ['sidevev35', 6], ['35', 2], ['discount', 3], ['coupon', 4], ['promo', 3], ['code', 3], ['salg', 1], ['tilbudspris', 2], ['offer', 2], ['deal', 2], ['billigere', 2], ['cheaper', 2]] },
    { id: 'shop', kw: [['nettbutikk', 5], ['nettbutikken', 5], ['nettbutikker', 5], ['netthandel', 4], ['webshop', 5], ['web shop', 5], ['online store', 5], ['online shop', 5], ['ecommerce', 5], ['e commerce', 5], ['e handel', 4], ['klarna', 4], ['klesbutikk', 4], ['selge pa nett', 4], ['sell online', 4], ['produkter', 2], ['handlekurv', 4], ['lagerstyring', 4], ['shop', 2], ['store', 1], ['special', 3]] },
    { id: 'compare', kw: [['launch vs enterprise', 8], ['vs', 4], ['versus', 4], ['forskjell', 4], ['forskjellen', 4], ['difference', 4], ['sammenlign', 4], ['compare', 4], ['hvilken pakke', 5], ['which package', 5], ['which plan', 5], ['hvilken passer', 4]] },
    { id: 'enterprise', kw: [['enterprise', 5], ['vipps', 4], ['booking', 3], ['bestilling', 3], ['nettbestilling', 4], ['timebestilling', 4], ['bestille time', 4], ['booke', 2], ['fiken', 4], ['tripletex', 4], ['regnskap', 3], ['integrasjon', 3], ['integrasjoner', 3], ['integration', 3], ['automatisering', 3], ['automation', 3], ['restaurant', 3], ['restauranten', 3], ['takeaway', 4], ['frisor', 1], ['salong', 3], ['klinikk', 3], ['tannlege', 3], ['payments', 3], ['betaling', 2], ['appointments', 3], ['accounting', 3], ['orders', 2], ['ordre', 2], ['kasse', 2]] },
    { id: 'launch', kw: [['launch', 5], ['grunnpakke', 4], ['enkel nettside', 4], ['basic', 3], ['starter', 2], ['kontaktskjema', 2], ['handverker', 2], ['rorlegger', 2], ['elektriker', 2], ['small business', 2]] },
    { id: 'installments', kw: [['delbetaling', 5], ['avdrag', 5], ['nedbetaling', 4], ['manedlig betaling', 3], ['installment', 5], ['installments', 5], ['pay monthly', 4], ['payment plan', 4], ['dele opp', 3], ['finansiering', 3]] },
    { id: 'timeline', kw: [['hvor lang tid', 6], ['leveringstid', 5], ['hvor raskt', 5], ['hvor fort', 5], ['hvor lenge', 4], ['tar det', 3], ['uker', 3], ['levering', 3], ['ferdig', 2], ['how long', 6], ['delivery time', 5], ['how fast', 5], ['how quickly', 5], ['weeks', 3], ['timeline', 4], ['turnaround', 4]] },
    { id: 'process', kw: [['prosess', 4], ['prosessen', 4], ['hvordan fungerer', 5], ['hvordan foregar', 5], ['slik fungerer', 4], ['fremgangsmate', 4], ['steg', 2], ['process', 4], ['how does it work', 6], ['how it works', 5], ['steps', 3], ['workflow', 3]] },
    { id: 'maintenance', kw: [['vedlikehold', 5], ['drift', 3], ['driftsavtale', 5], ['launch care', 5], ['enterprise care', 5], ['hosting', 4], ['support', 2], ['oppdatere', 2], ['manedspris', 3], ['maintenance', 5], ['care plan', 4], ['monthly', 2], ['per maned', 2]] },
    { id: 'seo', kw: [['seo', 5], ['google', 4], ['synlighet', 4], ['synlig', 3], ['sok', 2], ['ranking', 4], ['rank', 3], ['found on google', 5], ['search', 2], ['bli funnet', 4]] },
    { id: 'about', kw: [['hvem er dere', 6], ['hvem er sidevev', 6], ['om sidevev', 5], ['om dere', 4], ['hvor holder dere til', 6], ['hvor er dere', 5], ['jessheim', 3], ['oslo', 2], ['who are you', 6], ['about sidevev', 5], ['about you', 4], ['where are you', 5], ['located', 3], ['org nr', 3]] },
    { id: 'contact', kw: [['kontakt', 3], ['kontaktinfo', 5], ['telefon', 4], ['telefonnummer', 5], ['nummer', 2], ['epost', 3], ['e post', 3], ['mail', 2], ['email', 3], ['phone', 4], ['contact', 3], ['ringe', 2], ['adresse', 3], ['address', 3]] },
    { id: 'prices', kw: [['pris', 4], ['prisen', 4], ['priser', 4], ['prisene', 4], ['koster', 5], ['kostnad', 4], ['hva koster', 6], ['hvor mye', 4], ['pakke', 3], ['pakker', 3], ['pakken', 3], ['price', 4], ['prices', 4], ['pricing', 4], ['cost', 5], ['how much', 5], ['package', 3], ['packages', 3], ['plans', 2], ['nok', 1], ['budsjett', 2], ['budget', 2]] },
    { id: 'greeting', kw: [['hei', 4], ['heisann', 4], ['hallo', 4], ['god dag', 4], ['god morgen', 4], ['halla', 4], ['hello', 4], ['hi', 4], ['hey', 4], ['good morning', 4], ['good evening', 4]] },
    { id: 'thanks', kw: [['takk', 4], ['tusen takk', 5], ['thanks', 4], ['thank you', 5], ['thx', 4], ['supert', 2], ['flott', 2], ['great', 2], ['perfect', 2], ['perfekt', 2]] },
    { id: 'bye', kw: [['ha det', 4], ['hade', 4], ['bye', 4], ['goodbye', 4], ['snakkes', 3], ['see you', 3], ['farvel', 4]] },
    { id: 'bot', kw: [['er du en robot', 6], ['er du ai', 5], ['robot', 3], ['bot', 3], ['kunstig intelligens', 4], ['are you a bot', 6], ['are you ai', 5], ['are you human', 5], ['chatgpt', 3]] }
  ];

  function score(q) {
    var s = norm(q), toks = s.split(' ').filter(Boolean), out = {};
    INTENTS.forEach(function (it) {
      var sc = 0;
      it.kw.forEach(function (k) {
        var word = k[0], w = k[1];
        if (word.indexOf(' ') >= 0) { if ((' ' + s + ' ').indexOf(' ' + word + ' ') >= 0) sc += w; return; }
        for (var i = 0; i < toks.length; i++) {
          var tk = toks[i];
          if (tk === word) { sc += w; return; }
          if (word.length >= 5 && tk.length >= 4 && Math.abs(tk.length - word.length) <= 2 && lev(tk, word) <= (word.length >= 8 ? 2 : 1)) { sc += w * 0.8; return; }
          if (word.length >= 6 && tk.length > word.length && tk.indexOf(word) === 0) { sc += w * 0.7; return; }
        }
      });
      out[it.id] = sc;
    });
    return out;
  }

  function offerActive() { return Date.now() < END; }

  function answers(L) {
    var act = offerActive();
    if (L === 'en') return {
      prices: 'Our packages (NOK, excl. VAT where applicable):\n\n• Launch: 20,000 – 35,000 kr' + (act ? ' – 35% off with code SIDEVEV35 (you save 7,000 – 12,250 kr)' : '') + '\n• Enterprise: from 35,000 kr' + (act ? ' – 35% off with code SIDEVEV35 (you save from 12,250 kr)' : '') + '\n• Online store SPECIAL: 52,000 kr (was 80,000 kr, you save 28,000 kr) + 1,290 kr/month for operations, hosting and updates.' + (act ? '\n\nWant 50% in total? Get the code NEWYEAR2027 (extra 15% on top of 35%) via the “Rabatt” button at the bottom right.' : '') + '\n\nAll packages can be paid in instalments over up to 12 months. The final fixed price is agreed in your quote.',
      launch: 'Launch – 20,000 – 35,000 kr' + (act ? ' (35% off with SIDEVEV35: you save 7,000 – 12,250 kr)' : '') + ':\n\n• A finished, modern website that looks great on phone and PC\n• Clear contact form and call button\n• Set up for Google (SEO) so local customers find you\n• Fast delivery, typically 1–2 weeks\n• Instalments over up to 12 months\n\nBest for small and local businesses such as hairdressers, cafés and tradespeople.',
      enterprise: 'For Vipps, online ordering or booking, the right package is Enterprise – from 35,000 kr' + (act ? ' (35% off with SIDEVEV35: you save from 12,250 kr)' : '') + '.\n\nEnterprise includes everything in Launch, plus:\n• Vipps payments\n• Online ordering (e.g. restaurant/takeaway)\n• Appointment booking (salon, clinic, tradesperson)\n• Integration with Fiken/Tripletex\n• Tailored automations and integrations\n\nInstalments over up to 12 months.' + (act ? '\n\nWant 50% in total? Get the code NEWYEAR2027 (extra 15% on top of 35%) via the “Rabatt” button at the bottom right.' : ''),
      shop: 'Online store SPECIAL – 52,000 kr (was 80,000 kr, you save 28,000 kr) + 1,290 kr/month for operations, hosting and updates.\n\nA complete Norwegian online store with Vipps/Klarna/card payments, shipping, inventory management and a product catalogue, custom design, Norwegian and English, and training so you can manage products yourself.',
      compare: 'Launch vs Enterprise:\n\n• Launch (20,000 – 35,000 kr): a professional website that presents your business and brings in enquiries via contact form and call button, optimised for mobile and Google.\n• Enterprise (from 35,000 kr): everything in Launch, plus Vipps payments, online ordering, appointment booking, Fiken/Tripletex integration and tailored automations.\n\nRule of thumb: if you mainly need to be found and contacted, choose Launch. If customers should pay, order or book online, choose Enterprise.',
      discount: act ? 'Right now you get 35% off with the code SIDEVEV35 on Launch, Enterprise and Online store SPECIAL. The offer is valid for 14 days, until 12 January 2027.\n\nYou can get an extra 15% (50% in total) with the code NEWYEAR2027: click the “Rabatt” button at the bottom right and enter your name and email. Enter the code in the “Rabattkode” field in the contact form.\n\nThe discount applies when the operations agreement runs for at least 12 months.' : 'The New Year offer has ended. Contact us for a quote and we’ll find a good solution for you.',
      fifty: act ? 'To get 50% off in total:\n\n1. Click the “Rabatt” button at the bottom right of the page.\n2. Enter your name and email and tick the consent box.\n3. You get the code NEWYEAR2027 – an extra 15% on top of the 35% (code SIDEVEV35).\n\nValid until 12 January 2027. The discount applies when the operations agreement runs for at least 12 months.' : 'The New Year offer has ended. Contact us for a quote.',
      installments: 'Yes! All packages can be paid in instalments over up to 12 months. You always get a fixed price agreed in advance, with no hidden costs. The operations agreement is billed separately as usual.',
      timeline: 'Delivery is fast – typically 1–2 weeks for a Launch website. The exact timeline depends on the scope and is agreed in your quote.',
      process: 'How it works:\n\n1. Free, no-obligation chat (15 min)\n2. Fixed price and a clear plan with no hidden costs\n3. Design & build – you see everything along the way\n4. Launch + training and support',
      maintenance: 'Operations agreements are optional but recommended:\n\n• Launch Care: 690 kr/month – hosting and SSL, .no domain renewal, updates, weekly backup, uptime monitoring, email support and up to one hour of content changes per month.\n• Enterprise Care: from 4,900 kr/month – everything in Launch Care plus daily backup, monitoring of Vipps and integrations, priority support and up to three hours of changes per month.\n• Online store SPECIAL: 1,290 kr/month for operations, hosting and updates.\n\nNo long commitment – cancel with one month’s notice.',
      seo: 'Yes – every website is set up for Google (SEO) so local customers can find your business, with clear service pages, contact details and fast loading on mobile.',
      about: 'Sidevev (BABOI SIKTNORGE ENK, org. no. 938 774 188) is based in Jessheim in the Oslo area and builds websites for businesses across Norway. Everything can be done digitally, from the first call to launch.',
      contact: 'You can reach us here:\n\n• Email: hei@sidevev.no\n• Phone: +47 409 66 449\n\nSidevev, Ekornrudvegen 30, 2052 Jessheim, Norway. Or leave your details below and we’ll contact you.',
      greeting: 'Hi! 👋 How can I help? Ask about prices, packages, discounts or delivery time.',
      thanks: 'You’re welcome! 😊 Anything else I can help with?',
      bye: 'Thanks for stopping by! Feel free to come back anytime. 👋',
      bot: 'I’m Sidevev’s automated assistant and answer questions about our websites, prices and offers 24/7. If you’d like to talk to a person, leave your details and we’ll get back to you.'
    };
    return {
      prices: 'Våre pakker (priser i NOK, eks. mva. der dette gjelder):\n\n• Launch: 20 000 – 35 000 kr' + (act ? ' – 35 % rabatt med kode SIDEVEV35 (du sparer 7 000 – 12 250 kr)' : '') + '\n• Enterprise: fra 35 000 kr' + (act ? ' – 35 % rabatt med kode SIDEVEV35 (du sparer fra 12 250 kr)' : '') + '\n• Nettbutikk SPECIAL: 52 000 kr (før 80 000 kr, du sparer 28 000 kr) + 1 290 kr/mnd. for drift, hosting og oppdateringer.' + (act ? '\n\nVil du ha 50 % totalt? Hent koden NEWYEAR2027 (15 % ekstra på toppen av 35 %) via «Rabatt»-knappen nederst til høyre.' : '') + '\n\nAlle pakker kan betales i avdrag over opptil 12 måneder. Endelig fastpris avtales i tilbudet ditt.',
      launch: 'Launch – 20 000 – 35 000 kr' + (act ? ' (35 % rabatt med SIDEVEV35: du sparer 7 000 – 12 250 kr)' : '') + ':\n\n• Ferdig, moderne nettside som ser bra ut på telefon og PC\n• Tydelig kontaktskjema og ring-knapp\n• Satt opp for Google (SEO), slik at lokale kunder finner deg\n• Rask levering, typisk 1–2 uker\n• Delbetaling over opptil 12 måneder\n\nPasser best for små og lokale bedrifter som frisører, kafeer og håndverkere.',
      enterprise: 'For Vipps, nettbestilling eller booking er riktig pakke Enterprise – fra 35 000 kr' + (act ? ' (35 % rabatt med SIDEVEV35: du sparer fra 12 250 kr)' : '') + '.\n\nEnterprise inkluderer alt i Launch, pluss:\n• Vipps-betaling\n• Nettbestilling (f.eks. restaurant/takeaway)\n• Timebestilling/booking (salong, klinikk, håndverker)\n• Integrasjon mot Fiken/Tripletex\n• Skreddersydde automatiseringer og integrasjoner\n\nDelbetaling over opptil 12 måneder.' + (act ? '\n\nVil du ha 50 % totalt? Hent koden NEWYEAR2027 (15 % ekstra på toppen av 35 %) via «Rabatt»-knappen nederst til høyre.' : ''),
      shop: 'Nettbutikk SPECIAL – 52 000 kr (før 80 000 kr, du sparer 28 000 kr) + 1 290 kr/mnd. for drift, hosting og oppdateringer.\n\nEn komplett norsk nettbutikk med Vipps/Klarna/kort, frakt, lagerstyring og produktkatalog, eget design, norsk og engelsk, og opplæring slik at du selv kan styre produktene.',
      compare: 'Launch vs Enterprise:\n\n• Launch (20 000 – 35 000 kr): en profesjonell nettside som presenterer bedriften og gir henvendelser via kontaktskjema og ring-knapp, tilpasset mobil og Google.\n• Enterprise (fra 35 000 kr): alt i Launch, pluss Vipps-betaling, nettbestilling, timebestilling/booking, integrasjon mot Fiken/Tripletex og skreddersydde automatiseringer.\n\nTommelfingerregel: trenger du først og fremst å bli funnet og kontaktet, velg Launch. Skal kundene betale, bestille eller booke på nett, velg Enterprise.',
      discount: act ? 'Akkurat nå får du 35 % rabatt med koden SIDEVEV35 på Launch, Enterprise og Nettbutikk SPECIAL. Tilbudet gjelder i 14 dager, t.o.m. 12. januar 2027.\n\nDu kan få 15 % ekstra (50 % totalt) med koden NEWYEAR2027: klikk på «Rabatt»-knappen nederst til høyre og registrer navn og e-post. Skriv inn koden i feltet «Rabattkode» i kontaktskjemaet.\n\nRabatten gjelder når driftsavtalen løper i minst 12 måneder.' : 'Nyttårstilbudet er avsluttet. Ta kontakt for et tilbud, så finner vi en god løsning for deg.',
      fifty: act ? 'Slik får du 50 % rabatt totalt:\n\n1. Klikk på «Rabatt»-knappen nederst til høyre på siden.\n2. Skriv inn navn og e-post og kryss av for samtykke.\n3. Du får koden NEWYEAR2027 – 15 % ekstra på toppen av 35 % (kode SIDEVEV35).\n\nGjelder t.o.m. 12. januar 2027. Rabatten gjelder når driftsavtalen løper i minst 12 måneder.' : 'Nyttårstilbudet er avsluttet. Ta kontakt for et tilbud.',
      installments: 'Ja! Alle pakker kan betales i avdrag over opptil 12 måneder. Du får alltid fastpris avtalt på forhånd, uten skjulte kostnader. Driftsavtalen faktureres i tillegg som vanlig.',
      timeline: 'Leveringen er rask – typisk 1–2 uker for en Launch-nettside. Nøyaktig tidsplan avhenger av omfanget og avtales i tilbudet ditt.',
      process: 'Slik fungerer det:\n\n1. Gratis uforpliktende prat (15 min)\n2. Fastpris og tydelig plan uten skjulte kostnader\n3. Design og bygging – du ser alt underveis\n4. Lansering + opplæring og støtte',
      maintenance: 'Driftsavtalene er valgfrie, men anbefalt:\n\n• Launch Care: 690 kr/mnd. – hosting og SSL, fornyelse av .no-domenet, oppdateringer, ukentlig sikkerhetskopi, overvåking av oppetid, support på e-post og inntil én time med innholdsendringer per måned.\n• Enterprise Care: fra 4 900 kr/mnd. – alt i Launch Care, pluss daglig sikkerhetskopi, overvåking av Vipps og integrasjoner, prioritert support og inntil tre timer med endringer per måned.\n• Nettbutikk SPECIAL: 1 290 kr/mnd. for drift, hosting og oppdateringer.\n\nIngen lang bindingstid – kan sies opp med én måneds varsel.',
      seo: 'Ja – alle nettsider settes opp for Google (SEO), slik at lokale kunder finner bedriften din, med tydelige tjenestesider, kontaktinformasjon og rask lasting på mobil.',
      about: 'Sidevev (BABOI SIKTNORGE ENK, org.nr. 938 774 188) holder til på Jessheim i Oslo-området og lager nettsider for bedrifter i hele Norge. Alt kan gjøres digitalt, fra første samtale til lansering.',
      contact: 'Du når oss her:\n\n• E-post: hei@sidevev.no\n• Telefon: +47 409 66 449\n\nSidevev, Ekornrudvegen 30, 2052 Jessheim. Eller legg igjen kontaktinfo under, så tar vi kontakt med deg.',
      greeting: 'Hei! 👋 Hva kan jeg hjelpe deg med? Spør om priser, pakker, rabatter eller leveringstid.',
      thanks: 'Bare hyggelig! 😊 Er det noe mer jeg kan hjelpe med?',
      bye: 'Takk for besøket! Kom gjerne tilbake når du vil. 👋',
      bot: 'Jeg er Sidevevs automatiske assistent og svarer på spørsmål om nettsidene, prisene og tilbudene våre hele døgnet. Vil du snakke med en person, legg igjen kontaktinfo, så tar vi kontakt.'
    };
  }

  var FOLLOW = {
    prices: ['compare', 'fifty', 'lead'], launch: ['compare', 'fifty', 'lead'], enterprise: ['compare', 'shop', 'fifty', 'lead'],
    shop: ['fifty', 'lead'], compare: ['prices', 'fifty', 'lead'], discount: ['fifty', 'prices', 'lead'], fifty: ['prices', 'lead'],
    installments: ['prices', 'lead'], timeline: ['process', 'prices', 'lead'], process: ['prices', 'lead'], maintenance: ['prices', 'lead'],
    seo: ['prices', 'lead'], about: ['contact', 'prices'], contact: ['lead'], greeting: ['prices', 'compare', 'fifty', 'lead'],
    thanks: ['prices', 'lead'], bye: [], bot: ['lead', 'prices'], lead: [], fallback: ['prices', 'fifty', 'lead']
  };

  function classify(q) {
    var sc = score(q);
    var best = null, bv = 0;
    Object.keys(sc).forEach(function (k) { if (sc[k] > bv) { bv = sc[k]; best = k; } });
    if (!best || bv < 2) return 'fallback';
    // "restaurant" etc. without price words still -> enterprise; explicit lead request wins if strong
    if (sc.lead >= 4 && sc.lead >= bv) return 'lead';
    if (sc.fifty >= 4 && best !== 'shop') return 'fifty';
    if ((best === 'prices' || best === 'enterprise' || best === 'launch') && sc.compare >= 4) return 'compare';
    if (best === 'prices' && sc.shop >= 4) return 'shop';
    if (best === 'prices' && sc.enterprise >= 3) return 'enterprise';
    if (best === 'prices' && sc.launch >= 4) return 'launch';
    if (best === 'discount' && sc.shop >= 5) return 'shop';
    if ((best === 'greeting' || best === 'thanks') && bv <= 4) {
      var other = Object.keys(sc).filter(function (k) { return k !== best && sc[k] >= 3; });
      if (other.length) { other.sort(function (a, b) { return sc[b] - sc[a]; }); return other[0]; }
    }
    return best;
  }

  /* ---------- rendering ---------- */
  function scrollDown() { msgs.scrollTop = msgs.scrollHeight; }
  function addMsg(text, who) {
    var d = document.createElement('div');
    d.className = 'svai-m ' + who;
    d.textContent = text;
    msgs.appendChild(d); scrollDown();
    return d;
  }
  function chipLabel(id) {
    var d = t();
    return { compare: d.c_compare, fifty: d.c_fifty, lead: d.c_lead, prices: d.c_prices, shop: d.c_shop, contact: d.c_contact, process: lang === 'en' ? 'How it works' : 'Slik fungerer det' }[id] || id;
  }
  function addChips(ids) {
    if (!ids || !ids.length) return;
    var row = document.createElement('div'); row.className = 'svai-chips';
    ids.forEach(function (id) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'svai-chip'; b.textContent = chipLabel(id);
      b.addEventListener('click', function () { runIntent(id, chipLabel(id)); });
      row.appendChild(b);
    });
    msgs.appendChild(row); scrollDown();
  }
  function clearChips() { msgs.querySelectorAll('.svai-chips').forEach(function (c) { c.remove(); }); }

  function addLeadForm() {
    if (msgs.querySelector('.svai-form')) { var ex = msgs.querySelector('.svai-form'); var fi = ex.querySelector('input'); if (fi) fi.focus({ preventScroll: true }); return; }
    var d = t();
    var f = document.createElement('form'); f.className = 'svai-form'; f.noValidate = true;
    f.innerHTML =
      '<label><span>' + d.f_name + '</span><input name="name" autocomplete="name" required></label>' +
      '<label><span>' + d.f_contact + '</span><input name="contact" autocomplete="email" required></label>' +
      '<label><span>' + d.f_proj + '</span><textarea name="project" maxlength="1000"></textarea></label>' +
      '<input class="svai-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<p class="svai-note">' + d.f_note + '<a href="personvern.html" target="_blank" rel="noopener">' + d.f_priv + '</a></p>' +
      '<p class="svai-err" hidden></p>' +
      '<button type="submit" class="svai-send">' + d.f_send + '</button>';
    msgs.appendChild(f); scrollDown();
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = f.elements.name.value.trim(), contact = f.elements.contact.value.trim(), proj = f.elements.project.value.trim();
      var err = f.querySelector('.svai-err');
      f.elements.name.setAttribute('aria-invalid', String(!name)); f.elements.contact.setAttribute('aria-invalid', String(!contact));
      if (!name || !contact) { err.textContent = t().f_req; err.hidden = false; return; }
      if (f.elements.website.value) return;
      err.hidden = true;
      var btn = f.querySelector('.svai-send'); btn.disabled = true; btn.textContent = t().f_sending;
      var isEmail = /@/.test(contact);
      var payload = { access_key: W3F_KEY, from_name: 'Sidevev Nettside', subject: 'Ny chat-henvendelse fra Sidevev AI-assistent', Navn: name, Kontakt: contact, Prosjekt: proj || '(ikke oppgitt)', lead_source: 'Sidevev AI Chat', Side: location.href, Sprak: lang, botcheck: false };
      if (isEmail) payload.replyto = contact;
      var ctrl = window.AbortController ? new AbortController() : null;
      var to = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
      fetch(W3F, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, signal: ctrl ? ctrl.signal : undefined, body: JSON.stringify(payload) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && (j.success === true || j.success === 'true'); }); })
        .catch(function () { return false; })
        .then(function (ok) {
          clearTimeout(to);
          if (!ok) { btn.disabled = false; btn.textContent = t().f_send; err.textContent = t().f_fail; err.hidden = false; return; }
          f.remove();
          addMsg(t().f_ok, 'bot');
          addChips(['prices', 'fifty']);
        });
    });
  }

  var busy = false;
  function respond(intent, userText) {
    if (userText) addMsg(userText, 'user');
    clearChips();
    busy = true;
    var typing = document.createElement('div'); typing.className = 'svai-m bot svai-typing'; typing.setAttribute('aria-label', '…');
    typing.innerHTML = '<i></i><i></i><i></i>';
    msgs.appendChild(typing); scrollDown();
    var delay = 350 + Math.floor(Math.random() * 150);
    setTimeout(function () {
      typing.remove(); busy = false;
      var A = answers(lang);
      if (intent === 'lead') {
        addMsg(lang === 'en' ? 'Great! Book a free, no-obligation 15-minute chat or get a fixed-price quote.' : 'Så bra! Book en gratis og uforpliktende prat på 15 minutter, eller få et tilbud med fastpris.', 'bot');
        addLeadForm();
        return;
      }
      if (intent === 'fallback') {
        addMsg(t().fallback, 'bot');
        addLeadForm();
        addChips(FOLLOW.fallback);
        return;
      }
      addMsg(A[intent] || t().fallback, 'bot');
      if (intent === 'contact') addLeadForm();
      addChips(FOLLOW[intent]);
    }, delay);
  }
  function runIntent(id, label) { if (busy) return; respond(id, label); }

  function ask(q) {
    q = String(q || '').trim(); if (!q || busy) return;
    var dl = detectLang(q);
    if (dl && dl !== lang) { lang = dl; applyUI(); }
    respond(classify(q), q);
  }

  /* ---------- open / close ---------- */
  var started = false, lastFocus = null;
  function openChat() {
    if (!panel.hidden && panel.classList.contains('is-open')) return;
    lastFocus = document.activeElement;
    panel.hidden = false;
    layoutChat(true);
    void panel.offsetWidth;
    requestAnimationFrame(function () { panel.classList.add('is-open'); });
    launch.classList.add('is-open');
    launch.setAttribute('aria-expanded', 'true');
    if (!started) {
      started = true;
      addMsg(t().hello, 'bot');
      var row = document.createElement('div'); row.className = 'svai-chips';
      t().chips.forEach(function (c) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'svai-chip'; b.textContent = c[1];
        b.addEventListener('click', function () { runIntent(c[0], c[1]); });
        row.appendChild(b);
      });
      msgs.appendChild(row);
    }
    setTimeout(function () { if (window.matchMedia('(pointer:fine)').matches) { try { input.focus({ preventScroll: true }); } catch (_) {} } }, 320);
  }
  function closeChat() {
    restoreFloating();
    panel.classList.remove('is-open');
    launch.classList.remove('is-open');
    launch.setAttribute('aria-expanded', 'false');
    setTimeout(function () { if (!panel.classList.contains('is-open')) panel.hidden = true; }, 300);
    try { launch.focus({ preventScroll: true }); } catch (_) {}
  }
  launch.addEventListener('click', function () { if (panel.hidden || !panel.classList.contains('is-open')) openChat(); else closeChat(); });
  panel.querySelector('.svai-x').addEventListener('click', closeChat);
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); closeChat(); } });
  panel.querySelector('.svai-in').addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; ask(v); });

  /* ---------- language sync with site ---------- */
  document.addEventListener('sidevev:lang', function (e) {
    var l = e && e.detail === 'en' ? 'en' : 'nb';
    if (l !== lang) { lang = l; applyUI(); }
  });
  new MutationObserver(function () {
    var l = document.documentElement.lang === 'en' ? 'en' : 'nb';
    if (l !== lang) { lang = l; applyUI(); }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  /* ---------- cookie banner lift + resize ---------- */
  var mobileQuery = window.matchMedia('(max-width:640px)');
  var safeProbe = document.createElement('div');
  safeProbe.setAttribute('aria-hidden', 'true');
  safeProbe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;top:0;left:0;width:0;height:0;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);';
  document.body.appendChild(safeProbe);
  var mobileProps = ['position','top','bottom','left','right','width','height','max-height','margin'];
  var discountMoved = false;
  var savedDiscount = {top:'', topPriority:'', bottom:'', bottomPriority:''};
  var baseWidth = window.innerWidth;
  var baseHeight = window.innerHeight;
  var previousLayout = '';
  var focusTimer = null;
  var keyboardWasOpen = false;

  function isEditor(el) {
    return !!el && panel.contains(el) && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && !el.classList.contains('svai-hp');
  }
  function visible(el) {
    if (!el || el.hidden) return false;
    var cs = getComputedStyle(el);
    var r = el.getBoundingClientRect();
    return cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0 && r.width > 0 && r.height > 0;
  }
  function setStyle(el, prop, value) { el.style.setProperty(prop, value, 'important'); }
  function restoreDiscount() {
    if (!discountMoved) return;
    var fab = document.getElementById('ny-fab');
    if (fab) {
      fab.style.removeProperty('top'); fab.style.removeProperty('bottom');
      if (savedDiscount.top) fab.style.setProperty('top', savedDiscount.top, savedDiscount.topPriority);
      if (savedDiscount.bottom) fab.style.setProperty('bottom', savedDiscount.bottom, savedDiscount.bottomPriority);
    }
    discountMoved = false;
  }
  function restoreFloating() {
    restoreDiscount();
    launch.classList.remove('svai-keyboard-hidden');
  }
  function revealFocused() {
    if (panel.hidden) return;
    var el = document.activeElement;
    if (isEditor(el) && msgs.contains(el)) {
      var m = msgs.getBoundingClientRect(), r = el.getBoundingClientRect();
      if (r.top < m.top + 4) msgs.scrollTop -= (m.top + 4 - r.top);
      else if (r.bottom > m.bottom - 4) msgs.scrollTop += (r.bottom - m.bottom + 4);
    } else {
      scrollDown();
    }
  }

  function layoutChat(force) {
    var vv = window.visualViewport;
    var vt = vv ? vv.offsetTop : 0;
    var vh = vv ? vv.height : window.innerHeight;
    var visibleBottom = vt + vh;
    var shift = Math.max(0, Math.round(window.innerHeight - visibleBottom));
    document.documentElement.style.setProperty('--svai-shift', shift + 'px');

    if (Math.abs(window.innerWidth - baseWidth) > 40) {
      baseWidth = window.innerWidth;
      baseHeight = window.innerHeight;
    }
    if (!isEditor(document.activeElement) && !keyboardWasOpen) {
      baseHeight = Math.max(window.innerHeight, vh);
    } else {
      baseHeight = Math.max(baseHeight, window.innerHeight, vh);
    }

    var mobile = mobileQuery.matches;
    var editing = isEditor(document.activeElement);
    var normalScale = !vv || Math.abs(vv.scale - 1) < 0.05;
    var keyboard = mobile && (
      (normalScale && ((baseHeight - vh > 120) || (window.innerHeight - vh > 120)) && (editing || keyboardWasOpen)) ||
      (vh <= 500)
    );
    keyboardWasOpen = !!keyboard;

    if (panel.hidden || (!panel.classList.contains('is-open') && !force && launch.getAttribute('aria-expanded') !== 'true')) {
      restoreFloating();
      if (!mobile) mobileProps.forEach(function (p) { panel.style.removeProperty(p); });
      fitDesktop(mobile);
      return;
    }

    var safe = getComputedStyle(safeProbe);
    var stTop = parseFloat(safe.paddingTop) || 0;
    var stBottom = parseFloat(safe.paddingBottom) || 0;
    var stLeft = parseFloat(safe.paddingLeft) || 0;
    var stRight = parseFloat(safe.paddingRight) || 0;
    var fab = document.getElementById('ny-fab');

    if (!mobile) {
      restoreFloating();
      mobileProps.forEach(function (p) { panel.style.removeProperty(p); });
      fitDesktop(false);
    } else {
      var topLimit = Math.max(vt + 8, stTop + 8);

      launch.classList.toggle('svai-keyboard-hidden', !!keyboard);
      var bottom;
      if (keyboard) {
        bottom = visibleBottom - Math.max(8, Math.min(stBottom, 12));
      } else {
        restoreDiscount();
        var obstacle = visibleBottom - stBottom - 12;
        [launch, fab].forEach(function (el) {
          if (visible(el)) {
            var r = el.getBoundingClientRect();
            if (r.top < visibleBottom && r.bottom > vt) obstacle = Math.min(obstacle, r.top);
          }
        });
        bottom = obstacle - 10;
      }

      var cookie = document.querySelector('.svc');
      if (!keyboard && visible(cookie)) {
        var cr = cookie.getBoundingClientRect();
        if (cr.top < bottom && cr.bottom > vt && cr.top > vt) bottom = Math.min(bottom, cr.top - 10);
      }

      var maxH;
      if (keyboard) {
        maxH = Math.min(260, Math.floor(vh - 24));
      } else {
        maxH = Math.min(340, Math.floor(window.innerHeight * 0.46), Math.floor(vh * 0.46));
      }
      // Leave a separate row for the discount pill above the keyboard-mode chat.
      var upper = topLimit;
      if (keyboard && fab && !fab.hidden && getComputedStyle(fab).display !== 'none') {
        var fr = fab.getBoundingClientRect();
        upper = Math.max(upper, topLimit + fr.height + 14);
      }
      if (bottom - upper < Math.min(maxH, 150) && !keyboard) {
        // Very small screens: keep the controls usable inside the visible area.
        bottom = Math.min(visibleBottom - Math.max(8, stBottom), Math.max(bottom, upper + Math.min(maxH, 150)));
      }
      maxH = Math.max(0, Math.floor(Math.min(maxH, bottom - upper)));

      setStyle(panel, 'position', 'fixed');
      setStyle(panel, 'top', Math.floor(bottom - maxH) + 'px');
      setStyle(panel, 'bottom', 'auto');
      setStyle(panel, 'left', (12 + stLeft) + 'px');
      setStyle(panel, 'right', (12 + stRight) + 'px');
      setStyle(panel, 'width', 'auto');
      setStyle(panel, 'margin', '0');
      setStyle(panel, 'height', maxH + 'px');
      setStyle(panel, 'max-height', maxH + 'px');

      if (keyboard && fab) {
        if (!discountMoved) {
          savedDiscount = {
            top: fab.style.getPropertyValue('top'), topPriority: fab.style.getPropertyPriority('top'),
            bottom: fab.style.getPropertyValue('bottom'), bottomPriority: fab.style.getPropertyPriority('bottom')
          };
          discountMoved = true;
        }
        var discountTop = Math.floor(bottom - maxH) - 12 - fab.getBoundingClientRect().height;
        setStyle(fab, 'top', Math.max(topLimit, Math.floor(discountTop)) + 'px');
        setStyle(fab, 'bottom', 'auto');
      }
    }

    var layoutKey = [mobile, keyboard, Math.round(vh), Math.round(vt), panel.style.height].join('|');
    if (layoutKey !== previousLayout) {
      previousLayout = layoutKey;
      if (isEditor(document.activeElement)) revealFocused();
    }
  }

  function fitDesktop(mobile) {
    if (mobile) return;
    var cookie = document.querySelector('.svc');
    var liftValue = parseFloat(document.documentElement.style.getPropertyValue('--svai-lift')) || 0;
    var bottom = 76 + liftValue;
    var available = Math.floor(window.innerHeight - bottom - 12);
    var max = Math.min(400, Math.floor(window.innerHeight * .5));
    if (available > 0 && available < max) {
      panel.style.setProperty('height', available + 'px');
      panel.style.setProperty('max-height', available + 'px');
    } else {
      panel.style.removeProperty('height');
      panel.style.removeProperty('max-height');
    }
  }

  function fitViewport() { layoutChat(false); }
  function lift() {
    var b = document.querySelector('.svc');
    var v = 0;
    if (b && b.offsetParent !== null && getComputedStyle(b).opacity !== '0') {
      var r = b.getBoundingClientRect();
      if (r.height > 0 && r.bottom > window.innerHeight - 40) v = Math.round(r.height + (window.innerHeight - r.bottom) + 10);
    }
    document.documentElement.style.setProperty('--svai-lift', v + 'px');
    applyUI();
    layoutChat(false);
  }
  panel.addEventListener('focusin', function (e) {
    if (!isEditor(e.target)) return;
    revealFocused();
    layoutChat(false);
    clearTimeout(focusTimer);
    focusTimer = setTimeout(function () {
      layoutChat(false);
      revealFocused();
    }, 300);
    setTimeout(function () { layoutChat(false); }, 450);
    setTimeout(function () {
      if (panel.hidden) return;
      layoutChat(false);
      if (isEditor(document.activeElement)) revealFocused();
    }, 150);
  });
  panel.addEventListener('focusout', function () {
    setTimeout(function () { layoutChat(false); }, 100);
  });

  panel.querySelectorAll('input,textarea').forEach(function (el) {
    el.style.setProperty('font-size', '16px', 'important');
  });
  new MutationObserver(function (records) {
    records.forEach(function (rec) {
      rec.addedNodes.forEach(function (node) {
        if (node.nodeType !== 1) return;
        if (node.matches('input,textarea')) node.style.setProperty('font-size', '16px', 'important');
        node.querySelectorAll('input,textarea').forEach(function (el) {
          el.style.setProperty('font-size', '16px', 'important');
        });
      });
    });
  }).observe(panel, {childList:true, subtree:true});

  lift();
  window.addEventListener('resize', lift);
  window.addEventListener('orientationchange', function () { setTimeout(lift, 250); });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', fitViewport);
    window.visualViewport.addEventListener('scroll', fitViewport);
  }
  if (mobileQuery.addEventListener) mobileQuery.addEventListener('change', fitViewport);
  else if (mobileQuery.addListener) mobileQuery.addListener(fitViewport);
  new MutationObserver(lift).observe(document.body, { childList: true, subtree: false, attributes: true, attributeFilter: ['style', 'class'] });
  setTimeout(lift, 800); setTimeout(lift, 2500);

  /* ---------- mouse-tracking eyes (desktop) ---------- */
  if (window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion:reduce)').matches) {
    var raf = 0, mx = 0, my = 0;
    window.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        document.querySelectorAll('#svai-launch .svai-look, #svai-panel .svai-look').forEach(function (g) {
          var host = g.closest('.svai-orb'); if (!host) return;
          var r = host.getBoundingClientRect(); if (!r.width) return;
          var dx = mx - (r.left + r.width / 2), dy = my - (r.top + r.height / 2);
          var dist = Math.sqrt(dx * dx + dy * dy) || 1;
          var k = Math.min(1, dist / 260);
          g.style.transform = 'translate(' + (dx / dist * 2.6 * k).toFixed(2) + 'px,' + (dy / dist * 1.8 * k).toFixed(2) + 'px)';
        });
      });
    }, { passive: true });
  }

  applyUI();
  window.SidevevAI = { open: openChat, close: closeChat, ask: ask, classify: classify, detectLang: detectLang };
})();

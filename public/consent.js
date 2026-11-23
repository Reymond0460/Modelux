/* ══════════════════════════════════════════════════
   CONSENTIMIENTO DE COOKIES
   AdSense solo se carga si el visitante acepta la publicidad.
   Elección guardada en localStorage ('modelux_consent'): 'all' | 'necessary'
══════════════════════════════════════════════════ */
(function () {
  var KEY = 'modelux_consent';
  var ADS_CLIENT = 'ca-pub-6856281244635097';

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadAds() {
    if (document.getElementById('adsense-js')) return;
    var s = document.createElement('script');
    s.id = 'adsense-js';
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ADS_CLIENT;
    document.head.appendChild(s);
  }

  function closeBanner() {
    var b = document.getElementById('consentBanner');
    if (b) b.remove();
  }

  function choose(value) {
    var hadAds = !!document.getElementById('adsense-js');
    save(value);
    closeBanner();
    if (value === 'all') loadAds();
    else if (hadAds) location.reload(); // quita los scripts de anuncios ya cargados
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function showBanner() {
    if (document.getElementById('consentBanner')) return;
    var box = el('div', 'consent');
    box.id = 'consentBanner';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Preferencias de cookies');

    var p = el('p', 'consent-text',
      'Usamos almacenamiento local para que funcione tu carrito y, si lo aceptas, cookies de publicidad de Google. Más información en la ');
    var a = el('a', '', 'política de cookies');
    a.href = '/cookies';
    p.appendChild(a);
    p.appendChild(document.createTextNode('.'));

    var actions = el('div', 'consent-actions');
    var no = el('button', 'consent-btn consent-btn-ghost', 'Solo necesarias');
    no.type = 'button';
    no.onclick = function () { choose('necessary'); };
    var yes = el('button', 'consent-btn', 'Aceptar publicidad');
    yes.type = 'button';
    yes.onclick = function () { choose('all'); };
    actions.append(no, yes);

    box.append(p, actions);
    document.body.appendChild(box);
  }

  window.openCookiePrefs = showBanner;

  var saved = read();
  if (saved === 'all') loadAds();
  else if (saved !== 'necessary') showBanner();
})();

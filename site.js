// KEKI.-Webseite: Sprache. Alles bleibt im Browser, nichts wird gesendet.
(function () {
  const root = document.documentElement;
  const sprachen = root.dataset.sprachen.split(' '); // Startseite: de en, Textseiten: alle neun
  const merken = function (v) { try { if (v === undefined) return localStorage.getItem('keki-lang'); localStorage.setItem('keki-lang', v); } catch (e) { /* egal */ } return null; };
  const kennt = function (l) { return sprachen.indexOf(l) >= 0; };
  const geraet = (navigator.language || '').slice(0, 2).toLowerCase();
  const gemerkt = merken();
  let lang = kennt(gemerkt) ? gemerkt : !gemerkt && kennt(geraet) ? geraet : 'en';

  function setzen(l) { lang = l; root.dataset.lang = root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr'; }
  setzen(lang);

  addEventListener('keydown', function (e) { if (e.key === 'Tab') root.dataset.tasten = ''; });
  addEventListener('pointerdown', function () { delete root.dataset.tasten; });

  document.addEventListener('DOMContentLoaded', function () {
    const wahl = document.querySelector('#sprache');
    const knoepfe = Array.from(document.querySelectorAll('[data-sprachwechsel]'));
    function zeigen() {
      if (wahl) wahl.value = lang;
      knoepfe.forEach(function (b) {
        b.textContent = lang === 'de' ? 'English' : 'Deutsch';
        b.lang = lang === 'de' ? 'en' : 'de';
      });
      ['alt', 'aria-label'].forEach(function (a) {
        document.querySelectorAll('[data-t-' + a + ']').forEach(function (el) {
          el.setAttribute(a, el.getAttribute('data-t-' + a).split('||')[lang === 'de' ? 0 : 1]);
        });
      });
      document.dispatchEvent(new Event('keki-sprache'));
    }
    function wechseln(l) { setzen(l); merken(l); zeigen(); }
    if (wahl) wahl.addEventListener('change', function () { wechseln(wahl.value); });
    knoepfe.forEach(function (b) { b.addEventListener('click', function () { wechseln(lang === 'de' ? 'en' : 'de'); }); });
    zeigen();
  });
})();

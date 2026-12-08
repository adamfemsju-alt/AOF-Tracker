/* Temaväljare: auto (systemets inställning), ljust eller mörkt. Valet sparas bara i besökarens webbläsare.
   Laddas i <head> utan defer, så att rätt färger gäller innan sidan ritas. */
(function () {
  var NYCKEL = 'aof-tema', rot = document.documentElement;
  var TEXT = {
    sv: ['Färgtema', 'Tema: auto', 'Tema: ljust', 'Tema: mörkt'],
    en: ['Colour theme', 'Theme: auto', 'Theme: light', 'Theme: dark'],
    fr: ['Thème de couleurs', 'Thème : auto', 'Thème : clair', 'Thème : sombre']
  };
  function giltigt(v) { return v === 'light' || v === 'dark' ? v : 'auto'; }
  function las() { try { return giltigt(localStorage.getItem(NYCKEL)); } catch (e) { return 'auto'; } }
  function satt(v) { if (v === 'auto') rot.removeAttribute('data-tema'); else rot.setAttribute('data-tema', v); }
  var val = las();
  satt(val);
  document.addEventListener('DOMContentLoaded', function () {
    var nav = document.querySelector('.topp');
    if (!nav || !nav.firstElementChild) return;
    var t = TEXT[(rot.lang || 'sv').slice(0, 2)] || TEXT.en, s = document.createElement('select');
    s.className = 'temaval';
    s.setAttribute('aria-label', t[0]);
    s.autocomplete = 'off';
    ['auto', 'light', 'dark'].forEach(function (v, i) { s.add(new Option(t[i + 1], v, false, v === val)); });
    s.addEventListener('change', function () {
      val = giltigt(s.value);
      satt(val);
      try { if (val === 'auto') localStorage.removeItem(NYCKEL); else localStorage.setItem(NYCKEL, val); } catch (e) {}
    });
    nav.firstElementChild.insertAdjacentElement('afterend', s);
  });
})();

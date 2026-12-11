// Radwerk Mitte: Menü auf kleinen Bildschirmen und Markierung des aktuellen Bereichs.
// Ohne JavaScript bleibt die Navigation sichtbar und die Seite voll nutzbar.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('hauptnavigation');
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Schließen' : 'Menü';
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Menü nach Auswahl eines Links wieder schließen
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  // Aktuellen Bereich in der Navigation markieren
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  var bereiche = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });

  function markieren() {
    var pos = window.scrollY + 140;
    var aktuell = null;
    bereiche.forEach(function (b) { if (b && b.offsetTop <= pos) aktuell = b; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      aktuell = bereiche[bereiche.length - 1];
    }
    links.forEach(function (a) {
      if (aktuell && a.getAttribute('href') === '#' + aktuell.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', markieren, { passive: true });
  window.addEventListener('resize', markieren);
  markieren();
});

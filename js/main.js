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

// Anfrageformular: Prüfung der Angaben im Browser.
// Es gibt noch keinen Versanddienst (data-endpoint ist leer). Eine Erfolgsmeldung erscheint
// ausschließlich, wenn ein Versand tatsächlich stattgefunden hat und der Server ihn bestätigt.
document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('anfrage-form');
  if (!form) return;
  form.hidden = false; // ohne JavaScript bleibt das Formular ausgeblendet

  var uebersicht = document.getElementById('fehler-uebersicht');
  var status = document.getElementById('anfrage-status');
  var knopf = form.querySelector('button[type="submit"]');

  var regeln = [
    { id: 'firma', pruefen: function (v) { return v ? '' : 'Bitte geben Sie den Namen Ihrer Firma an.'; } },
    { id: 'person', pruefen: function (v) { return v ? '' : 'Bitte geben Sie eine Ansprechperson an.'; } },
    { id: 'email', pruefen: function (v) {
        if (!v) return 'Bitte geben Sie Ihre E-Mail-Adresse an.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Bitte prüfen Sie die E-Mail-Adresse, zum Beispiel name@firma.de.';
      } },
    { id: 'telefon', pruefen: function (v) {
        if (!v) return '';
        return /^[0-9+()\/\s.\-]{5,}$/.test(v) && /[0-9]{4,}/.test(v.replace(/\D/g, '')) ? '' : 'Bitte geben Sie eine Telefonnummer mit Ziffern an oder lassen Sie das Feld leer.';
      } },
    { id: 'beschaeftigte', pruefen: function (v) {
        if (!v) return '';
        return /^[1-9][0-9]*$/.test(v) ? '' : 'Bitte geben Sie eine ganze Zahl ab 1 an oder lassen Sie das Feld leer.';
      } }
  ];

  function feldMeldung(feld, text) {
    var fehler = document.getElementById(feld.id + '-fehler');
    if (text) {
      feld.setAttribute('aria-invalid', 'true');
      fehler.textContent = text;
      fehler.hidden = false;
    } else {
      feld.removeAttribute('aria-invalid');
      fehler.textContent = '';
      fehler.hidden = true;
    }
  }

  function pruefeFeld(regel) {
    var feld = document.getElementById(regel.id);
    var wert = feld.value.trim();
    var text = regel.pruefen(wert);
    feldMeldung(feld, text);
    return text ? { feld: feld, text: text } : null;
  }

  function zeigeStatus(titel, text) {
    status.textContent = '';
    var strong = document.createElement('strong');
    strong.textContent = titel;
    var p = document.createElement('span');
    p.textContent = text;
    status.appendChild(strong);
    status.appendChild(p);
    status.hidden = false;
  }

  // Beim Verlassen eines Feldes sofort prüfen, aber erst, wenn schon einmal abgeschickt wurde
  var versucht = false;
  regeln.forEach(function (regel) {
    document.getElementById(regel.id).addEventListener('blur', function () {
      if (versucht) pruefeFeld(regel);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    versucht = true;
    status.hidden = true;

    var fehler = regeln.map(pruefeFeld).filter(Boolean);
    if (fehler.length) {
      uebersicht.textContent = '';
      var titel = document.createElement('strong');
      titel.textContent = fehler.length === 1 ? 'Bitte korrigieren Sie eine Angabe:' : 'Bitte korrigieren Sie ' + fehler.length + ' Angaben:';
      var liste = document.createElement('ul');
      fehler.forEach(function (f) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#' + f.feld.id;
        a.textContent = f.text;
        a.addEventListener('click', function (ev) { ev.preventDefault(); f.feld.focus(); });
        li.appendChild(a);
        liste.appendChild(li);
      });
      uebersicht.appendChild(titel);
      uebersicht.appendChild(liste);
      uebersicht.hidden = false;
      fehler[0].feld.focus();
      return;
    }
    uebersicht.hidden = true;
    uebersicht.textContent = '';

    var ziel = form.getAttribute('data-endpoint');
    if (!ziel) {
      // Kein Versanddienst eingerichtet: ehrlich melden, nichts senden, nichts speichern.
      zeigeStatus('Nicht gesendet.', 'In dieser Kursvorschau werden Anfragen noch nicht versendet. Ihre Angaben wurden weder übermittelt noch gespeichert.');
      return;
    }

    // Versandweg (ungetestet, bis ein Dienst festgelegt ist): Erfolg nur bei bestätigter Antwort.
    knopf.disabled = true;
    fetch(ziel, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) })
      .then(function (antwort) {
        if (!antwort.ok) throw new Error('Antwort ' + antwort.status);
        form.reset();
        zeigeStatus('Anfrage gesendet.', 'Vielen Dank. Ihre Anfrage ist bei uns eingegangen.');
      })
      .catch(function () {
        zeigeStatus('Nicht gesendet.', 'Das Absenden hat nicht funktioniert. Bitte versuchen Sie es später erneut. Ihre Angaben sind noch im Formular.');
      })
      .then(function () { knopf.disabled = false; });
  });
});

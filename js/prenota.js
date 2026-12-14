/* Prenotazioni online – Bistró Lurati */
(function () {
  'use strict';
  var API = window.PRENOTA_API || '';
  var TEL = '+39 347 110 7745';

  /* ---------------- Lingua ---------------- */
  var T = {
    it: {
      back: '← Torna al sito', title: 'Prenota un tavolo', lead: 'Scegli quante persone, il giorno e l\'orario: riceverai subito la conferma via email.',
      s1: 'Quante persone?', s2: 'Quale giorno?', s3: 'A che ora?', s4: 'I tuoi dati', more: 'Siete di più?', callUs: 'Chiamaci al ' + TEL,
      pickDay: 'Scegli prima il giorno.', name: 'Nome e cognome', phone: 'Telefono', email: 'Email (per la conferma)',
      notes: 'Note (allergie, seggiolone, occasioni speciali…) – facoltativo', privacy: 'Ho letto la', privacyLink: 'privacy policy',
      privacy2: 'e accetto che i miei dati siano usati per gestire la prenotazione.', confirm: 'Conferma la prenotazione', sending: 'Invio in corso…',
      doneTitle: 'Prenotazione confermata', doneMail: 'Ti abbiamo inviato un\'email con i dettagli e il link per annullare. Se non la trovi, controlla nello spam.',
      addCal: 'Aggiungi al calendario', backHome: 'Torna al sito', cancelTitle: 'Annulla la prenotazione', cancelText: 'Vuoi davvero annullare la tua prenotazione?',
      cancelBtn: 'Sì, annulla', keep: 'No, torna al sito', foot: 'Preferisci parlare con noi?', loading: 'Carico i posti disponibili…',
      offline: 'Le prenotazioni online non sono disponibili in questo momento. Chiamaci al ' + TEL + ', saremo felici di trovarti un tavolo.',
      paused: 'Le prenotazioni online sono momentaneamente sospese. Chiamaci al ' + TEL + '.',
      noSlots: 'Nessun orario disponibile per questo giorno con ', persons: ' persone', person: ' persona', full: 'completo',
      seats: 'posti', closed: 'Nessuna disponibilità nei prossimi giorni. Chiamaci al ' + TEL + '.',
      summary: 'Riepilogo', pick: 'Completa i passaggi qui sopra per confermare.',
      months: ['Gennaio','Febbraio','Marzo','Aprile','Maggio','Giugno','Luglio','Agosto','Settembre','Ottobre','Novembre','Dicembre'],
      wd: ['Lu','Ma','Me','Gi','Ve','Sa','Do'], days: ['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'],
      turni: { Pranzo: 'Pranzo', Cena: 'Cena' }, code: 'Codice',
      err: { persone: 'Scegli il numero di persone.', data: 'Scegli il giorno.', ora: 'Scegli l\'orario.', nome: 'Scrivi nome e cognome.',
        telefono: 'Controlla il numero di telefono.', email: 'Controlla l\'indirizzo email.', privacy: 'Per prenotare serve accettare la privacy policy.',
        note: 'Le note sono troppo lunghe.', pieno: 'Ci dispiace, nel frattempo quell\'orario si è riempito. Scegline un altro.',
        non_disponibile: 'Quell\'orario non è più disponibile. Scegline un altro.', troppo_avanti: 'Non si può ancora prenotare per quella data.',
        chiuso: 'Le prenotazioni online sono sospese. Chiamaci al ' + TEL + '.', occupato: 'Il sistema è occupato, riprova tra qualche secondo.',
        rete: 'Connessione non riuscita. Controlla la rete e riprova, oppure chiamaci al ' + TEL + '.',
        server: 'Si è verificato un errore. Riprova oppure chiamaci al ' + TEL + '.',
        non_trovata: 'Prenotazione non trovata. Controlla il link nell\'email o chiamaci.',
        troppo_tardi: 'È troppo tardi per annullare online: chiamaci al ' + TEL + '.' },
      cancelled: 'La prenotazione è stata annullata. Grazie per averci avvisato!', alreadyCancelled: 'Questa prenotazione era già stata annullata.',
      on: 'il', at: 'alle ore', forN: 'per'
    },
    en: {
      back: '← Back to the website', title: 'Book a table', lead: 'Choose the number of guests, the day and the time: you will receive a confirmation by email straight away.',
      s1: 'How many guests?', s2: 'Which day?', s3: 'What time?', s4: 'Your details', more: 'More of you?', callUs: 'Call us on ' + TEL,
      pickDay: 'Choose a day first.', name: 'Full name', phone: 'Phone', email: 'Email (for the confirmation)',
      notes: 'Notes (allergies, high chair, special occasions…) – optional', privacy: 'I have read the', privacyLink: 'privacy policy',
      privacy2: 'and agree that my data is used to manage the booking.', confirm: 'Confirm booking', sending: 'Sending…',
      doneTitle: 'Booking confirmed', doneMail: 'We have sent you an email with the details and a link to cancel. If you can\'t find it, check your spam folder.',
      addCal: 'Add to calendar', backHome: 'Back to the website', cancelTitle: 'Cancel your booking', cancelText: 'Do you really want to cancel your booking?',
      cancelBtn: 'Yes, cancel', keep: 'No, back to the website', foot: 'Prefer to talk to us?', loading: 'Loading availability…',
      offline: 'Online booking is not available right now. Call us on ' + TEL + ' and we will find you a table.',
      paused: 'Online booking is temporarily paused. Call us on ' + TEL + '.',
      noSlots: 'No times available on this day for ', persons: ' guests', person: ' guest', full: 'full',
      seats: 'seats', closed: 'No availability in the coming days. Call us on ' + TEL + '.',
      summary: 'Summary', pick: 'Complete the steps above to confirm.',
      months: ['January','February','March','April','May','June','July','August','September','October','November','December'],
      wd: ['Mo','Tu','We','Th','Fr','Sa','Su'], days: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
      turni: { Pranzo: 'Lunch', Cena: 'Dinner' }, code: 'Code',
      err: { persone: 'Choose the number of guests.', data: 'Choose a day.', ora: 'Choose a time.', nome: 'Please enter your full name.',
        telefono: 'Please check your phone number.', email: 'Please check your email address.', privacy: 'Please accept the privacy policy to book.',
        note: 'The notes are too long.', pieno: 'Sorry, that time has just filled up. Please choose another one.',
        non_disponibile: 'That time is no longer available. Please choose another one.', troppo_avanti: 'Bookings for that date are not open yet.',
        chiuso: 'Online booking is paused. Call us on ' + TEL + '.', occupato: 'The system is busy, please try again in a few seconds.',
        rete: 'Connection failed. Check your network and try again, or call us on ' + TEL + '.',
        server: 'Something went wrong. Try again or call us on ' + TEL + '.',
        non_trovata: 'Booking not found. Check the link in your email or call us.',
        troppo_tardi: 'It is too late to cancel online: please call us on ' + TEL + '.' },
      cancelled: 'Your booking has been cancelled. Thank you for letting us know!', alreadyCancelled: 'This booking had already been cancelled.',
      on: 'on', at: 'at', forN: 'for'
    },
    de: {
      back: '← Zurück zur Website', title: 'Tisch reservieren', lead: 'Wählen Sie Personenzahl, Tag und Uhrzeit: Sie erhalten sofort eine Bestätigung per E-Mail.',
      s1: 'Wie viele Personen?', s2: 'Welcher Tag?', s3: 'Um wie viel Uhr?', s4: 'Ihre Angaben', more: 'Mehr Personen?', callUs: 'Rufen Sie uns an: ' + TEL,
      pickDay: 'Bitte zuerst einen Tag wählen.', name: 'Vor- und Nachname', phone: 'Telefon', email: 'E-Mail (für die Bestätigung)',
      notes: 'Anmerkungen (Allergien, Kinderstuhl, besondere Anlässe…) – optional', privacy: 'Ich habe die', privacyLink: 'Datenschutzerklärung',
      privacy2: 'gelesen und bin einverstanden, dass meine Daten für die Reservierung verwendet werden.', confirm: 'Reservierung bestätigen', sending: 'Wird gesendet…',
      doneTitle: 'Reservierung bestätigt', doneMail: 'Wir haben Ihnen eine E-Mail mit den Details und einem Link zum Stornieren geschickt. Bitte prüfen Sie auch den Spam-Ordner.',
      addCal: 'Zum Kalender hinzufügen', backHome: 'Zurück zur Website', cancelTitle: 'Reservierung stornieren', cancelText: 'Möchten Sie Ihre Reservierung wirklich stornieren?',
      cancelBtn: 'Ja, stornieren', keep: 'Nein, zurück zur Website', foot: 'Lieber persönlich?', loading: 'Verfügbarkeit wird geladen…',
      offline: 'Online-Reservierungen sind gerade nicht möglich. Rufen Sie uns an: ' + TEL + '.',
      paused: 'Online-Reservierungen sind vorübergehend ausgesetzt. Rufen Sie uns an: ' + TEL + '.',
      noSlots: 'An diesem Tag keine freien Zeiten für ', persons: ' Personen', person: ' Person', full: 'ausgebucht',
      seats: 'Plätze', closed: 'In den nächsten Tagen keine Verfügbarkeit. Rufen Sie uns an: ' + TEL + '.',
      summary: 'Zusammenfassung', pick: 'Bitte die Schritte oben ausfüllen.',
      months: ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
      wd: ['Mo','Di','Mi','Do','Fr','Sa','So'], days: ['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'],
      turni: { Pranzo: 'Mittagessen', Cena: 'Abendessen' }, code: 'Code',
      err: { persone: 'Bitte Personenzahl wählen.', data: 'Bitte einen Tag wählen.', ora: 'Bitte eine Uhrzeit wählen.', nome: 'Bitte Vor- und Nachnamen angeben.',
        telefono: 'Bitte Telefonnummer prüfen.', email: 'Bitte E-Mail-Adresse prüfen.', privacy: 'Bitte die Datenschutzerklärung akzeptieren.',
        note: 'Die Anmerkungen sind zu lang.', pieno: 'Diese Uhrzeit ist inzwischen ausgebucht. Bitte eine andere wählen.',
        non_disponibile: 'Diese Uhrzeit ist nicht mehr verfügbar. Bitte eine andere wählen.', troppo_avanti: 'Für dieses Datum sind noch keine Reservierungen möglich.',
        chiuso: 'Online-Reservierungen sind ausgesetzt. Rufen Sie uns an: ' + TEL + '.', occupato: 'Das System ist ausgelastet, bitte in ein paar Sekunden erneut versuchen.',
        rete: 'Verbindung fehlgeschlagen. Bitte erneut versuchen oder anrufen: ' + TEL + '.',
        server: 'Es ist ein Fehler aufgetreten. Bitte erneut versuchen oder anrufen: ' + TEL + '.',
        non_trovata: 'Reservierung nicht gefunden. Bitte den Link in der E-Mail prüfen oder anrufen.',
        troppo_tardi: 'Online-Stornierung nicht mehr möglich: bitte rufen Sie uns an: ' + TEL + '.' },
      cancelled: 'Ihre Reservierung wurde storniert. Danke für die Nachricht!', alreadyCancelled: 'Diese Reservierung war bereits storniert.',
      on: 'am', at: 'um', forN: 'für'
    }
  };

  function scegliLingua() {
    var q = new URLSearchParams(location.search).get('lang');
    if (T[q]) return q;
    try { var s = localStorage.getItem('lang'); if (T[s]) return s; } catch (e) {}
    var n = (navigator.language || 'it').slice(0, 2).toLowerCase();
    return T[n] ? n : (n === 'it' ? 'it' : (n === 'de' ? 'de' : 'en'));
  }
  var lang = scegliLingua();
  var t = function (k) { return T[lang][k]; };

  function applicaLingua() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach(function (el) { var v = t(el.getAttribute('data-t')); if (v) el.textContent = v; });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.classList.toggle('is-active', b.dataset.lang === lang); b.setAttribute('aria-pressed', b.dataset.lang === lang); });
    document.title = t('title') + ' · Bistró Lurati, Porlezza';
    if (stato.disp) { disegnaPersone(); disegnaCalendario(); disegnaOrari(); riepilogo(); }
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { lang = b.dataset.lang; try { localStorage.setItem('lang', lang); } catch (e) {} applicaLingua(); });
  });

  /* ---------------- Utilità ---------------- */
  var $ = function (id) { return document.getElementById(id); };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  function iso(y, m, d) { return y + '-' + pad(m + 1) + '-' + pad(d); }
  function giornoSett(s) { var p = s.split('-').map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay(); }
  function dataBella(s) {
    var p = s.split('-').map(Number), g = t('days')[giornoSett(s)], m = t('months')[p[1] - 1].toLowerCase();
    if (lang === 'en') return g + ' ' + p[2] + ' ' + t('months')[p[1] - 1];
    if (lang === 'de') return g + ', ' + p[2] + '. ' + t('months')[p[1] - 1];
    return g + ' ' + p[2] + ' ' + m;
  }
  function nomeTurno(n) { return (t('turni') || {})[n] || n; }
  function mostraStato(msg, tipo) {
    var s = $('bk-status');
    s.className = 'bk-status' + (tipo ? ' bk-status--' + tipo : '');
    s.innerHTML = msg ? '<p>' + msg.replace(TEL, '<a href="tel:+393471107745">' + TEL + '</a>') + '</p>' : '';
  }

  function chiamaApi(metodo, dati) {
    if (!API) return Promise.reject(new Error('rete'));
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 30000);
    var opz = metodo === 'GET'
      ? { method: 'GET', redirect: 'follow' }
      : { method: 'POST', redirect: 'follow', body: JSON.stringify(dati), headers: { 'Content-Type': 'text/plain;charset=utf-8' } };
    if (ctrl) opz.signal = ctrl.signal;
    var url = metodo === 'GET' ? API + (API.indexOf('?') < 0 ? '?' : '&') + new URLSearchParams(dati).toString() : API;
    return fetch(url, opz).then(function (r) { clearTimeout(timer); if (!r.ok) throw new Error('server'); return r.json(); })
      .catch(function (e) { clearTimeout(timer); throw new Error(e && e.message === 'server' ? 'server' : 'rete'); });
  }

  /* ---------------- Stato ---------------- */
  var stato = { disp: null, max: 6, persone: 2, data: '', ora: '', turno: '', mese: null, invio: false };

  function caricaDisponibilita() {
    mostraStato(t('loading'), 'loading');
    return chiamaApi('GET', { action: 'availability' }).then(function (r) {
      if (!r || !r.ok) throw new Error('server');
      if (!r.attive) { mostraStato(t('paused'), 'warn'); $('bk-form').hidden = true; return; }
      stato.disp = r.giorni || {};
      stato.max = r.maxPersone || 6;
      if (stato.persone > stato.max) stato.persone = Math.min(2, stato.max);
      mostraStato('');
      $('bk-form').hidden = false;
      var date = Object.keys(stato.disp).sort();
      if (!date.length) { mostraStato(t('closed'), 'warn'); }
      if (stato.mese === null) {
        var primo = date[0] || new Date().toISOString().slice(0, 10);
        stato.mese = { y: +primo.slice(0, 4), m: +primo.slice(5, 7) - 1 };
      }
      if (stato.data && !stato.disp[stato.data]) { stato.data = ''; stato.ora = ''; }
      disegnaPersone(); disegnaCalendario(); disegnaOrari(); riepilogo();
    }).catch(function () { mostraStato(t('offline'), 'warn'); $('bk-form').hidden = true; });
  }

  /* ---------------- Passo 1: persone ---------------- */
  function disegnaPersone() {
    var box = $('bk-persone'); box.innerHTML = '';
    for (var i = 1; i <= stato.max; i++) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'bk-chip' + (i === stato.persone ? ' is-on' : ''); b.textContent = i;
      b.setAttribute('aria-pressed', i === stato.persone);
      b.setAttribute('aria-label', i + (i === 1 ? t('person') : t('persons')));
      (function (n) { b.addEventListener('click', function () { stato.persone = n; if (stato.ora && liberiOra(stato.data, stato.turno, stato.ora) < n) stato.ora = ''; disegnaPersone(); disegnaCalendario(); disegnaOrari(); riepilogo(); }); })(i);
      box.appendChild(b);
    }
  }

  /* ---------------- Passo 2: calendario ---------------- */
  function giornoHaPosto(d) {
    var g = stato.disp[d]; if (!g) return false;
    return Object.keys(g).some(function (tu) { return Object.keys(g[tu].orari).some(function (o) { return g[tu].orari[o] >= stato.persone; }); });
  }
  function disegnaCalendario() {
    var y = stato.mese.y, m = stato.mese.m;
    $('cal-month').textContent = t('months')[m] + ' ' + y;
    var date = Object.keys(stato.disp).sort();
    var primoMese = date.length ? date[0].slice(0, 7) : '', ultimoMese = date.length ? date[date.length - 1].slice(0, 7) : '';
    var corrente = y + '-' + pad(m + 1);
    $('cal-prev').disabled = !date.length || corrente <= primoMese;
    $('cal-next').disabled = !date.length || corrente >= ultimoMese;
    var grid = $('cal-grid'); grid.innerHTML = '';
    t('wd').forEach(function (w) { var h = document.createElement('div'); h.className = 'bk-cal__wd'; h.textContent = w; grid.appendChild(h); });
    var primo = new Date(Date.UTC(y, m, 1)).getUTCDay(); var vuoti = (primo + 6) % 7;
    for (var v = 0; v < vuoti; v++) grid.appendChild(document.createElement('div'));
    var giorniMese = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
    for (var d = 1; d <= giorniMese; d++) {
      var s = iso(y, m, d), b = document.createElement('button');
      b.type = 'button'; b.className = 'bk-day'; b.textContent = d;
      var ok = giornoHaPosto(s);
      b.disabled = !ok;
      if (s === stato.data) b.classList.add('is-on');
      b.setAttribute('aria-label', dataBella(s) + (stato.disp[s] && !ok ? ' – ' + t('full') : ''));
      if (stato.disp[s] && !ok) b.classList.add('is-full');
      (function (ds) { b.addEventListener('click', function () { stato.data = ds; stato.ora = ''; disegnaCalendario(); disegnaOrari(); riepilogo();
        $('step-ora').scrollIntoView({ behavior: 'smooth', block: 'start' }); }); })(s);
      grid.appendChild(b);
    }
  }
  $('cal-prev').addEventListener('click', function () { var m = stato.mese.m - 1, y = stato.mese.y; if (m < 0) { m = 11; y--; } stato.mese = { y: y, m: m }; disegnaCalendario(); });
  $('cal-next').addEventListener('click', function () { var m = stato.mese.m + 1, y = stato.mese.y; if (m > 11) { m = 0; y++; } stato.mese = { y: y, m: m }; disegnaCalendario(); });

  /* ---------------- Passo 3: orari ---------------- */
  function liberiOra(d, tu, o) { try { return stato.disp[d][tu].orari[o]; } catch (e) { return 0; } }
  function disegnaOrari() {
    var box = $('bk-orari'); box.innerHTML = '';
    if (!stato.data || !stato.disp[stato.data]) { box.innerHTML = '<p class="bk-hint">' + t('pickDay') + '</p>'; return; }
    var g = stato.disp[stato.data], trovati = 0;
    Object.keys(g).sort(function (a, b) { return Object.keys(g[a].orari)[0] < Object.keys(g[b].orari)[0] ? -1 : 1; }).forEach(function (tu) {
      var gruppo = document.createElement('div'); gruppo.className = 'bk-turno';
      gruppo.innerHTML = '<h3>' + nomeTurno(tu) + '</h3>';
      var riga = document.createElement('div'); riga.className = 'bk-chips';
      Object.keys(g[tu].orari).sort().forEach(function (o) {
        var lib = g[tu].orari[o], b = document.createElement('button');
        b.type = 'button'; b.className = 'bk-chip bk-chip--time'; b.textContent = o;
        if (lib < stato.persone) { b.disabled = true; b.title = t('full'); } else trovati++;
        if (stato.ora === o && stato.turno === tu) b.classList.add('is-on');
        b.setAttribute('aria-pressed', stato.ora === o && stato.turno === tu);
        b.addEventListener('click', function () { stato.ora = o; stato.turno = tu; disegnaOrari(); riepilogo();
          $('step-dati').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
        riga.appendChild(b);
      });
      gruppo.appendChild(riga); box.appendChild(gruppo);
    });
    if (!trovati) box.innerHTML = '<p class="bk-hint">' + t('noSlots') + stato.persone + (stato.persone === 1 ? t('person') : t('persons')) + '.</p>';
  }

  /* ---------------- Riepilogo e invio ---------------- */
  function riepilogo() {
    var s = $('bk-summary');
    if (stato.data && stato.ora) {
      s.innerHTML = '<strong>' + t('summary') + ':</strong> ' + stato.persone + (stato.persone === 1 ? t('person') : t('persons')) + ' · ' +
        dataBella(stato.data) + ' · ' + stato.ora + ' (' + nomeTurno(stato.turno) + ')';
    } else s.innerHTML = '<span class="bk-hint">' + t('pick') + '</span>';
  }

  function errore(cod, extra) { var e = $('bk-error'); e.textContent = (t('err')[cod] || t('err').server) + (extra || ''); e.scrollIntoView({ behavior: 'smooth', block: 'center' }); }

  $('bk-form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (stato.invio) return;
    $('bk-error').textContent = '';
    var f = ev.target;
    var dati = {
      action: 'book', persone: stato.persone, data: stato.data, ora: stato.ora, lingua: lang,
      nome: f.nome.value.trim(), telefono: f.telefono.value.trim(), email: f.email.value.trim(),
      note: f.note.value.trim(), privacy: f.privacy.checked, sito_web: f.sito_web.value
    };
    if (!dati.data) return errore('data');
    if (!dati.ora) return errore('ora');
    if (dati.nome.length < 2) { f.nome.focus(); return errore('nome'); }
    if (!/^\+?\d{6,15}$/.test(dati.telefono.replace(/[\s.\-()\/]/g, ''))) { f.telefono.focus(); return errore('telefono'); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(dati.email)) { f.email.focus(); return errore('email'); }
    if (!dati.privacy) return errore('privacy');

    stato.invio = true;
    var btn = $('bk-submit'); btn.disabled = true; btn.textContent = t('sending');
    chiamaApi('POST', dati).then(function (r) {
      if (r && r.ok) return fatto(r, dati);
      errore((r && r.error) || 'server');
      if (r && (r.error === 'pieno' || r.error === 'non_disponibile')) { stato.ora = ''; caricaDisponibilita(); }
    }).catch(function (e) { errore(e.message === 'server' ? 'server' : 'rete'); })
      .then(function () { stato.invio = false; btn.disabled = false; btn.textContent = t('confirm'); });
  });

  function fatto(r, dati) {
    $('bk-form').hidden = true;
    $('bk-done').hidden = false;
    $('bk-done-details').innerHTML = '<strong>' + dataBella(dati.data) + ' · ' + dati.ora + '</strong><br>' + dati.persone +
      (dati.persone === 1 ? t('person') : t('persons')) + (r.id && r.id !== 'OK' ? ' · ' + t('code') + ' ' + r.id : '');
    $('bk-ics').href = ics(dati, r.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function ics(d, id) {
    var p = d.data.replace(/-/g, ''), h = d.ora.replace(':', '');
    var fine = (function () { var x = d.ora.split(':').map(Number); var m = x[0] * 60 + x[1] + 120; return pad(Math.floor(m / 60) % 24) + pad(m % 60); })();
    var testo = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Bistro Lurati//Prenotazioni//IT', 'BEGIN:VEVENT',
      'UID:' + (id || Date.now()) + '@bistrolurati.com', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
      'DTSTART;TZID=Europe/Rome:' + p + 'T' + h + '00', 'DTEND;TZID=Europe/Rome:' + p + 'T' + fine + '00',
      'SUMMARY:Bistró Lurati – ' + d.persone + (d.persone === 1 ? t('person') : t('persons')),
      'LOCATION:Via Giuseppe Garibaldi 10\\, 22018 Porlezza (CO)', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(testo);
  }

  /* ---------------- Annullamento ---------------- */
  var q = new URLSearchParams(location.search);
  function modalitaAnnulla() {
    $('bk-cancel').hidden = false;
    document.querySelector('.bk__lead').hidden = true;
    $('bk-cancel-btn').addEventListener('click', function () {
      var b = this; b.disabled = true; $('bk-cancel-error').textContent = '';
      chiamaApi('POST', { action: 'cancel', id: q.get('annulla'), token: q.get('t') }).then(function (r) {
        if (r && r.ok) {
          $('bk-cancel-text').textContent = r.giaAnnullata ? t('alreadyCancelled') : t('cancelled');
          b.hidden = true;
        } else { $('bk-cancel-error').textContent = t('err')[(r && r.error) || 'server'] || t('err').server; b.disabled = false; }
      }).catch(function (e) { $('bk-cancel-error').textContent = t('err')[e.message] || t('err').server; b.disabled = false; });
    });
  }

  applicaLingua();
  if (q.get('annulla') && q.get('t')) modalitaAnnulla();
  else caricaDisponibilita();
})();

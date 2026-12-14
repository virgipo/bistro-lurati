/**
 * Prenotazioni Bistró Lurati – backend su Google Apps Script.
 *
 * Le prenotazioni vengono salvate nel Foglio Google a cui è collegato questo script.
 * Il sito (bistrolurati.com/prenota.html) chiama questo script per:
 *   - leggere i posti liberi      GET  ?action=availability&from=AAAA-MM-GG&to=AAAA-MM-GG
 *   - registrare una prenotazione POST {action:"book", ...}
 *   - annullare una prenotazione  POST {action:"cancel", id, token}
 *
 * Installazione: vedi ISTRUZIONI.md. Dopo aver incollato il codice, eseguire una volta "configura".
 */

var TZ = 'Europe/Rome';
var FOGLIO_PRENOTAZIONI = 'Prenotazioni';
var FOGLIO_TURNI = 'Turni';
var FOGLIO_CHIUSURE = 'Chiusure';
var FOGLIO_IMPOSTAZIONI = 'Impostazioni';
var STATO_OK = 'Confermata';
var STATO_ANNULLATA = 'Annullata';
var GIORNI = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
var COLONNE = ['ID', 'Ricevuta il', 'Data', 'Turno', 'Ora', 'Persone', 'Nome', 'Telefono', 'Email',
               'Note', 'Lingua', 'Stato', 'Codice annullamento'];

/* ------------------------------------------------------------------ */
/* Configurazione iniziale: crea i fogli con i valori di partenza.      */
/* ------------------------------------------------------------------ */
function configura() {
  var ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone(TZ);

  var imp = foglio_(ss, FOGLIO_IMPOSTAZIONI);
  if (imp.getLastRow() === 0) {
    imp.getRange(1, 1, 9, 3).setValues([
      ['Impostazione', 'Valore', 'Spiegazione'],
      ['email_ristorante', 'bistrolurati@outlook.it', 'Riceve un avviso per ogni prenotazione e annullamento'],
      ['telefono', '+39 347 110 7745', 'Mostrato nelle email ai clienti'],
      ['max_persone', 6, 'Oltre questo numero il sito chiede di telefonare'],
      ['giorni_prenotabili', 60, 'Quanti giorni in avanti si può prenotare'],
      ['ore_anticipo_minimo', 2, 'Ore minime tra la prenotazione e l\'arrivo'],
      ['annullamento_ore_prima', 2, 'Fino a quante ore prima il cliente può annullare da solo'],
      ['sito', 'https://bistrolurati.com', 'Indirizzo del sito'],
      ['prenotazioni_attive', 'SI', 'Scrivere NO per sospendere le prenotazioni online']
    ]);
    imp.getRange('A1:C1').setFontWeight('bold');
    imp.setColumnWidth(1, 200); imp.setColumnWidth(2, 220); imp.setColumnWidth(3, 460);
  }

  var tur = foglio_(ss, FOGLIO_TURNI);
  if (tur.getLastRow() === 0) {
    var righe = [['Giorno', 'Turno', 'Orari di arrivo', 'Coperti online per turno', 'Max persone per orario (vuoto = nessun limite)']];
    ['Lunedì', 'Martedì', 'Giovedì', 'Venerdì', 'Sabato', 'Domenica'].forEach(function (g) {
      righe.push([g, 'Pranzo', '12:00, 12:30, 13:00, 13:30', 30, '']);
      righe.push([g, 'Cena', '19:00, 19:30, 20:00, 20:30, 21:00, 21:30', 30, '']);
    });
    tur.getRange(1, 1, righe.length, 5).setNumberFormat('@').setValues(righe);
    tur.getRange('A1:E1').setFontWeight('bold');
    tur.setColumnWidth(3, 340); tur.setColumnWidth(4, 190); tur.setColumnWidth(5, 300);
    tur.setFrozenRows(1);
  }

  var chi = foglio_(ss, FOGLIO_CHIUSURE);
  if (chi.getLastRow() === 0) {
    chi.getRange(1, 1, 2, 3).setNumberFormat('@').setValues([
      ['Data (AAAA-MM-GG)', 'Turno (vuoto = tutto il giorno)', 'Motivo'],
      ['2026-12-25', 'Cena', 'Esempio: chiuso la sera di Natale (cancellare questa riga se non serve)']
    ]);
    chi.getRange('A1:C1').setFontWeight('bold');
    chi.setColumnWidth(1, 170); chi.setColumnWidth(2, 230); chi.setColumnWidth(3, 420);
    chi.setFrozenRows(1);
  }

  var pre = foglio_(ss, FOGLIO_PRENOTAZIONI);
  if (pre.getLastRow() === 0) {
    pre.getRange(1, 1, 1, COLONNE.length).setValues([COLONNE]).setFontWeight('bold');
    pre.getRange('A:M').setNumberFormat('@');
    pre.setFrozenRows(1);
    var regola = SpreadsheetApp.newDataValidation().requireValueInList([STATO_OK, STATO_ANNULLATA], true).build();
    pre.getRange('L2:L5000').setDataValidation(regola);
  }

  var oggi = foglio_(ss, 'Oggi e domani');
  oggi.clear();
  oggi.getRange('A1').setFormula(
    '=QUERY(Prenotazioni!A:L,"select C, E, F, G, H, J where L = \'Confermata\' and (C = \'"&TEXT(TODAY(),"yyyy-mm-dd")&"\' or C = \'"&TEXT(TODAY()+1,"yyyy-mm-dd")&"\') order by C, E",1)');
  ss.setActiveSheet(oggi);

  // pulizia automatica delle prenotazioni vecchie (una volta al mese)
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'eliminaPrenotazioniVecchie') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('eliminaPrenotazioniVecchie').timeBased().onMonthDay(1).atHour(4).create();
}

/** Cancella le prenotazioni con data più vecchia di 12 mesi (come indicato nella privacy policy). */
function eliminaPrenotazioniVecchie() {
  var sh = SpreadsheetApp.getActive().getSheetByName(FOGLIO_PRENOTAZIONI);
  var limite = aggiungiGiorni(adesso_().data, -365);
  var dati = sh.getDataRange().getDisplayValues();
  for (var i = dati.length - 1; i >= 1; i--) if (dati[i][2] && dati[i][2] < limite) sh.deleteRow(i + 1);
}

function foglio_(ss, nome) {
  return ss.getSheetByName(nome) || ss.insertSheet(nome);
}

/* ------------------------------------------------------------------ */
/* Web app                                                             */
/* ------------------------------------------------------------------ */
function doGet(e) {
  try {
    var p = (e && e.parameter) || {};
    if (p.action === 'availability') return json_(disponibilita_(p.from, p.to));
    if (p.action === 'config') return json_(configPubblica_());
    return json_({ ok: true, servizio: 'Prenotazioni Bistró Lurati' });
  } catch (err) {
    return json_({ ok: false, error: 'server', detail: String(err) });
  }
}

function doPost(e) {
  try {
    var dati = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (dati.action === 'book') return json_(prenota_(dati));
    if (dati.action === 'cancel') return json_(annulla_(dati));
    return json_({ ok: false, error: 'azione' });
  } catch (err) {
    return json_({ ok: false, error: 'server', detail: String(err) });
  }
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/* ------------------------------------------------------------------ */
/* Lettura dei fogli                                                   */
/* ------------------------------------------------------------------ */
function impostazioni_() {
  var v = SpreadsheetApp.getActive().getSheetByName(FOGLIO_IMPOSTAZIONI).getDataRange().getValues();
  var o = {};
  for (var i = 1; i < v.length; i++) if (v[i][0]) o[String(v[i][0]).trim()] = v[i][1];
  return {
    email: String(o.email_ristorante || '').trim(),
    telefono: String(o.telefono || '').trim(),
    maxPersone: Number(o.max_persone) || 6,
    giorni: Number(o.giorni_prenotabili) || 60,
    anticipoOre: Number(o.ore_anticipo_minimo) || 0,
    annullaOre: Number(o.annullamento_ore_prima) || 0,
    sito: String(o.sito || '').replace(/\/$/, ''),
    attive: String(o.prenotazioni_attive || 'SI').trim().toUpperCase() !== 'NO'
  };
}

function configPubblica_() {
  var c = impostazioni_();
  return { ok: true, maxPersone: c.maxPersone, giorni: c.giorni, attive: c.attive, telefono: c.telefono };
}

function turni_() {
  var v = SpreadsheetApp.getActive().getSheetByName(FOGLIO_TURNI).getDataRange().getDisplayValues();
  return leggiTurni(v.slice(1));
}

function chiusure_() {
  var v = SpreadsheetApp.getActive().getSheetByName(FOGLIO_CHIUSURE).getDataRange().getDisplayValues();
  return leggiChiusure(v.slice(1));
}

function prenotazioni_() {
  var sh = SpreadsheetApp.getActive().getSheetByName(FOGLIO_PRENOTAZIONI);
  var n = sh.getLastRow();
  if (n < 2) return [];
  return sh.getRange(2, 1, n - 1, COLONNE.length).getDisplayValues().map(function (r, i) {
    return { riga: i + 2, id: r[0], data: r[2], turno: r[3], ora: r[4], persone: Number(r[5]) || 0,
             nome: r[6], telefono: r[7], email: r[8], note: r[9], lingua: r[10], stato: r[11], token: r[12] };
  });
}

/* ------------------------------------------------------------------ */
/* Logica (funzioni pure, provate anche fuori da Google)                */
/* ------------------------------------------------------------------ */
function normalizzaGiorno(s) {
  var t = String(s || '').trim().toLowerCase().replace('ì', 'i');
  for (var i = 0; i < GIORNI.length; i++) if (GIORNI[i].toLowerCase().replace('ì', 'i') === t) return i;
  return -1;
}

function leggiTurni(righe) {
  var out = [];
  righe.forEach(function (r) {
    var g = normalizzaGiorno(r[0]);
    var nome = String(r[1] || '').trim();
    var orari = String(r[2] || '').split(/[,;\s]+/).map(function (x) { return x.trim().replace('.', ':'); })
      .filter(function (x) { return /^\d{1,2}:\d{2}$/.test(x); })
      .map(function (x) { return x.length === 4 ? '0' + x : x; });
    var cap = Number(String(r[3]).replace(',', '.'));
    var perOra = String(r[4] || '').trim() === '' ? 0 : Number(r[4]);
    if (g >= 0 && nome && orari.length && cap > 0) out.push({ giorno: g, turno: nome, orari: orari.sort(), coperti: cap, perOra: perOra || 0 });
  });
  return out;
}

function leggiChiusure(righe) {
  return righe.map(function (r) {
    return { data: String(r[0] || '').trim(), turno: String(r[1] || '').trim().toLowerCase() };
  }).filter(function (c) { return /^\d{4}-\d{2}-\d{2}$/.test(c.data); });
}

/** Giorno della settimana (0 = domenica) di una data AAAA-MM-GG, senza problemi di fuso orario. */
function giornoSettimana(data) {
  var p = data.split('-').map(Number);
  return new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay();
}

function aggiungiGiorni(data, n) {
  var p = data.split('-').map(Number);
  var d = new Date(Date.UTC(p[0], p[1] - 1, p[2] + n));
  return d.toISOString().slice(0, 10);
}

/** Minuti da "adesso" (data e ora locali di Roma) all'orario indicato. */
function minutiDa(adessoData, adessoOra, data, ora) {
  var gg = 0, d = adessoData;
  if (data < adessoData) {
    while (d > data && gg > -400) { d = aggiungiGiorni(d, -1); gg--; }
  } else {
    while (d < data && gg < 400) { d = aggiungiGiorni(d, 1); gg++; }
  }
  var m = function (h) { var x = h.split(':'); return Number(x[0]) * 60 + Number(x[1]); };
  return gg * 1440 + m(ora) - m(adessoOra);
}

/**
 * Calcola la disponibilità.
 * Restituisce { "AAAA-MM-GG": { "Pranzo": { liberi, orari: { "12:00": liberiOrario } } } }
 * Gli orari già troppo vicini (anticipo minimo) non vengono mostrati.
 */
function calcolaDisponibilita(opz) {
  var risultato = {};
  var d = opz.da;
  while (d <= opz.a) {
    var g = giornoSettimana(d);
    var giornata = {};
    opz.turni.forEach(function (t) {
      if (t.giorno !== g) return;
      var chiuso = opz.chiusure.some(function (c) { return c.data === d && (c.turno === '' || c.turno === t.turno.toLowerCase()); });
      if (chiuso) return;
      var occupati = 0, perOrario = {};
      opz.prenotazioni.forEach(function (p) {
        if (p.stato !== STATO_OK || p.data !== d || p.turno !== t.turno) return;
        occupati += p.persone;
        perOrario[p.ora] = (perOrario[p.ora] || 0) + p.persone;
      });
      var liberi = Math.max(0, t.coperti - occupati);
      var orari = {};
      t.orari.forEach(function (o) {
        if (minutiDa(opz.adessoData, opz.adessoOra, d, o) < opz.anticipoOre * 60) return;
        var l = liberi;
        if (t.perOra) l = Math.min(l, Math.max(0, t.perOra - (perOrario[o] || 0)));
        orari[o] = l;
      });
      if (Object.keys(orari).length) giornata[t.turno] = { liberi: liberi, orari: orari };
    });
    if (Object.keys(giornata).length) risultato[d] = giornata;
    d = aggiungiGiorni(d, 1);
  }
  return risultato;
}

/** Controlla i dati di una richiesta di prenotazione. Restituisce un codice di errore o ''. */
function validaRichiesta(r, maxPersone) {
  if (r.sito_web) return 'spam';                               // campo trappola per i robot
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.data || '')) return 'data';
  if (!/^\d{2}:\d{2}$/.test(r.ora || '')) return 'ora';
  var n = Number(r.persone);
  if (!(n >= 1 && n <= maxPersone && Math.floor(n) === n)) return 'persone';
  if (!r.nome || String(r.nome).trim().length < 2 || String(r.nome).length > 80) return 'nome';
  var tel = String(r.telefono || '').replace(/[\s.\-()\/]/g, '');
  if (!/^\+?\d{6,15}$/.test(tel)) return 'telefono';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(r.email || '').trim()) || String(r.email).length > 120) return 'email';
  if (String(r.note || '').length > 500) return 'note';
  if (r.privacy !== true) return 'privacy';
  return '';
}

/* ------------------------------------------------------------------ */
/* Azioni                                                              */
/* ------------------------------------------------------------------ */
function adesso_() {
  var n = new Date();
  return { data: Utilities.formatDate(n, TZ, 'yyyy-MM-dd'), ora: Utilities.formatDate(n, TZ, 'HH:mm'), completa: Utilities.formatDate(n, TZ, 'yyyy-MM-dd HH:mm') };
}

function disponibilita_(da, a) {
  var c = impostazioni_();
  var ora = adesso_();
  if (!c.attive) return { ok: true, attive: false, giorni: {} };
  var limite = aggiungiGiorni(ora.data, c.giorni);
  da = /^\d{4}-\d{2}-\d{2}$/.test(da || '') && da > ora.data ? da : ora.data;
  a = /^\d{4}-\d{2}-\d{2}$/.test(a || '') && a < limite ? a : limite;
  var disp = calcolaDisponibilita({
    da: da, a: a, turni: turni_(), chiusure: chiusure_(), prenotazioni: prenotazioni_(),
    adessoData: ora.data, adessoOra: ora.ora, anticipoOre: c.anticipoOre
  });
  return { ok: true, attive: true, maxPersone: c.maxPersone, giorni: disp };
}

function prenota_(r) {
  var c = impostazioni_();
  if (!c.attive) return { ok: false, error: 'chiuso' };
  var errore = validaRichiesta(r, c.maxPersone);
  if (errore === 'spam') return { ok: true, id: 'OK' };          // al robot rispondiamo "ok" senza salvare
  if (errore) return { ok: false, error: errore };

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { ok: false, error: 'occupato' };
  try {
    var ora = adesso_();
    if (r.data > aggiungiGiorni(ora.data, c.giorni)) return { ok: false, error: 'troppo_avanti' };
    var tutte = prenotazioni_();
    var email = String(r.email).trim().toLowerCase();

    // stessa persona, stessa data e ora già confermata: non duplicare (es. doppio clic)
    var doppia = tutte.filter(function (p) { return p.stato === STATO_OK && p.email.toLowerCase() === email && p.data === r.data && p.ora === r.ora; })[0];
    if (doppia) return { ok: true, id: doppia.id, duplicata: true };

    var disp = calcolaDisponibilita({
      da: r.data, a: r.data, turni: turni_(), chiusure: chiusure_(), prenotazioni: tutte,
      adessoData: ora.data, adessoOra: ora.ora, anticipoOre: c.anticipoOre
    })[r.data] || {};
    var turno = null;
    Object.keys(disp).forEach(function (t) { if (disp[t].orari.hasOwnProperty(r.ora)) turno = t; });
    if (!turno) return { ok: false, error: 'non_disponibile' };
    if (disp[turno].orari[r.ora] < Number(r.persone)) return { ok: false, error: 'pieno', liberi: disp[turno].orari[r.ora] };

    var id = 'BL-' + Utilities.formatDate(new Date(), TZ, 'yyMMdd') + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
    var token = Utilities.getUuid().replace(/-/g, '');
    var lingua = ['it', 'en', 'de'].indexOf(r.lingua) >= 0 ? r.lingua : 'it';
    var riga = [id, ora.completa, r.data, turno, r.ora, String(Number(r.persone)), pulisci_(r.nome, 80),
                pulisci_(r.telefono, 30), email, pulisci_(r.note || '', 500), lingua, STATO_OK, token];
    SpreadsheetApp.getActive().getSheetByName(FOGLIO_PRENOTAZIONI).appendRow(riga);
    SpreadsheetApp.flush();

    var p = { id: id, data: r.data, turno: turno, ora: r.ora, persone: Number(r.persone), nome: riga[6],
              telefono: riga[7], email: email, note: riga[9], lingua: lingua, token: token };
    inviaEmail_(function () { mailCliente_(p, c); });
    inviaEmail_(function () { mailRistorante_(p, c, 'nuova'); });
    return { ok: true, id: id, data: r.data, ora: r.ora, persone: p.persone, turno: turno };
  } finally {
    lock.releaseLock();
  }
}

function annulla_(r) {
  var c = impostazioni_();
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return { ok: false, error: 'occupato' };
  try {
    var p = prenotazioni_().filter(function (x) { return x.id === r.id && x.token && x.token === r.token; })[0];
    if (!p) return { ok: false, error: 'non_trovata' };
    if (p.stato === STATO_ANNULLATA) return { ok: true, giaAnnullata: true, data: p.data, ora: p.ora };
    var ora = adesso_();
    if (minutiDa(ora.data, ora.ora, p.data, p.ora) < c.annullaOre * 60) return { ok: false, error: 'troppo_tardi', telefono: c.telefono };
    SpreadsheetApp.getActive().getSheetByName(FOGLIO_PRENOTAZIONI).getRange(p.riga, 12).setValue(STATO_ANNULLATA);
    SpreadsheetApp.flush();
    inviaEmail_(function () { mailRistorante_(p, c, 'annullata'); });
    return { ok: true, data: p.data, ora: p.ora, persone: p.persone };
  } finally {
    lock.releaseLock();
  }
}

function pulisci_(s, max) {
  // niente formule: una cella che inizia con = + - @ verrebbe interpretata dal Foglio
  return String(s || '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max).replace(/^[=+\-@]/, "'$&");
}

function inviaEmail_(fn) {
  try { fn(); } catch (err) { console.error('Email non inviata: ' + err); }
}

/* ------------------------------------------------------------------ */
/* Email                                                               */
/* ------------------------------------------------------------------ */
var TESTI = {
  it: { oggetto: 'Prenotazione confermata – Bistró Lurati', ciao: 'Ciao', conf: 'la tua prenotazione al Bistró Lurati è confermata.',
        data: 'Data', ora: 'Ora', persone: 'Persone', codice: 'Codice', note: 'Note', dove: 'Via Giuseppe Garibaldi 10, 22018 Porlezza (CO)',
        annulla: 'Non puoi più venire? Annulla la prenotazione', cambi: 'Per modifiche o gruppi più numerosi chiamaci al', fine: 'A presto!',
        mesi: ['gennaio','febbraio','marzo','aprile','maggio','giugno','luglio','agosto','settembre','ottobre','novembre','dicembre'],
        giorni: ['domenica','lunedì','martedì','mercoledì','giovedì','venerdì','sabato'] },
  en: { oggetto: 'Booking confirmed – Bistró Lurati', ciao: 'Hello', conf: 'your table at Bistró Lurati is confirmed.',
        data: 'Date', ora: 'Time', persone: 'Guests', codice: 'Booking code', note: 'Notes', dove: 'Via Giuseppe Garibaldi 10, 22018 Porlezza (CO), Italy',
        annulla: 'Can\'t make it? Cancel your booking', cambi: 'For changes or larger groups, call us on', fine: 'See you soon!',
        mesi: ['January','February','March','April','May','June','July','August','September','October','November','December'],
        giorni: ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'] },
  de: { oggetto: 'Reservierung bestätigt – Bistró Lurati', ciao: 'Hallo', conf: 'Ihre Reservierung im Bistró Lurati ist bestätigt.',
        data: 'Datum', ora: 'Uhrzeit', persone: 'Personen', codice: 'Reservierungscode', note: 'Anmerkungen', dove: 'Via Giuseppe Garibaldi 10, 22018 Porlezza (CO), Italien',
        annulla: 'Sie können nicht kommen? Reservierung stornieren', cambi: 'Für Änderungen oder größere Gruppen rufen Sie uns an:', fine: 'Bis bald!',
        mesi: ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
        giorni: ['Sonntag','Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag'] }
};

function dataLeggibile(data, lingua) {
  var t = TESTI[lingua] || TESTI.it;
  var p = data.split('-').map(Number);
  var g = t.giorni[giornoSettimana(data)];
  if (lingua === 'en') return g + ' ' + p[2] + ' ' + t.mesi[p[1] - 1] + ' ' + p[0];
  if (lingua === 'de') return g + ', ' + p[2] + '. ' + t.mesi[p[1] - 1] + ' ' + p[0];
  return g + ' ' + p[2] + ' ' + t.mesi[p[1] - 1] + ' ' + p[0];
}

function esc_(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function mailCliente_(p, c) {
  var t = TESTI[p.lingua] || TESTI.it;
  var link = c.sito + '/prenota.html?annulla=' + encodeURIComponent(p.id) + '&t=' + p.token + '&lang=' + p.lingua;
  var riga = function (k, v) { return '<tr><td style="padding:6px 18px 6px 0;color:#8a6638;font-size:12px;letter-spacing:.12em;text-transform:uppercase">' + k + '</td><td style="padding:6px 0;font-size:16px;color:#0e1a33">' + v + '</td></tr>'; };
  var html = '<div style="font-family:Arial,Helvetica,sans-serif;max-width:520px;margin:0 auto;color:#222">' +
    '<div style="background:#0e1a33;color:#f1e8d8;padding:26px 28px;letter-spacing:.3em;font-size:18px">BISTRÓ LURATI<div style="font-size:10px;letter-spacing:.35em;color:#c9a876;margin-top:8px">MACELLAI DAL 1927</div></div>' +
    '<div style="padding:28px;background:#faf6ef">' +
    '<p style="font-size:15px;margin:0 0 18px">' + t.ciao + ' ' + esc_(p.nome) + ',<br>' + t.conf + '</p>' +
    '<table style="border-collapse:collapse;margin:0 0 20px">' +
    riga(t.data, dataLeggibile(p.data, p.lingua)) + riga(t.ora, p.ora) + riga(t.persone, p.persone) + riga(t.codice, p.id) +
    (p.note ? riga(t.note, esc_(p.note)) : '') + '</table>' +
    '<p style="font-size:14px;margin:0 0 6px">📍 ' + t.dove + '</p>' +
    '<p style="font-size:14px;margin:0 0 22px">' + t.cambi + ' <a href="tel:' + c.telefono.replace(/\s/g, '') + '" style="color:#0e1a33">' + c.telefono + '</a></p>' +
    '<p style="margin:0 0 24px"><a href="' + link + '" style="color:#8a6638">' + t.annulla + '</a></p>' +
    '<p style="font-size:15px;margin:0">' + t.fine + '<br>Stefano e lo staff del Bistró</p></div></div>';
  var testo = t.ciao + ' ' + p.nome + ', ' + t.conf + '\n\n' + t.data + ': ' + dataLeggibile(p.data, p.lingua) + '\n' + t.ora + ': ' + p.ora +
    '\n' + t.persone + ': ' + p.persone + '\n' + t.codice + ': ' + p.id + '\n\n' + t.dove + '\n' + t.cambi + ' ' + c.telefono + '\n\n' + t.annulla + ': ' + link;
  MailApp.sendEmail({ to: p.email, subject: t.oggetto, body: testo, htmlBody: html, name: 'Bistró Lurati', replyTo: c.email || undefined });
}

function mailRistorante_(p, c, tipo) {
  if (!c.email) return;
  var titolo = tipo === 'annullata' ? 'ANNULLATA' : 'Nuova prenotazione';
  var oggetto = titolo + ': ' + dataLeggibile(p.data, 'it') + ' ore ' + p.ora + ' · ' + p.persone + ' pers. · ' + p.nome;
  var testo = titolo + '\n\nData: ' + dataLeggibile(p.data, 'it') + '\nOra: ' + p.ora + ' (' + p.turno + ')\nPersone: ' + p.persone +
    '\nNome: ' + p.nome + '\nTelefono: ' + p.telefono + '\nEmail: ' + p.email + (p.note ? '\nNote: ' + p.note : '') +
    '\nLingua: ' + p.lingua + '\nCodice: ' + p.id + '\n\nTutte le prenotazioni sono nel Foglio Google "Prenotazioni".';
  MailApp.sendEmail({ to: c.email, subject: oggetto, body: testo, name: 'Prenotazioni sito', replyTo: p.email });
}

/* Per i test fuori da Google (Node.js): */
if (typeof module !== 'undefined') {
  module.exports = { calcolaDisponibilita: calcolaDisponibilita, validaRichiesta: validaRichiesta, leggiTurni: leggiTurni,
    leggiChiusure: leggiChiusure, giornoSettimana: giornoSettimana, aggiungiGiorni: aggiungiGiorni, minutiDa: minutiDa,
    dataLeggibile: dataLeggibile, pulisci_: pulisci_ };
}

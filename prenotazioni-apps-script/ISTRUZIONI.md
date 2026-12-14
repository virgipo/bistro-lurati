# Prenotazioni del Bistró Lurati – istruzioni

Le prenotazioni fatte su https://bistrolurati.com/prenota.html finiscono in un Foglio Google del ristorante.
Il cliente riceve subito la conferma via email; il ristorante riceve un avviso per ogni prenotazione.
Nessun costo mensile.

## 1. Installazione (una volta sola, circa 15 minuti)

1. Entra in Google con l'**account Google del ristorante** (non uno personale).
2. Apri https://sheets.new e chiama il foglio **"Prenotazioni Bistró Lurati"**.
3. Menù **Estensioni → Apps Script**.
4. Cancella il testo che c'è e incolla tutto il contenuto del file `Codice.gs`. Salva (icona del dischetto).
5. A sinistra **Impostazioni progetto (ingranaggio)** → *Fuso orario*: **(GMT+01:00) Roma**.
6. Torna all'editor, in alto scegli la funzione **configura** e clicca **Esegui**.
   Google chiede l'autorizzazione: *Rivedi autorizzazioni → scegli l'account → Avanzate → Vai al progetto → Consenti*.
   (L'avviso "app non verificata" è normale: lo script è vostro e lo usa solo il ristorante.)
7. Nel Foglio ora ci sono le schede **Impostazioni, Turni, Chiusure, Prenotazioni, Oggi e domani**.
8. In alto a destra **Esegui il deployment → Nuovo deployment** → tipo **App web**:
   - *Esegui come*: **Me**
   - *Chi ha accesso*: **Chiunque**
   → **Esegui il deployment** e copia l'**URL dell'app web** (finisce con `/exec`).
9. Manda l'URL a Virginia: lo collega al sito.

## 2. Impostazioni da controllare

**Scheda "Turni"** – una riga per giorno e turno:

| Colonna | Significato |
|---|---|
| Giorno | Lun, Mar, Mer, Gio, Ven, Sab, Dom |
| Turno | Pranzo / Cena (o "Primo turno", "Secondo turno"…) |
| Orari di arrivo | orari che il cliente può scegliere, separati da virgola: `19:00, 19:30, 20:00` |
| Coperti online per turno | quante persone in totale si possono prenotare online in quel turno |
| Max persone per orario | quante persone possono arrivare allo stesso orario (per non intasare la cucina) |

Il mercoledì non c'è perché è chiuso. Per aggiungere un turno basta aggiungere una riga.

Consiglio: metti nei coperti online un po' meno dei posti reali, così resta spazio per chi telefona o passa.

**Scheda "Impostazioni"**:
- `max_persone` = 6 → oltre, il sito chiede di telefonare
- `giorni_prenotabili` = 60 → quanto in anticipo si può prenotare
- `ore_anticipo_minimo` = 2 → non si prenota per tra meno di 2 ore
- `annullamento_ore_prima` = 2 → il cliente può annullare dal link fino a 2 ore prima
- `prenotazioni_attive` = SI → scrivi **NO** per sospendere subito le prenotazioni online (il sito invita a telefonare)

## 3. Uso di tutti i giorni

- **Vedere le prenotazioni**: scheda **"Oggi e domani"** (si aggiorna da sola) oppure **"Prenotazioni"** per tutte.
  Dal telefono: app **Fogli Google**.
- **Prenotazione telefonica**: aggiungila a mano in fondo alla scheda "Prenotazioni" (Data `2026-12-24`, Turno, Ora, Persone, Nome, Stato `Confermata`): così i posti online si aggiornano.
- **Annullare**: nella colonna *Stato* scegli **Annullata**. I posti tornano liberi. (Non cancellare la riga.)
- **Chiusure e ferie**: scheda **"Chiusure"** → una riga con la data; lascia *Turno* vuoto per chiudere tutto il giorno, oppure scrivi *Pranzo* o *Cena*.
- Le prenotazioni più vecchie di 12 mesi vengono cancellate automaticamente il 1° di ogni mese (come scritto nella privacy policy).

## 4. Se si modifica il codice

Dopo aver incollato una nuova versione di `Codice.gs`:
**Esegui il deployment → Gestisci deployment → matita → Versione: Nuova versione → Esegui il deployment.**
L'URL resta lo stesso.

## 5. Limiti da conoscere

- Con un account Gmail normale Google permette circa **100 email al giorno** (conferme + avvisi): bastano per circa 50 prenotazioni online al giorno.
- Il pulsante ufficiale **"Prenota con Google"** funziona solo con i gestionali partner (Dish, TheFork…).
  Con questo sistema si inserisce invece il link `https://bistrolurati.com/prenota.html` nel **Profilo dell'attività Google → Modifica profilo → Prenotazioni / Link per le prenotazioni**: su Google compare comunque il pulsante per prenotare.
- **Passaggio da Dish**: attivare questo sistema, cambiare il link su Google, tenere Dish finché non sono passate tutte le prenotazioni già ricevute lì, poi disdire Dish.

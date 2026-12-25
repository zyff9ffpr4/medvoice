/* Language pack: Italian — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["it"] = {
 "code": "it",
 "meta": {
  "name": "Italiano",
  "english": "Italian",
  "tts": "it-IT",
  "asr": "it-IT",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "Promemoria medicine",
  "tapToStart": "Tocca qui per iniziare",
  "startHint": "Lo schermo resta acceso. Parlerò quando sarà l'ora.",
  "takenBtn": "L'ho presa",
  "snoozeBtn": "Ricordamelo tra 10 minuti",
  "talkBtn": "Parla con me",
  "listening": "Ti ascolto…",
  "nextDose": "Prossima",
  "allDoneToday": "Hai preso tutto per oggi",
  "nothingScheduled": "Nessuna medicina inserita",
  "todayList": "Oggi",
  "statusTaken": "Presa",
  "statusMissed": "Saltata",
  "statusDue": "Adesso",
  "statusLater": "Più tardi",
  "settings": "Impostazioni",
  "back": "Indietro",
  "addMed": "Aggiungi medicina",
  "edit": "Modifica",
  "medName": "Nome della medicina",
  "times": "Orari",
  "addTime": "Aggiungi orario",
  "stock": "Compresse rimaste (facoltativo)",
  "lowStockAt": "Avvisa quando ne restano",
  "photo": "Foto della scatola",
  "recordVoice": "Registra la voce di un familiare",
  "stopRec": "Ferma registrazione",
  "playVoice": "Ascolta",
  "removeVoice": "Elimina registrazione",
  "save": "Salva",
  "delete": "Elimina",
  "language": "Lingua",
  "rate": "Velocità della voce",
  "repeatEvery": "Ripeti ogni (minuti)",
  "maxRepeats": "Numero di ripetizioni",
  "autoListen": "Ascolta la risposta dopo ogni promemoria",
  "family": "Avviso alla famiglia",
  "familyHelp": "Se una dose viene saltata, un messaggio arriva alla famiglia tramite ntfy (gratuito e open source). I familiari installano l'app ntfy e si iscrivono allo stesso argomento.",
  "familyWho": "Nome mostrato (es. Mamma)",
  "familyTopic": "Argomento (una lunga parola segreta)",
  "includeNames": "Includi il nome della medicina",
  "testAlert": "Invia messaggio di prova",
  "shareSummary": "Condividi il riepilogo settimanale",
  "exportData": "Backup dei dati",
  "importData": "Ripristina dati",
  "csv": "Esporta storico (CSV)",
  "noVoice": "Questo dispositivo non ha una voce per questa lingua. Il testo resta visibile e suona un avviso.",
  "noMic": "La voce non è disponibile qui. Usa il pulsante grande.",
  "disclaimer": "Questa app ricorda e registra soltanto. Non dà consigli medici. Segui le indicazioni del medico o del farmacista.",
  "saved": "Salvato"
 },
 "say": {
  "remind": "{name}. È l'ora della medicina. Quando l'hai presa, di' « presa », oppure premi il grande pulsante verde.",
  "remindAgain": "Te lo ricordo di nuovo: {name}. Prendila e poi di' « presa ».",
  "takenOk": "Bravo. L'ho segnato.",
  "earlyTaken": "Segnato. Era la medicina delle {time}.",
  "alreadyTaken": "Hai già segnato la medicina alle {time}. Adesso non c'è altro.",
  "nothingDue": "Adesso non c'è nessuna medicina da prendere.",
  "todayStatus": "Oggi ne hai prese {taken}. Ne mancano {left}. Saltate: {missed}.",
  "allTaken": "Sì. Hai preso tutto per oggi.",
  "nextAt": "La prossima è alle {time}: {name}.",
  "noNext": "Per oggi non c'è altro.",
  "whichMeds": "Le medicine di oggi: {list}.",
  "didntGet": "Scusa, non ho capito. Puoi premere il pulsante grande.",
  "snoozed": "Va bene. Te lo ricordo tra {min} minuti.",
  "lowStock": "{name} sta per finire. Ricordati di riordinarla.",
  "familyMissed": "{who}: la medicina delle {time} ({name}) non è stata confermata.",
  "summary": "Ultimi {days} giorni: {taken} prese, {missed} saltate ({pct}%).",
  "someone": "Il tuo familiare",
  "aMed": "medicina",
  "listSep": ", ",
  "helpText": "Puoi dire: « presa », « ho preso la medicina oggi? », « qual è la prossima? », oppure « dopo »."
 },
 "intents": {
  "taken": [
   "l'ho presa",
   "presa",
   "preso",
   "fatto",
   "fatta"
  ],
  "notYet": [
   "non ancora"
  ],
  "snooze": [
   "dopo",
   "più tardi",
   "aspetta"
  ],
  "askToday": [
   "ho preso la medicina",
   "ho già preso",
   "ho preso oggi"
  ],
  "askNext": [
   "prossima",
   "a che ora"
  ],
  "askWhich": [
   "quale medicina",
   "quali medicine"
  ],
  "help": [
   "aiuto",
   "cosa posso dire"
  ]
 }
};

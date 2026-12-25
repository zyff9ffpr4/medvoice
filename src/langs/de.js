/* Language pack: German — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["de"] = {
 "code": "de",
 "meta": {
  "name": "Deutsch",
  "english": "German",
  "tts": "de-DE",
  "asr": "de-DE",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "Medikamenten-Erinnerung",
  "tapToStart": "Hier tippen zum Starten",
  "startHint": "Der Bildschirm bleibt an. Ich sage Bescheid, wenn es Zeit ist.",
  "takenBtn": "Genommen",
  "snoozeBtn": "In 10 Minuten erinnern",
  "talkBtn": "Mit mir sprechen",
  "listening": "Ich höre zu…",
  "nextDose": "Als Nächstes",
  "allDoneToday": "Heute alles genommen",
  "nothingScheduled": "Noch keine Medikamente eingetragen",
  "todayList": "Heute",
  "statusTaken": "Genommen",
  "statusMissed": "Vergessen",
  "statusDue": "Jetzt",
  "statusLater": "Später",
  "settings": "Einstellungen",
  "back": "Zurück",
  "addMed": "Medikament hinzufügen",
  "edit": "Ändern",
  "medName": "Name des Medikaments",
  "times": "Uhrzeiten",
  "addTime": "Uhrzeit hinzufügen",
  "stock": "Restliche Tabletten (optional)",
  "lowStockAt": "Warnen, wenn noch so viele übrig sind",
  "photo": "Foto der Packung",
  "recordVoice": "Stimme eines Angehörigen aufnehmen",
  "stopRec": "Aufnahme beenden",
  "playVoice": "Abspielen",
  "removeVoice": "Aufnahme löschen",
  "save": "Speichern",
  "delete": "Löschen",
  "language": "Sprache",
  "rate": "Sprechtempo",
  "repeatEvery": "Wiederholen alle (Minuten)",
  "maxRepeats": "Anzahl Wiederholungen",
  "autoListen": "Nach jeder Erinnerung auf Antwort hören",
  "family": "Nachricht an die Familie",
  "familyHelp": "Wird eine Einnahme vergessen, geht über ntfy (kostenlos, Open Source) eine Nachricht an die Familie. Angehörige installieren die ntfy-App und abonnieren dasselbe Thema.",
  "familyWho": "Angezeigter Name (z. B. Mama)",
  "familyTopic": "Thema (ein langes geheimes Wort)",
  "includeNames": "Medikamentennamen mitsenden",
  "testAlert": "Testnachricht senden",
  "shareSummary": "Wochenübersicht teilen",
  "exportData": "Daten sichern",
  "importData": "Daten wiederherstellen",
  "csv": "Verlauf exportieren (CSV)",
  "noVoice": "Dieses Gerät hat keine Stimme für diese Sprache. Der Text wird angezeigt und ein Ton erklingt.",
  "noMic": "Spracheingabe ist hier nicht verfügbar. Bitte den großen Knopf drücken.",
  "disclaimer": "Diese App erinnert und notiert nur. Sie gibt keinen medizinischen Rat. Folgen Sie Ihrem Arzt oder Apotheker.",
  "saved": "Gespeichert"
 },
 "say": {
  "remind": "{name}. Zeit für Ihr Medikament. Wenn Sie es genommen haben, sagen Sie „genommen“ oder drücken Sie den großen grünen Knopf.",
  "remindAgain": "Noch einmal: {name}. Bitte einnehmen und dann „genommen“ sagen.",
  "takenOk": "Sehr gut. Ich habe es notiert.",
  "earlyTaken": "Notiert. Das war das Medikament für {time} Uhr.",
  "alreadyTaken": "Sie haben Ihr Medikament schon um {time} Uhr notiert. Jetzt ist nichts weiter fällig.",
  "nothingDue": "Gerade ist kein Medikament fällig.",
  "todayStatus": "Heute genommen: {taken}. Noch offen: {left}. Vergessen: {missed}.",
  "allTaken": "Ja. Heute ist alles genommen.",
  "nextAt": "Als Nächstes um {time} Uhr: {name}.",
  "noNext": "Heute kommt nichts mehr.",
  "whichMeds": "Die Medikamente heute: {list}.",
  "didntGet": "Entschuldigung, das habe ich nicht verstanden. Sie können den großen Knopf drücken.",
  "snoozed": "In Ordnung. Ich erinnere Sie in {min} Minuten.",
  "lowStock": "{name} geht zur Neige. Bitte rechtzeitig nachbestellen.",
  "familyMissed": "{who}: Die Einnahme um {time} Uhr ({name}) wurde nicht bestätigt.",
  "summary": "Letzte {days} Tage: {taken} genommen, {missed} vergessen ({pct} %).",
  "someone": "Ihr Angehöriger",
  "aMed": "Medikament",
  "listSep": ", ",
  "helpText": "Sie können sagen: „genommen“, „habe ich heute mein Medikament genommen“, „was kommt als Nächstes“ oder „später“."
 },
 "intents": {
  "taken": [
   "genommen",
   "hab ich genommen",
   "erledigt",
   "fertig"
  ],
  "notYet": [
   "noch nicht"
  ],
  "snooze": [
   "später",
   "warte",
   "gleich"
  ],
  "askToday": [
   "habe ich heute",
   "hab ich heute",
   "habe ich mein",
   "schon genommen"
  ],
  "askNext": [
   "als nächstes",
   "nächste",
   "wann"
  ],
  "askWhich": [
   "welches medikament",
   "welche medikamente",
   "welche tabletten"
  ],
  "help": [
   "hilfe",
   "was kann ich sagen"
  ]
 }
};

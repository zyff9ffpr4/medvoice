/* Language pack: French — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["fr"] = {
 "code": "fr",
 "meta": {
  "name": "Français",
  "english": "French",
  "tts": "fr-FR",
  "asr": "fr-FR",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "Rappel de médicaments",
  "tapToStart": "Touchez ici pour commencer",
  "startHint": "L'écran reste allumé. Je parlerai quand ce sera l'heure.",
  "takenBtn": "Je l'ai pris",
  "snoozeBtn": "Me rappeler dans 10 minutes",
  "talkBtn": "Parlez-moi",
  "listening": "Je vous écoute…",
  "nextDose": "Prochain",
  "allDoneToday": "Tout est pris pour aujourd'hui",
  "nothingScheduled": "Aucun médicament pour le moment",
  "todayList": "Aujourd'hui",
  "statusTaken": "Pris",
  "statusMissed": "Oublié",
  "statusDue": "Maintenant",
  "statusLater": "Plus tard",
  "settings": "Réglages",
  "back": "Retour",
  "addMed": "Ajouter un médicament",
  "edit": "Modifier",
  "medName": "Nom du médicament",
  "times": "Heures",
  "addTime": "Ajouter une heure",
  "stock": "Comprimés restants (facultatif)",
  "lowStockAt": "Prévenir quand il en reste",
  "photo": "Photo de la boîte",
  "recordVoice": "Enregistrer la voix d'un proche",
  "stopRec": "Arrêter l'enregistrement",
  "playVoice": "Écouter",
  "removeVoice": "Supprimer l'enregistrement",
  "save": "Enregistrer",
  "delete": "Supprimer",
  "language": "Langue",
  "rate": "Vitesse de la voix",
  "repeatEvery": "Répéter toutes les (minutes)",
  "maxRepeats": "Nombre de répétitions",
  "autoListen": "Écouter la réponse après chaque rappel",
  "family": "Alerte à la famille",
  "familyHelp": "Si une prise est oubliée, un message est envoyé à la famille via ntfy (gratuit et libre). Les proches installent l'app ntfy et s'abonnent au même sujet.",
  "familyWho": "Nom affiché (ex. Maman)",
  "familyTopic": "Sujet (un long mot secret)",
  "includeNames": "Mettre le nom du médicament",
  "testAlert": "Envoyer un message test",
  "shareSummary": "Partager le bilan de la semaine",
  "exportData": "Sauvegarder",
  "importData": "Restaurer",
  "csv": "Exporter l'historique (CSV)",
  "noVoice": "Cet appareil n'a pas de voix pour cette langue. Le texte s'affiche et une sonnerie retentit.",
  "noMic": "La voix n'est pas disponible ici. Utilisez le grand bouton.",
  "disclaimer": "Cette appli rappelle et note seulement. Elle ne donne aucun conseil médical. Suivez les indications de votre médecin ou pharmacien.",
  "saved": "Enregistré"
 },
 "say": {
  "remind": "{name}. C'est l'heure de votre médicament. Quand vous l'avez pris, dites « c'est pris », ou appuyez sur le grand bouton vert.",
  "remindAgain": "Je vous le rappelle : {name}. Prenez-le, puis dites « c'est pris ».",
  "takenOk": "Très bien. C'est noté.",
  "earlyTaken": "C'est noté. C'était le médicament de {time}.",
  "alreadyTaken": "Vous avez déjà noté votre médicament à {time}. Il n'y a rien d'autre maintenant.",
  "nothingDue": "Il n'y a pas de médicament à prendre maintenant.",
  "todayStatus": "Aujourd'hui, vous en avez pris {taken}. Il en reste {left}. Oubliés : {missed}.",
  "allTaken": "Oui. Tout est pris pour aujourd'hui.",
  "nextAt": "Le prochain est à {time} : {name}.",
  "noNext": "Il n'y a plus rien aujourd'hui.",
  "whichMeds": "Les médicaments d'aujourd'hui : {list}.",
  "didntGet": "Pardon, je n'ai pas compris. Vous pouvez appuyer sur le grand bouton.",
  "snoozed": "Entendu. Je vous le rappelle dans {min} minutes.",
  "lowStock": "Il ne reste presque plus de {name}. Pensez à en redemander.",
  "familyMissed": "{who} : la prise de {time} ({name}) n'a pas été confirmée.",
  "summary": "{days} derniers jours : {taken} pris, {missed} oubliés ({pct} %).",
  "someone": "Votre proche",
  "aMed": "médicament",
  "listSep": ", ",
  "helpText": "Vous pouvez dire : « c'est pris », « est-ce que j'ai pris mon médicament », « c'est quoi le prochain », ou « plus tard »."
 },
 "intents": {
  "taken": [
   "c'est pris",
   "je l'ai pris",
   "je l'ai prise",
   "pris",
   "fait",
   "c'est fait"
  ],
  "notYet": [
   "pas encore"
  ],
  "snooze": [
   "plus tard",
   "attends",
   "tout à l'heure"
  ],
  "askToday": [
   "est-ce que j'ai pris",
   "j'ai pris mon médicament aujourd'hui",
   "ai-je pris"
  ],
  "askNext": [
   "prochain",
   "à quelle heure"
  ],
  "askWhich": [
   "quel médicament",
   "quels médicaments"
  ],
  "help": [
   "aide",
   "qu'est-ce que je dis"
  ]
 }
};

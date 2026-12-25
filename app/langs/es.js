/* Language pack: Spanish — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["es"] = {
 "code": "es",
 "meta": {
  "name": "Español",
  "english": "Spanish",
  "tts": "es-ES",
  "asr": "es-ES",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "Recordatorio de medicinas",
  "tapToStart": "Toque aquí para empezar",
  "startHint": "La pantalla se queda encendida. Le hablaré cuando sea la hora.",
  "takenBtn": "Ya la tomé",
  "snoozeBtn": "Recordar en 10 minutos",
  "talkBtn": "Hábleme",
  "listening": "Escuchando…",
  "nextDose": "Siguiente",
  "allDoneToday": "Ya tomó todo lo de hoy",
  "nothingScheduled": "Todavía no hay medicinas",
  "todayList": "Hoy",
  "statusTaken": "Tomada",
  "statusMissed": "Olvidada",
  "statusDue": "Ahora",
  "statusLater": "Más tarde",
  "settings": "Ajustes",
  "back": "Volver",
  "addMed": "Añadir medicina",
  "edit": "Editar",
  "medName": "Nombre de la medicina",
  "times": "Horas",
  "addTime": "Añadir hora",
  "stock": "Pastillas que quedan (opcional)",
  "lowStockAt": "Avisar cuando queden",
  "photo": "Foto de la caja",
  "recordVoice": "Grabar la voz de un familiar",
  "stopRec": "Parar grabación",
  "playVoice": "Reproducir",
  "removeVoice": "Borrar grabación",
  "save": "Guardar",
  "delete": "Eliminar",
  "language": "Idioma",
  "rate": "Velocidad de la voz",
  "repeatEvery": "Repetir cada (minutos)",
  "maxRepeats": "Número de repeticiones",
  "autoListen": "Escuchar la respuesta después de cada aviso",
  "family": "Avisos a la familia",
  "familyHelp": "Si se olvida una toma, se envía un mensaje a la familia con ntfy (gratis y de código abierto). La familia instala la app ntfy y se suscribe al mismo tema.",
  "familyWho": "Nombre que se muestra (p. ej. Mamá)",
  "familyTopic": "Tema (una palabra secreta larga)",
  "includeNames": "Incluir el nombre de la medicina",
  "testAlert": "Enviar mensaje de prueba",
  "shareSummary": "Compartir resumen semanal",
  "exportData": "Copia de seguridad",
  "importData": "Restaurar datos",
  "csv": "Exportar historial (CSV)",
  "noVoice": "Este aparato no tiene voz para este idioma. Se mostrará el texto y sonará un aviso.",
  "noMic": "La voz no está disponible aquí. Use el botón grande.",
  "disclaimer": "Esta app solo recuerda y anota. No da consejos médicos. Siga las indicaciones de su médico o farmacéutico.",
  "saved": "Guardado"
 },
 "say": {
  "remind": "{name}. Es la hora de su medicina. Cuando la tome, diga \"ya\", o pulse el botón verde grande.",
  "remindAgain": "Se lo recuerdo otra vez: {name}. Tómela y diga \"ya\".",
  "takenOk": "Muy bien. Lo he anotado.",
  "earlyTaken": "Anotado. Era la medicina de las {time}.",
  "alreadyTaken": "Ya anotó su medicina a las {time}. Ahora no le toca nada más.",
  "nothingDue": "Ahora no le toca ninguna medicina.",
  "todayStatus": "Hoy ha tomado {taken}. Quedan {left}. Olvidadas: {missed}.",
  "allTaken": "Sí. Ya tomó todo lo de hoy.",
  "nextAt": "La siguiente es a las {time}: {name}.",
  "noNext": "Hoy no queda nada más.",
  "whichMeds": "Las medicinas de hoy: {list}.",
  "didntGet": "Perdone, no le entendí. Puede pulsar el botón grande.",
  "snoozed": "De acuerdo. Se lo recuerdo en {min} minutos.",
  "lowStock": "Queda poco de {name}. Pida más, por favor.",
  "familyMissed": "{who}: no se ha confirmado la medicina de las {time} ({name}).",
  "summary": "Últimos {days} días: {taken} tomadas, {missed} olvidadas ({pct}%).",
  "someone": "Su familiar",
  "aMed": "medicina",
  "listSep": ", ",
  "helpText": "Puede decir: \"ya\", \"¿me tomé la medicina hoy?\", \"¿cuál es la siguiente?\", o \"luego\"."
 },
 "intents": {
  "taken": [
   "ya la tomé",
   "ya me la tomé",
   "ya",
   "tomada",
   "listo",
   "hecho"
  ],
  "notYet": [
   "todavía no",
   "aún no"
  ],
  "snooze": [
   "luego",
   "después",
   "espera",
   "más tarde"
  ],
  "askToday": [
   "me tomé",
   "he tomado",
   "tomé hoy",
   "ya tomé hoy"
  ],
  "askNext": [
   "siguiente",
   "próxima",
   "a qué hora"
  ],
  "askWhich": [
   "qué medicina",
   "cuál medicina",
   "qué pastillas"
  ],
  "help": [
   "ayuda",
   "qué digo"
  ]
 }
};

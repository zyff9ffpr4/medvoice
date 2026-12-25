/* Language pack: Portuguese — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["pt"] = {
 "code": "pt",
 "meta": {
  "name": "Português",
  "english": "Portuguese",
  "tts": "pt-BR",
  "asr": "pt-BR",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "Lembrete de remédios",
  "tapToStart": "Toque aqui para começar",
  "startHint": "A tela fica ligada. Eu falo quando chegar a hora.",
  "takenBtn": "Já tomei",
  "snoozeBtn": "Lembrar em 10 minutos",
  "talkBtn": "Fale comigo",
  "listening": "Ouvindo…",
  "nextDose": "Próximo",
  "allDoneToday": "Tomou tudo de hoje",
  "nothingScheduled": "Ainda não há remédios",
  "todayList": "Hoje",
  "statusTaken": "Tomado",
  "statusMissed": "Esquecido",
  "statusDue": "Agora",
  "statusLater": "Mais tarde",
  "settings": "Configurações",
  "back": "Voltar",
  "addMed": "Adicionar remédio",
  "edit": "Editar",
  "medName": "Nome do remédio",
  "times": "Horários",
  "addTime": "Adicionar horário",
  "stock": "Comprimidos restantes (opcional)",
  "lowStockAt": "Avisar quando restarem",
  "photo": "Foto da caixa",
  "recordVoice": "Gravar a voz de um familiar",
  "stopRec": "Parar gravação",
  "playVoice": "Tocar",
  "removeVoice": "Apagar gravação",
  "save": "Salvar",
  "delete": "Excluir",
  "language": "Idioma",
  "rate": "Velocidade da fala",
  "repeatEvery": "Repetir a cada (minutos)",
  "maxRepeats": "Número de repetições",
  "autoListen": "Ouvir a resposta depois de cada lembrete",
  "family": "Aviso à família",
  "familyHelp": "Se uma dose for esquecida, uma mensagem vai para a família pelo ntfy (grátis e de código aberto). A família instala o app ntfy e assina o mesmo tópico.",
  "familyWho": "Nome exibido (ex.: Mãe)",
  "familyTopic": "Tópico (uma palavra secreta longa)",
  "includeNames": "Incluir o nome do remédio",
  "testAlert": "Enviar mensagem de teste",
  "shareSummary": "Compartilhar resumo da semana",
  "exportData": "Fazer backup",
  "importData": "Restaurar dados",
  "csv": "Exportar histórico (CSV)",
  "noVoice": "Este aparelho não tem voz para este idioma. O texto aparece e toca um sinal.",
  "noMic": "A voz não está disponível aqui. Use o botão grande.",
  "disclaimer": "Este app só lembra e registra. Não dá conselhos médicos. Siga as orientações do médico ou farmacêutico.",
  "saved": "Salvo"
 },
 "say": {
  "remind": "{name}. Hora do remédio. Depois de tomar, diga \"já tomei\", ou aperte o botão verde grande.",
  "remindAgain": "Lembrando de novo: {name}. Tome e diga \"já tomei\".",
  "takenOk": "Muito bem. Já anotei.",
  "earlyTaken": "Anotado. Era o remédio das {time}.",
  "alreadyTaken": "Você já registrou o remédio às {time}. Agora não há mais nada.",
  "nothingDue": "Agora não há remédio para tomar.",
  "todayStatus": "Hoje você tomou {taken}. Faltam {left}. Esquecidos: {missed}.",
  "allTaken": "Sim. Você tomou tudo de hoje.",
  "nextAt": "O próximo é às {time}: {name}.",
  "noNext": "Não há mais nada hoje.",
  "whichMeds": "Remédios de hoje: {list}.",
  "didntGet": "Desculpe, não entendi. Você pode apertar o botão grande.",
  "snoozed": "Tudo bem. Lembro de novo em {min} minutos.",
  "lowStock": "{name} está acabando. Peça mais, por favor.",
  "familyMissed": "{who}: o remédio das {time} ({name}) não foi confirmado.",
  "summary": "Últimos {days} dias: {taken} tomados, {missed} esquecidos ({pct}%).",
  "someone": "Seu familiar",
  "aMed": "remédio",
  "listSep": ", ",
  "helpText": "Você pode dizer: \"já tomei\", \"tomei o remédio hoje?\", \"qual é o próximo?\", ou \"depois\"."
 },
 "intents": {
  "taken": [
   "já tomei",
   "ja tomei",
   "tomei",
   "pronto",
   "feito"
  ],
  "notYet": [
   "ainda não",
   "ainda nao"
  ],
  "snooze": [
   "depois",
   "espera",
   "mais tarde"
  ],
  "askToday": [
   "tomei o remédio hoje",
   "já tomei hoje",
   "eu tomei"
  ],
  "askNext": [
   "próximo",
   "proximo",
   "que horas"
  ],
  "askWhich": [
   "qual remédio",
   "que remédio",
   "quais remédios"
  ],
  "help": [
   "ajuda",
   "o que eu digo"
  ]
 }
};

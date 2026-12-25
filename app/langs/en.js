/* Language pack: English — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["en"] = {
 "code": "en",
 "meta": {
  "name": "English",
  "english": "English",
  "tts": "en-US",
  "asr": "en-US",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "Medicine reminder",
  "tapToStart": "Tap here to start",
  "startHint": "The screen stays on and I will speak when it is time.",
  "takenBtn": "I took it",
  "snoozeBtn": "Remind me in 10 minutes",
  "talkBtn": "Talk to me",
  "listening": "Listening…",
  "nextDose": "Next",
  "allDoneToday": "All done for today",
  "nothingScheduled": "No medicines set up yet",
  "todayList": "Today",
  "statusTaken": "Taken",
  "statusMissed": "Missed",
  "statusDue": "Now",
  "statusLater": "Later",
  "settings": "Settings",
  "back": "Back",
  "addMed": "Add a medicine",
  "edit": "Edit",
  "medName": "Name of the medicine",
  "times": "Times",
  "addTime": "Add a time",
  "stock": "Pills left (optional)",
  "lowStockAt": "Warn when this many are left",
  "photo": "Photo of the box",
  "recordVoice": "Record a family voice",
  "stopRec": "Stop recording",
  "playVoice": "Play",
  "removeVoice": "Remove voice",
  "save": "Save",
  "delete": "Delete",
  "language": "Language",
  "rate": "Speaking speed",
  "repeatEvery": "Repeat every (minutes)",
  "maxRepeats": "Number of repeats",
  "autoListen": "Listen for an answer after each reminder",
  "family": "Family alerts",
  "familyHelp": "When a dose is missed, a message is pushed to the family through ntfy (free, open source). Family members install the ntfy app and subscribe to the same topic.",
  "familyWho": "Name to show (e.g. Mum)",
  "familyTopic": "Topic (a long secret word)",
  "includeNames": "Include medicine names in messages",
  "testAlert": "Send a test message",
  "shareSummary": "Share weekly summary",
  "exportData": "Back up data",
  "importData": "Restore data",
  "csv": "Export history (CSV)",
  "noVoice": "This device has no voice for this language. Text will still show, and a chime will sound.",
  "noMic": "Voice input is not available here. Please use the big button.",
  "disclaimer": "This app only reminds and records. It does not give medical advice. Follow your doctor or pharmacist.",
  "saved": "Saved"
 },
 "say": {
  "remind": "{name}. Time for your medicine. When you have taken it, say \"taken\", or press the big green button.",
  "remindAgain": "Reminder again: {name}. Please take it, then say \"taken\".",
  "takenOk": "Well done. I have recorded it.",
  "earlyTaken": "Recorded. That was your {time} medicine.",
  "alreadyTaken": "You already recorded your medicine at {time}. Nothing else is due now.",
  "nothingDue": "Nothing is due right now.",
  "todayStatus": "Today you have taken {taken}. {left} still to come. Missed: {missed}.",
  "allTaken": "Yes. You have taken everything for today.",
  "nextAt": "Next is at {time}: {name}.",
  "noNext": "There is nothing more today.",
  "whichMeds": "Today's medicines: {list}.",
  "didntGet": "Sorry, I did not catch that. You can press the big button.",
  "snoozed": "All right. I will remind you again in {min} minutes.",
  "lowStock": "{name} is running low. Please ask for a refill.",
  "familyMissed": "{who}: the {time} medicine ({name}) has not been confirmed.",
  "summary": "Last {days} days: {taken} taken, {missed} missed ({pct}%).",
  "someone": "Your family member",
  "aMed": "medicine",
  "listSep": ", ",
  "helpText": "You can say: \"taken\", \"did I take my medicine today\", \"what is next\", or \"later\"."
 },
 "intents": {
  "taken": [
   "taken",
   "i took it",
   "took it",
   "i have taken",
   "done",
   "finished",
   "yes i did",
   "ate it"
  ],
  "notYet": [
   "not yet",
   "not now"
  ],
  "snooze": [
   "later",
   "remind me later",
   "wait",
   "snooze",
   "in a while"
  ],
  "askToday": [
   "did i take",
   "have i taken",
   "did i already"
  ],
  "askNext": [
   "what is next",
   "whats next",
   "next one",
   "when is the next",
   "next medicine"
  ],
  "askWhich": [
   "which medicine",
   "what medicine",
   "which pills",
   "what do i take"
  ],
  "help": [
   "help",
   "what can i say"
  ]
 }
};

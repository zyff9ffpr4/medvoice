/* Language pack: Singapore Chinese–English mix — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["zh-SG"] = {
 "code": "zh-SG",
 "meta": {
  "name": "新加坡华语（中英夹杂）",
  "english": "Singapore Chinese–English mix",
  "tts": "zh-CN",
  "asr": "zh-CN",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "吃药 reminder",
  "tapToStart": "Tap 这里 start",
  "startHint": "Screen 会一直亮，时间到我会讲给你听。",
  "takenBtn": "吃了 Done",
  "snoozeBtn": "10 分钟后再 remind",
  "talkBtn": "跟我讲",
  "listening": "在听…",
  "nextDose": "Next",
  "allDoneToday": "今天全部吃完了，OK!",
  "nothingScheduled": "还没有 set 药",
  "todayList": "今天",
  "statusTaken": "吃了",
  "statusMissed": "Miss 了",
  "statusDue": "现在",
  "statusLater": "等下",
  "settings": "Settings",
  "back": "返回",
  "addMed": "Add 药",
  "edit": "Edit",
  "medName": "药名",
  "times": "时间",
  "addTime": "加 time",
  "stock": "剩几粒（可以不填）",
  "lowStockAt": "剩几粒时提醒",
  "photo": "药盒 photo",
  "recordVoice": "录家人的声音",
  "stopRec": "Stop 录音",
  "playVoice": "Play",
  "removeVoice": "删录音",
  "save": "Save",
  "delete": "Delete",
  "language": "Language 语言",
  "rate": "讲话速度",
  "repeatEvery": "隔几分钟再 remind",
  "maxRepeats": "最多 remind 几次",
  "autoListen": "每次 remind 后自动听回答",
  "family": "家人 alert",
  "familyHelp": "Miss 了药会用 ntfy（免费 open source）push 给家人。家人装 ntfy app，subscribe 同一个 topic 就可以。",
  "familyWho": "称呼（例如 Mummy）",
  "familyTopic": "Topic 名（难猜的一串字母）",
  "includeNames": "Message 里写药名",
  "testAlert": "Send test message",
  "shareSummary": "Share 一个礼拜的情况",
  "exportData": "Backup",
  "importData": "Restore",
  "csv": "Export 记录（CSV）",
  "noVoice": "这部机没有这个语言的 voice，会显示字和响铃。",
  "noMic": "这里不能用 voice，请按大 button。",
  "disclaimer": "这个 app 只是提醒和记录，不会给 medical advice。请听 doctor 或药剂师的。",
  "saved": "Saved 了"
 },
 "say": {
  "remind": "{name}，要吃药了哦。吃完讲“吃了”或者 done，或者按绿色大 button。",
  "remindAgain": "再 remind 一次：{name}，记得吃哦，吃完讲 done。",
  "takenOk": "好，记下了，very good!",
  "earlyTaken": "记下了，这是{time}那餐的药。",
  "alreadyTaken": "你{time}已经吃过了哦，现在不用再吃。",
  "nothingDue": "现在没有药要吃。",
  "todayStatus": "今天吃了{taken}次，还有{left}次，miss 了{missed}次。",
  "allTaken": "吃了，今天全部 done 了。",
  "nextAt": "Next 是{time}，{name}。",
  "noNext": "今天没有了。",
  "whichMeds": "今天的药有：{list}。",
  "didntGet": "Sorry，听不清楚，你可以按大 button。",
  "snoozed": "OK，{min}分钟后再 remind 你。",
  "lowStock": "{name}快吃完了，记得去 clinic 拿药。",
  "familyMissed": "{who}：{time}的药（{name}）还没 confirm 吃。",
  "summary": "最近{days}天：吃了{taken}次，miss 了{missed}次（{pct}%）。",
  "someone": "家人",
  "aMed": "药",
  "listSep": "、",
  "helpText": "你可以讲：“吃了”、done、“今天吃了吗”、“next 几点”，或者“等一下”。"
 },
 "intents": {
  "taken": [
   "吃了",
   "吃过了",
   "吃完了",
   "done",
   "taken",
   "ok already",
   "eat already",
   "dah makan",
   "好了"
  ],
  "notYet": [
   "还没",
   "not yet",
   "belum"
  ],
  "snooze": [
   "等一下",
   "later",
   "wait",
   "晚点",
   "jap"
  ],
  "askToday": [
   "吃了吗",
   "吃了没",
   "有没有吃",
   "did i take"
  ],
  "askNext": [
   "next",
   "下一次",
   "几点吃"
  ],
  "askWhich": [
   "什么药",
   "which medicine",
   "哪些药"
  ],
  "help": [
   "help",
   "帮助",
   "怎样讲"
  ]
 }
};

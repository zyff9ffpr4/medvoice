/* Language pack: Cantonese (Traditional) — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["yue"] = {
 "code": "yue",
 "meta": {
  "name": "粵語（繁體）",
  "english": "Cantonese (Traditional)",
  "tts": "zh-HK",
  "asr": "zh-HK",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "食藥提醒",
  "tapToStart": "撳呢度開始",
  "startHint": "螢幕會一直著住，夠鐘我會出聲提你。",
  "takenBtn": "我食咗",
  "snoozeBtn": "10分鐘後再提",
  "talkBtn": "同我講",
  "listening": "聽緊…",
  "nextDose": "下一次",
  "allDoneToday": "今日啲藥食晒喇",
  "nothingScheduled": "未設定藥",
  "todayList": "今日",
  "statusTaken": "食咗",
  "statusMissed": "漏咗",
  "statusDue": "而家",
  "statusLater": "遲啲",
  "settings": "設定",
  "back": "返回",
  "addMed": "加藥",
  "edit": "修改",
  "medName": "藥名",
  "times": "食藥時間",
  "addTime": "加一個時間",
  "stock": "剩幾粒（可以唔填）",
  "lowStockAt": "剩幾粒就提我",
  "photo": "藥盒相",
  "recordVoice": "錄一段屋企人把聲",
  "stopRec": "停止錄音",
  "playVoice": "播放",
  "removeVoice": "刪除錄音",
  "save": "儲存",
  "delete": "刪除",
  "language": "語言",
  "rate": "講嘢速度",
  "repeatEvery": "隔幾分鐘再提",
  "maxRepeats": "最多再提幾次",
  "autoListen": "每次提完自動聽回應",
  "family": "屋企人通知",
  "familyHelp": "漏食會經 ntfy（免費開源）推送訊息畀屋企人。屋企人裝 ntfy，訂閱同一個頻道名就得。",
  "familyWho": "稱呼（例如：媽咪）",
  "familyTopic": "頻道名（一串難估嘅字母）",
  "includeNames": "訊息寫埋藥名",
  "testAlert": "發測試訊息",
  "shareSummary": "分享一星期情況",
  "exportData": "備份",
  "importData": "還原",
  "csv": "匯出紀錄（CSV）",
  "noVoice": "部機冇呢種語言嘅語音，會顯示文字同響鈴。",
  "noMic": "呢度用唔到語音輸入，請撳大掣。",
  "disclaimer": "呢個軟件只係提醒同記錄，唔會畀任何用藥建議。請跟醫生或藥劑師指示。",
  "saved": "儲存咗"
 },
 "say": {
  "remind": "{name}，夠鐘食藥喇。食完講「食咗」，或者撳綠色大掣。",
  "remindAgain": "再提你一次：{name}，記得食，食完講「食咗」。",
  "takenOk": "好，記低咗喇。",
  "earlyTaken": "記低咗，呢個係{time}嗰餐嘅藥。",
  "alreadyTaken": "你{time}已經記咗食藥，而家唔使食。",
  "nothingDue": "而家冇藥要食。",
  "todayStatus": "今日食咗{taken}次，仲有{left}次，漏咗{missed}次。",
  "allTaken": "食咗，今日啲藥食晒喇。",
  "nextAt": "下一次係{time}，{name}。",
  "noNext": "今日冇喇。",
  "whichMeds": "今日要食嘅藥有：{list}。",
  "didntGet": "聽唔清楚，你可以撳大掣。",
  "snoozed": "好，{min}分鐘後再提你。",
  "lowStock": "{name}就食完，記得去攞藥。",
  "familyMissed": "{who}：{time}嘅藥（{name}）仲未確認食咗。",
  "summary": "最近{days}日：食咗{taken}次，漏咗{missed}次（{pct}%）。",
  "someone": "屋企人",
  "aMed": "藥",
  "listSep": "、",
  "helpText": "你可以講：「食咗」、「今日食咗藥未」、「下一次幾點」，或者「等陣」。"
 },
 "intents": {
  "taken": [
   "食咗",
   "食完",
   "食左",
   "食咗喇",
   "吃了"
  ],
  "notYet": [
   "未食",
   "仲未"
  ],
  "snooze": [
   "等陣",
   "遲啲",
   "一陣"
  ],
  "askToday": [
   "食咗藥未",
   "食咗未",
   "有冇食"
  ],
  "askNext": [
   "下一次",
   "幾點食",
   "幾時食"
  ],
  "askWhich": [
   "咩藥",
   "邊啲藥",
   "食邊隻"
  ],
  "help": [
   "幫助",
   "講咩"
  ]
 }
};

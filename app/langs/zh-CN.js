/* Language pack: Chinese (Simplified) — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["zh-CN"] = {
 "code": "zh-CN",
 "meta": {
  "name": "中文（简体）",
  "english": "Chinese (Simplified)",
  "tts": "zh-CN",
  "asr": "zh-CN",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "吃药提醒",
  "tapToStart": "点这里开始",
  "startHint": "屏幕会一直亮着，到时间我会开口提醒。",
  "takenBtn": "我吃了",
  "snoozeBtn": "10分钟后再提醒",
  "talkBtn": "跟我说话",
  "listening": "正在听…",
  "nextDose": "下一次",
  "allDoneToday": "今天的药都吃完了",
  "nothingScheduled": "还没有设置药",
  "todayList": "今天",
  "statusTaken": "已吃",
  "statusMissed": "漏吃",
  "statusDue": "现在",
  "statusLater": "稍后",
  "settings": "设置",
  "back": "返回",
  "addMed": "添加药品",
  "edit": "修改",
  "medName": "药名",
  "times": "吃药时间",
  "addTime": "加一个时间",
  "stock": "剩余片数（可不填）",
  "lowStockAt": "剩几片时提醒",
  "photo": "药盒照片",
  "recordVoice": "录一段家人的声音",
  "stopRec": "停止录音",
  "playVoice": "播放",
  "removeVoice": "删除录音",
  "save": "保存",
  "delete": "删除",
  "language": "语言",
  "rate": "说话速度",
  "repeatEvery": "隔几分钟再提醒",
  "maxRepeats": "最多再提醒几次",
  "autoListen": "每次提醒后自动听回答",
  "family": "家人提醒",
  "familyHelp": "漏吃时，通过 ntfy（免费开源）推送消息给家人。家人在手机装 ntfy，订阅同一个频道名即可。",
  "familyWho": "显示的称呼（如：妈妈）",
  "familyTopic": "频道名（一串不容易被猜到的字母）",
  "includeNames": "消息里写上药名",
  "testAlert": "发一条测试消息",
  "shareSummary": "分享一周情况",
  "exportData": "备份数据",
  "importData": "恢复数据",
  "csv": "导出记录（CSV）",
  "noVoice": "这台设备没有这种语言的语音包，会显示文字并响提示音。",
  "noMic": "这里用不了语音输入，请按大按钮。",
  "disclaimer": "本软件只负责提醒和记录，不提供任何用药建议。请遵医嘱或咨询药师。",
  "saved": "已保存"
 },
 "say": {
  "remind": "{name}，该吃药了。吃完请说“吃了”，或者按绿色大按钮。",
  "remindAgain": "再提醒一次：{name}，请吃药，吃完说“吃了”。",
  "takenOk": "好的，已经记下了。",
  "earlyTaken": "记下了，这是{time}那一顿的药。",
  "alreadyTaken": "您{time}已经记过吃药了，现在没有要吃的。",
  "nothingDue": "现在没有要吃的药。",
  "todayStatus": "今天已经吃了{taken}次，还有{left}次，漏了{missed}次。",
  "allTaken": "吃了，今天的药都吃完了。",
  "nextAt": "下一次是{time}，{name}。",
  "noNext": "今天没有要吃的了。",
  "whichMeds": "今天要吃的药有：{list}。",
  "didntGet": "没听清楚，您也可以按大按钮。",
  "snoozed": "好的，{min}分钟后再提醒您。",
  "lowStock": "{name}快吃完了，记得去配药。",
  "familyMissed": "{who}：{time}的药（{name}）还没有确认吃。",
  "summary": "最近{days}天：吃了{taken}次，漏了{missed}次（{pct}%）。",
  "someone": "家人",
  "aMed": "药",
  "listSep": "、",
  "helpText": "您可以说：“吃了”、“今天吃药了吗”、“下一次什么时候”，或者“等一下”。"
 },
 "intents": {
  "taken": [
   "吃了",
   "吃过了",
   "吃完了",
   "已经吃",
   "好了",
   "吃啦"
  ],
  "notYet": [
   "还没",
   "没吃",
   "等会"
  ],
  "snooze": [
   "等一下",
   "等一会",
   "晚点",
   "待会",
   "一会儿再"
  ],
  "askToday": [
   "吃药了吗",
   "吃了吗",
   "吃了没",
   "有没有吃",
   "吃没吃"
  ],
  "askNext": [
   "下一次",
   "下次",
   "几点吃",
   "什么时候吃"
  ],
  "askWhich": [
   "什么药",
   "哪些药",
   "吃哪个",
   "哪种药"
  ],
  "help": [
   "帮助",
   "怎么说",
   "能说什么"
  ]
 }
};

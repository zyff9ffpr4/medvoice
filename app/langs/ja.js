/* Language pack: Japanese — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["ja"] = {
 "code": "ja",
 "meta": {
  "name": "日本語",
  "english": "Japanese",
  "tts": "ja-JP",
  "asr": "ja-JP",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "お薬リマインダー",
  "tapToStart": "ここを押して始める",
  "startHint": "画面はつけたままにします。時間になったら声でお知らせします。",
  "takenBtn": "飲みました",
  "snoozeBtn": "10分後にもう一度",
  "talkBtn": "話しかける",
  "listening": "聞いています…",
  "nextDose": "次",
  "allDoneToday": "今日のお薬はすべて飲みました",
  "nothingScheduled": "まだお薬が登録されていません",
  "todayList": "今日",
  "statusTaken": "済み",
  "statusMissed": "飲み忘れ",
  "statusDue": "今",
  "statusLater": "あとで",
  "settings": "設定",
  "back": "戻る",
  "addMed": "お薬を追加",
  "edit": "変更",
  "medName": "お薬の名前",
  "times": "時間",
  "addTime": "時間を追加",
  "stock": "残りの錠数（任意）",
  "lowStockAt": "残りがこの数になったら知らせる",
  "photo": "お薬の箱の写真",
  "recordVoice": "家族の声を録音",
  "stopRec": "録音を止める",
  "playVoice": "再生",
  "removeVoice": "録音を削除",
  "save": "保存",
  "delete": "削除",
  "language": "言語",
  "rate": "話す速さ",
  "repeatEvery": "繰り返す間隔（分）",
  "maxRepeats": "繰り返す回数",
  "autoListen": "お知らせのあと返事を聞く",
  "family": "家族への通知",
  "familyHelp": "飲み忘れたときは ntfy（無料・オープンソース）で家族に通知します。家族は ntfy アプリを入れて同じトピックを購読してください。",
  "familyWho": "表示する呼び名（例：お母さん）",
  "familyTopic": "トピック（推測されにくい長い言葉）",
  "includeNames": "通知にお薬の名前を入れる",
  "testAlert": "テスト通知を送る",
  "shareSummary": "1週間のまとめを共有",
  "exportData": "データをバックアップ",
  "importData": "データを復元",
  "csv": "記録を書き出す（CSV）",
  "noVoice": "この端末にはこの言語の音声がありません。文字を表示し、チャイムを鳴らします。",
  "noMic": "ここでは音声入力が使えません。大きなボタンを押してください。",
  "disclaimer": "このアプリはお知らせと記録だけを行います。医学的な助言はしません。医師や薬剤師の指示に従ってください。",
  "saved": "保存しました"
 },
 "say": {
  "remind": "{name}。お薬の時間です。飲んだら「飲んだ」と言うか、緑の大きなボタンを押してください。",
  "remindAgain": "もう一度お知らせします。{name}。飲んだら「飲んだ」と言ってください。",
  "takenOk": "はい、記録しました。",
  "earlyTaken": "記録しました。{time}のお薬です。",
  "alreadyTaken": "{time}にお薬を飲んだと記録済みです。今は飲むお薬はありません。",
  "nothingDue": "今は飲むお薬はありません。",
  "todayStatus": "今日は{taken}回飲みました。あと{left}回あります。飲み忘れは{missed}回です。",
  "allTaken": "はい、今日のお薬はすべて飲みました。",
  "nextAt": "次は{time}、{name}です。",
  "noNext": "今日はもうありません。",
  "whichMeds": "今日のお薬は、{list}です。",
  "didntGet": "すみません、よく聞き取れませんでした。大きなボタンも使えます。",
  "snoozed": "わかりました。{min}分後にもう一度お知らせします。",
  "lowStock": "{name}が残り少なくなりました。早めにもらってください。",
  "familyMissed": "{who}：{time}のお薬（{name}）の服用がまだ確認できていません。",
  "summary": "この{days}日間：飲んだ{taken}回、飲み忘れ{missed}回（{pct}%）。",
  "someone": "ご家族",
  "aMed": "お薬",
  "listSep": "、",
  "helpText": "「飲んだ」「今日お薬飲んだ？」「次はいつ？」「あとで」と話しかけてください。"
 },
 "intents": {
  "taken": [
   "飲んだ",
   "のんだ",
   "飲みました",
   "のみました",
   "飲んだよ"
  ],
  "notYet": [
   "まだ"
  ],
  "snooze": [
   "あとで",
   "後で",
   "ちょっと待って"
  ],
  "askToday": [
   "飲んだっけ",
   "飲んだか",
   "飲みましたか",
   "のんだっけ"
  ],
  "askNext": [
   "次は",
   "次の",
   "何時"
  ],
  "askWhich": [
   "何の薬",
   "どの薬",
   "どれを飲む"
  ],
  "help": [
   "ヘルプ",
   "何て言えば"
  ]
 }
};

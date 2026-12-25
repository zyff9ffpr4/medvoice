/* Language pack: Korean — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["ko"] = {
 "code": "ko",
 "meta": {
  "name": "한국어",
  "english": "Korean",
  "tts": "ko-KR",
  "asr": "ko-KR",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "약 복용 알림",
  "tapToStart": "여기를 눌러 시작하세요",
  "startHint": "화면은 켜진 채로 있어요. 시간이 되면 소리로 알려 드릴게요.",
  "takenBtn": "먹었어요",
  "snoozeBtn": "10분 뒤에 다시 알림",
  "talkBtn": "말로 하기",
  "listening": "듣고 있어요…",
  "nextDose": "다음",
  "allDoneToday": "오늘 약을 모두 드셨어요",
  "nothingScheduled": "아직 등록된 약이 없어요",
  "todayList": "오늘",
  "statusTaken": "복용",
  "statusMissed": "놓침",
  "statusDue": "지금",
  "statusLater": "나중",
  "settings": "설정",
  "back": "뒤로",
  "addMed": "약 추가",
  "edit": "수정",
  "medName": "약 이름",
  "times": "시간",
  "addTime": "시간 추가",
  "stock": "남은 알약 수(선택)",
  "lowStockAt": "이만큼 남으면 알림",
  "photo": "약 상자 사진",
  "recordVoice": "가족 목소리 녹음",
  "stopRec": "녹음 멈춤",
  "playVoice": "재생",
  "removeVoice": "녹음 삭제",
  "save": "저장",
  "delete": "삭제",
  "language": "언어",
  "rate": "말하는 속도",
  "repeatEvery": "다시 알림 간격(분)",
  "maxRepeats": "다시 알림 횟수",
  "autoListen": "알림 뒤에 대답 듣기",
  "family": "가족 알림",
  "familyHelp": "약을 놓치면 ntfy(무료, 오픈 소스)로 가족에게 메시지를 보내요. 가족은 ntfy 앱을 설치하고 같은 주제를 구독하면 돼요.",
  "familyWho": "표시할 호칭(예: 엄마)",
  "familyTopic": "주제(추측하기 어려운 긴 단어)",
  "includeNames": "메시지에 약 이름 넣기",
  "testAlert": "테스트 메시지 보내기",
  "shareSummary": "한 주 요약 공유",
  "exportData": "데이터 백업",
  "importData": "데이터 복원",
  "csv": "기록 내보내기(CSV)",
  "noVoice": "이 기기에는 이 언어 음성이 없어요. 글자를 보여 주고 알림음을 울려요.",
  "noMic": "여기서는 음성 입력을 쓸 수 없어요. 큰 버튼을 눌러 주세요.",
  "disclaimer": "이 앱은 알려 주고 기록만 해요. 의학적 조언은 하지 않아요. 의사나 약사의 지시를 따르세요.",
  "saved": "저장했어요"
 },
 "say": {
  "remind": "{name}. 약 드실 시간이에요. 드신 뒤에 \"먹었어\"라고 말하거나 초록색 큰 버튼을 눌러 주세요.",
  "remindAgain": "다시 알려 드려요. {name}. 드시고 \"먹었어\"라고 말해 주세요.",
  "takenOk": "잘하셨어요. 기록했어요.",
  "earlyTaken": "기록했어요. {time} 약이에요.",
  "alreadyTaken": "{time}에 약 드신 걸로 이미 기록돼 있어요. 지금은 드실 약이 없어요.",
  "nothingDue": "지금은 드실 약이 없어요.",
  "todayStatus": "오늘 {taken}번 드셨고, {left}번 남았어요. 놓친 건 {missed}번이에요.",
  "allTaken": "네, 오늘 약을 모두 드셨어요.",
  "nextAt": "다음은 {time}, {name}이에요.",
  "noNext": "오늘은 더 없어요.",
  "whichMeds": "오늘 드실 약은 {list}이에요.",
  "didntGet": "죄송해요, 잘 못 들었어요. 큰 버튼을 눌러도 돼요.",
  "snoozed": "알겠어요. {min}분 뒤에 다시 알려 드릴게요.",
  "lowStock": "{name}이 거의 떨어졌어요. 미리 처방받으세요.",
  "familyMissed": "{who}: {time} 약({name}) 복용이 아직 확인되지 않았어요.",
  "summary": "최근 {days}일: {taken}번 복용, {missed}번 놓침({pct}%).",
  "someone": "가족",
  "aMed": "약",
  "listSep": ", ",
  "helpText": "\"먹었어\", \"오늘 약 먹었어?\", \"다음은 언제야?\", \"이따가\"라고 말해 보세요."
 },
 "intents": {
  "taken": [
   "먹었어",
   "먹었어요",
   "먹었다",
   "다 먹었",
   "복용했"
  ],
  "notYet": [
   "아직"
  ],
  "snooze": [
   "이따가",
   "나중에",
   "잠깐만"
  ],
  "askToday": [
   "먹었나",
   "먹었는지",
   "약 먹었니"
  ],
  "askNext": [
   "다음",
   "몇 시"
  ],
  "askWhich": [
   "무슨 약",
   "어떤 약"
  ],
  "help": [
   "도움말",
   "뭐라고 해"
  ]
 }
};

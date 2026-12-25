/* Language pack: Vietnamese — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["vi"] = {
 "code": "vi",
 "meta": {
  "name": "Tiếng Việt",
  "english": "Vietnamese",
  "tts": "vi-VN",
  "asr": "vi-VN",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "Nhắc uống thuốc",
  "tapToStart": "Chạm vào đây để bắt đầu",
  "startHint": "Màn hình sẽ luôn sáng. Đến giờ tôi sẽ nói để nhắc.",
  "takenBtn": "Tôi uống rồi",
  "snoozeBtn": "Nhắc lại sau 10 phút",
  "talkBtn": "Nói với tôi",
  "listening": "Đang nghe…",
  "nextDose": "Tiếp theo",
  "allDoneToday": "Hôm nay đã uống đủ thuốc",
  "nothingScheduled": "Chưa có thuốc nào",
  "todayList": "Hôm nay",
  "statusTaken": "Đã uống",
  "statusMissed": "Quên",
  "statusDue": "Bây giờ",
  "statusLater": "Lát nữa",
  "settings": "Cài đặt",
  "back": "Quay lại",
  "addMed": "Thêm thuốc",
  "edit": "Sửa",
  "medName": "Tên thuốc",
  "times": "Giờ uống",
  "addTime": "Thêm giờ",
  "stock": "Số viên còn lại (không bắt buộc)",
  "lowStockAt": "Báo khi còn",
  "photo": "Ảnh hộp thuốc",
  "recordVoice": "Ghi âm giọng người nhà",
  "stopRec": "Dừng ghi âm",
  "playVoice": "Phát",
  "removeVoice": "Xóa ghi âm",
  "save": "Lưu",
  "delete": "Xóa",
  "language": "Ngôn ngữ",
  "rate": "Tốc độ nói",
  "repeatEvery": "Nhắc lại sau mỗi (phút)",
  "maxRepeats": "Số lần nhắc lại",
  "autoListen": "Nghe câu trả lời sau mỗi lần nhắc",
  "family": "Báo cho gia đình",
  "familyHelp": "Nếu quên uống, tin nhắn sẽ gửi cho gia đình qua ntfy (miễn phí, mã nguồn mở). Người nhà cài ứng dụng ntfy và theo dõi cùng một chủ đề.",
  "familyWho": "Tên hiển thị (vd. Mẹ)",
  "familyTopic": "Chủ đề (một từ bí mật dài)",
  "includeNames": "Ghi tên thuốc trong tin nhắn",
  "testAlert": "Gửi tin nhắn thử",
  "shareSummary": "Chia sẻ tóm tắt tuần",
  "exportData": "Sao lưu dữ liệu",
  "importData": "Khôi phục dữ liệu",
  "csv": "Xuất lịch sử (CSV)",
  "noVoice": "Máy này không có giọng đọc cho ngôn ngữ này. Chữ vẫn hiện và chuông sẽ kêu.",
  "noMic": "Ở đây không dùng được giọng nói. Hãy bấm nút lớn.",
  "disclaimer": "Ứng dụng này chỉ nhắc và ghi lại. Không đưa ra lời khuyên y tế. Hãy làm theo bác sĩ hoặc dược sĩ.",
  "saved": "Đã lưu"
 },
 "say": {
  "remind": "{name}. Đến giờ uống thuốc rồi. Uống xong hãy nói \"uống rồi\", hoặc bấm nút xanh lớn.",
  "remindAgain": "Nhắc lại lần nữa: {name}. Uống xong hãy nói \"uống rồi\".",
  "takenOk": "Tốt lắm. Tôi đã ghi lại.",
  "earlyTaken": "Đã ghi lại. Đó là thuốc của {time}.",
  "alreadyTaken": "Bạn đã ghi uống thuốc lúc {time}. Bây giờ không có thuốc nào nữa.",
  "nothingDue": "Bây giờ không có thuốc cần uống.",
  "todayStatus": "Hôm nay đã uống {taken} lần. Còn {left} lần. Quên {missed} lần.",
  "allTaken": "Rồi. Hôm nay đã uống đủ thuốc.",
  "nextAt": "Lần tiếp theo lúc {time}: {name}.",
  "noNext": "Hôm nay không còn nữa.",
  "whichMeds": "Thuốc hôm nay: {list}.",
  "didntGet": "Xin lỗi, tôi nghe không rõ. Bạn có thể bấm nút lớn.",
  "snoozed": "Được. Tôi sẽ nhắc lại sau {min} phút.",
  "lowStock": "{name} sắp hết. Hãy mua thêm hoặc xin đơn mới.",
  "familyMissed": "{who}: thuốc lúc {time} ({name}) chưa được xác nhận đã uống.",
  "summary": "{days} ngày qua: uống {taken} lần, quên {missed} lần ({pct}%).",
  "someone": "Người nhà",
  "aMed": "thuốc",
  "listSep": ", ",
  "helpText": "Bạn có thể nói: \"uống rồi\", \"hôm nay tôi uống thuốc chưa\", \"lần sau lúc mấy giờ\", hoặc \"lát nữa\"."
 },
 "intents": {
  "taken": [
   "uống rồi",
   "đã uống",
   "xong rồi",
   "uống xong"
  ],
  "notYet": [
   "chưa uống"
  ],
  "snooze": [
   "lát nữa",
   "chờ chút",
   "để sau"
  ],
  "askToday": [
   "uống thuốc chưa",
   "uống chưa",
   "đã uống chưa"
  ],
  "askNext": [
   "tiếp theo",
   "mấy giờ",
   "lần sau"
  ],
  "askWhich": [
   "thuốc gì",
   "thuốc nào"
  ],
  "help": [
   "giúp",
   "nói gì"
  ]
 }
};

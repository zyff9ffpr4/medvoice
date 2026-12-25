/* Language pack: Turkish — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["tr"] = {
 "code": "tr",
 "meta": {
  "name": "Türkçe",
  "english": "Turkish",
  "tts": "tr-TR",
  "asr": "tr-TR",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "İlaç hatırlatıcı",
  "tapToStart": "Başlamak için buraya dokunun",
  "startHint": "Ekran açık kalır. Zamanı gelince sesli hatırlatırım.",
  "takenBtn": "İçtim",
  "snoozeBtn": "10 dakika sonra hatırlat",
  "talkBtn": "Benimle konuşun",
  "listening": "Dinliyorum…",
  "nextDose": "Sıradaki",
  "allDoneToday": "Bugünün ilaçları tamam",
  "nothingScheduled": "Henüz ilaç eklenmedi",
  "todayList": "Bugün",
  "statusTaken": "İçildi",
  "statusMissed": "Kaçırıldı",
  "statusDue": "Şimdi",
  "statusLater": "Sonra",
  "settings": "Ayarlar",
  "back": "Geri",
  "addMed": "İlaç ekle",
  "edit": "Düzenle",
  "medName": "İlacın adı",
  "times": "Saatler",
  "addTime": "Saat ekle",
  "stock": "Kalan tablet (isteğe bağlı)",
  "lowStockAt": "Bu kadar kalınca uyar",
  "photo": "Kutunun fotoğrafı",
  "recordVoice": "Bir yakının sesini kaydet",
  "stopRec": "Kaydı durdur",
  "playVoice": "Dinle",
  "removeVoice": "Kaydı sil",
  "save": "Kaydet",
  "delete": "Sil",
  "language": "Dil",
  "rate": "Konuşma hızı",
  "repeatEvery": "Tekrar aralığı (dakika)",
  "maxRepeats": "Tekrar sayısı",
  "autoListen": "Her hatırlatmadan sonra cevabı dinle",
  "family": "Aileye bildirim",
  "familyHelp": "Bir doz kaçırılırsa ntfy (ücretsiz, açık kaynak) ile aileye mesaj gider. Aile üyeleri ntfy uygulamasını kurup aynı konuya abone olur.",
  "familyWho": "Görünen ad (ör. Annem)",
  "familyTopic": "Konu (uzun, gizli bir kelime)",
  "includeNames": "Mesajda ilaç adını yaz",
  "testAlert": "Deneme mesajı gönder",
  "shareSummary": "Haftalık özeti paylaş",
  "exportData": "Yedekle",
  "importData": "Geri yükle",
  "csv": "Geçmişi dışa aktar (CSV)",
  "noVoice": "Bu cihazda bu dil için ses yok. Yazı görünür ve zil çalar.",
  "noMic": "Burada sesle cevap verilemiyor. Lütfen büyük düğmeye basın.",
  "disclaimer": "Bu uygulama yalnızca hatırlatır ve kaydeder. Tıbbi tavsiye vermez. Doktorunuzun veya eczacınızın söylediğine uyun.",
  "saved": "Kaydedildi"
 },
 "say": {
  "remind": "{name}. İlaç saatiniz geldi. İçtikten sonra \"içtim\" deyin ya da büyük yeşil düğmeye basın.",
  "remindAgain": "Tekrar hatırlatıyorum: {name}. Lütfen için ve \"içtim\" deyin.",
  "takenOk": "Çok güzel. Kaydettim.",
  "earlyTaken": "Kaydettim. Bu saat {time} ilacıydı.",
  "alreadyTaken": "İlacınızı saat {time} için zaten kaydettiniz. Şimdi başka ilaç yok.",
  "nothingDue": "Şu an içilecek ilaç yok.",
  "todayStatus": "Bugün {taken} kez içtiniz. {left} kez kaldı. Kaçırılan: {missed}.",
  "allTaken": "Evet. Bugünün bütün ilaçlarını içtiniz.",
  "nextAt": "Sıradaki saat {time}: {name}.",
  "noNext": "Bugün başka ilaç yok.",
  "whichMeds": "Bugünün ilaçları: {list}.",
  "didntGet": "Kusura bakmayın, anlayamadım. Büyük düğmeye basabilirsiniz.",
  "snoozed": "Tamam. {min} dakika sonra tekrar hatırlatırım.",
  "lowStock": "{name} bitmek üzere. Lütfen yenisini alın.",
  "familyMissed": "{who}: saat {time} ilacı ({name}) onaylanmadı.",
  "summary": "Son {days} gün: {taken} içildi, {missed} kaçırıldı (%{pct}).",
  "someone": "Yakınınız",
  "aMed": "ilaç",
  "listSep": ", ",
  "helpText": "Şunları diyebilirsiniz: \"içtim\", \"bugün ilacımı içtim mi\", \"sıradaki ne\", ya da \"sonra\"."
 },
 "intents": {
  "taken": [
   "içtim",
   "aldım",
   "tamam"
  ],
  "notYet": [
   "daha değil",
   "henüz değil",
   "içmedim"
  ],
  "snooze": [
   "sonra",
   "bekle",
   "birazdan"
  ],
  "askToday": [
   "içtim mi",
   "aldım mı",
   "bugün ilacımı"
  ],
  "askNext": [
   "sıradaki",
   "ne zaman",
   "saat kaçta"
  ],
  "askWhich": [
   "hangi ilaç",
   "hangi ilaçlar"
  ],
  "help": [
   "yardım",
   "ne diyebilirim"
  ]
 }
};

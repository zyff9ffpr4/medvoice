/* Language pack: Malay — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["ms"] = {
 "code": "ms",
 "meta": {
  "name": "Bahasa Melayu",
  "english": "Malay",
  "tts": "ms-MY",
  "asr": "ms-MY",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "Peringatan ubat",
  "tapToStart": "Sentuh di sini untuk mula",
  "startHint": "Skrin akan sentiasa menyala. Saya akan bercakap bila tiba masanya.",
  "takenBtn": "Saya sudah makan",
  "snoozeBtn": "Ingatkan lagi 10 minit",
  "talkBtn": "Cakap dengan saya",
  "listening": "Sedang mendengar…",
  "nextDose": "Seterusnya",
  "allDoneToday": "Semua ubat hari ini sudah dimakan",
  "nothingScheduled": "Belum ada ubat ditetapkan",
  "todayList": "Hari ini",
  "statusTaken": "Sudah",
  "statusMissed": "Tertinggal",
  "statusDue": "Sekarang",
  "statusLater": "Nanti",
  "settings": "Tetapan",
  "back": "Kembali",
  "addMed": "Tambah ubat",
  "edit": "Ubah",
  "medName": "Nama ubat",
  "times": "Masa",
  "addTime": "Tambah masa",
  "stock": "Baki biji (pilihan)",
  "lowStockAt": "Beri amaran bila tinggal",
  "photo": "Gambar kotak ubat",
  "recordVoice": "Rakam suara ahli keluarga",
  "stopRec": "Berhenti merakam",
  "playVoice": "Main",
  "removeVoice": "Buang rakaman",
  "save": "Simpan",
  "delete": "Padam",
  "language": "Bahasa",
  "rate": "Kelajuan bercakap",
  "repeatEvery": "Ulang setiap (minit)",
  "maxRepeats": "Bilangan ulangan",
  "autoListen": "Dengar jawapan selepas setiap peringatan",
  "family": "Makluman keluarga",
  "familyHelp": "Jika ubat tertinggal, mesej dihantar kepada keluarga melalui ntfy (percuma, sumber terbuka). Keluarga pasang aplikasi ntfy dan langgan topik yang sama.",
  "familyWho": "Nama panggilan (cth. Mak)",
  "familyTopic": "Topik (perkataan rahsia yang panjang)",
  "includeNames": "Masukkan nama ubat dalam mesej",
  "testAlert": "Hantar mesej ujian",
  "shareSummary": "Kongsi ringkasan mingguan",
  "exportData": "Sandarkan data",
  "importData": "Pulihkan data",
  "csv": "Eksport rekod (CSV)",
  "noVoice": "Peranti ini tiada suara untuk bahasa ini. Teks tetap dipaparkan dan loceng akan berbunyi.",
  "noMic": "Input suara tidak tersedia. Sila tekan butang besar.",
  "disclaimer": "Aplikasi ini hanya mengingatkan dan merekod. Ia tidak memberi nasihat perubatan. Ikut arahan doktor atau ahli farmasi.",
  "saved": "Disimpan"
 },
 "say": {
  "remind": "{name}. Sudah tiba masa makan ubat. Selepas makan, sebut \"sudah\", atau tekan butang hijau besar.",
  "remindAgain": "Peringatan sekali lagi: {name}. Sila makan ubat, kemudian sebut \"sudah\".",
  "takenOk": "Bagus. Saya sudah catat.",
  "earlyTaken": "Sudah dicatat. Itu ubat untuk pukul {time}.",
  "alreadyTaken": "Anda sudah catat makan ubat pada pukul {time}. Tiada ubat lagi sekarang.",
  "nothingDue": "Tiada ubat perlu dimakan sekarang.",
  "todayStatus": "Hari ini sudah makan {taken} kali. Tinggal {left} kali lagi. Tertinggal {missed} kali.",
  "allTaken": "Sudah. Semua ubat hari ini sudah dimakan.",
  "nextAt": "Seterusnya pukul {time}: {name}.",
  "noNext": "Tiada lagi untuk hari ini.",
  "whichMeds": "Ubat hari ini: {list}.",
  "didntGet": "Maaf, saya tidak dengar dengan jelas. Anda boleh tekan butang besar.",
  "snoozed": "Baiklah. Saya ingatkan lagi dalam {min} minit.",
  "lowStock": "{name} hampir habis. Sila dapatkan bekalan baru.",
  "familyMissed": "{who}: ubat pukul {time} ({name}) belum disahkan dimakan.",
  "summary": "{days} hari lepas: {taken} kali dimakan, {missed} kali tertinggal ({pct}%).",
  "someone": "Ahli keluarga",
  "aMed": "ubat",
  "listSep": ", ",
  "helpText": "Anda boleh sebut: \"sudah\", \"saya dah makan ubat ke hari ini\", \"ubat seterusnya bila\", atau \"nanti\"."
 },
 "intents": {
  "taken": [
   "sudah makan",
   "dah makan",
   "sudah",
   "dah",
   "siap",
   "telah makan"
  ],
  "notYet": [
   "belum",
   "tak lagi"
  ],
  "snooze": [
   "nanti",
   "tunggu",
   "kejap",
   "sekejap lagi"
  ],
  "askToday": [
   "dah makan ke",
   "sudah makan ke",
   "makan ubat ke"
  ],
  "askNext": [
   "seterusnya",
   "bila lagi",
   "pukul berapa"
  ],
  "askWhich": [
   "ubat apa",
   "ubat mana"
  ],
  "help": [
   "tolong",
   "bantuan"
  ]
 }
};

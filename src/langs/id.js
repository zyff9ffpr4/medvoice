/* Language pack: Indonesian — to add a language, copy this file, translate the values, keep the {placeholders}. */
(self.MED_LANGS = self.MED_LANGS || {})["id"] = {
 "code": "id",
 "meta": {
  "name": "Bahasa Indonesia",
  "english": "Indonesian",
  "tts": "id-ID",
  "asr": "id-ID",
  "dir": "ltr",
  "review": "AI-drafted; native-speaker review welcome"
 },
 "ui": {
  "title": "Pengingat obat",
  "tapToStart": "Ketuk di sini untuk mulai",
  "startHint": "Layar akan tetap menyala. Saya akan bicara saat waktunya tiba.",
  "takenBtn": "Sudah saya minum",
  "snoozeBtn": "Ingatkan lagi 10 menit",
  "talkBtn": "Bicara dengan saya",
  "listening": "Mendengarkan…",
  "nextDose": "Berikutnya",
  "allDoneToday": "Semua obat hari ini sudah diminum",
  "nothingScheduled": "Belum ada obat yang diatur",
  "todayList": "Hari ini",
  "statusTaken": "Sudah",
  "statusMissed": "Terlewat",
  "statusDue": "Sekarang",
  "statusLater": "Nanti",
  "settings": "Pengaturan",
  "back": "Kembali",
  "addMed": "Tambah obat",
  "edit": "Ubah",
  "medName": "Nama obat",
  "times": "Jam minum",
  "addTime": "Tambah jam",
  "stock": "Sisa tablet (opsional)",
  "lowStockAt": "Ingatkan bila tersisa",
  "photo": "Foto kotak obat",
  "recordVoice": "Rekam suara keluarga",
  "stopRec": "Berhenti merekam",
  "playVoice": "Putar",
  "removeVoice": "Hapus rekaman",
  "save": "Simpan",
  "delete": "Hapus",
  "language": "Bahasa",
  "rate": "Kecepatan bicara",
  "repeatEvery": "Ulangi setiap (menit)",
  "maxRepeats": "Jumlah pengulangan",
  "autoListen": "Dengarkan jawaban setelah setiap pengingat",
  "family": "Pemberitahuan keluarga",
  "familyHelp": "Jika obat terlewat, pesan dikirim ke keluarga lewat ntfy (gratis, sumber terbuka). Keluarga memasang aplikasi ntfy dan berlangganan topik yang sama.",
  "familyWho": "Nama panggilan (mis. Ibu)",
  "familyTopic": "Topik (kata rahasia yang panjang)",
  "includeNames": "Sertakan nama obat dalam pesan",
  "testAlert": "Kirim pesan uji",
  "shareSummary": "Bagikan ringkasan mingguan",
  "exportData": "Cadangkan data",
  "importData": "Pulihkan data",
  "csv": "Ekspor riwayat (CSV)",
  "noVoice": "Perangkat ini tidak punya suara untuk bahasa ini. Teks tetap tampil dan bel akan berbunyi.",
  "noMic": "Input suara tidak tersedia. Silakan tekan tombol besar.",
  "disclaimer": "Aplikasi ini hanya mengingatkan dan mencatat. Tidak memberi nasihat medis. Ikuti petunjuk dokter atau apoteker.",
  "saved": "Tersimpan"
 },
 "say": {
  "remind": "{name}. Waktunya minum obat. Setelah diminum, katakan \"sudah\", atau tekan tombol hijau besar.",
  "remindAgain": "Pengingat lagi: {name}. Silakan diminum, lalu katakan \"sudah\".",
  "takenOk": "Bagus. Sudah saya catat.",
  "earlyTaken": "Sudah dicatat. Itu obat untuk jam {time}.",
  "alreadyTaken": "Anda sudah mencatat minum obat pada jam {time}. Tidak ada obat lain sekarang.",
  "nothingDue": "Tidak ada obat yang perlu diminum sekarang.",
  "todayStatus": "Hari ini sudah {taken} kali. Masih {left} kali lagi. Terlewat {missed} kali.",
  "allTaken": "Sudah. Semua obat hari ini sudah diminum.",
  "nextAt": "Berikutnya jam {time}: {name}.",
  "noNext": "Tidak ada lagi untuk hari ini.",
  "whichMeds": "Obat hari ini: {list}.",
  "didntGet": "Maaf, saya kurang jelas mendengar. Anda bisa menekan tombol besar.",
  "snoozed": "Baik. Saya ingatkan lagi dalam {min} menit.",
  "lowStock": "{name} hampir habis. Silakan beli atau minta resep lagi.",
  "familyMissed": "{who}: obat jam {time} ({name}) belum dikonfirmasi diminum.",
  "summary": "{days} hari terakhir: {taken} kali diminum, {missed} kali terlewat ({pct}%).",
  "someone": "Anggota keluarga",
  "aMed": "obat",
  "listSep": ", ",
  "helpText": "Anda bisa bilang: \"sudah\", \"apakah saya sudah minum obat\", \"obat berikutnya kapan\", atau \"nanti\"."
 },
 "intents": {
  "taken": [
   "sudah minum",
   "sudah",
   "udah",
   "selesai",
   "sudah diminum"
  ],
  "notYet": [
   "belum"
  ],
  "snooze": [
   "nanti",
   "tunggu",
   "sebentar lagi"
  ],
  "askToday": [
   "sudah minum belum",
   "apakah saya sudah",
   "udah minum belum"
  ],
  "askNext": [
   "berikutnya",
   "jam berapa",
   "kapan lagi"
  ],
  "askWhich": [
   "obat apa",
   "obat yang mana"
  ],
  "help": [
   "bantuan",
   "tolong"
  ]
 }
};

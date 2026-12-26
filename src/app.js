/*! MedVoice app — MIT License. Reminds and records only; never gives dosing or medical advice. */
(function () {
  'use strict';
  const C = window.MedCore, LANGS = window.MED_LANGS || {};
  const $ = id => document.getElementById(id);
  const KEY = 'medvoice.state.v1';
  let state = load(), pack = LANGS.en, track = {}, listening = false, editing = null, recorder = null;

  // ---------- storage ----------
  function load() {
    try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.meds) return merge(C.defaultState(), s); } catch (e) {}
    return C.defaultState();
  }
  function merge(d, s) { s.settings = Object.assign(d.settings, s.settings || {}); s.settings.family = Object.assign(C.defaultState().settings.family, s.settings.family || {}); return s; }
  function save() { localStorage.setItem(KEY, JSON.stringify(state)); }

  // voices recorded by family are kept in IndexedDB (too big for localStorage)
  const idb = () => new Promise((res, rej) => { const r = indexedDB.open('medvoice', 1); r.onupgradeneeded = () => r.result.createObjectStore('voices'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  async function voicePut(id, blob) { const db = await idb(); return new Promise(r => { const t = db.transaction('voices', 'readwrite'); t.objectStore('voices').put(blob, id); t.oncomplete = r; }); }
  async function voiceGet(id) { const db = await idb(); return new Promise(r => { const q = db.transaction('voices').objectStore('voices').get(id); q.onsuccess = () => r(q.result || null); q.onerror = () => r(null); }); }
  async function voiceDel(id) { const db = await idb(); return new Promise(r => { const t = db.transaction('voices', 'readwrite'); t.objectStore('voices').delete(id); t.oncomplete = r; }); }

  // ---------- language ----------
  function pickLang() {
    if (state.settings.lang && LANGS[state.settings.lang]) return state.settings.lang;
    const prefs = (navigator.languages || [navigator.language || 'en']).map(l => l.toLowerCase());
    for (const l of prefs) {
      if (l === 'zh-sg') return 'zh-SG';
      if (l === 'zh-hk' || l === 'zh-mo' || l.startsWith('yue')) return 'yue';
      if (l.startsWith('zh')) return 'zh-CN';
      if (l.startsWith('fil')) return 'tl';
      const exact = Object.keys(LANGS).find(k => k.toLowerCase() === l); if (exact) return exact;
      const base = l.split('-')[0]; if (LANGS[base]) return base;
    }
    return 'en';
  }
  function applyLang(code) {
    pack = LANGS[code] || LANGS.en;
    document.documentElement.lang = pack.meta.tts; document.documentElement.dir = pack.meta.dir || 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(el => { const v = pack.ui[el.dataset.i18n] || LANGS.en.ui[el.dataset.i18n]; if (v != null) el.textContent = v; });
    document.title = pack.ui.title;
    $('openSettings').title = $('openSettings').ariaLabel = pack.ui.settings;
    checkVoice(); render();
  }
  function fillLangSelect(sel) {
    sel.innerHTML = '';
    Object.keys(LANGS).sort((a, b) => LANGS[a].meta.english.localeCompare(LANGS[b].meta.english)).forEach(k => {
      const o = document.createElement('option'); o.value = k; o.textContent = LANGS[k].meta.name + ' · ' + LANGS[k].meta.english; sel.appendChild(o);
    });
    sel.value = pack.code;
  }

  // ---------- speech out ----------
  let audioCtx = null;
  function chime() {
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      [660, 880].forEach((f, i) => { const o = audioCtx.createOscillator(), g = audioCtx.createGain(); o.frequency.value = f; o.connect(g); g.connect(audioCtx.destination);
        const t = audioCtx.currentTime + i * 0.35; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.4, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); o.start(t); o.stop(t + 0.32); });
    } catch (e) {}
    return new Promise(r => setTimeout(r, 750));
  }
  function voiceFor(lang) {
    const vs = speechSynthesis.getVoices(), l = lang.toLowerCase(), base = l.split('-')[0];
    return vs.find(v => v.lang.toLowerCase().replace('_', '-') === l) || vs.find(v => v.lang.toLowerCase().startsWith(base)) || null;
  }
  function checkVoice() {
    if (!('speechSynthesis' in window)) { $('voiceWarn').classList.remove('hidden'); return; }
    const ok = !!voiceFor(pack.meta.tts); $('voiceWarn').classList.toggle('hidden', ok || speechSynthesis.getVoices().length === 0);
  }
  function say(text) {
    showHeard(text);
    return new Promise(res => {
      if (!('speechSynthesis' in window)) return res();
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text); u.lang = pack.meta.tts; u.rate = state.settings.rate; u.volume = state.settings.volume;
      const v = voiceFor(pack.meta.tts); if (v) u.voice = v;
      u.onend = u.onerror = () => res(); speechSynthesis.speak(u);
      setTimeout(res, 20000);
    });
  }
  async function playClip(medId) {
    const b = await voiceGet(medId); if (!b) return;
    await new Promise(res => { const a = new Audio(URL.createObjectURL(b)); a.onended = a.onerror = res; a.play().catch(res); });
  }

  // ---------- speech in ----------
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  function listen(ms) {
    if (!SR) { toast(pack.ui.noMic); return; }
    if (listening) return;
    const r = new SR(); r.lang = pack.meta.asr; r.interimResults = false; r.maxAlternatives = 3; listening = true;
    $('talkLabel').textContent = pack.ui.listening;
    let handled = false;
    r.onresult = e => {
      const alts = [...e.results[0]].map(a => a.transcript);
      let intent = null; for (const t of alts) { intent = C.matchIntent(t, pack); if (intent) break; }
      handled = true; $('heard').textContent = '“' + alts[0] + '”'; handleIntent(intent);
    };
    r.onerror = () => {}; r.onend = () => { listening = false; $('talkLabel').textContent = pack.ui.talkBtn; };
    try { r.start(); } catch (e) { listening = false; }
    if (ms) setTimeout(() => { try { r.stop(); } catch (e) {} }, ms);
  }

  async function handleIntent(intent) {
    const now = new Date();
    if (intent === 'taken') return taken();
    if (intent === 'askToday') return say(C.answerToday(state, now, pack));
    if (intent === 'askNext') return say(C.answerNext(state, now, pack));
    if (intent === 'askWhich') return say(C.answerWhich(state, now, pack));
    if (intent === 'snooze' || intent === 'notYet') return snooze();
    if (intent === 'help') return say(pack.say.helpText);
    return say(pack.say.didntGet);
  }

  // ---------- actions ----------
  async function taken() {
    const now = new Date(), r = C.confirmTaken(state, now); save();
    if (r.kind === 'taken') await say(pack.say.takenOk);
    else if (r.kind === 'early') await say(C.fill(pack.say.earlyTaken, { time: r.doses[0].time }));
    else if (r.kind === 'already') await say(C.fill(pack.say.alreadyTaken, { time: C.hm(new Date(r.at)) }));
    else await say(pack.say.nothingDue);
    if (r.doses) for (const m of C.lowStock(state).filter(m => r.doses.some(d => d.medId === m.id))) await say(C.fill(pack.say.lowStock, { name: m.name }));
    render();
  }
  function snooze() {
    const now = Date.now();
    for (const d of C.dueNow(state, new Date())) { const k = keyOf(d); track[k] = track[k] || { count: 1, lastAt: now }; track[k].snoozeUntil = now + 10 * 60000; }
    say(C.fill(pack.say.snoozed, { min: 10 }));
  }
  const keyOf = d => d.medId + '|' + d.date + '|' + d.time;

  async function notifyFamily(dose) {
    const f = state.settings.family; if (!f.enabled || !f.topic) return false;
    const msg = C.familyMessage('missed', dose, state, pack);
    try {
      const res = await fetch(f.server.replace(/\/$/, '') + '/' + encodeURIComponent(f.topic), { method: 'POST', body: msg, headers: { Title: 'MedVoice', Priority: 'high', Tags: 'pill' } });
      return res.ok;
    } catch (e) { return false; }
  }

  // ---------- the reminder loop ----------
  let busy = false;
  async function tick() {
    const now = new Date(); $('clock').textContent = C.hm(now);
    if (busy) return; busy = true;
    try {
      const toRemind = [];
      for (const d of C.dueNow(state, now)) {
        const k = keyOf(d), t = track[k];
        if (t && t.snoozeUntil > now.getTime()) continue;
        const act = C.reminderAction(d, t, now, state.settings);
        if (act === 'remind') { toRemind.push(d); track[k] = { count: (t ? t.count : 0) + 1, lastAt: now.getTime() }; }
        else if (act === 'missed') { C.addLog(state, d, 'missed', now); save(); delete track[k]; notifyFamily(d); }
      }
      if (toRemind.length) {
        render();
        const again = toRemind.some(d => track[keyOf(d)].count > 1);
        const names = [...new Set(toRemind.map(d => d.name))].join(pack.say.listSep);
        if (document.hidden && 'Notification' in window && Notification.permission === 'granted') new Notification(pack.ui.title, { body: names, tag: 'medvoice', requireInteraction: true });
        await chime();
        for (const d of toRemind) { const m = state.meds.find(x => x.id === d.medId); if (m && m.hasVoice) await playClip(m.id); }
        await say(C.fill(again ? pack.say.remindAgain : pack.say.remind, { name: names }));
        if (state.settings.autoListen) listen(8000);
      } else render();
    } finally { busy = false; }
  }

  // ---------- rendering ----------
  function render() {
    const now = new Date(), doses = C.dosesForDay(state, now), due = doses.filter(d => d.status === 'due');
    $('dueCard').classList.toggle('hidden', !due.length);
    if (due.length) {
      $('dueNames').textContent = [...new Set(due.map(d => d.name))].join(pack.say.listSep);
      $('dueTime').textContent = due[0].time;
      const withPhoto = due.map(d => state.meds.find(m => m.id === d.medId)).find(m => m && m.photo);
      $('duePhoto').classList.toggle('hidden', !withPhoto); if (withPhoto) $('duePhoto').src = withPhoto.photo;
    }
    const nx = C.nextDose(state, now);
    $('firstMed').classList.toggle('hidden', !!state.meds.length);
    $('nextCard').classList.toggle('hidden', !!due.length && !nx);
    $('nextText').textContent = !state.meds.length ? pack.ui.nothingScheduled
      : nx ? nx.time + ' · ' + doses.filter(d => d.status === 'later' && d.time === nx.time).map(d => d.name).join(pack.say.listSep)
      : !doses.length ? tomorrowText(now) : pack.ui.allDoneToday;
    const ul = $('todayList'); ul.innerHTML = '';
    const lab = { taken: pack.ui.statusTaken, missed: pack.ui.statusMissed, due: pack.ui.statusDue, later: pack.ui.statusLater, skipped: pack.ui.statusMissed };
    for (const d of doses) {
      const li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span');
      a.textContent = d.time + '  ' + d.name; b.className = 'st ' + d.status; b.textContent = (d.status === 'taken' ? '✓ ' : d.status === 'missed' ? '✗ ' : '') + lab[d.status];
      li.append(a, b); ul.appendChild(li);
    }
    renderMedList();
  }
  // a medicine added after today's time: show the weekday, so "nothing today" is not read as "all taken"
  function tomorrowText(now) {
    const d = new Date(now); d.setDate(d.getDate() + 1); d.setHours(0, 0, 0, 0);
    const next = C.nextDose(state, d) || C.dueNow(state, d)[0]; if (!next) return pack.ui.nothingScheduled;
    const names = C.dosesForDay(state, d).filter(x => x.time === next.time).map(x => x.name).join(pack.say.listSep);
    let day = ''; try { day = new Intl.DateTimeFormat(pack.meta.tts, { weekday: 'long' }).format(d) + ' '; } catch (e) {}
    return day + next.time + ' · ' + names;
  }
  function renderMedList() {
    const ul = $('medList'); if (!ul) return; ul.innerHTML = '';
    for (const m of state.meds) {
      const li = document.createElement('li'), t = document.createElement('span'), b = document.createElement('button');
      t.textContent = m.name + ' — ' + m.times.join(', ') + (typeof m.stock === 'number' ? ' (' + m.stock + ')' : '');
      b.className = 'small'; b.textContent = pack.ui.edit; b.onclick = () => openForm(m);
      li.append(t, b); ul.appendChild(li);
    }
    $('langCount').textContent = Object.keys(LANGS).length + ' languages';
  }
  function toast(t) { const el = $('toast'); el.textContent = t; el.classList.remove('hidden'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.add('hidden'), 3500); }
  function showHeard(t) { $('heard').textContent = t; }

  // ---------- settings ----------
  function openSettings() {
    $('home').classList.add('hidden'); $('settings').classList.remove('hidden');
    const s = state.settings; fillLangSelect($('langSel'));
    $('rate').value = s.rate; $('repeatEvery').value = s.repeatEveryMin; $('maxRepeats').value = s.maxRepeats; $('autoListen').checked = s.autoListen;
    const f = s.family; $('famOn').checked = f.enabled; $('famWho').value = f.who; $('famTopic').value = f.topic; $('famServer').value = f.server; $('famNames').checked = f.includeNames;
    $('medForm').classList.add('hidden'); renderMedList(); try { window.scrollTo(0, 0); } catch (e) {}
  }
  function closeSettings() {
    const s = state.settings;
    s.rate = +$('rate').value; s.repeatEveryMin = Math.max(1, +$('repeatEvery').value || 5); s.maxRepeats = Math.max(0, +$('maxRepeats').value || 0); s.autoListen = $('autoListen').checked;
    Object.assign(s.family, { enabled: $('famOn').checked, who: $('famWho').value.trim(), topic: $('famTopic').value.trim(), server: $('famServer').value.trim() || 'https://ntfy.sh', includeNames: $('famNames').checked });
    save(); $('settings').classList.add('hidden'); $('home').classList.remove('hidden'); render();
  }
  function timeRow(v) {
    const row = document.createElement('div'), i = document.createElement('input'), x = document.createElement('button');
    row.className = 'timeRow'; i.type = 'time'; i.value = v || '08:00'; x.className = 'small'; x.textContent = '✕'; x.onclick = () => row.remove();
    row.append(i, x); $('fTimes').appendChild(row);
  }
  async function openForm(m) {
    editing = m ? m.id : null;
    $('medForm').classList.remove('hidden'); $('fName').value = m ? m.name : ''; $('fTimes').innerHTML = '';
    (m ? m.times : ['08:00']).forEach(timeRow);
    $('fStock').value = m && typeof m.stock === 'number' ? m.stock : ''; $('fLow').value = m && typeof m.lowStockAt === 'number' ? m.lowStockAt : '';
    $('fPhotoPrev').classList.toggle('hidden', !(m && m.photo)); if (m && m.photo) $('fPhotoPrev').src = m.photo;
    $('fPhotoPrev').dataset.src = m && m.photo || ''; $('fPhoto').value = '';
    $('fDelete').classList.toggle('hidden', !m);
    const hasV = !!(m && m.hasVoice); $('fPlay').classList.toggle('hidden', !hasV); $('fDelVoice').classList.toggle('hidden', !hasV);
    const mf = $('medForm'); if (mf.scrollIntoView) mf.scrollIntoView({ behavior: 'smooth' });
  }
  function saveForm() {
    const name = $('fName').value.trim(); if (!name) { $('fName').focus(); return; }
    const times = [...new Set([...$('fTimes').querySelectorAll('input')].map(i => i.value).filter(C.validTime))].sort();
    if (!times.length) return;
    const num = v => v === '' ? undefined : Math.max(0, parseInt(v, 10));
    let m = state.meds.find(x => x.id === editing);
    if (!m) { m = { id: 'm' + Date.now().toString(36), createdAt: Date.now() }; state.meds.push(m); editing = m.id; }
    const old = m.times || [], since = {}; // a time added later starts counting from now
    for (const t of times) { if (m.times && !old.includes(t)) since[t] = Date.now(); else if (m.since && m.since[t]) since[t] = m.since[t]; }
    Object.assign(m, { name, times, since, stock: num($('fStock').value), lowStockAt: num($('fLow').value), photo: $('fPhotoPrev').dataset.src || undefined, hasVoice: m.hasVoice || !!pendingVoice });
    if (pendingVoice) { voicePut(m.id, pendingVoice); pendingVoice = null; }
    save(); $('medForm').classList.add('hidden'); renderMedList(); toast(pack.ui.saved);
  }
  function deleteMed() {
    state.meds = state.meds.filter(m => m.id !== editing); voiceDel(editing); save(); $('medForm').classList.add('hidden'); renderMedList();
  }
  function photoPicked(e) {
    const file = e.target.files[0]; if (!file) return;
    const img = new Image(); img.onload = () => {
      const s = Math.min(1, 480 / Math.max(img.width, img.height)), c = document.createElement('canvas');
      c.width = img.width * s; c.height = img.height * s; c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      const url = c.toDataURL('image/jpeg', 0.75); $('fPhotoPrev').src = url; $('fPhotoPrev').dataset.src = url; $('fPhotoPrev').classList.remove('hidden');
    }; img.src = URL.createObjectURL(file);
  }
  let pendingVoice = null;
  async function toggleRec() {
    if (recorder) { recorder.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true }), chunks = [];
      recorder = new MediaRecorder(stream); recorder.ondataavailable = e => chunks.push(e.data);
      recorder.onstop = () => { stream.getTracks().forEach(t => t.stop()); pendingVoice = new Blob(chunks, { type: recorder.mimeType }); recorder = null;
        $('fRec').textContent = pack.ui.recordVoice; $('fPlay').classList.remove('hidden'); };
      recorder.start(); $('fRec').textContent = pack.ui.stopRec; setTimeout(() => recorder && recorder.stop(), 15000);
    } catch (e) { toast(pack.ui.noMic); }
  }
  async function playForm() { if (pendingVoice) { new Audio(URL.createObjectURL(pendingVoice)).play(); } else if (editing) playClip(editing); }
  async function delVoice() { pendingVoice = null; const m = state.meds.find(x => x.id === editing); if (m) { m.hasVoice = false; await voiceDel(m.id); save(); } $('fPlay').classList.add('hidden'); $('fDelVoice').classList.add('hidden'); }

  function download(name, text, type) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); }
  async function shareSummary() {
    const text = pack.ui.title + ' — ' + C.summaryText(state, new Date(), pack, 7);
    if (navigator.share) { try { await navigator.share({ text }); return; } catch (e) {} }
    try { await navigator.clipboard.writeText(text); } catch (e) {} toast(text);
  }
  function importData(e) {
    const f = e.target.files[0]; if (!f) return; const r = new FileReader();
    r.onload = () => { try { const s = JSON.parse(r.result); if (!s.meds) throw 0; state = merge(C.defaultState(), s); save(); openSettings(); toast(pack.ui.saved); } catch (x) { toast('✗'); } };
    r.readAsText(f);
  }

  // ---------- start ----------
  async function start() {
    $('start').classList.add('hidden');
    try { if ('wakeLock' in navigator) { let wl = await navigator.wakeLock.request('screen'); document.addEventListener('visibilitychange', async () => { if (!document.hidden) wl = await navigator.wakeLock.request('screen'); }); } } catch (e) {}
    try { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {}
    chime();
    tick(); setInterval(tick, 15000);
  }

  function init() {
    applyLang(pickLang());
    fillLangSelect($('startLang'));
    $('startLang').onchange = e => { state.settings.lang = e.target.value; save(); applyLang(e.target.value); };
    $('langSel').onchange = e => { state.settings.lang = e.target.value; save(); applyLang(e.target.value); };
    if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = checkVoice;
    if (C.closeOldDays(state, new Date())) save();
    $('startBtn').onclick = start;
    $('takenBtn').onclick = taken; $('snoozeBtn').onclick = snooze; $('talkBtn').onclick = () => listen(8000);
    $('openSettings').onclick = openSettings; $('closeSettings').onclick = closeSettings;
    $('addMed').onclick = () => openForm(null); $('firstMed').onclick = () => { openSettings(); openForm(null); }; $('fAddTime').onclick = () => timeRow('12:00');
    $('fSave').onclick = saveForm; $('fDelete').onclick = deleteMed; $('fPhoto').onchange = photoPicked;
    $('fRec').onclick = toggleRec; $('fPlay').onclick = playForm; $('fDelVoice').onclick = delVoice;
    $('famTest').onclick = async () => { closeSettingsSilently(); const ok = await notifyFamily({ name: 'test', time: C.hm(new Date()) }); toast(ok ? '✓' : '✗'); };
    $('shareSum').onclick = shareSummary;
    $('exportBtn').onclick = () => download('medvoice-backup.json', JSON.stringify(state, null, 1), 'application/json');
    $('csvBtn').onclick = () => download('medvoice-history.csv', '\ufeff' + C.toCSV(state), 'text/csv');
    $('importFile').onchange = importData;
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
    render();
  }
  function closeSettingsSilently() {
    const f = state.settings.family;
    Object.assign(f, { enabled: $('famOn').checked, who: $('famWho').value.trim(), topic: $('famTopic').value.trim(), server: $('famServer').value.trim() || 'https://ntfy.sh', includeNames: $('famNames').checked });
    save();
  }
  init();
})();

/*! MedVoice core logic — MIT License. Pure functions, no DOM, so they can be tested in Node.
 * This tool only REMINDS and RECORDS. It never gives dosing or medical advice. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.MedCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const pad = n => String(n).padStart(2, '0');
  const dateKey = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const hm = d => pad(d.getHours()) + ':' + pad(d.getMinutes());
  const toMin = t => { const [h, m] = t.split(':').map(Number); return h * 60 + m; };
  const nowMin = d => d.getHours() * 60 + d.getMinutes();

  function defaultState() {
    return {
      version: 1,
      meds: [],          // {id,name,times:['08:00'],photo,hasVoice,stock,lowStockAt,active}
      log: [],           // {medId,date,time,status:'taken'|'missed'|'skipped',at}
      settings: {
        lang: '', rate: 0.85, volume: 1,
        repeatEveryMin: 5, maxRepeats: 3,       // re-remind, then mark missed
        earlyWindowMin: 60,                     // "taken" up to 60 min early logs the next dose
        doubleGuardMin: 180,                    // warn if "taken" again within 3 h with nothing due
        autoListen: true,
        family: { enabled: false, server: 'https://ntfy.sh', topic: '', who: '', includeNames: false }
      }
    };
  }

  function findLog(state, medId, date, time) {
    return state.log.find(l => l.medId === medId && l.date === date && l.time === time);
  }

  /**
   * A time that had already passed when it was typed in does not count for that day:
   * adding an 08:00 medicine at 16:00 must not remind now, or be logged as missed.
   * The 5 minutes let someone set "now" to try the reminder.
   */
  function addedTooLate(med, time, date) {
    const since = (med.since && med.since[time]) || med.createdAt;
    if (!since) return false;
    const s = new Date(since), sKey = dateKey(s);
    return date < sKey || (date === sKey && toMin(time) < nowMin(s) - 5);
  }

  /** All doses for a date with their status. */
  function dosesForDay(state, now) {
    const date = dateKey(now), m = nowMin(now), out = [];
    for (const med of state.meds) {
      if (med.active === false) continue;
      for (const time of [...med.times].sort()) {
        const l = findLog(state, med.id, date, time);
        if (!l && addedTooLate(med, time, date)) continue;
        let status = l ? l.status : (toMin(time) <= m ? 'due' : 'later');
        out.push({ medId: med.id, name: med.name, time, date, status, at: l && l.at });
      }
    }
    return out.sort((a, b) => a.time.localeCompare(b.time) || a.name.localeCompare(b.name));
  }

  const dueNow = (state, now) => dosesForDay(state, now).filter(d => d.status === 'due');

  function nextDose(state, now) {
    return dosesForDay(state, now).find(d => d.status === 'later') || null;
  }

  /**
   * Decide what to do for one due dose. `track` = {count, lastAt(ms)} of reminders already spoken.
   * Returns 'remind' | 'wait' | 'missed'.
   */
  function reminderAction(dose, track, now, settings) {
    const t = track || { count: 0, lastAt: 0 };
    if (t.count === 0) return 'remind';
    const since = (now.getTime() - t.lastAt) / 60000;
    if (since < settings.repeatEveryMin) return 'wait';
    return t.count <= settings.maxRepeats ? 'remind' : 'missed';
  }

  function addLog(state, dose, status, now) {
    if (findLog(state, dose.medId, dose.date, dose.time)) return false;
    state.log.push({ medId: dose.medId, date: dose.date, time: dose.time, status, at: now.getTime() });
    if (status === 'taken') {
      const med = state.meds.find(x => x.id === dose.medId);
      if (med && typeof med.stock === 'number' && med.stock > 0) med.stock -= 1;
    }
    return true;
  }

  /**
   * The older person says "taken" or taps the big button.
   * Result kinds: 'taken' (logged due doses), 'early' (logged a dose that was close),
   * 'already' (nothing due, a dose was logged recently — double-dose guard), 'none'.
   */
  function confirmTaken(state, now, medId) {
    const s = state.settings;
    let due = dueNow(state, now);
    if (medId) due = due.filter(d => d.medId === medId);
    if (due.length) { due.forEach(d => addLog(state, d, 'taken', now)); return { kind: 'taken', doses: due }; }
    const nx = dosesForDay(state, now).filter(d => d.status === 'later' && (!medId || d.medId === medId));
    const soon = nx.filter(d => toMin(d.time) - nowMin(now) <= s.earlyWindowMin);
    if (soon.length) {
      const t0 = soon[0].time, batch = soon.filter(d => d.time === t0);
      batch.forEach(d => addLog(state, d, 'taken', now));
      return { kind: 'early', doses: batch };
    }
    const recent = state.log.filter(l => l.status === 'taken' && now.getTime() - l.at <= s.doubleGuardMin * 60000)
      .sort((a, b) => b.at - a.at)[0];
    if (recent) return { kind: 'already', at: recent.at, medId: recent.medId };
    return { kind: 'none' };
  }

  function lowStock(state) {
    return state.meds.filter(m => m.active !== false && typeof m.stock === 'number' &&
      typeof m.lowStockAt === 'number' && m.stock <= m.lowStockAt);
  }

  /** Normalise speech text for matching: lower case, strip punctuation and spaces. */
  function norm(s) {
    return String(s || '').toLowerCase().normalize('NFKC')
      .replace(/[\s.,!?;:¿¡'"“”‘’`。，、！？；：…\-–—()（）\[\]]/g, '');
  }

  // Questions are checked first: in Chinese "吃了吗" contains "吃了".
  const INTENT_ORDER = ['askToday', 'askNext', 'askWhich', 'help', 'snooze', 'notYet', 'taken'];

  function matchIntent(text, pack) {
    const n = norm(text);
    if (!n) return null;
    const isQ = /[?？؟]/.test(text);
    for (const intent of INTENT_ORDER) {
      if (intent === 'taken' && isQ) continue;
      const words = (pack.intents && pack.intents[intent]) || [];
      for (const w of words) { const k = norm(w); if (k && n.includes(k)) return intent; }
    }
    return null;
  }

  function fill(tpl, vars) {
    return String(tpl).replace(/\{(\w+)\}/g, (_, k) => (vars && vars[k] != null ? vars[k] : ''));
  }

  function joinList(items, pack) {
    const sep = (pack.say && pack.say.listSep) || ', ';
    return items.join(sep);
  }

  /** Spoken answer for "did I take my medicine today?" */
  function answerToday(state, now, pack) {
    const doses = dosesForDay(state, now);
    const taken = doses.filter(d => d.status === 'taken').length;
    const left = doses.filter(d => d.status === 'due' || d.status === 'later').length;
    const missed = doses.filter(d => d.status === 'missed').length;
    if (!doses.length) return pack.say.noNext;
    if (left === 0 && missed === 0) return pack.say.allTaken;
    return fill(pack.say.todayStatus, { taken, left, missed });
  }

  function answerNext(state, now, pack) {
    const due = dueNow(state, now);
    if (due.length) return fill(pack.say.remind, { name: joinList([...new Set(due.map(d => d.name))], pack), time: due[0].time });
    const nx = nextDose(state, now);
    if (!nx) return pack.say.noNext;
    const names = dosesForDay(state, now).filter(d => d.status === 'later' && d.time === nx.time).map(d => d.name);
    return fill(pack.say.nextAt, { time: nx.time, name: joinList(names, pack) });
  }

  function answerWhich(state, now, pack) {
    const names = state.meds.filter(m => m.active !== false && m.times.length).map(m => m.name);
    if (!names.length) return pack.say.noNext;
    return fill(pack.say.whichMeds, { list: joinList(names, pack) });
  }

  /** Adherence over the last `days` days (including today's finished doses). */
  function adherence(state, now, days) {
    const from = new Date(now); from.setDate(from.getDate() - (days - 1));
    const fromKey = dateKey(from), toKey = dateKey(now);
    const inRange = state.log.filter(l => l.date >= fromKey && l.date <= toKey);
    const taken = inRange.filter(l => l.status === 'taken').length;
    const missed = inRange.filter(l => l.status === 'missed').length;
    const total = taken + missed;
    return { taken, missed, total, pct: total ? Math.round((taken / total) * 100) : null };
  }

  /** Family message. Medication names are left out unless the user opted in. */
  function familyMessage(kind, dose, state, pack) {
    const f = state.settings.family;
    const who = f.who || pack.say.someone || '';
    let tpl = pack.say.familyMissed;
    if (!f.includeNames) tpl = tpl.replace(/\s*[(（]\{name\}[)）]/, '');   // keep medicine names private by default
    if (kind === 'missed') return fill(tpl, { who, time: dose.time, name: dose && dose.name });
    return '';
  }

  function summaryText(state, now, pack, days) {
    const a = adherence(state, now, days || 7);
    return fill(pack.say.summary, { days: days || 7, taken: a.taken, missed: a.missed, pct: a.pct == null ? '-' : a.pct });
  }

  function toCSV(state) {
    const names = Object.fromEntries(state.meds.map(m => [m.id, m.name]));
    const esc = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const rows = [['date', 'scheduled', 'medication', 'status', 'recorded_at']];
    for (const l of [...state.log].sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)))
      rows.push([l.date, l.time, names[l.medId] || l.medId, l.status, new Date(l.at).toISOString()]);
    return rows.map(r => r.map(esc).join(',')).join('\n');
  }

  /** Mark every due dose from previous days as missed (app was closed). */
  function closeOldDays(state, now) {
    const today = dateKey(now); let n = 0;
    // only look back 2 days to avoid inventing history
    for (let back = 1; back <= 2; back++) {
      const d = new Date(now); d.setDate(d.getDate() - back); d.setHours(23, 59, 0, 0);
      const key = dateKey(d);
      if (key >= today) continue;
      for (const med of state.meds) {
        if (med.active === false || !med.createdAt || med.createdAt > d.getTime()) continue;
        for (const time of med.times) if (!findLog(state, med.id, key, time) && !addedTooLate(med, time, key)) {
          state.log.push({ medId: med.id, date: key, time, status: 'missed', at: d.getTime(), auto: true }); n++;
        }
      }
    }
    return n;
  }

  function validTime(t) { return /^([01]\d|2[0-3]):[0-5]\d$/.test(t); }

  return { defaultState, dosesForDay, dueNow, nextDose, reminderAction, addLog, confirmTaken, lowStock,
    norm, matchIntent, fill, answerToday, answerNext, answerWhich, adherence, familyMessage, summaryText,
    toCSV, closeOldDays, validTime, dateKey, hm, INTENT_ORDER };
});

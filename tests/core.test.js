const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path'), vm = require('vm');
const C = require('../src/core.js');
const sb = { self: {} }; vm.createContext(sb);
for (const f of fs.readdirSync(path.join(__dirname, '../src/langs')).filter(f => f.endsWith('.js')))
  vm.runInContext(fs.readFileSync(path.join(__dirname, '../src/langs', f), 'utf8'), sb);
const L = sb.self.MED_LANGS;
const at = (h, m, day = 22) => new Date(2026, 11, day, h, m, 0);
function st() {
  const s = C.defaultState();
  s.meds = [{ id: 'a', name: '降压药', times: ['08:00', '20:00'], stock: 3, lowStockAt: 2 },
            { id: 'b', name: '二甲双胍', times: ['08:00'] }];
  return s;
}

test('due detection and next dose', () => {
  const s = st();
  assert.equal(C.dueNow(s, at(7, 59)).length, 0);
  assert.equal(C.dueNow(s, at(8, 0)).length, 2);
  assert.equal(C.nextDose(s, at(9, 0)).time, '20:00');
});

test('reminder escalation: remind, wait, repeat, then missed', () => {
  const set = C.defaultState().settings; const d = { medId: 'a', time: '08:00' };
  assert.equal(C.reminderAction(d, null, at(8, 0), set), 'remind');
  const t = { count: 1, lastAt: at(8, 0).getTime() };
  assert.equal(C.reminderAction(d, t, at(8, 3), set), 'wait');
  assert.equal(C.reminderAction(d, t, at(8, 5), set), 'remind');
  assert.equal(C.reminderAction(d, { count: 4, lastAt: at(8, 15).getTime() }, at(8, 20), set), 'missed');
});

test('confirm taken logs all due doses and lowers stock', () => {
  const s = st(); const r = C.confirmTaken(s, at(8, 10));
  assert.equal(r.kind, 'taken'); assert.equal(r.doses.length, 2);
  assert.equal(s.meds[0].stock, 2);
  assert.deepEqual(C.lowStock(s).map(m => m.id), ['a']);
});

test('double-dose guard: saying "taken" twice does not log twice', () => {
  const s = st(); C.confirmTaken(s, at(8, 10));
  const r = C.confirmTaken(s, at(8, 40));
  assert.equal(r.kind, 'already');
  assert.equal(s.log.filter(l => l.status === 'taken').length, 2);
});

test('early confirmation within window logs the coming dose', () => {
  const s = st(); C.confirmTaken(s, at(8, 5));
  const r = C.confirmTaken(s, at(19, 30));
  assert.equal(r.kind, 'early'); assert.equal(r.doses[0].time, '20:00');
});

test('nothing due far from any dose', () => {
  const s = st(); C.confirmTaken(s, at(8, 5));
  assert.equal(C.confirmTaken(s, at(14, 0)).kind, 'none');
});

test('voice intents on real sentences', () => {
  const cases = [
    ['zh-CN', '我今天吃药了吗', 'askToday'], ['zh-CN', '吃了', 'taken'], ['zh-CN', '我已经吃了', 'taken'],
    ['zh-CN', '还没吃', 'notYet'], ['zh-CN', '下一次几点吃', 'askNext'], ['zh-CN', '等一下再说', 'snooze'],
    ['ms', 'dah makan', 'taken'], ['ms', 'saya dah makan ubat ke', 'askToday'], ['zh-SG', 'ok done liao', 'taken'],
    ['en', 'I took it', 'taken'], ['en', 'Did I take my medicine today?', 'askToday'], ['en', "what's next", 'askNext'],
    ['es', 'ya la tomé', 'taken'], ['es', '¿Me tomé la medicina hoy?', 'askToday'],
    ['fr', "c'est pris", 'taken'], ['de', 'Habe ich heute mein Medikament genommen?', 'askToday'],
    ['ja', '飲んだよ', 'taken'], ['ja', '今日薬飲んだっけ', 'askToday'], ['ko', '먹었어요', 'taken'],
    ['yue', '我食咗喇', 'taken'], ['yue', '我今日食咗藥未', 'askToday'], ['ar', 'أخذته', 'taken'], ['hi', 'मैंने दवा ले ली', 'taken'],
  ];
  for (const [lang, text, want] of cases) assert.equal(C.matchIntent(text, L[lang]), want, `${lang}: ${text}`);
});

test('spoken answers use the log', () => {
  const s = st(), p = L['zh-CN'];
  C.confirmTaken(s, at(8, 5));
  assert.match(C.answerToday(s, at(9, 0), p), /已经吃了2次，还有1次/);
  assert.match(C.answerNext(s, at(9, 0), p), /20:00/);
  assert.match(C.answerWhich(s, at(9, 0), p), /降压药、二甲双胍/);
});

test('family message hides names unless opted in', () => {
  const s = st(), p = L['zh-CN']; s.settings.family.who = '妈妈';
  const dose = { name: '降压药', time: '08:00' };
  assert.equal(C.familyMessage('missed', dose, s, p).includes('降压药'), false);
  s.settings.family.includeNames = true;
  assert.equal(C.familyMessage('missed', dose, s, p).includes('降压药'), true);
});

test('closing old days marks missed, adherence and CSV', () => {
  const s = st(); s.meds.forEach(m => (m.createdAt = at(0, 0, 20).getTime()));
  C.confirmTaken(s, at(8, 5, 21));
  const n = C.closeOldDays(s, at(7, 0, 22));
  assert.equal(n, 1 + 3);                 // 21st 20:00 missed + all 3 doses on the 20th
  const a = C.adherence(s, at(7, 0, 22), 7);
  assert.equal(a.taken, 2); assert.equal(a.missed, 4); assert.equal(a.pct, 33);
  assert.match(C.toCSV(s), /"2026-12-21","08:00","降压药","taken"/);
});

test('every pack can render every spoken line without leftover braces', () => {
  const vars = { name: 'X', time: '08:00', taken: 1, left: 1, missed: 0, list: 'X', min: 10, who: 'W', days: 7, pct: 90 };
  for (const [code, p] of Object.entries(L)) for (const [k, v] of Object.entries(p.say))
    assert.equal(/\{\w+\}/.test(C.fill(v, vars)), false, `${code}.${k}`);
});

test('a time that had passed when it was added does not count that day', () => {
  const s = C.defaultState();
  s.meds = [{ id: 'a', name: 'A', times: ['08:00', '20:00'], createdAt: at(16, 0).getTime() }];
  assert.equal(C.dueNow(s, at(16, 1)).length, 0);              // no wrong reminder at 16:01
  assert.equal(C.nextDose(s, at(16, 1)).time, '20:00');
  assert.equal(C.dueNow(s, at(8, 0, 23)).length, 1);           // counts from the next day
  const n = C.closeOldDays(s, at(7, 0, 23));
  assert.equal(n, 1); assert.equal(s.log[0].time, '20:00');    // 08:00 is not logged as missed
});

test('setting the time to about now still reminds, to try it out', () => {
  const s = C.defaultState();
  s.meds = [{ id: 'a', name: 'A', times: ['16:00'], createdAt: at(16, 2).getTime() }];
  assert.equal(C.dueNow(s, at(16, 2)).length, 1);
});

test('a time added later to an old medicine starts from then', () => {
  const s = C.defaultState();
  s.meds = [{ id: 'a', name: 'A', times: ['08:00', '20:00'], createdAt: at(9, 0, 1).getTime(), since: { '08:00': at(16, 0).getTime() } }];
  assert.equal(C.dueNow(s, at(16, 1)).length, 0);
  assert.equal(C.dueNow(s, at(8, 0, 23)).length, 1);
});

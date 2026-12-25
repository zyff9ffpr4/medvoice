// Browser smoke test with jsdom (speech APIs are mocked). Run: NODE_PATH=<dir with jsdom> node tests/smoke-dom.js
const { JSDOM } = require('jsdom'); const fs = require('fs'), path = require('path');
const html = fs.readFileSync(path.join(__dirname, '../dist/MedVoice-all-languages.html'), 'utf8');
const sleep = ms => new Promise(r => setTimeout(r, ms));
let failures = 0; const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) failures++; };

function make(state, langs = ['zh-CN']) {
  const spoken = [], rec = [];
  const dom = new JSDOM(html, { url: 'https://example.org/', runScripts: 'dangerously', pretendToBeVisual: true,
    beforeParse(w) {
      w.localStorage.setItem('medvoice.state.v1', JSON.stringify(state));
      Object.defineProperty(w.navigator, 'languages', { value: langs });
      w.SpeechSynthesisUtterance = function (t) { this.text = t; };
      w.speechSynthesis = { speak(u) { spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 0); }, cancel() {}, getVoices: () => [{ lang: 'zh-CN' }, { lang: 'en-US' }] };
      w.webkitSpeechRecognition = function () { rec.push(this); this.start = () => {}; this.stop = () => this.onend && this.onend(); };
    } });
  return { dom, w: dom.window, d: dom.window.document, spoken, rec };
}
const pad = n => String(n).padStart(2, '0');
const now = new Date(), hhmm = d => pad(d.getHours()) + ':' + pad(d.getMinutes());
const past = new Date(now.getTime() - 2 * 60000), later = new Date(now.getTime() + 3 * 3600000);

(async () => {
  // 1. Chinese: a dose is due now
  const st = { version: 1, meds: [{ id: 'a', name: '降压药', times: [hhmm(past)], stock: 2, lowStockAt: 1 }, { id: 'b', name: '维生素D', times: [hhmm(later)] }], log: [], settings: { lang: '', autoListen: true } };
  const t = make(st);
  ok(t.d.documentElement.lang === 'zh-CN', 'picks Chinese from the device language');
  ok(t.d.getElementById('startBtn').textContent === '点这里开始', 'start button is in Chinese');
  t.d.getElementById('startBtn').click(); await sleep(1200);
  ok(!t.d.getElementById('dueCard').classList.contains('hidden'), 'due card shows');
  ok(t.spoken.some(s => s.startsWith('降压药，该吃药了')), 'speaks the reminder: ' + t.spoken[0]);
  ok(t.rec.length === 1 && t.rec[0].lang === 'zh-CN', 'starts listening for an answer');
  // the older person asks a question by voice
  t.rec[0].onresult({ results: [[{ transcript: '我今天吃药了吗' }]] }); await sleep(50);
  ok(/还有/.test(t.spoken.at(-1)), 'answers "did I take it today": ' + t.spoken.at(-1));
  // then says "吃了"
  t.d.getElementById('talkBtn').click(); await sleep(10);
  t.rec.at(-1).onend && 0; t.rec.at(-1).onresult({ results: [[{ transcript: '吃了' }]] }); await sleep(100);
  const s1 = JSON.parse(t.w.localStorage.getItem('medvoice.state.v1'));
  ok(s1.log.length === 1 && s1.log[0].status === 'taken', 'voice "吃了" records the dose ' + JSON.stringify(s1.log));
  ok(t.spoken.some(s => s.includes('已经记下了')), 'confirms out loud');
  ok(t.spoken.some(s => s.includes('快吃完了')), 'warns about low stock');
  // pressing again does not log twice
  t.d.getElementById('takenBtn').click(); await sleep(100);
  const s2 = JSON.parse(t.w.localStorage.getItem('medvoice.state.v1'));
  ok(s2.log.length === 1 && /已经记过/.test(t.spoken.at(-1)), 'double-dose guard: ' + t.spoken.at(-1));
  ok(t.d.getElementById('todayList').children.length === 2, 'today list shows 2 doses');

  // 2. Every language renders its whole interface
  const codes = Object.keys(t.w.MED_LANGS);
  for (const c of codes) {
    const x = make({ version: 1, meds: [], log: [], settings: { lang: c } });
    const empty = [...x.d.querySelectorAll('[data-i18n]')].filter(e => !e.textContent.trim()).map(e => e.dataset.i18n);
    const rtlOk = ['ar', 'ur', 'fa'].includes(c) ? x.d.documentElement.dir === 'rtl' : x.d.documentElement.dir === 'ltr';
    if (empty.length || !rtlOk) ok(false, `${c}: empty=${empty.join(',')} dir=${x.d.documentElement.dir}`);
    x.w.close();
  }
  ok(true, `all ${codes.length} languages render with no empty labels and correct text direction`);

  // 3. Settings: add a medicine through the form
  const y = make({ version: 1, meds: [], log: [], settings: { lang: 'ms' } });
  y.d.getElementById('openSettings').click(); y.d.getElementById('addMed').click();
  y.d.getElementById('fName').value = 'Metformin'; y.d.querySelector('#fTimes input').value = '07:30';
  y.d.getElementById('fSave').click();
  const s3 = JSON.parse(y.w.localStorage.getItem('medvoice.state.v1'));
  ok(s3.meds.length === 1 && s3.meds[0].times[0] === '07:30', 'adds a medicine from settings (Malay UI: "' + y.d.getElementById('addMed').textContent + '")');

  // 4. Missed dose after all repeats → family alert via ntfy
  const sent = [];
  const z = make({ version: 1, meds: [{ id: 'c', name: 'Aspirin', times: [hhmm(past)] }], log: [], settings: { lang: 'en', maxRepeats: 0, repeatEveryMin: 0.0001, autoListen: false, family: { enabled: true, server: 'https://ntfy.sh', topic: 'test-topic', who: 'Mum', includeNames: false } } }, ['en-US']);
  z.w.fetch = async (u, o) => { sent.push([u, o.body]); return { ok: true }; };
  z.d.getElementById('startBtn').click(); await sleep(1200);
  await z.w.eval('null'); // let first tick finish
  await new Promise(r => z.w.setTimeout(r, 15500));
  const s4 = JSON.parse(z.w.localStorage.getItem('medvoice.state.v1'));
  ok(s4.log[0] && s4.log[0].status === 'missed', 'unanswered dose is logged as missed');
  ok(sent.length === 1 && sent[0][0] === 'https://ntfy.sh/test-topic' && !/Aspirin/.test(sent[0][1]), 'family alert sent without the medicine name: ' + (sent[0] || [])[1]);

  console.log(failures ? `\n${failures} failure(s)` : '\nAll DOM smoke tests passed');
  process.exit(failures ? 1 : 0);
})();

// Checks every language pack: same keys as English, same {placeholders}, intents present,
// and that each sample phrase is recognised as its own intent. Run: node tools/check-langs.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const Core = require('../src/core.js');
const dir = path.join(__dirname, '..', 'src', 'langs');
const sandbox = { self: {} }; vm.createContext(sandbox);
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js'))) vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), sandbox, { filename: f });
const L = sandbox.self.MED_LANGS, en = L.en; let errors = 0;
const ph = s => (String(s).match(/\{\w+\}/g) || []).sort().join(',');
const err = (c, m) => { errors++; console.log(`✗ ${c}: ${m}`); };
for (const [code, p] of Object.entries(L)) {
  for (const sec of ['ui', 'say']) for (const k of Object.keys(en[sec])) {
    if (p[sec][k] == null || p[sec][k] === '') err(code, `missing ${sec}.${k}`);
    else if (ph(p[sec][k]) !== ph(en[sec][k])) err(code, `placeholders differ in ${sec}.${k}: ${ph(p[sec][k])} vs ${ph(en[sec][k])}`);
  }
  for (const k of Object.keys(p.ui)) if (!(k in en.ui)) err(code, `extra ui.${k}`);
  for (const intent of Core.INTENT_ORDER) {
    const ws = p.intents[intent] || [];
    if (!ws.length) { err(code, `no phrases for intent ${intent}`); continue; }
    for (const w of ws) { const got = Core.matchIntent(w, p); if (got !== intent) err(code, `"${w}" → ${got}, expected ${intent}`); }
  }
  if (!p.meta.tts || !p.meta.name) err(code, 'meta incomplete');
  if (!/[(（]\{name\}[)）]/.test(p.say.familyMissed)) err(code, 'familyMissed must hold ({name}) so names can be hidden');
}
console.log(errors ? `\n${errors} problem(s) in ${Object.keys(L).length} packs` : `All ${Object.keys(L).length} language packs OK`);
process.exit(errors ? 1 : 0);

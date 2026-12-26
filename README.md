# MedVoice · 多语言老人语音吃药提醒

**到点开口叫老人吃药，老人说一句"吃了"就记好；漏吃了通知家人。27 种语言，免费，不用注册。**

**It says when it is time for a medicine, logs the dose when the older person says "taken", and alerts the family if a dose is missed. 27 languages, free, no account.**

### [▶ 打开就能用 · Try it in your browser](https://zyff9ffpr4.github.io/medvoice/app/)

![演示：到点提醒，说"吃了"，再问"今天吃药了吗" · Demo: reminder, "taken", "did I take my medicine today?"](docs/demo.gif)

**⚠️ 安全说明 / Safety:** 本软件只负责提醒和记录，不提供任何用药建议，不能代替医生或药师。用多少、什么时候吃，请遵医嘱。
This app only reminds and records. It never gives dosing or medical advice and does not replace a doctor or pharmacist.

[中文](#中文说明) · [English](#english) · [帮忙校对翻译 / Help with a language](#帮忙校对翻译--help-with-a-language)

---

## 中文说明

### 它能做什么
- **开口提醒**：到点先响提示音，再用当地语言念出药名；没人回应会隔几分钟再提醒（次数可调）。
- **语音回答**：说"吃了"就记录；也可以问"今天吃药了吗""下一次几点""要吃哪些药"，它会根据记录回答。听不懂时会请老人按大按钮。
- **防止重复吃**：刚记过又说"吃了"，会提醒"您 8:05 已经记过了"。提前一小时内说"吃了"，会记到下一顿。
- **家人的声音**：子女可以给每种药录一句话（如"妈，该吃药了"），到点先播放录音。
- **药盒照片**：到点时大图显示药盒。
- **漏吃通知家人**：多次提醒都没人确认，就记为漏吃，并通过免费开源的 [ntfy](https://ntfy.sh) 推送到家人手机。默认不写药名，保护隐私。
- **库存提醒、一周小结、CSV 导出、备份恢复**。
- **对老人友好**：大字、按钮少、屏幕常亮、自动跟随手机语言、阿拉伯语等从右到左的文字正确显示。
- **27 种语言**：English、简体中文、新加坡中英混说、粤語、Bahasa Melayu、Bahasa Indonesia、हिन्दी、বাংলা、اردو、العربية、Español、Português、Français、Deutsch、Italiano、Русский、日本語、한국어、Tiếng Việt、ไทย、Türkçe、தமிழ்、తెలుగు、मराठी、Filipino、Kiswahili、فارسی。

### 一分钟试用
1. 用手机 Chrome 打开 [在线版](https://zyff9ffpr4.github.io/medvoice/app/)，点"点这里开始"。
2. 点"添加药品"，随便写个药名，时间设成现在，保存后返回。
3. 十几秒内它会开口提醒。说"吃了"，或者按绿色大按钮。

觉得合适，就在 Chrome 菜单里选"添加到主屏幕"，以后像普通应用一样打开，断网也能用。

不想用在线版，也可以下载 [`MedVoice-all-languages.html`](dist/MedVoice-all-languages.html)（点右上角的下载按钮），所有语言都在这一个文件里。

### 给老人设置（建议由子女完成）
1. 打开后先点"点这里开始"（浏览器规定要先点一下才能出声）。
2. 右上角 ⚙ 进入设置：选语言、添加药名和时间，可拍药盒照片、录一句家人的话。
3. 想收到漏吃通知：家人在手机装 ntfy 应用，订阅一个不容易被猜到的频道名；在设置里打开"家人提醒"，填同一个频道名，点"发一条测试消息"。
4. 建议用一台旧手机或平板放在餐桌旁，插着电，音量调大，页面一直开着。

### 目前的限制（请如实告诉使用者）
- 页面要一直开着才会按时提醒；关掉或手机休眠后不能保证准时。专用旧手机最稳。
- 半夜的药要特别注意：默认设置下，晚上 23:40 以后的药如果到零点还没确认，就不会再提醒，也不会通知家人。
- 朗读用的是设备自带语音。如果设备没有某种语言的语音包，会显示文字并响提示音（设置里会提示）。
- 语音识别依赖浏览器：Android 上的 Chrome 支持最好，通常需要联网，说的话会传到浏览器厂商的服务器去识别；不想用语音，就按大按钮。
- 漏吃通知需要联网；录音保存在本机，备份文件里不包含录音。

### 加一种新语言
复制 `src/langs/en.js`，改文件名和里面的语言代码，把文字翻译好（保留 `{name}` 这类占位符），在 `intents` 里写上当地人会说的口语，然后运行：
```
node tools/check-langs.js   # 检查是否缺字段、占位符是否一致、口语关键词是否会被误判
node tools/build.js         # 重新生成 app/ 和单文件版
```

---

## English

### What it does
- **Speaks the reminder** in the chosen language after a chime, and repeats it every few minutes until someone answers (configurable).
- **Voice answers**: saying "taken" logs the dose. The older person can also ask "did I take my medicine today?", "what is next?" or "which medicines?" and hear an answer from the log.
- **Double-dose guard**: saying "taken" again soon after tells them it is already recorded. Saying it up to an hour early logs the coming dose.
- **Family voice**: record a short message per medicine ("Mum, time for your pills") that plays before the reminder.
- **Photo of the box** shown large when the dose is due.
- **Missed-dose alert to the family** through the free, open-source [ntfy](https://ntfy.sh) push service. Medicine names are left out unless you opt in.
- **Low-stock warning, weekly summary, CSV export, backup and restore.**
- **Elder-friendly**: large type, few buttons, screen kept awake, follows the device language, right-to-left scripts supported.

### Try it in one minute
1. Open the [web app](https://zyff9ffpr4.github.io/medvoice/app/) in Chrome on a phone and tap *Tap here to start*.
2. Tap *Add a medicine*, type any name, set the time to now, save and go back.
3. Within about 15 seconds it speaks. Say "taken" or press the big green button.

To keep it, choose *Add to Home screen* in the Chrome menu. It then opens like an app and works offline.

Prefer a file? Download [`MedVoice-all-languages.html`](dist/MedVoice-all-languages.html) (*Download raw file*); every language is inside. To host it yourself, put the `app/` folder on any static site.

### Limits
- The page must stay open for on-time reminders; a dedicated old phone or tablet on charge works best.
- Late-night doses: with the default settings, a dose due after about 23:40 that is still unconfirmed at midnight is no longer repeated and does not alert the family.
- Speech uses the device's own voices; if a language voice is missing, text and a chime are shown instead.
- Speech recognition depends on the browser (best on Chrome for Android). It is usually online, and the browser vendor's server processes what is said. The big button always works without it.
- Family alerts need internet. Recorded voices stay on the device and are not in the backup file.

### 帮忙校对翻译 / Help with a language
除中文、英文外，其他 25 种语言由 AI 起草，还没有母语者校对。如果其中有你的母语，打开 `src/langs/` 里对应的文件看一遍，[告诉我们哪句不自然](https://github.com/zyff9ffpr4/medvoice/issues/new)，不会写代码也可以。

All languages except Chinese and English were drafted by AI and still need a native speaker. If yours is on the list, read its file in `src/langs/` and [tell us what sounds wrong](https://github.com/zyff9ffpr4/medvoice/issues/new). No coding needed.

### Development
```
node tools/check-langs.js        # validate all language packs
node --test tests/core.test.js   # unit tests for scheduling, voice intents, double-dose guard, alerts
node tools/build.js              # build app/ and dist/
```
`tests/smoke-dom.js` runs the built single file in jsdom with mocked speech APIs.

### Project layout
```
src/core.js      scheduling, intents, answers (pure, testable)
src/app.js       interface, speech, recording, family alerts
src/langs/*.js   one file per language
app/             built installable web app
dist/            built single-file version
docs/            demo and comparison of existing projects
```

### License
MIT — see [LICENSE](LICENSE). Feature ideas were inspired by MedTimer (MIT) and other projects listed in `docs/`; no code was copied from them. See `ATTRIBUTION.md`.

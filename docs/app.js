/* Lingo Family — static interactive app for GitHub Pages (vanilla JS, offline-friendly) */
(function () {
  "use strict";
  var BOOKS = window.SEED_BOOKS || [];

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function speak(text, lang) {
    try {
      var s = window.speechSynthesis; if (!s) return;
      s.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = lang || "en-US"; u.rate = 0.9; u.pitch = 1.05;
      var vs = s.getVoices ? s.getVoices() : [];
      for (var i = 0; i < vs.length; i++) { if (vs[i].lang && vs[i].lang.indexOf("en") === 0) { u.voice = vs[i]; break; } }
      s.speak(u);
    } catch (e) {}
  }
  function getXP() { try { return parseInt(localStorage.getItem("lf_xp") || "0", 10) || 0; } catch (e) { return 0; } }
  function addXP(n) { try { localStorage.setItem("lf_xp", String(getXP() + n)); bumpDaily(n); var el = $("#xp-badge"); if (el) el.textContent = "⭐ " + (getXP()); } catch (e) {} }
  function getDone() { try { return JSON.parse(localStorage.getItem("lf_done") || "{}"); } catch (e) { return {}; } }
  function markDone(id, score, total) { try { var d = getDone(); var k = String(id); if (!d[k] || score >= d[k].score) d[k] = { score: score, total: total }; localStorage.setItem("lf_done", JSON.stringify(d)); } catch (e) {} }
  function uid(level, pos) { return level * 100 + pos; }
  function findBook(slug) { for (var i = 0; i < BOOKS.length; i++) if (BOOKS[i].slug === slug) return BOOKS[i]; return null; }
  function findUnit(level, pos) {
    for (var i = 0; i < BOOKS.length; i++) {
      if (BOOKS[i].level === level) {
        var us = BOOKS[i].units;
        for (var j = 0; j < us.length; j++) if (us[j].position === pos) return { book: BOOKS[i], unit: us[j] };
      }
    }
    return null;
  }
  function allWords(bookSlug) {
    var out = [];
    BOOKS.forEach(function (b) {
      if (bookSlug && bookSlug !== "all" && b.slug !== bookSlug) return;
      b.units.forEach(function (u) {
        u.vocab.forEach(function (v) { out.push({ en: v.en, fa: v.fa, ph: v.ph, exEn: v.exEn, exFa: v.exFa, emoji: v.emoji, pos: v.pos, book: b.titleFa, unit: u.titleFa, level: b.level, upos: u.position }); });
      });
    });
    return out;
  }

  /* ----- advanced: theme, leitner, pron score, daily, search ----- */
  var DAY = 86400000, GAPS = [0, 1, 3, 7, 14, 30];
  function getLeit() { try { return JSON.parse(localStorage.getItem("lf_leitner") || "{}"); } catch (e) { return {}; } }
  function leitReview(key, known) { try { var b = getLeit(); var cur = (b[key] && b[key].box) || 0; var nb = known ? Math.min(5, cur + 1) : 0; b[key] = { box: nb, next: Date.now() + GAPS[nb] * DAY }; localStorage.setItem("lf_leitner", JSON.stringify(b)); return nb; } catch (e) { return 0; } }
  function leitDue(key) { try { var b = getLeit(); if (!b[key]) return true; return Date.now() >= b[key].next; } catch (e) { return true; } }
  function leitBox(key) { try { return (getLeit()[key] && getLeit()[key].box) || 0; } catch (e) { return 0; } }
  function normEn(s) { return String(s || "").toLowerCase().replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim(); }
  function lev(a, b) { var m = a.length, n = b.length; if (!m) return n; if (!n) return m; var d = []; for (var i = 0; i <= m; i++) { d[i] = [i]; for (var j = 1; j <= n; j++) d[i][j] = 0; } for (var j2 = 1; j2 <= n; j2++) d[0][j2] = j2; for (var i2 = 1; i2 <= m; i2++) for (var j3 = 1; j3 <= n; j3++) d[i2][j3] = Math.min(d[i2 - 1][j3] + 1, d[i2][j3 - 1] + 1, d[i2 - 1][j3 - 1] + (a[i2 - 1] === b[j3 - 1] ? 0 : 1)); return d[m][n]; }
  function pronScore(target, heard) { var t = normEn(target), h = normEn(heard); if (!h) return { pct: 0, tip: "صدایی شنیده نشد؛ بلندتر بگو 🎤" }; var p = Math.max(0, Math.round((1 - lev(t, h) / Math.max(t.length, 1)) * 100)); return { pct: p, tip: p >= 90 ? "فوق‌العاده! 🌟" : p >= 70 ? "خیلی خوب! 💪" : "اول گوش بده بعد شمرده بگو 👂" }; }
  function bumpDaily(n) { try { var d = JSON.parse(localStorage.getItem("lf_daily") || "{}"); var k = new Date().toISOString().slice(0, 10); d[k] = (d[k] || 0) + n; localStorage.setItem("lf_daily", JSON.stringify(d)); } catch (e) {} }
  function weekSeries() { var d = {}; try { d = JSON.parse(localStorage.getItem("lf_daily") || "{}"); } catch (e) {} var out = []; for (var i = 6; i >= 0; i--) { var dt = new Date(Date.now() - i * DAY); var k = dt.toISOString().slice(0, 10); out.push({ label: dt.getDate(), xp: d[k] || 0 }); } return out; }
  function dailySeed() { return new Date().toISOString().slice(0, 10); }
  function seededPick(arr, n, seed) { var h = 2166136261; for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); } var a = arr.slice(); function rnd() { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; } for (var j = a.length - 1; j > 0; j--) { var k2 = Math.floor(rnd() * (j + 1)); var t = a[j]; a[j] = a[k2]; a[k2] = t; } return a.slice(0, n); }
  function dailyDone() { try { return localStorage.getItem("lf_daily_done") === dailySeed(); } catch (e) { return false; } }
  function isDark() { try { return localStorage.getItem("lf_theme") === "dark"; } catch (e) { return false; } }

  var app = null, landingEls = [];

  /* ---------- shell ---------- */
  function chip(t) { return '<span class="a-chip">' + t + "</span>"; }

  function booksGrid() {
    var h = '<div class="a-books">';
    BOOKS.forEach(function (b) {
      h += '<a class="a-book" href="#/book/' + b.slug + '"><div class="a-book-img"><img loading="lazy" src="' + esc(b.cover) + '" alt="' + esc(b.titleFa) + '"/><span class="a-cefr" style="background:' + esc(b.color) + '">' + esc(b.cefr) + '</span></div><div class="a-book-body"><b>' + esc(b.titleFa) + '</b><div class="a-en">' + esc(b.titleEn) + '</div><p>' + esc(b.tagline) + ' • 🎂 ' + esc(b.age) + '</p><div class="a-row">' + chip("📖 " + b.units.length + " درس") + chip("🔤 " + b.units.length * 8 + " واژه") + "</div></div></a>";
    });
    return h + "</div>";
  }

  function vBooks() {
    return '<div class="a-head"><div><h2 class="a-title">📚 کتابخانه Family and Friends</h2><p class="a-sub">۶ سطح کامل • ۹۰ درس تصویری • ۷۲۰ واژه • ۴۵۰ آزمون</p></div><button class="a-mini" onclick="LF.warm(this)">📥 دانلود تصاویر</button><a class="a-btn" href="#/placement">🎯 تعیین سطح</a></div>' + booksGrid();
  }

  /* ----- instant app home: the project itself, visible on page open ----- */
  function vHome() {
    var done = getDone();
    var doneCount = Object.keys(done).length;
    var h = '<div class="a-welcome"><div><div class="a-badge">🦊 لینگو فمیلی • نسخه وب</div><h2 class="a-title">انگلیسی را مثل <span class="a-shine">بازی و قصه</span> یاد بگیر!</h2><p class="a-sub">کتابت را انتخاب کن و وارد درس شو — واژه، داستان مصور، گرامر، آزمون و بازی، همه همین‌جا کار می‌کند. ⭐ <span dir="ltr">' + getXP() + ' XP</span> • 📖 <span dir="ltr">' + doneCount + '</span> درس تمام‌شده' + (dailyDone() ? ' • ✅ چالش امروز انجام شده' : ' • 🔥 <a href="#/daily">چالش امروز</a> منتظرته!') + '</p></div><div class="a-quick">'
      + '<a class="a-q" href="#/books"><span>📚</span>کتاب‌ها</a>'
      + '<a class="a-q" href="#/flashcards"><span>🃏</span>فلش‌کارت</a>'
      + '<a class="a-q" href="#/games"><span>🎮</span>بازی</a>'
      + '<a class="a-q" href="#/daily"><span>📅</span>چالش روزانه</a>'
      + '<a class="a-q" href="#/dictionary"><span>📖</span>دیکشنری</a>'
      + '<a class="a-q" href="#/search"><span>🔍</span>جست‌وجو</a>'
      + '<a class="a-q" href="#/placement"><span>🎯</span>تعیین سطح</a>'
      + '</div>';
    h += "<a class='a-q' href='#/tutor'><span>🦉</span>معلم هوشمند</a>";
    var wod = seededPick(allWords(), 1, dailySeed() + "-word")[0];
    h += '<a href="#/dictionary" style="display:flex;gap:12px;align-items:center;background:#fffbeb;border:2px solid #fde68a;border-radius:20px;padding:14px 18px;margin-top:14px"><span style="font-size:44px">' + wod.emoji + '</span><span><span class="a-sub2">🌟 کلمه امروز</span><br/><b class="a-en" dir="ltr" style="font-size:22px">' + esc(wod.en) + '</b> <b>' + esc(wod.fa) + '</b><br/><span class="a-sub2">' + esc(wod.book) + '</span></span><span class="a-mini" style="margin-right:auto">📖 دیکشنری</span></a>';
    var wk = weekSeries(); var mx = Math.max.apply(null, [10].concat(wk.map(function (w) { return w.xp; })));
    h += '<div class="a-week">' + wk.map(function (w) { return '<div class="a-wd"><i style="height:' + Math.max(4, (w.xp / mx) * 44) + 'px;opacity:' + (w.xp ? 1 : 0.3) + '"></i><span>' + w.label + '</span></div>'; }).join("") + '</div><div class="a-sub2">📈 فعالیت ۷ روز اخیر (XP روزانه)</div></div>';
    h += '<div class="a-head" style="margin-top:18px"><div><h3 class="a-h3">📚 کتاب‌ها — یکی را انتخاب کن</h3></div><button class="a-mini" onclick="LF.warm(this)">📥 دانلود تصاویر</button><a class="a-btn ghost" href="#/placement">نمی‌دانی از کجا؟ 🎯</a></div>' + booksGrid();
    h += '<div class="a-feats">'
      + '<div class="a-feat">🔊<b>تلفظ دو لهجه</b><span>آمریکایی و بریتانیایی هر واژه</span></div>'
      + '<div class="a-feat">📖<b>۳۶ داستان مصور</b><span>متن + ترجمه خط‌به‌خط</span></div>'
      + '<div class="a-feat">🃏<b>فلش‌کارت هوشمند</b><span>مرور با امتیاز XP</span></div>'
      + '<div class="a-feat">🎮<b>۵ بازی</b><span>حافظه، املا، سرعتی</span></div>'
      + '</div>';
    return h;
  }

  function vBookDetail(slug) {
    var b = findBook(slug);
    if (!b) return '<p class="a-sub">کتاب پیدا نشد. <a href="#/books">بازگشت</a></p>';
    var h = '<a class="a-back" href="#/books">← بازگشت به کتابخانه</a><div class="a-hero-book" style="background:linear-gradient(135deg,' + esc(b.color) + ',#0f172a)"><img src="' + esc(b.cover) + '" alt=""/><div><h2 class="a-title" style="color:#fff">' + esc(b.titleFa) + '</h2><div class="a-en" style="color:rgba(255,255,255,.7)">' + esc(b.titleEn) + " • " + esc(b.cefr) + '</div><p style="color:rgba(255,255,255,.85)">' + esc(b.descFa) + "</p></div></div><h3 class='a-h3'>🗺️ درس‌ها</h3><div class='a-units'>";
    b.units.forEach(function (u) {
      h += '<a class="a-unit" href="#/learn/' + b.level + "_" + u.position + '"><img loading="lazy" src="' + esc(u.image) + '" alt=""/><div class="a-unit-body"><b>' + u.position + ". " + esc(u.titleFa) + '</b><div class="a-en">' + esc(u.titleEn) + '</div><div class="a-sub2">📖 ' + esc(u.sFaTitle) + " • ✏️ " + esc(u.gFa) + "</div><div class='a-row'>" + u.vocab.slice(0, 3).map(function (v) { return chip(v.emoji + " " + esc(v.en)); }).join("") + "</div></div><span class='a-go'>شروع ✨</span></a>";
    });
    return h + "</div>";
  }

  /* ----- lesson ----- */
  var lessonState = { tab: "vocab", qi: 0, picked: null, score: 0, finished: false, fi: 0, flipped: false, showFa: true, miss: [] };
  function lessonKey() { return lessonState.tab + location.hash; }
  function sheetHtml(b, u) {
    var h = "<div class='a-sheet'><h3>🦊 کاربرگ " + esc(u.titleFa) + "</h3>";
    h += "<table><tr><th>English</th><th>فارسی</th><th>بنویس</th></tr>";
    h += u.vocab.map(function (v) {
      var r = "<tr><td>" + esc(v.en) + "</td>";
      r += "<td>" + esc(v.fa) + "</td><td>...</td></tr>";
      return r;
    }).join("");
    h += "</table><p>" + esc(u.storyEn) + "</p>";
    h += "<p>" + esc(u.storyFa) + "</p></div>";
    return h;
  }
  function sentPanel(u) {
    var en = (u.storyEn.match(/[^.!?]+[.!?]+/g) || [u.storyEn]);
    var fa = (u.storyFa.match(/[^.!?؟!]+[.!?؟!]+/g) || [u.storyFa]);
    var h = "<div class='a-panel'><b>🎧 جمله-به-جمله بخوان!</b><div class='a-sub2'>گوش بده و تکرار کن</div>";
    for (var i = 0; i < en.length; i++) {
      var sn = en[i].trim();
      h += "<div class='a-gex'><div><div class='a-en' dir='ltr'>" + esc(sn) + "</div>";
      if (fa[i]) h += "<div class='a-sub2'>" + esc(fa[i].trim()) + "</div>";
      h += "</div><div class='a-row'>";
      h += "<button class='a-mini' onclick='LF.speakStoryEx(\"" + esc(sn).replace(/"/g, "&quot;") + "\")'>🔊</button>";
      h += "<button class='a-mini' onclick='LF.slowEx(\"" + esc(sn).replace(/"/g, "&quot;") + "\")'>🐢 شمرده</button>";
      h += "</div></div>";
    }
    return h + "</div>";
  }
  function missHtml() {
    var ms = lessonState.miss || [];
    if (!ms.length) return "";
    var h = "<div class='a-panel' style='margin-top:10px;text-align:right'><b>🎯 جعبه (" + ms.length + ") دوباره بخوان</b>";
    h += ms.map(function (m) {
      var r = "<div class='a-word sm' style='margin-top:8px;text-align:right'><div>" + esc(m.qFa) + "</div>";
      r += "<div class='a-en' dir='ltr'>" + esc(m.qEn) + "</div>";
      r += "<div style='color:#047857;font-weight:900'>✅ جواب درست: " + esc(m.options[m.answer]) + "</div>";
      r += "<div class='a-sub2'>" + esc(m.explainFa) + "</div></div>";
      return r;
    }).join("");
    return h + "</div>";
  }
  function vLearn(level, pos) {
    var f = findUnit(level, pos);
    if (!f) return '<p class="a-sub">درس پیدا نشد.</p>';
    var b = f.book, u = f.unit;
    var id = uid(b.level, u.position);
    var tabs = [["vocab", "🔤 واژگان"], ["story", "📖 داستان"], ["grammar", "🧠 گرامر"], ["quiz", "📝 آزمون"], ["extra", "📝 تکمیلی"], ["sent", "🎧 جمله"], ["speak", "🎤 مکالمه"]];
    var prevL = u.position > 1 ? "#/learn/" + b.level + "_" + (u.position - 1) : null;
    var nextL = u.position < b.units.length ? "#/learn/" + b.level + "_" + (u.position + 1) : null;
    var h = '<a class="a-back" href="#/book/' + b.slug + '">← ' + esc(b.titleFa) + "</a>";
    h += '<div class="a-head"><div><h2 class="a-title">' + u.position + ". " + esc(u.titleFa) + ' <span class="a-en">' + esc(u.titleEn) + '</span></h2><p class="a-sub">🎯 ' + esc(u.themeFa) + " • " + u.vocab.length + " واژه • " + u.questions.length + " تست • ⭐ " + getXP() + " XP</p></div><div class='a-row'><button class='a-btn ghost' onclick='LF.toggleFa()'>" + (lessonState.showFa ? "🙈 مخفی ترجمه" : "🐵 نمایش ترجمه") + "</button><button class='a-btn ghost' onclick='LF.slowStory()'>🐢 شمرده</button><button class='a-btn' onclick='LF.speakStory()'>🔊 پخش داستان</button><button class='a-btn ghost' onclick='window.print()'>🖨️ کاربرگ</button></div></div>";
    h += '<div class="a-row">' + (prevL ? '<a class="a-mini" href="' + prevL + '">→ درس قبلی</a>' : '') + (nextL ? '<a class="a-mini" href="' + nextL + '">درس بعدی ←</a>' : '') + '<a class="a-mini" href="#/book/' + b.slug + '">🗺️ نقشه کتاب</a></div>';
    h += '<div class="a-tabs">' + tabs.map(function (t) { return "<button class='a-tab" + (lessonState.tab === t[0] ? " on" : "") + "' onclick='LF.tab(\"" + t[0] + "\")'>" + t[1] + "</button>"; }).join("") + "</div>" + sheetHtml(b, u) + "<div id='lesson-body'>";
    if (lessonState.tab === "vocab") {
      h += '<div class="a-grid4">' + u.vocab.map(function (v) {
        return "<div class='a-word'><div style='font-size:44px'>" + v.emoji + "</div><div class='a-en big'>" + esc(v.en) + "</div><div class='a-ph'>" + esc(v.ph) + " • " + esc(v.pos) + "</div><div class='a-fa'>" + (lessonState.showFa ? esc(v.fa) : "؟؟؟") + "</div><div class='a-ex'><span class='a-en'>“" + esc(v.exEn) + "”</span>" + (lessonState.showFa ? "<br/>" + esc(v.exFa) : "") + "</div><div class='a-row center'><button class='a-mini' onclick='LF.speak(\"" + esc(v.en).replace(/"/g, "&quot;") + "\",\"en-US\")'>🇺🇸</button><button class='a-mini' onclick='LF.speak(\"" + esc(v.en).replace(/"/g, "&quot;") + "\",\"en-GB\")'>🇬🇧</button><button class='a-mini' onclick='LF.speakStoryEx(\"" + esc(v.exEn).replace(/"/g, "&quot;") + "\")'>🔊</button></div></div>";
      }).join("") + "</div>";
    } else if (lessonState.tab === "story") {
      h += "<div class='a-story2'><img src='" + esc(u.image) + "' alt=''/><div class='a-paper'><h3>" + esc(u.sFaTitle) + " <span class='a-en'>• " + esc(u.sEnTitle) + "</span></h3><p class='a-en story' dir='ltr'>" + esc(u.storyEn) + "</p>" + (lessonState.showFa ? "<p class='a-fabody'>" + esc(u.storyFa) + "</p>" : "") + "<button class='a-btn' onclick='LF.speakStory()'>🔊 گوش بده و تکرار کن</button><h4>💬 عبارت‌های کلیدی</h4>" + u.phrases.map(function (p) { return "<div class='a-phrase'><div><div class='a-en' dir='ltr'>" + esc(p.en) + "</div>" + (lessonState.showFa ? "<div class='a-sub2'>" + esc(p.fa) + "</div>" : "") + "</div><button class='a-mini' onclick='LF.speakStoryEx(\"" + esc(p.en).replace(/"/g, "&quot;") + "\")'>🔊</button></div>"; }).join("") + "</div></div>";
    } else if (lessonState.tab === "sent") { h += sentPanel(u); } else if (lessonState.tab === "grammar") {
      h += "<div class='a-gram'><div class='a-tag'>✏️ گرامر این درس</div><h3>" + esc(u.gFa) + " <span class='a-en'>" + esc(u.gEn) + "</span></h3><p>" + esc(u.gExplain) + "</p>" + u.gEx.map(function (g) { return "<div class='a-gex'><div><div class='a-en' dir='ltr'>" + esc(g.en) + "</div><div class='a-sub2'>" + esc(g.fa) + "</div></div><button class='a-mini' onclick='LF.speakStoryEx(\"" + esc(g.en).replace(/"/g, "&quot;") + "\")'>🔊</button></div>"; }).join("") + "</div>";
    } else if (lessonState.tab === "quiz") {
      if (!lessonState.finished) {
        var q = u.questions[lessonState.qi];
        h += "<div class='a-quiz'><div class='a-row between'><span>سوال " + (lessonState.qi + 1) + " از " + u.questions.length + "</span><span>⭐ " + lessonState.score + " درست</span></div><div class='a-bar'><i style='width:" + Math.round(((lessonState.qi + 1) / u.questions.length) * 100) + "%'></i></div><div class='a-qfa'>" + esc(q.qFa) + " • " + esc(q.kind) + "</div><div class='a-en big' dir='ltr'>" + esc(q.qEn) + "</div><div class='a-opts'>" + q.options.map(function (op, idx) {
          var cls = "";
          if (lessonState.picked !== null) { if (idx === q.answer) cls = " ok"; else if (idx === lessonState.picked) cls = " bad"; }
          return "<button class='a-opt" + cls + "' onclick='LF.answer(" + idx + ")'>" + ["الف", "ب", "ج", "د"][idx] + ". " + esc(op) + "</button>";
        }).join("") + "</div>" + (lessonState.picked !== null ? "<div class='a-tip'>💡 " + esc(q.explainFa) + "</div><button class='a-btn wide' onclick='LF.nextQ()'>" + (lessonState.qi + 1 >= u.questions.length ? "دیدن نتیجه 🏁" : "سوال بعد ←") + "</button>" : "") + "</div>";
      } else {
        var pct = lessonState.score / u.questions.length;
        h += "<div class='a-quiz center'><div style='font-size:60px'>" + (pct >= 0.8 ? "🏆" : pct >= 0.5 ? "🎉" : "💪") + "</div><h3>نمره‌ات: " + lessonState.score + " از " + u.questions.length + "</h3><p class='a-sub'>" + (pct >= 0.8 ? "فوق‌العاده! درس بعد را باز کن 🚀" : pct >= 0.5 ? "خوب پیش می‌روی! داستان را یک بار دیگر بخوان 📖" : "اشکالی ندارد! فلش‌کارت‌ها را مرور کن 🃏") + "</p><div class='a-row center'><button class='a-btn ghost' onclick='LF.retryQ()'>🔁 تلاش دوباره</button>" + missHtml() + "<a class='a-btn' href='#/book/" + b.slug + "'>درس بعد ←</a><button class='a-btn' style='background:#0ea5e9' onclick='LF.shareQuiz()'>📤 اشتراک</button></div><div class='a-sub2'>کلیدهای ۱ تا ۴ هم جواب می‌دهند ⌨️</div></div>";
      }
    } else if (lessonState.tab === "extra") {
      h += vExtra(b, u);
    } else {
      var v = u.vocab[lessonState.fi % u.vocab.length];
      h += "<div class='a-speak2'><div class='a-flip" + (lessonState.flipped ? " on" : "") + "' onclick='LF.flip()'><div class='a-flip-in'><div class='a-face front'><div style='font-size:56px'>" + v.emoji + "</div><div class='a-en big'>" + esc(v.en) + "</div><div class='a-sub2'>بزن تا برگردد 👆</div></div><div class='a-face back'><div class='a-fa big'>" + esc(v.fa) + "</div><div class='a-en' dir='ltr'>“" + esc(v.exEn) + "”</div></div></div></div><div class='a-row'><button class='a-btn ok' onclick='LF.know(1)'>بلدم ✅</button><button class='a-btn ghost' onclick='LF.know(0)'>هنوز نه 🔁</button></div><div class='a-say'><b>🎤 جمله اول داستان را بلند بخوان و نمره بگیر:</b><div class='a-en' dir='ltr'>“" + esc(u.storyEn.split(".")[0]) + ".”</div><div class='a-row'><button class='a-btn ghost' onclick='LF.speakStory()'>🔊 گوش بده</button><button class='a-btn bad' onclick='LF.record()'>🎙️ ضبط و نمره</button></div>" + (lessonState.heard ? "<div class='a-tip'>شنیدم: <b class='a-en' dir='ltr'>" + esc(lessonState.heard) + "</b><br/>🎯 نمره تلفظ: <b>" + pronScore(u.storyEn.split(".")[0] + ".", lessonState.heard).pct + "٪</b> " + esc(pronScore(u.storyEn.split(".")[0] + ".", lessonState.heard).tip) + "</div>" : "") + "</div></div>";
    }
    return h + "</div>";
  }

  /* ----- auto workbook quiz ----- */
  function buildAutoQ(vocab) {
    var out = [];
    vocab.forEach(function (v, i) {
      var idx = [], k, j;
      for (k = 0; k < vocab.length; k++) if (k !== i) idx.push(k);
      idx = shuffle(idx);
      var of = [], oe = [];
      for (j = 0; j < Math.min(3, idx.length); j++) {
        of.push(vocab[idx[j]].fa);
        oe.push(vocab[idx[j]].en);
      }
      var o1 = shuffle([v.fa].concat(of));
      out.push({ qEn: 'Say "' + v.en + '"?', qFa: "معنی؟",
        options: o1, answer: o1.indexOf(v.fa),
        explainFa: v.en + " = " + v.fa });
      var o2 = shuffle([v.en].concat(oe));
      out.push({ qEn: 'Say "' + v.fa + '"?', qFa: "انگلیسی؟",
        options: o2, answer: o2.indexOf(v.en),
        explainFa: v.fa + " = " + v.en });
    });
    return shuffle(out).slice(0, 10);
  }
  var ex2 = { i: 0, picked: null, score: 0, fin: false, list: [], key: "" };
  function vExtra(b, u) {
    var k = b.level + "_" + u.position;
    if (ex2.key !== k) {
      ex2 = { i: 0, picked: null, score: 0, fin: false,
        list: buildAutoQ(u.vocab), key: k };
    }
    if (ex2.fin) {
      var t = "<div class='a-quiz center'>";
      t += "<div style='font-size:56px'>📝</div>";
      t += "<h3>تکمیلی: " + ex2.score + " از " + ex2.list.length + "</h3>";
      t += "<div class='a-row center'>";
      t += "<button class='a-btn ghost' onclick='LF.exR()'>🔁</button>";
      t += "<button class='a-btn' style='background:#0ea5e9'";
      t += " onclick='LF.shareQuiz()'>📤 اشتراک</button></div></div>";
      return t;
    }
    var q = ex2.list[ex2.i];
    if (!q) return "";
    var h = "<div class='a-quiz'><div class='a-row between'>";
    h += "<span>تکمیلی " + (ex2.i + 1) + " از " + ex2.list.length + "</span>";
    h += "<span>⭐ " + ex2.score + "</span></div>";
    h += "<div class='a-en big' dir='ltr'>" + esc(q.qEn) + "</div>";
    h += "<div class='a-opts'>" + q.options.map(function (op, idx) {
      var cls = "";
      if (ex2.picked !== null) {
        if (idx === q.answer) cls = " ok";
        else if (idx === ex2.picked) cls = " bad";
      }
      var b1 = "<button class='a-opt" + cls + "' onclick='LF.exA(";
      return b1 + idx + ")'>" + esc(op) + "</button>";
    }).join("") + "</div>";
    if (ex2.picked !== null) {
      h += "<div class='a-tip'>💡 " + esc(q.explainFa) + "</div>";
      var last = ex2.i + 1 >= ex2.list.length;
      h += "<button class='a-btn wide' onclick='LF.exN()'>";
      h += (last ? "🏁 پایان" : "بعدی ←") + "</button>";
    }
    return h + "</div>";
  }

  /* ----- flashcards: real 5-box Leitner ----- */
  var fc = { list: [], i: 0, flipped: false, filter: "all", mode: "due", streak: 0, dir: "en2fa" };
  var BOXN = ["🆕 جدید", "📦 ۱", "📦 ۲", "📦 ۳", "📦 ۴", "🏆 حفظ"];
  function fcBuild(filter, mode) {
    fc.filter = filter; fc.mode = mode || fc.mode || "due";
    var all = allWords(filter === "all" ? null : filter).map(function (w) { return { w: w, key: (w.book + ":" + w.en), box: leitBox(w.book + ":" + w.en), due: leitDue(w.book + ":" + w.en) }; });
    var f = fc.mode === "due" ? all.filter(function (x) { return x.due; }) : all;
    f.sort(function (a, b) { return a.box - b.box; });
    fc.list = shuffle(f.map(function (x) { return x.w; })); fc.i = 0; fc.flipped = false;
  }
  function fcDueCount() { var n = 0; allWords().forEach(function (w) { if (leitDue(w.book + ":" + w.en)) n++; }); return n; }
  function vFlash() {
    if (!fc.list.length && fc.mode !== "due") fcBuild(fc.filter, fc.mode);
    if (!fc.list.length) fcBuild(fc.filter, "due");
    var c = fc.list[fc.i % (fc.list.length || 1)];
    var h = '<h2 class="a-title center">🃏 فلش‌کارت لایتنر</h2><p class="a-sub center">⏳ ' + fcDueCount() + ' کارت سررسیده امروز • بلدی → جعبه بعد • سخته → جعبه صفر</p><div class="a-row center wrap"><button class="a-mini' + (fc.mode === "due" ? " on" : "") + '" onclick=\'LF.fcMode("due")\'>⏳ سررسیده‌ها</button><button class="a-mini' + (fc.mode === "all" ? " on" : "") + '" onclick=\'LF.fcMode("all")\'>🌍 همه</button></div><div class="a-row center wrap">' + "<button class='a-mini" + (fc.filter === "all" ? " on" : "") + "' onclick='LF.fcFilter(\"all\")'>🌍 همه کتاب‌ها</button>" + BOOKS.map(function (b) { return "<button class='a-mini" + (fc.filter === b.slug ? " on" : "") + "' onclick='LF.fcFilter(\"" + b.slug + "\")'>" + esc(b.titleFa) + "</button>"; }).join("") + "</div>";
    if (!fc.list.length) return h + "<div class='a-win'>🎉 هیچ کارت سررسیده‌ای نیست! فردا برگرد 🧠</div>";
    h += "<div class='a-row center wrap'><button class='a-mini" + (fc.dir === "en2fa" ? " on" : "") + "' onclick='LF.fcDir(0)'>A ان→فا</button><button class='a-mini" + (fc.dir === "fa2en" ? " on" : "") + "' onclick='LF.fcDir(1)'>B فا→ان</button></div>";
    h += "<div class='a-fc-top'><span>کارت " + (fc.i + 1) + " از " + fc.list.length + " • " + BOXN[leitBox(c.book + ":" + c.en)] + "</span><span>🔥 " + fc.streak + "</span><span>⭐ " + getXP() + "</span></div>";
    var FQ = fc.dir === "en2fa" ? "<div class='a-en xl'>" + esc(c.en) + "</div><div class='a-sub2'>" + esc(c.ph || "") + "</div>" : "<div class='a-fa xl'>" + esc(c.fa) + "</div><div class='a-sub2'>Say it! 🗣️</div>";
    var BA = fc.dir === "en2fa" ? "<div class='a-fa xl'>" + esc(c.fa) + "</div>" : "<div class='a-en xl'>" + esc(c.en) + "</div>";
    h += "<div class='a-flip big" + (fc.flipped ? " on" : "") + "' onclick='LF.fcFlip()'><div class='a-flip-in'><div class='a-face front'><div style='font-size:64px'>" + c.emoji + "</div>" + FQ + "<div class='a-sub2'>" + esc(c.book) + "</div><button class='a-mini light' onclick='event.stopPropagation();LF.speak(\"" + esc(c.en).replace(/"/g, "&quot;") + "\",\"en-US\")'>🇺🇸 پخش</button></div><div class='a-face back'>" + BA + "</div><div class='a-en' dir='ltr'>“" + esc(c.exEn) + "”</div></div></div></div>";
    h += "<div class='a-row'><button class='a-btn bad' onclick='LF.fcMark(0)'>😅 سخته → جعبه ۰</button><button class='a-btn ok' onclick='LF.fcMark(1)'>😎 بلدم! → بعد (+۵)</button></div>";
    var counts = [0, 0, 0, 0, 0, 0];
    allWords(fc.filter === "all" ? null : fc.filter).forEach(function (w) { counts[leitBox(w.book + ":" + w.en)]++; });
    var mxb = Math.max.apply(null, [1].concat(counts));
    h += "<div class='a-panel' style='margin-top:12px'><div class='a-sub2'>📊 توزیع حافظه‌ات</div><div style='display:flex;gap:6px;align-items:flex-end;height:70px;margin-top:8px'>" + counts.map(function (n, bi) { return "<div style='flex:1;text-align:center'><div style='font-size:10px;font-weight:900'>" + n + "</div><div style='height:" + Math.max(5, (n / mxb) * 40) + "px;border-radius:8px 8px 4px 4px;background:" + (bi === 5 ? "linear-gradient(180deg,#fbbf24,#f59e0b)" : bi === 0 ? "linear-gradient(180deg,#fda4af,#f43f5e)" : "linear-gradient(180deg,#a5b4fc,#6366f1)") + "'></div><div style='font-size:9px;color:#94a3b8'>جعبه " + bi + "</div></div>"; }).join("") + "</div></div>";
    var counts = [0, 0, 0, 0, 0, 0];
    var _all = allWords(fc.filter === "all" ? null : fc.filter);
    _all.forEach(function (w) { counts[leitBox(w.book + ":" + w.en)]++; });
    var mxb = Math.max.apply(null, [1].concat(counts));
    h += "<div class='a-panel' style='margin-top:10px'>";
    h += "<div class='a-sub2'>📊 توزیع جعبه‌ها</div>";
    h += "<div style='display:flex;gap:6px;align-items:flex-end;height:64px'>";
    h += counts.map(function (n, bi) {
      var hh = Math.max(5, (n / mxb) * 40);
      var cell = "<div style='font-size:10px'>" + n + "</div>";
      cell += "<div style='height:" + hh + "px;background:#818cf8'></div>";
      cell += "<div style='font-size:9px'>B" + bi + "</div>";
      return "<div style='flex:1;text-align:center'>" + cell + "</div>";
    }).join("");
    h += "</div></div>";
    return h;
  }

  /* ----- daily challenge ----- */
  var dl = { i: 0, picked: null, score: 0, qs: [] };
  function dlQs() {
    if (!dl.qs.length || dl._seed !== dailySeed()) {
      var pool = [];
      BOOKS.forEach(function (b) { b.units.forEach(function (u) { u.questions.forEach(function (q) { pool.push({ q: q, bookFa: b.titleFa }); }); }); });
      dl.qs = seededPick(pool, 5, dailySeed()); dl._seed = dailySeed(); dl.i = 0; dl.picked = null; dl.score = 0;
    }
    return dl.qs;
  }
  function vDaily() {
    if (dailyDone()) { var s = 0; try { s = parseInt(localStorage.getItem("lf_daily_score") || "0", 10) || 0; } catch (e) {} return "<div class='a-panel center'><div style='font-size:56px'>🏅</div><h3>چالش امروز تمام شد!</h3><p class='a-sub'>نمره: " + s + " از ۵ • فردا چالش جدید 🔥</p><div class='a-row center'><a class='a-btn' href='#/games'>بازی بیشتر 🎮</a><button class='a-btn' style='background:#0ea5e9' onclick='LF.share(\"📅 چالش روزانه: " + s + " از ۵ 🏅\")'>📤 اشتراک</button></div></div>"; }
    var qs = dlQs(); var cur = qs[dl.i];
    var h = "<div class='a-panel'><h3>📅 چالش روزانه " + dailySeed() + " (" + (dl.i + 1) + " از ۵)</h3><div class='a-bar'><i style='width:" + Math.round(((dl.i + 1) / 5) * 100) + "%'></i></div><div class='a-sub2'>" + esc(cur.bookFa) + "</div><b>" + esc(cur.q.qFa) + "</b><div class='a-en' dir='ltr'>" + esc(cur.q.qEn) + "</div><div class='a-opts'>" + cur.q.options.map(function (op, idx) { var cls = ""; if (dl.picked !== null) { if (idx === cur.q.answer) cls = " ok"; else if (idx === dl.picked) cls = " bad"; } return "<button class='a-opt" + cls + "' onclick='LF.dlPick(" + idx + ")'>" + esc(op) + "</button>"; }).join("") + "</div>";
    if (dl.picked !== null) h += "<div class='a-tip'>💡 " + esc(cur.q.explainFa) + "</div><button class='a-btn wide' onclick='LF.dlNext()'>" + (dl.i + 1 >= 5 ? "🏁 پایان + ۵۰ XP" : "بعدی ←") + "</button>";
    return h + "</div>";
  }

  /* ----- phonics + songs ----- */
  var ALPHA = [["A", "apple", "🍎"], ["B", "ball", "⚽"], ["C", "cat", "🐱"]];
  ALPHA = ALPHA.concat([["D", "dog", "🐶"], ["E", "egg", "🥚"], ["F", "fish", "🐟"]]);
  ALPHA = ALPHA.concat([["G", "grapes", "🍇"], ["H", "hat", "👒"], ["I", "ice cream", "🍦"]]);
  ALPHA = ALPHA.concat([["J", "juice", "🧃"], ["K", "kite", "🪁"], ["L", "lion", "🦁"]]);
  ALPHA = ALPHA.concat([["M", "moon", "🌙"], ["N", "nose", "👃"], ["O", "orange", "🍊"]]);
  ALPHA = ALPHA.concat([["P", "pizza", "🍕"], ["Q", "queen", "👸"], ["R", "rainbow", "🌈"]]);
  ALPHA = ALPHA.concat([["S", "sun", "☀️"], ["T", "tiger", "🐯"], ["U", "umbrella", "☔"]]);
  ALPHA = ALPHA.concat([["V", "vegetable", "🥦"], ["W", "whale", "🐳"], ["X", "box", "📦"]]);
  ALPHA = ALPHA.concat([["Y", "yellow", "💛"], ["Z", "zebra", "🦓"]]);
  var DIGR = [["sh", "fish,🐟", "ship,🚢"], ["ch", "cheese,🧀", "chair,💺"]];
  DIGR = DIGR.concat([["th", "this,👉", "mouth,👄"], ["ph", "phone,☎️", "photo,📷"]]);
  DIGR = DIGR.concat([["wh", "whale,🐳", "white,⚪"], ["ck", "duck,🦆", "black,⬛"]]);
  DIGR = DIGR.concat([["ee", "bee,🐝", "tree,🌳"], ["oo", "book,📖", "moon,🌙"]]);
  DIGR = DIGR.concat([["ai", "rain,🌧️", "train,🚂"], ["oa", "boat,⛵", "coat,🧥"]]);
  DIGR = DIGR.concat([["ar", "star,⭐", "car,🚗"], ["or", "horse,🐴", "short,📐"]]);
  var CHANTS = [];
  CHANTS.push(["استارتر", "Hello, hello, clap your hands! Red and yellow!"]);
  CHANTS.push(["سطح ۱", "Pen and pencil! School is fun, hooray!"]);
  CHANTS.push(["سطح ۲", "Monday, Tuesday, ride my bike! Feeling fine!"]);
  CHANTS.push(["سطح ۳", "Trains and planes! Pack your bags!"]);
  CHANTS.push(["سطح ۴", "Rockets to the moon! Dream and do!"]);
  CHANTS.push(["سطح ۵", "Biggest, smallest! You will succeed!"]);
  function vPhonics() {
    var h = '<h2 class="a-title center">🔤 فونیکس + آهنگ‌ها</h2>';
    h += '<p class="a-sub center">روی هر کارت بزن 🔊</p>';
    h += '<h3 class="a-h3">🔠 الفبا</h3><div class="a-grid4">';
    h += ALPHA.map(function (a, i) {
      return "<button class='a-word sm' onclick='LF.phSay(" + i + ")'>"
        + "<div class='a-en big'>" + a[0] + a[0].toLowerCase() + "</div>"
        + "<div style='font-size:32px'>" + a[2] + "</div>"
        + "<div class='a-en' dir='ltr'>" + a[1] + "</div></button>";
    }).join("");
    h += "</div><h3 class='a-h3'>🧩 ترکیب‌ها</h3><div class='a-grid3'>";
    h += DIGR.map(function (d) {
      var btns = d.slice(1).map(function (x) {
        var p = x.split(",");
        var b1 = "<button class='a-mini' onclick='LF.speak(";
        return b1 + '"' + p[0] + '","en-US")">' + p[1] + " " + p[0] + "</button>";
      }).join("");
      return "<div class='a-word sm'><div class='a-en big' dir='ltr'>"
        + d[0] + "</div><div class='a-row center'>" + btns + "</div></div>";
    }).join("");
    h += "</div><h3 class='a-h3'>🎵 آهنگ‌ها</h3>";
    h += CHANTS.map(function (c, i) {
      return "<div class='a-panel' style='margin-top:10px'><b>🎵 آهنگ "
        + c[0] + "</b><div class='a-en' dir='ltr'>" + c[1] + "</div>"
        + "<button class='a-btn' onclick='LF.chant(" + i + ")'>🔊 پخش</button></div>";
    }).join("");
    return h;
  }

  /* ----- global search ----- */
  var gQ = "";
  function vSearch() {
    var needle = gQ.trim().toLowerCase();
    var h = '<h2 class="a-title center">🔍 جست‌وجوی سراسری</h2><p class="a-sub center">واژه، درس و گرامر (حداقل ۲ حرف)</p><input class="a-in wide" placeholder="مثل apple، سیب، سفر..." value="' + esc(gQ) + '" oninput=\'LF.gsearch(this.value)\'/>';
    if (needle.length < 2) return h + "<p class='a-sub center'>👆 بنویس تا جست‌وجو شود</p>";
    var words = [], units = [], grams = [];
    BOOKS.forEach(function (b) { b.units.forEach(function (u) {
      if (u.titleFa.indexOf(gQ.trim()) > -1 || u.titleEn.toLowerCase().indexOf(needle) > -1 || u.themeFa.indexOf(gQ.trim()) > -1) units.push({ b: b, u: u });
      if (u.gFa.indexOf(gQ.trim()) > -1 || u.gEn.toLowerCase().indexOf(needle) > -1) grams.push({ b: b, u: u });
      u.vocab.forEach(function (v) { if (v.en.toLowerCase().indexOf(needle) > -1 || v.fa.indexOf(gQ.trim()) > -1) words.push({ b: b, u: u, v: v }); });
    }); });
    h += "<h3 class='a-h3'>📖 درس‌ها (" + units.length + ")</h3><div class='a-units'>" + units.slice(0, 6).map(function (x) { return '<a class="a-unit" href="#/learn/' + x.b.level + "_" + x.u.position + '"><div class="a-unit-body"><b>' + esc(x.u.titleFa) + '</b><div class="a-sub2">' + esc(x.b.titleFa) + '</div></div></a>'; }).join("") + "</div>";
    h += "<h3 class='a-h3'>🧠 گرامرها (" + grams.length + ")</h3>" + grams.slice(0, 6).map(function (x) { return '<a href="#/learn/' + x.b.level + "_" + x.u.position + '" style="display:block;background:#f5f3ff;border-radius:12px;padding:10px 14px;margin-top:6px">✏️ <b>' + esc(x.u.gFa) + '</b> <span class="a-sub2">' + esc(x.u.titleFa) + '</span></a>'; }).join("");
    h += "<h3 class='a-h3'>🔤 واژه‌ها (" + words.length + ")</h3><div class='a-grid3'>" + words.slice(0, 18).map(function (x) { return "<div class='a-word sm'><div style='font-size:32px'>" + x.v.emoji + "</div><div class='a-en big' dir='ltr'>" + esc(x.v.en) + "</div><div class='a-fa'>" + esc(x.v.fa) + "</div><button class='a-mini' onclick='LF.speak(\"" + esc(x.v.en).replace(/"/g, "&quot;") + "\",\"en-US\")'>🔊</button></div>"; }).join("") + "</div>";
    return h;
  }

  /* ----- games ----- */
  var gm = { game: "scramble", i: 0, guess: "", msg: "", words: [], memOpen: [], memDone: [], moves: 0, score: 0, time: 30, timer: null, opts: [], sIdx: 0, sGuess: "", sMsg: "" };
  function gmWords() { if (!gm.words.length) gm.words = shuffle(allWords()).slice(0, 12); return gm.words; }
  var sentPool = [];
  function sentList() {
    if (!sentPool.length) {
      BOOKS.forEach(function (b) {
        b.units.forEach(function (u) {
          u.storyEn.split(". ").forEach(function (s) {
            s = s.replace(/[.?!]+$/, "").trim();
            var n = s.split(/\s+/).length;
            if (n >= 3 && n <= 14) {
              sentPool.push({ s: s, b: b.titleFa, u: u.titleFa });
            }
          });
        });
      });
      sentPool = shuffle(sentPool).slice(0, 20);
    }
    return sentPool;
  }
  function normS(s) {
    var t = String(s || "").toLowerCase();
    t = t.replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim();
    return t;
  }
  function vGames() {
    gmWords();
    var tabs = [["scramble", "🧩 به‌هم‌ریخته"], ["memory", "🧠 حافظه"], ["spelling", "✍️ املا"], ["speed", "⚡ سرعتی"], ["sentence", "🧩 جمله‌سازی"]];
    var h = '<h2 class="a-title center">🎮 پارک بازی واژگان</h2><p class="a-sub center">بازی کن، XP جمع کن! ⭐ ' + getXP() + (dailyDone() ? ' • ✅ چالش امروز انجام شده' : ' • 🔥 <a href="#/daily">چالش روزانه امروز</a> +۵۰ XP!') + '</p><div class="a-tabs">' + tabs.map(function (t) { return "<button class='a-tab" + (gm.game === t[0] ? " on" : "") + "' onclick='LF.game(\"" + t[0] + "\")'>" + t[1] + "</button>"; }).join("") + '<a class="a-tab" href="#/daily">📅 چالش روزانه</a></div>';
    if (gm.game === "scramble") {
      var w = gm.words[gm.i % gm.words.length];
      var sc = shuffle(w.en.replace(/ /g, "").split("")).join(" • ");
      h += "<div class='a-panel center'><div style='font-size:56px'>" + w.emoji + "</div><b>" + esc(w.fa) + " به انگلیسی؟</b><div class='a-en xl'>" + esc(sc) + "</div><input id='gm-in' class='a-in' dir='ltr' placeholder='type...' value='" + esc(gm.guess) + "' oninput='LF.gmType(this.value)' onkeydown='if(event.key===\"Enter\")LF.gmCheck()'/><button class='a-btn wide' onclick='LF.gmCheck()'>بررسی ✅</button>" + (gm.msg ? "<div class='a-msg'>" + esc(gm.msg) + "</div>" : "") + "</div>";
    } else if (gm.game === "memory") {
      var deck = gm.deck;
      if (!deck) { var ws = gm.words.slice(0, 8); deck = gm.deck = shuffle(ws.map(function (x) { return { k: x.en, t: x.en }; }).concat(ws.map(function (x) { return { k: x.en, t: x.fa, e: x.emoji }; }))); }
      h += "<div class='a-panel'><div class='a-row between'><span>حرکت: " + gm.moves + "</span><span>جفت: " + gm.memDone.length / 2 + " از ۸</span></div>" + (gm.memDone.length >= deck.length ? "<div class='a-win'>🏆 بردی! +۵۰ XP</div>" : "") + "<div class='a-mem'>" + deck.map(function (c, idx) {
        var vis = gm.memOpen.indexOf(idx) > -1 || gm.memDone.indexOf(idx) > -1;
        return "<button class='a-memc" + (vis ? " open" : "") + "' onclick='LF.mem(" + idx + ")'>" + (vis ? esc(c.t) : "❓") + "</button>";
      }).join("") + "</div><button class='a-btn ghost' onclick='LF.memReset()'>🔁 از نو</button></div>";
    } else if (gm.game === "spelling") {
      var w2 = gm.words[gm.i % gm.words.length];
      h += "<div class='a-panel center'><div style='font-size:56px'>🎧</div><b>آنچه می‌شنوی بنویس</b><div style='font-size:36px'>" + w2.emoji + " " + esc(w2.fa) + "</div><button class='a-btn' onclick='LF.speak(\"" + esc(w2.en).replace(/"/g, "&quot;") + "\",\"en-US\")'>🔊 پخش</button><input id='gm-in' class='a-in' dir='ltr' placeholder='type...' value='" + esc(gm.guess) + "' oninput='LF.gmType(this.value)' onkeydown='if(event.key===\"Enter\")LF.spCheck()'/><button class='a-btn wide' onclick='LF.spCheck()'>بررسی</button>" + (gm.msg ? "<div class='a-msg'>" + esc(gm.msg) + "</div>" : "") + "</div>";
    } else if (gm.game === "sentence") {
      var pool = sentList();
      var cur = pool[gm.sIdx % pool.length];
      var sw = shuffle(cur.s.split(/\s+/));
      h += "<div class='a-panel center'><b>🧩 جمله از «" + esc(cur.u) + "»</b>";
      h += "<div class='a-sub2'>📚 " + esc(cur.b) + "</div>";
      h += "<div class='a-row center' dir='ltr'>";
      h += sw.map(function (w) {
        return "<span class='a-chip'>" + esc(w) + "</span>";
      }).join("");
      h += "</div><input id='gm-in' class='a-in' dir='ltr' placeholder='Type...'";
      h += " value='" + esc(gm.sGuess) + "' oninput='LF.sentType(this.value)'";
      h += " onkeydown='if(event.key===\"Enter\")LF.sentCheck()'/>";
      h += "<button class='a-btn wide' onclick='LF.sentCheck()'>بررسی ✅</button>";
      if (gm.sMsg) h += "<div class='a-msg'>" + esc(gm.sMsg) + "</div>";
      h += "</div>";
    } else {
      var w3 = gm.words[gm.i % gm.words.length];
      if (gm.time <= 0) h += "<div class='a-panel center'><div style='font-size:56px'>⏰</div><h3>وقت تمام! امتیاز: " + gm.score + "</h3><button class='a-btn' onclick='LF.speedReset()'>🔁 دوباره</button></div>";
      else {
        if (!gm.opts.length || gm.optFor !== w3.en) { var others = shuffle(gm.words.filter(function (x) { return x.en !== w3.en; })).slice(0, 3).map(function (x) { return x.fa; }); gm.opts = shuffle([w3.fa].concat(others)); gm.optFor = w3.en; }
        h += "<div class='a-panel center'><div class='a-row between'><span>⏱️ " + gm.time + " ثانیه</span><span>⭐ " + gm.score + "</span></div><div style='font-size:64px'>" + w3.emoji + "</div><div class='a-en xl'>" + esc(w3.en) + "</div><div class='a-grid2'>" + gm.opts.map(function (o) { return "<button class='a-opt' onclick='LF.speedPick(\"" + esc(o).replace(/"/g, "&quot;") + "\")'>" + esc(o) + "</button>"; }).join("") + "</div></div>";
      }
    }
    return h;
  }

  /* ----- dictionary ----- */
  var dictQ = "";
  var phCat = "all", phQ = "";
  function vPhrases() {
    var list = (window.PHRASES || []);
    var cats = [];
    list.forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
    var needle = phQ.trim().toLowerCase();
    var res = list.filter(function (p) {
      return (phCat === "all" || p.cat === phCat)
        && (!needle || p.en.toLowerCase().indexOf(needle) > -1 || p.fa.indexOf(phQ.trim()) > -1);
    });
    var h = '<h2 class="a-title center">💬 عبارت‌های انگلیسی</h2>';
    h += '<p class="a-sub center">گوش بده و تکرار کن</p>';
    h += '<input class="a-in wide" placeholder="مثل ..." value="' + esc(phQ) + '" oninput=\'LF.phSearch(this.value)\'/>';
    h += "<div class='a-row center wrap'><button class='a-mini" + (phCat === "all" ? " on" : "") + "' onclick='LF.phCat(\"all\")'>همه</button>";
    h += cats.map(function (c) {
      return "<button class='a-mini" + (phCat === c ? " on" : "") + "' onclick='LF.phCat(\"" + esc(c).replace(/"/g, "&quot;") + "\")'>" + esc(c) + "</button>";
    }).join("") + "</div><div class='a-grid3'>";
    h += res.map(function (p) {
      return "<div class='a-word sm'><div style='font-size:36px'>" + p.emoji + "</div>"
        + "<div class='a-en big' dir='ltr'>" + esc(p.en) + "</div>"
        + "<div class='a-fa'>" + esc(p.fa) + "</div>"
        + "<div class='a-sub2'>" + esc(p.say) + " • " + esc(p.cat) + "</div>"
        + "<button class='a-mini' onclick='LF.speak(\"" + esc(p.en).replace(/"/g, "&quot;") + "\",\"en-US\")'>🔊</button></div>";
    }).join("");
    return h + "</div>";
  }
  function vDict() {
    var q = dictQ.trim().toLowerCase();
    var all = allWords();
    var res = all.filter(function (v) { return !q || v.en.toLowerCase().indexOf(q) > -1 || v.fa.indexOf(dictQ.trim()) > -1; }).slice(0, 60);
    var h = '<h2 class="a-title center">📖 دیکشنری تصویری</h2><p class="a-sub center">۷۲۰ واژه هر ۶ کتاب — فارسی یا انگلیسی جست‌وجو کن</p><input class="a-in wide" placeholder="مثل apple یا سیب..." value="' + esc(dictQ) + '" oninput=\'LF.dict(this.value)\'/><p class="a-sub center">' + res.length + " واژه</p><div class='a-grid3'>";
    h += res.map(function (r) { return "<div class='a-word sm'><div style='font-size:36px'>" + r.emoji + "</div><div class='a-en big' dir='ltr'>" + esc(r.en) + "</div><div class='a-fa'>" + esc(r.fa) + "</div><div class='a-sub2'>" + esc(r.book) + " • " + esc(r.unit) + "</div><button class='a-mini' onclick='LF.speak(\"" + esc(r.en).replace(/"/g, "&quot;") + "\",\"en-US\")'>🔊 پخش</button></div>"; }).join("");
    return h + "</div>";
  }

  /* ----- placement ----- */
  var pl = { i: 0, picked: null, score: 0, done: false, qs: [] };
  function plQs() {
    if (!pl.qs.length) {
      var a = [];
      BOOKS.forEach(function (b) { b.units.forEach(function (u) { u.questions.slice(0, 2).forEach(function (q) { a.push({ q: q, bookFa: b.titleFa }); }); }); });
      pl.qs = a.slice(0, 15);
    }
    return pl.qs;
  }
  function vPlace() {
    var qs = plQs();
    if (pl.done) {
      var pct = pl.score / qs.length;
      var rec = pct >= 0.85 ? BOOKS[5] : pct >= 0.65 ? BOOKS[4] : pct >= 0.5 ? BOOKS[3] : pct >= 0.35 ? BOOKS[2] : pct >= 0.2 ? BOOKS[1] : BOOKS[0];
      var cefr = pct >= 0.85 ? "B1" : pct >= 0.65 ? "A2+" : pct >= 0.5 ? "A2" : pct >= 0.35 ? "A1+" : pct >= 0.2 ? "A1" : "Pre-A1";
      return "<div class='a-panel center'><div style='font-size:56px'>🎯</div><h3>نتیجه تعیین سطح!</h3><div class='a-cefr-big'>" + cefr + "</div><div>نمره: " + pl.score + " از " + qs.length + "</div><div class='a-tip'>📚 کتاب پیشنهادی: <b>" + esc(rec.titleFa) + "</b><br/>" + esc(rec.tagline) + "</div><div class='a-row center'><a class='a-btn' href='#/book/" + rec.slug + "'>شروع کتاب 🚀</a><button class='a-btn ghost' onclick='LF.plReset()'>🔁 دوباره</button></div></div>";
    }
    var q = qs[pl.i].q;
    return "<div class='a-panel'><h3>🎯 تعیین سطح (" + (pl.i + 1) + " از " + qs.length + ")</h3><div class='a-bar'><i style='width:" + Math.round(((pl.i + 1) / qs.length) * 100) + "%'></i></div><div class='a-sub2'>" + esc(qs[pl.i].bookFa) + "</div><b>" + esc(q.qFa) + "</b><div class='a-en' dir='ltr'>" + esc(q.qEn) + "</div><div class='a-opts'>" + q.options.map(function (op, idx) { return "<button class='a-opt" + (pl.picked === idx ? " sel" : "") + "' onclick='LF.plPick(" + idx + ")'>" + esc(op) + "</button>"; }).join("") + "</div><button class='a-btn wide' " + (pl.picked === null ? "disabled" : "") + " onclick='LF.plNext()'>ثبت و بعدی ←</button></div>";
  }


  /* ----- smart tutor ----- */
  var chatLog = [];
  var tq = { on: false, list: [], i: 0, picked: null, score: 0, fin: false };
  var tl = { on: false };
  function tutorFindWord(q) {
    var ws = allWords(), i, t, h, best = null, bs = 0;
    var lats = (q.toLowerCase().match(/[a-z][a-z' -]*[a-z]/g) || []);
    lats.sort(function (a, b) { return b.length - a.length; });
    for (i = 0; i < lats.length; i++) {
      t = lats[i].trim(); h = null;
      ws.forEach(function (w) { if (!h && w.en.toLowerCase() === t) h = w; });
      if (h) return h;
    }
    var fz = null, fd = 99, k;
    for (k = 0; k < lats.length; k++) {
      var tt = lats[k].trim();
      if (tt.length < 3) continue;
      ws.forEach(function (w) {
        var en = w.en.toLowerCase();
        if (Math.abs(en.length - tt.length) > 2) return;
        var d = 99;
        try { d = lev(tt, en); } catch (e) {}
        var lim = en.length > 5 ? 2 : 1;
        if (d > 0 && d <= lim && d < fd) { fd = d; fz = w; }
      });
    }
    if (fz) return fz;
    ws.forEach(function (w) {
      var sc = 0;
      q.split(/\s+/).forEach(function (p) {
        if (p.length > 1 && w.fa.indexOf(p) > -1) sc += p.length;
      });
      if (sc > bs) { bs = sc; best = w; }
    });
    return bs >= 2 ? best : null;
  }
  function tutorFindG(q) {
    var toks = q.split(/\s+/).concat(q.toLowerCase().match(/[a-z']+/g) || []);
    var bb = 0, bu = 0, bs = -1;
    BOOKS.forEach(function (b, bi) {
      b.units.forEach(function (u, ui) {
        var hay = u.gFa + " " + u.gEn + " " + u.titleFa + " " + u.themeFa;
        hay = hay.toLowerCase();
        var sc = 0;
        toks.forEach(function (t) {
          if (t.length > 2 && hay.indexOf(t.toLowerCase()) > -1) sc += t.length;
        });
        if (sc > bs) { bs = sc; bb = bi; bu = ui; }
      });
    });
    if (bs < 3) return null;
    return { b: BOOKS[bb], u: BOOKS[bb].units[bu] };
  }
  var lastW = null;
  function tutorCardWord(w) {
    lastW = w;
    var t = w.en + " یعنی " + w.fa + "\n" + w.ph + "\n" + w.exEn;
    t += "\nدرس: " + w.unitFa;
    var href = "#/learn/" + w.level + "_" + w.upos;
    return { t: t, sp: w.en, href: href, hl: "رفتن به درس" };
  }
  function tutorAnswer(q) {
    q = (q || "").trim();
    if (!q) return { t: "یک چیزی بنویس تا کمکت کنم!" };
    if (/^(سلام|hi|hello|درود)/i.test(q)) {
      return { t: "سلام عزیزم! من استاد هوهو هستم! کلمه بپرس، گرامر بپرس، بگو داستان، یا بگو آزمون!" };
    }
    if (q.indexOf("کلمه روز") > -1 || q.indexOf("کلمه امروز") > -1) {
      var w = seededPick(allWords(), 1, dailySeed() + "-w")[0];
      return tutorCardWord(w);
    }
    if (/یادم|تصادفی/.test(q) || q.indexOf("کلمه تازه") > -1) {
      var ws = allWords();
      return tutorCardWord(ws[Math.floor(Math.random() * ws.length)]);
    }
    if (q.indexOf("مرسی") > -1 || q.indexOf("ممنون") > -1) {
      return { t: "خواهش می‌کنم! باز هم بپرس!" };
    }
    var qd = q.replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); });
    var mL = qd.match(new RegExp("(سطح|کتاب|level|book)" + "\\s*(\\d{1,2})", "i"));
    var lv = null;
    if (mL) lv = Math.min(5, Math.max(0, parseInt(mL[2], 10)));
    else if (qd.indexOf("استارتر") > -1) lv = 0;
    var mU = qd.match(new RegExp("(درس|unit|lesson)" + "\\s*(\\d{1,2})", "i"));
    if (lv !== null && mU) {
      var ps = Math.min(15, Math.max(1, parseInt(mU[2], 10)));
      var fb = null, fu = null;
      BOOKS.forEach(function (b) { if (b.level === lv) b.units.forEach(function (u) { if (u.position === ps) { fb = b; fu = u; } }); });
      if (fb && fu) {
        var lh = "#/learn/" + fb.level + "_" + fu.position;
        if (qd.indexOf("آزمون") > -1) {
          return { t: "🎯 " + fu.titleFa + " (" + fb.titleFa + ")", href: lh, hl: "رفتن به آزمون" };
        }
        var lt = "📖 " + fu.titleFa + " (" + fb.titleFa + ")\n" + fu.vocab.length + " واژه • " + fu.questions.length + " تست\n📖 " + fu.sFaTitle + "\n🧠 " + fu.gFa;
        return { t: lt, href: lh, hl: "رفتن به درس" };
      }
    }
    if (lastW && new RegExp("بگو" + "|" + "تلفظ").test(q)) { return tutorCardWord(lastW); }
    var wd = tutorFindWord(q);
    if (wd) return tutorCardWord(wd);
    if (/گرامر|grammar|گذشته|آینده|مجهول|شرطی|مقایسه|جمع|منفی|فعل|صفت|will|going to|must|should|have to|was|were|there is|some|any|can|could/.test(q)) {
      var g = tutorFindG(q);
      if (g) {
        var e0 = g.u.gEx[0], e1 = g.u.gEx[1] || g.u.gEx[0];
        var t = g.u.gFa + " (" + g.u.gEn + ")\n" + g.u.gExplain;
        t += "\n" + e0.en + " یعنی " + e0.fa;
        t += "\n" + e1.en + " یعنی " + e1.fa;
        var href = "#/learn/" + g.b.level + "_" + g.u.position;
        return { t: t, sp: e0.en, href: href, hl: "رفتن به درس" };
      }
    }
    if (q.indexOf("داستان") > -1 || q.indexOf("قصه") > -1) {
      var b = BOOKS[Math.floor(Math.random() * BOOKS.length)];
      var u = b.units[Math.floor(Math.random() * b.units.length)];
      var first = u.storyEn.split(".")[0] + ".";
      var t2 = "بذار داستان بگویم: " + u.sFaTitle + "\n" + first;
      var href2 = "#/learn/" + b.level + "_" + u.position;
      return { t: t2, sp: first, href: href2, hl: "خواندن داستان" };
    }
    return { t: "نفهمیدم! یک کلمه بنویس، یا بگو آزمون، داستان، گرامر!" };
  }
  function tutorQuiz() {
    var pool = [];
    BOOKS.forEach(function (b) {
      b.units.forEach(function (u) {
        u.questions.forEach(function (q) {
          pool.push({ q: q, bookFa: b.titleFa });
        });
      });
    });
    tq = { on: true, list: seededPick(pool, 5, String(Date.now())), i: 0,
      picked: null, score: 0, fin: false };
  }
  function vTutor() {
    if (!chatLog.length) {
      chatLog.push({ me: 0, t: "سلام! من استاد هوهو هستم! هر سوالی داری بپرس!" });
    }
    var h = '<h2 class="a-title center">معلم هوشمند</h2>';
    h += '<p class="a-sub center">720 واژه - گرامر 90 درس - آزمون</p>';
    h += "<div class='a-panel' style='max-width:640px;margin:12px auto'>";
    h += "<div style='max-height:44vh;overflow-y:auto'>";
    h += chatLog.map(function (m, i) {
      var body = esc(m.t).split("\n").join("<br/>");
      var ex = "";
      if (m.sp) ex += "<button class='a-mini' onclick='LF.tSpeak(" + i + ")'>🔊 تلفظ</button>";
      if (m.href) ex += "<a class='a-mini' href='" + m.href + "'>" + esc(m.hl || "باز کن") + "</a>";
      var face = m.me ? "🧍" : "🦉";
      return "<div style='display:flex;gap:6px;margin:6px 0'><span>" + face
        + "</span><div class='a-word sm' style='flex:1'>" + body
        + "<div class='a-row'>" + ex + "</div></div></div>";
    }).join("");
    h += "</div>";
    if (tl.on) {
      var st = tl.steps[tl.i];
      var pct = Math.round(((tl.i + 1) / tl.steps.length) * 100);
      h += "<div class='a-panel'>";
      h += "<div class='a-row between'><span>T5 " + tl.title + "</span>";
      h += "<span>T6" + tl.score + "</span></div>";
      h += "<div class='a-bar'><i style='width:" + pct + "%'></i></div>";
      if (st.k === "w") {
        h += "<div class='center'><div style='font-size:52px'>" + st.v.emoji + "</div>";
        h += "<div class='a-en xl'>" + esc(st.v.en) + "</div>";
        h += "<div class='a-fa xl'>" + esc(st.v.fa) + "</div>";
        h += "<div class='a-row center'>";
        h += "<button class='a-mini' onclick='LF.tlSay()'>T7</button>";
        h += "<button class='a-btn' onclick='LF.tlNext()'>T8</button></div></div>";
      } else if (st.k === "c" || st.k === "q") {
        var qq = st.k === "c" ? null : st.q;
        var qfa = st.k === "c" ? "T9" : qq.qFa;
        var qen = st.k === "c" ? st.v.en : qq.qEn;
        var qopts = st.k === "c" ? st.opts : qq.options;
        var qans = st.k === "c" ? st.ans : qq.answer;
        var qex = st.k === "c" ? st.v.en + "=" + st.v.fa : qq.explainFa;
        h += "<div><b>" + esc(qfa) + "</b></div>";
        h += "<div class='a-en' dir='ltr'>" + esc(qen) + "</div>";
        h += "<div class='a-opts'>" + qopts.map(function (op, idx) {
          var cls = "";
          if (tl.picked !== null) {
            if (idx === qans) cls = " ok";
            else if (idx === tl.picked) cls = " bad";
          }
          var b1 = "<button class='a-opt" + cls + "' onclick='LF.tlPick(" + idx + ")'>";
          return b1 + esc(op) + "</button>";
        }).join("") + "</div>";
        if (tl.picked !== null) {
          h += "<div class='a-tip'>" + esc(qex) + "</div>";
          h += "<button class='a-btn wide' onclick='LF.tlNext()'>T8</button>";
        }
      } else if (st.k === "s") {
        h += "<div class='a-en' dir='ltr'>" + esc(st.text) + "</div>";
        h += "<div class='a-row center'>";
        h += "<button class='a-mini' onclick='LF.tlSay()'>T7</button>";
        h += "<button class='a-btn' onclick='LF.tlNext()'>T8</button></div>";
      } else if (st.k === "g") {
        h += "<div><b>" + esc(st.gfa) + "</b></div>";
        h += "<div class='a-sub'>" + esc(st.gex) + "</div>";
        h += "<div class='a-en' dir='ltr'>" + esc(st.ex1.en) + "</div>";
        h += "<div class='a-row center'>";
        h += "<button class='a-btn' onclick='LF.tlNext()'>T8</button></div>";
      } else if (st.k === "d") {
        h += "<div class='center'><div style='font-size:52px'>T0</div>";
        h += "<div><b>U1" + tl.score + "</b></div>";
        h += "<div class='a-row center'>";
        h += "<a class='a-btn' href='#/learn/" + tl.level + "_" + tl.pos + "'>U2</a>";
        h += "<button class='a-btn' onclick='LF.tlNext()'>U3</button></div></div>";
      }
      h += "</div>";
    }
    if (tq.on && !tq.fin) {
      var q = tq.list[tq.i];
      h += "<div class='a-panel' style='margin-top:8px'><b>سوال " + (tq.i + 1) + " از ۵</b>";
      h += "<div>" + esc(q.q.qFa) + "</div>";
      h += "<div class='a-en' dir='ltr'>" + esc(q.q.qEn) + "</div>";
      h += "<div class='a-opts'>" + q.q.options.map(function (op, idx) {
        var cls = "";
        if (tq.picked !== null) {
          if (idx === q.q.answer) cls = " ok";
          else if (idx === tq.picked) cls = " bad";
        }
        return "<button class='a-opt" + cls + "' onclick='LF.tqPick(" + idx + ")'>"
          + esc(op) + "</button>";
      }).join("") + "</div>";
      if (tq.picked !== null) {
        h += "<div class='a-tip'>" + esc(q.q.explainFa) + "</div>";
        h += "<button class='a-btn wide' onclick='LF.tqNext()'>" + (tq.i + 1 >= tq.list.length ? "🎱 پایان" : "بعدی ←") + "</button>";
      }
      h += "</div>";
    }
    if (tq.on && tq.fin) {
      h += "<div class='a-win'>نمره: " + tq.score + " از 5</div>";
      h += "<div class='a-row center'>";
      h += "<button class='a-btn' onclick='LF.tQuiz()'>دوباره 🔙</button></div>";
    }
    h += "<div class='a-row center wrap'>";
    h += "<button class='a-mini' onclick='LF.tChip(0)'>کلمه 🎲</button>";
    h += "<button class='a-mini' onclick='LF.tChip(1)'>آزمون 📝</button>";
    h += "<button class='a-mini' onclick='LF.tChip(2)'>داستان 📖</button>";
    h += "<button class='a-mini' onclick='LF.tChip(3)'>گرامر 🧠</button></div>";
    h += "<div class='a-row'><input id='tutor-in' class='a-in' style='margin-top:0;flex:1'";
    h += " placeholder='از استاد بپرس...' onkeydown='if(event.key===\"Enter\")LF.tSend()'/>";
    h += "<button class='a-btn' onclick='LF.tSend()'>بفرست</button></div>";
    h += "</div>";
    return h;
  }

  /* ---------- router ---------- */
  function route() {
    var hsh = location.hash || "#/";
    var parts = hsh.replace(/^#\/?/, "").split("/");
    var rawH = location.hash || "";
    if (rawH === "#pwa" || rawH === "#features" || rawH === "#books" || rawH === "#start") { showLanding(); return; }
    var name = parts[0] || "";
    if (!app) return;
    var html = "", title = "";
    // reset per-route transient state
    if (name === "learn") {
      var lp = (parts[1] || "0_1").split("_");
      var lv = parseInt(lp[0], 10) || 0, ps = parseInt(lp[1], 10) || 1;
      if (lessonState._k !== lv + "_" + ps) { lessonState = { tab: "vocab", qi: 0, picked: null, score: 0, finished: false, fi: 0, flipped: false, showFa: true, miss: [], _k: lv + "_" + ps }; }
      html = vLearn(lv, ps); title = "درس";
    }
    else if (name === "books") { html = vBooks(); }
    else if (name === "book") { html = vBookDetail(parts[1] || ""); }
    else if (name === "flashcards") { html = vFlash(); }
    else if (name === "games") { html = vGames(); }
    else if (name === "daily") { html = vDaily(); }
    else if (name === "search") { html = vSearch(); }
    else if (name === "tutor") { html = vTutor(); }
    else if (name === "phonics") { html = vPhonics(); }
    else if (name === "dictionary") { html = vDict(); }
    else if (name === "phrases") { html = vPhrases(); }
    else if (name === "placement") { html = vPlace(); }
    else { html = vHome(); }
    showApp(html);
    try { if (window.scrollTo) { try { window.scrollTo({ top: 0 }); } catch (e2) { window.scrollTo(0, 0); } } } catch (e) {}
  }

  function showLanding() {
    try { document.body.classList.remove("app-open"); } catch (e0) {}
    landingEls.forEach(function (el) { el.style.display = ""; });
    if (app) app.style.display = "none";
    var nav = $("#app-nav");
    if (nav) nav.style.display = "none";
  }
  function showApp(html) {
    try { document.body.classList.add("app-open"); } catch (e0) {}
    landingEls.forEach(function (el) { el.style.display = "none"; });
    if (app) { app.style.display = ""; app.innerHTML = html; }
    var nav = $("#app-nav");
    if (nav) nav.style.display = "";
    var gi = $("#gm-in");
    if (gi && gm.game === "spelling") { var w = gm.words[gm.i % gm.words.length]; setTimeout(function () { speak(w.en); }, 300); }
  }
  function rerender() { route(); }

  /* ---------- public API ---------- */
  window.LF = {
    speak: speak,
    phSay: function (i) {
      var a = ALPHA[i];
      if (!a) return;
      speak(a[0]);
      setTimeout(function () { speak(a[1]); }, 700);
    },
    chant: function (i) {
      try { speak(CHANTS[i][1]); } catch (e) {}
    },
    share: function (text) {
      var url = location.href;
      try {
        if (navigator.share) { navigator.share({ title: "لینگو فمیلی", text: text, url: url }); return; }
        throw new Error("x");
      } catch (e) {
        try {
          var done2 = function () { alert("کپی شد! بفرست برای دوستت"); };
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text + "\n" + url).then(done2, done2);
          else { var ta = document.createElement("textarea"); ta.value = text + "\n" + url; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); } catch (e2) {} document.body.removeChild(ta); done2(); }
        } catch (e3) {}
      }
    },
    warm: function (btn) {
      try {
        var el = btn || null;
        var imgs = ["assets/hero-kids.jpg", "assets/book-starter.jpg",
          "assets/book-1.jpg", "assets/book-2.jpg", "assets/book-3.jpg",
          "assets/book-4.jpg", "assets/book-5.jpg", "assets/story-family.jpg",
          "assets/story-school.jpg", "assets/story-adventure.jpg",
          "assets/icon-192.png", "assets/icon-512.png"];
        var n = 0;
        if (el) { try { el.textContent = "⏳"; } catch (e0) {} }
        imgs.forEach(function (u) {
          fetch(u).then(function () { step(); }).catch(function () { step(); });
        });
        return;
      } catch (e) {}
      function step() {
        n++;
        if (el) { try { el.textContent = "W0 " + n + "/12"; } catch (e1) {} }
        if (n >= 12) {
          try { localStorage.setItem("lf_docs_warm", "1"); } catch (e2) {}
          if (el) { try { el.textContent = "✅"; } catch (e3) {} }
        }
      }
    },
    toggleTheme: function () {
      try {
        var dark = document.body.classList.toggle("dark");
        localStorage.setItem("lf_theme", dark ? "dark" : "light");
      } catch (e) {}
    },
    shareQuiz: function () {
      try {
        var hsh = location.hash.replace(/^#\/?/, "").split("/");
        var lp = (hsh[1] || "0_1").split("_");
        var f = findUnit(parseInt(lp[0], 10) || 0, parseInt(lp[1], 10) || 1);
        var t = f ? ("نمره من در " + f.unit.titleFa + ": " + lessonState.score + " از " + f.unit.questions.length) : ("نمره من: " + lessonState.score);
        window.LF.share(t + " 🏆");
      } catch (e) {}
    },
    slowStory: function () {
      var hsh = location.hash.replace(/^#\/?/, "").split("/");
      if (hsh[0] !== "learn") return;
      var lp = (hsh[1] || "0_1").split("_");
      var f = findUnit(parseInt(lp[0], 10) || 0, parseInt(lp[1], 10) || 1);
      if (f) { try { var s = window.speechSynthesis; s.cancel(); var u = new SpeechSynthesisUtterance(f.unit.storyEn); u.lang = "en-US"; u.rate = 0.55; s.speak(u); } catch (e) {} }
    },
    record: function () {
      var SR = window.webkitSpeechRecognition || window.SpeechRecognition;
      if (!SR) { alert("مرورگرت از ضبط صدا پشتیبانی نمی‌کند؛ از کروم استفاده کن 🎤"); return; }
      var hsh = location.hash.replace(/^#\/?/, "").split("/");
      var lp = (hsh[1] || "0_1").split("_");
      var f = findUnit(parseInt(lp[0], 10) || 0, parseInt(lp[1], 10) || 1);
      if (!f) return;
      var target = f.unit.storyEn.split(".")[0] + ".";
      try {
        var rec = new SR(); rec.lang = "en-US";
        rec.onresult = function (e) {
          var txt = e.results[0][0].transcript;
          lessonState.heard = txt;
          var sc = null;
          try {
            if (window.__lingoFast) {
              var pct = window.__lingoFast.wf_score(target, txt);
              var tip = pct >= 90 ? "🎉 فوقالعاده!" : pct >= 70 ? "خیلی خوب! 💪" : "اول گوش بده شمرده بگو";
              sc = { pct: pct, tip: tip };
            }
          } catch (e2) {}
          if (!sc) sc = pronScore(target, txt);
          addXP(sc.pct >= 90 ? 25 : sc.pct >= 70 ? 15 : 5);
          rerender();
        };
        rec.start();
      } catch (e) {}
    },
    speakStory: function () {
      var hsh = location.hash.replace(/^#\/?/, "").split("/");
      if (hsh[0] !== "learn") return;
      var lp = (hsh[1] || "0_1").split("_");
      var f = findUnit(parseInt(lp[0], 10) || 0, parseInt(lp[1], 10) || 1);
      if (f) speak(f.unit.storyEn);
    },
    speakStoryEx: function (t) { speak(t); },
    slowEx: function (t) { try { var x = window.speechSynthesis; x.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = 0.55; x.speak(u); } catch (e) {} },
    toggleFa: function () { lessonState.showFa = !lessonState.showFa; rerender(); },
    tab: function (t) { lessonState.tab = t; lessonState.picked = null; rerender(); },
    answer: function (idx) {
      if (lessonState.picked !== null) return;
      lessonState.picked = idx;
      var hsh = location.hash.replace(/^#\/?/, "").split("/");
      var lp = (hsh[1] || "0_1").split("_");
      var f = findUnit(parseInt(lp[0], 10) || 0, parseInt(lp[1], 10) || 1);
      if (f && idx === f.unit.questions[lessonState.qi].answer) { lessonState.score++; addXP(10); var qq2 = f.unit.questions[lessonState.qi]; lessonState.miss = (lessonState.miss || []).filter(function (m) { return m.qEn !== qq2.qEn; }); } else if (f) { var bq = f.unit.questions[lessonState.qi]; var has = false; (lessonState.miss || []).forEach(function (m) { if (m.qEn === bq.qEn) has = true; }); if (!has) lessonState.miss = (lessonState.miss || []).concat([bq]); }
      rerender();
    },
    nextQ: function () {
      var hsh = location.hash.replace(/^#\/?/, "").split("/");
      var lp = (hsh[1] || "0_1").split("_");
      var lv = parseInt(lp[0], 10) || 0;
      var f = findUnit(lv, parseInt(lp[1], 10) || 1);
      if (!f) return;
      if (lessonState.qi + 1 >= f.unit.questions.length) {
        lessonState.finished = true; addXP(30);
        markDone(uid(f.book.level, f.unit.position), lessonState.score, f.unit.questions.length);
      } else { lessonState.qi++; lessonState.picked = null; }
      rerender();
    },
    retryQ: function () { lessonState.qi = 0; lessonState.score = 0; lessonState.picked = null; lessonState.finished = false; lessonState.miss = []; rerender(); },
    flip: function () { lessonState.flipped = !lessonState.flipped; rerender(); },
    know: function (k) { if (k) addXP(5); lessonState.fi++; lessonState.flipped = false; rerender(); },
    fcFilter: function (f) { fcBuild(f, fc.mode); rerender(); },
    exA: function (idx) {
      if (ex2.picked !== null) return;
      ex2.picked = idx;
      if (idx === ex2.list[ex2.i].answer) { ex2.score++; addXP(5); }
      rerender();
    },
    exN: function () {
      if (ex2.i + 1 >= ex2.list.length) { ex2.fin = true; addXP(20); }
      else { ex2.i++; ex2.picked = null; }
      rerender();
    },
    exR: function () {
      ex2.i = 0; ex2.picked = null; ex2.score = 0; ex2.fin = false;
      rerender();
    },
    fcFlip: function () { fc.flipped = !fc.flipped; rerender(); },
    fcDir: function (d) { fc.dir = d ? "fa2en" : "en2fa"; fc.flipped = false; rerender(); },
    fcMark: function (ok) {
      var c = fc.list[fc.i % (fc.list.length || 1)];
      if (c) { var nb = leitReview(c.book + ":" + c.en, !!ok); addXP(nb >= 5 ? 15 : ok ? 5 : 0); }
      if (ok) fc.streak++; else fc.streak = 0;
      fc.i++; fc.flipped = false; rerender();
    },
    game: function (g) { gm.game = g; gm.i = 0; gm.guess = ""; gm.msg = ""; gm.memOpen = []; gm.memDone = []; gm.moves = 0; gm.score = 0; gm.time = 30; gm.opts = []; gm.deck = null; if (gm.timer) { clearInterval(gm.timer); gm.timer = null; } if (g === "speed") speedTick(); rerender(); },
    gmType: function (v) { gm.guess = v; },
    gmCheck: function () {
      var w = gm.words[gm.i % gm.words.length];
      if (gm.guess.trim().toLowerCase() === w.en.toLowerCase()) { gm.msg = "🎉 آفرین! +۲۰ XP"; addXP(20); var self = this; setTimeout(function () { gm.i++; gm.guess = ""; gm.msg = ""; rerender(); var inp = $("#gm-in"); if (inp) inp.focus(); }, 800); }
      else gm.msg = "😅 دوباره تلاش کن!";
      rerender(); var inp2 = $("#gm-in"); if (inp2) { inp2.focus(); }
    },
    spCheck: function () {
      var w = gm.words[gm.i % gm.words.length];
      if (gm.guess.trim().toLowerCase() === w.en.toLowerCase()) { gm.msg = "✅ عالی! +۲۰ XP"; addXP(20); setTimeout(function () { gm.i++; gm.guess = ""; gm.msg = ""; rerender(); }, 800); }
      else gm.msg = "❌ درستش: " + w.en;
      rerender();
    },
    mem: function (idx) {
      var deck = gm.deck;
      if (gm.memOpen.indexOf(idx) > -1 || gm.memDone.indexOf(idx) > -1 || gm.memOpen.length === 2) return;
      gm.memOpen.push(idx);
      if (gm.memOpen.length === 2) {
        gm.moves++;
        if (deck[gm.memOpen[0]].k === deck[gm.memOpen[1]].k) {
          var pair = gm.memOpen.slice(); addXP(10);
          setTimeout(function () { gm.memDone = gm.memDone.concat(pair); gm.memOpen = []; if (gm.memDone.length >= deck.length) addXP(50); rerender(); }, 450);
        } else setTimeout(function () { gm.memOpen = []; rerender(); }, 750);
      }
      rerender();
    },
    memReset: function () { gm.memOpen = []; gm.memDone = []; gm.moves = 0; gm.deck = null; rerender(); },
    sentType: function (v) { gm.sGuess = v; },
    sentCheck: function () {
      var pool = sentList();
      var cur = pool[gm.sIdx % pool.length];
      if (normS(gm.sGuess) === normS(cur.s)) {
        gm.sMsg = "🎉 +۲۵ XP";
        addXP(25);
        setTimeout(function () {
          gm.sIdx++; gm.sGuess = ""; gm.sMsg = ""; rerender();
        }, 1100);
      } else {
        gm.sMsg = "😅 دوباره!";
      }
      rerender();
    },
    speedPick: function (o) {
      var w = gm.words[gm.i % gm.words.length];
      if (o === w.fa) { gm.score++; addXP(5); }
      gm.i++; rerender();
    },
    speedReset: function () { gm.score = 0; gm.i = 0; gm.time = 30; gm.opts = []; speedTick(); rerender(); },
    phSearch: function (v) { phQ = v; rerender(); var inp = document.querySelector(".a-in.wide"); if (inp) { try { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {} } },
    phCat: function (c) { phCat = c; rerender(); },
    dict: function (v) { dictQ = v; rerender(); var inp = $(".a-in.wide"); if (inp) { try { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {} } },
    fcMode: function (m) { fcBuild(fc.filter, m); rerender(); },
    dlPick: function (idx) {
      if (dl.picked !== null) return;
      dl.picked = idx;
      var qs = dlQs();
      if (idx === qs[dl.i].q.answer) { dl.score++; addXP(10); }
      rerender();
    },
    dlNext: function () {
      if (dl.i + 1 >= 5) {
        try { localStorage.setItem("lf_daily_score", String(dl.score)); localStorage.setItem("lf_daily_done", dailySeed()); } catch (e) {}
        addXP(50);
      } else { dl.i++; dl.picked = null; }
      rerender();
    },
    gsearch: function (v) { gQ = v; rerender(); var inp = $(".a-in.wide"); if (inp) { try { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } catch (e) {} } },
    plPick: function (i) { pl.picked = i; rerender(); },
    plNext: function () {
      var qs = plQs();
      if (pl.picked === qs[pl.i].q.answer) { pl.score++; addXP(5); }
      if (pl.i + 1 >= qs.length) { pl.done = true; addXP(40); } else { pl.i++; pl.picked = null; }
      rerender();
    },
    plReset: function () { pl.i = 0; pl.picked = null; pl.score = 0; pl.done = false; rerender(); },
    tSendText: function (t) {
      var qd0 = t; try { qd0 = t.replace(/[\u06F0-\u06F9]/g, function (d) { return String(d.charCodeAt(0) - 0x06F0); }); } catch (e0) {}
      var lv0 = null;
      var mL0 = null;
      try { mL0 = qd0.match(new RegExp("(سطح|کتاب|level|book)\\s*(\\d{1,2})", "i")); } catch (e1) {}
      if (mL0) { try { lv0 = Math.min(5, Math.max(0, parseInt(mL0[2], 10))); } catch (e2) {} }
      else if (qd0.indexOf("استارتر") > -1) lv0 = 0;
      var mU0 = null;
      try { mU0 = qd0.match(new RegExp("(درس|unit|lesson)\\s*(\\d{1,2})", "i")); } catch (e3) {}
      if (lv0 !== null && mU0 && /آزمون/.test(t)) {
        var ps0 = 1;
        try { ps0 = Math.min(15, Math.max(1, parseInt(mU0[2], 10))); } catch (e4) {}
        var fb0 = null, fu0 = null;
        BOOKS.forEach(function (b) { if (b.level === lv0) b.units.forEach(function (u) { if (u.position === ps0) { fb0 = b; fu0 = u; } }); });
        if (fb0 && fu0) {
          chatLog.push({ me: 1, t: t });
          var pool0 = fu0.questions.map(function (qq) { return { q: qq, bookFa: fb0.titleFa }; });
          tq = { on: true, list: pool0.slice(0, 5), i: 0, picked: null, score: 0, fin: false };
          chatLog.push({ me: 0, t: "باشه! ۵ سوال از این درس: " + fu0.titleFa });
          rerender();
          var inp0 = document.getElementById("tutor-in");
          if (inp0) { try { inp0.focus(); } catch (e5) {} }
          return;
        }
      }
      if (/\u062A\u062F\u0631(\u06CC|\u064A)\u0633|\u0642\u062F\u0645/.test(t)) { window.LF.tlStart(); return; }
      chatLog.push({ me: 1, t: t });
      if (/آزمون|تست|کوییز|امتحان/.test(t)) {
        tutorQuiz();
        chatLog.push({ me: 0, t: "اشه ! ۵ سوال از همه کتاب ها می پرسم!" });
      } else {
        var r = tutorAnswer(t);
        chatLog.push({ me: 0, t: r.t, sp: r.sp, href: r.href, hl: r.hl });
        if (r.sp) speak(r.sp);
      }
      rerender();
      var inp = document.getElementById("tutor-in");
      if (inp) inp.focus();
    },
    tSend: function () {
      var inp = document.getElementById("tutor-in");
      var t = inp ? inp.value : "";
      if (inp) inp.value = "";
      if (t && t.trim()) window.LF.tSendText(t.trim());
      else rerender();
    },
    tChip: function (i) {
      var texts = ["یه کلمه تازه", "از من آزمون بگیر", "یه داستان بگو", "گرامر گذشته ساده"];
      window.LF.tSendText(texts[i] || "");
    },
    tSpeak: function (i) {
      if (chatLog[i] && chatLog[i].sp) speak(chatLog[i].sp);
    },
    tQuiz: function () {
      tutorQuiz();
      chatLog.push({ me: 0, t: "اشه ! ۵ سوال از همه کتاب ها می پرسم!" });
      rerender();
    },
    tlStart: function () {
      var done = {};
      try { done = JSON.parse(localStorage.getItem("lf_done") || "{}"); } catch (e) {}
      var bk = null, bu = null;
      BOOKS.forEach(function (b) {
        b.units.forEach(function (u) {
          var id = String(b.level * 100 + u.position);
          if (!bk && !done[id]) { bk = b; bu = u; }
        });
      });
      if (!bk) { bk = BOOKS[0]; bu = BOOKS[0].units[0]; }
      var steps = [];
      var teach = bu.vocab.slice(0, 4);
      teach.forEach(function (v) { steps.push({ k: "w", v: v }); });
      var chks = shuffle(teach.slice()).slice(0, 2);
      chks.forEach(function (v) {
        var others = shuffle(bu.vocab.filter(function (x) {
          return x.en !== v.en;
        })).slice(0, 3).map(function (x) { return x.fa; });
        var opts = shuffle([v.fa].concat(others));
        steps.push({ k: "c", v: v, opts: opts, ans: opts.indexOf(v.fa) });
      });
      var sents = bu.storyEn.split(".").slice(0, 2).join(". ") + ".";
      steps.push({ k: "s", text: sents });
      var rq = null, gq = null;
      bu.questions.forEach(function (q) {
        if (!rq && q.kind === "reading") rq = q;
        if (!gq && q.kind === "grammar") gq = q;
      });
      if (rq) steps.push({ k: "q", q: rq });
      steps.push({ k: "g", gfa: bu.gFa, gen: bu.gEn, gex: bu.gExplain,
        ex1: bu.gEx[0], ex2: bu.gEx[1] || bu.gEx[0] });
      if (gq) steps.push({ k: "q", q: gq });
      steps.push({ k: "d" });
      tl = { on: true, title: bu.titleFa, book: bk.titleFa, slug: bk.slug,
        level: bk.level, pos: bu.position, steps: steps,
        i: 0, picked: null, score: 0 };
      chatLog.push({ me: 0, t: "باشه! درس" + bu.titleFa + " را قدربهخدم می خوانی!" });
      if (teach[0]) speak(teach[0].en);
      rerender();
    },
    tlSay: function () {
      if (!tl.on) return;
      var st = tl.steps[tl.i];
      if (!st) return;
      if (st.k === "w") speak(st.v.en);
      if (st.k === "s") speak(st.text);
    },
    tlPick: function (idx) {
      if (!tl.on || tl.picked !== null) return;
      var st = tl.steps[tl.i];
      var ans = st.k === "c" ? st.ans : (st.k === "q" ? st.q.answer : -1);
      if (ans < 0) return;
      tl.picked = idx;
      if (idx === ans) { tl.score++; addXP(5); }
      rerender();
    },
    tlNext: function () {
      if (!tl.on) return;
      var st = tl.steps[tl.i];
      if ((st.k === "c" || st.k === "q") && tl.picked === null) return;
      if (tl.i + 1 >= tl.steps.length) {
        addXP(40);
        chatLog.push({ me: 0, t: "تدریس تمام شد! نمره تمرین: " + tl.score,
          href: "#/learn/" + tl.level + "_" + tl.pos, hl: "درس کامل" });
        tl.on = false;
        rerender();
        return;
      }
      tl.i++;
      tl.picked = null;
      var ns = tl.steps[tl.i];
      if (ns.k === "w") speak(ns.v.en);
      if (ns.k === "s") speak(ns.text);
      rerender();
    },
    tqPick: function (idx) {
      if (tq.picked !== null) return;
      tq.picked = idx;
      if (idx === tq.list[tq.i].q.answer) { tq.score++; addXP(10); }
      rerender();
    },
    tqNext: function () {
      if (tq.i + 1 >= tq.list.length) { tq.fin = true; addXP(30); }
      else { tq.i++; tq.picked = null; }
      rerender();
    },
  };

  function speedTick() {
    if (gm.timer) clearInterval(gm.timer);
    gm.timer = setInterval(function () {
      if (gm.game !== "speed") { clearInterval(gm.timer); return; }
      if (gm.time > 0) { gm.time--; var h = location.hash; if (h.indexOf("games") > -1) route(); }
      else clearInterval(gm.timer);
    }, 1000);
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    try { if (localStorage.getItem("lf_theme") === "dark") document.body.classList.add("dark"); } catch (e) {}
    app = document.getElementById("app-view");
    landingEls = Array.prototype.slice.call(document.querySelectorAll(".landing-only"));
    window.addEventListener("hashchange", route);
    (function () {
      try {
        if (window.__lingoFast) return;
        var s = document.createElement("script");
        s.type = "module";
        s.textContent = "import init,*as W from" + String.fromCharCode(39) + "./wasm/lingo_core.js" + String.fromCharCode(39) + ";init().then(()=>{window.__lingoFast=W;}).catch(()=>{});";
        document.head.appendChild(s);
      } catch (e) {}
    })();
    document.addEventListener("keydown", function (e) {
      var t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA")) return;
      var n = ["1", "2", "3", "4"].indexOf(e.key);
      if (n < 0 || !app || app.style.display === "none") return;
      var opts = app.querySelectorAll(".a-opt:not(.ok):not(.bad):not(.sel)");
      if (opts && opts[n]) { opts[n].click(); }
    });
    try { var badge = document.getElementById("xp-badge"); if (badge) badge.textContent = "⭐ " + getXP(); } catch (e2) {}
    fcBuild("all", "due");
    gm.words = shuffle(allWords()).slice(0, 12);
    route();
  });
})();

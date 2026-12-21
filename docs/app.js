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
  function addXP(n) { try { localStorage.setItem("lf_xp", String(getXP() + n)); var el = $("#xp-badge"); if (el) el.textContent = "⭐ " + (getXP()); } catch (e) {} }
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
    return '<div class="a-head"><div><h2 class="a-title">📚 کتابخانه Family and Friends</h2><p class="a-sub">۶ سطح کامل • ۳۶ درس تصویری • ۲۸۸ واژه • ۱۸۰ آزمون</p></div><a class="a-btn" href="#/placement">🎯 تعیین سطح</a></div>' + booksGrid();
  }

  /* ----- instant app home: the project itself, visible on page open ----- */
  function vHome() {
    var done = getDone();
    var doneCount = Object.keys(done).length;
    var h = '<div class="a-welcome"><div><div class="a-badge">🦊 لینگو فمیلی • نسخه وب</div><h2 class="a-title">انگلیسی را مثل <span class="a-shine">بازی و قصه</span> یاد بگیر!</h2><p class="a-sub">کتابت را انتخاب کن و وارد درس شو — واژه، داستان مصور، گرامر، آزمون و بازی، همه همین‌جا کار می‌کند. ⭐ ' + getXP() + ' XP • 📖 ' + doneCount + ' درس تمام‌شده</p></div><div class="a-quick">'
      + '<a class="a-q" href="#/books"><span>📚</span>کتاب‌ها</a>'
      + '<a class="a-q" href="#/flashcards"><span>🃏</span>فلش‌کارت</a>'
      + '<a class="a-q" href="#/games"><span>🎮</span>بازی</a>'
      + '<a class="a-q" href="#/dictionary"><span>📖</span>دیکشنری</a>'
      + '<a class="a-q" href="#/placement"><span>🎯</span>تعیین سطح</a>'
      + '</div></div>';
    h += '<div class="a-head" style="margin-top:18px"><div><h3 class="a-h3">📚 کتاب‌ها — یکی را انتخاب کن</h3></div><a class="a-btn ghost" href="#/placement">نمی‌دانی از کجا؟ 🎯</a></div>' + booksGrid();
    h += '<div class="a-feats">'
      + '<div class="a-feat">🔊<b>تلفظ دو لهجه</b><span>آمریکایی و بریتانیایی هر واژه</span></div>'
      + '<div class="a-feat">📖<b>۳۶ داستان مصور</b><span>متن + ترجمه خط‌به‌خط</span></div>'
      + '<div class="a-feat">🃏<b>فلش‌کارت هوشمند</b><span>مرور با امتیاز XP</span></div>'
      + '<div class="a-feat">🎮<b>۴ بازی</b><span>حافظه، املا، سرعتی</span></div>'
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
  var lessonState = { tab: "vocab", qi: 0, picked: null, score: 0, finished: false, fi: 0, flipped: false, showFa: true };
  function lessonKey() { return lessonState.tab + location.hash; }
  function vLearn(level, pos) {
    var f = findUnit(level, pos);
    if (!f) return '<p class="a-sub">درس پیدا نشد.</p>';
    var b = f.book, u = f.unit;
    var id = uid(b.level, u.position);
    var tabs = [["vocab", "🔤 واژگان"], ["story", "📖 داستان"], ["grammar", "🧠 گرامر"], ["quiz", "📝 آزمون"], ["speak", "🎤 مکالمه"]];
    var h = '<a class="a-back" href="#/book/' + b.slug + '">← ' + esc(b.titleFa) + "</a>";
    h += '<div class="a-head"><div><h2 class="a-title">' + u.position + ". " + esc(u.titleFa) + ' <span class="a-en">' + esc(u.titleEn) + '</span></h2><p class="a-sub">🎯 ' + esc(u.themeFa) + " • " + u.vocab.length + " واژه • " + u.questions.length + " تست • ⭐ " + getXP() + " XP</p></div><div class='a-row'><button class='a-btn ghost' onclick='LF.toggleFa()'>" + (lessonState.showFa ? "🙈 مخفی ترجمه" : "🐵 نمایش ترجمه") + "</button><button class='a-btn' onclick='LF.speakStory()'>🔊 پخش داستان</button></div></div>";
    h += '<div class="a-tabs">' + tabs.map(function (t) { return "<button class='a-tab" + (lessonState.tab === t[0] ? " on" : "") + "' onclick='LF.tab(\"" + t[0] + "\")'>" + t[1] + "</button>"; }).join("") + "</div><div id='lesson-body'>";
    if (lessonState.tab === "vocab") {
      h += '<div class="a-grid4">' + u.vocab.map(function (v) {
        return "<div class='a-word'><div style='font-size:44px'>" + v.emoji + "</div><div class='a-en big'>" + esc(v.en) + "</div><div class='a-ph'>" + esc(v.ph) + " • " + esc(v.pos) + "</div><div class='a-fa'>" + (lessonState.showFa ? esc(v.fa) : "؟؟؟") + "</div><div class='a-ex'><span class='a-en'>“" + esc(v.exEn) + "”</span>" + (lessonState.showFa ? "<br/>" + esc(v.exFa) : "") + "</div><div class='a-row center'><button class='a-mini' onclick='LF.speak(\"" + esc(v.en).replace(/"/g, "&quot;") + "\",\"en-US\")'>🇺🇸</button><button class='a-mini' onclick='LF.speak(\"" + esc(v.en).replace(/"/g, "&quot;") + "\",\"en-GB\")'>🇬🇧</button><button class='a-mini' onclick='LF.speakStoryEx(\"" + esc(v.exEn).replace(/"/g, "&quot;") + "\")'>🔊</button></div></div>";
      }).join("") + "</div>";
    } else if (lessonState.tab === "story") {
      h += "<div class='a-story2'><img src='" + esc(u.image) + "' alt=''/><div class='a-paper'><h3>" + esc(u.sFaTitle) + " <span class='a-en'>• " + esc(u.sEnTitle) + "</span></h3><p class='a-en story' dir='ltr'>" + esc(u.storyEn) + "</p>" + (lessonState.showFa ? "<p class='a-fabody'>" + esc(u.storyFa) + "</p>" : "") + "<button class='a-btn' onclick='LF.speakStory()'>🔊 گوش بده و تکرار کن</button><h4>💬 عبارت‌های کلیدی</h4>" + u.phrases.map(function (p) { return "<div class='a-phrase'><div><div class='a-en' dir='ltr'>" + esc(p.en) + "</div>" + (lessonState.showFa ? "<div class='a-sub2'>" + esc(p.fa) + "</div>" : "") + "</div><button class='a-mini' onclick='LF.speakStoryEx(\"" + esc(p.en).replace(/"/g, "&quot;") + "\")'>🔊</button></div>"; }).join("") + "</div></div>";
    } else if (lessonState.tab === "grammar") {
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
        h += "<div class='a-quiz center'><div style='font-size:60px'>" + (pct >= 0.8 ? "🏆" : pct >= 0.5 ? "🎉" : "💪") + "</div><h3>نمره‌ات: " + lessonState.score + " از " + u.questions.length + "</h3><p class='a-sub'>" + (pct >= 0.8 ? "فوق‌العاده! درس بعد را باز کن 🚀" : pct >= 0.5 ? "خوب پیش می‌روی! داستان را یک بار دیگر بخوان 📖" : "اشکالی ندارد! فلش‌کارت‌ها را مرور کن 🃏") + "</p><div class='a-row center'><button class='a-btn ghost' onclick='LF.retryQ()'>🔁 تلاش دوباره</button><a class='a-btn' href='#/book/" + b.slug + "'>درس بعد ←</a></div></div>";
      }
    } else {
      var v = u.vocab[lessonState.fi % u.vocab.length];
      h += "<div class='a-speak2'><div class='a-flip" + (lessonState.flipped ? " on" : "") + "' onclick='LF.flip()'><div class='a-flip-in'><div class='a-face front'><div style='font-size:56px'>" + v.emoji + "</div><div class='a-en big'>" + esc(v.en) + "</div><div class='a-sub2'>بزن تا برگردد 👆</div></div><div class='a-face back'><div class='a-fa big'>" + esc(v.fa) + "</div><div class='a-en' dir='ltr'>“" + esc(v.exEn) + "”</div></div></div></div><div class='a-row'><button class='a-btn ok' onclick='LF.know(1)'>بلدم ✅</button><button class='a-btn ghost' onclick='LF.know(0)'>هنوز نه 🔁</button></div><div class='a-say'><b>🎤 جمله اول داستان را بلند بخوان:</b><div class='a-en' dir='ltr'>“" + esc(u.storyEn.split(".")[0]) + ".”</div><div class='a-row'><button class='a-btn ghost' onclick='LF.speakStory()'>🔊 گوش بده</button></div></div></div>";
    }
    return h + "</div>";
  }

  /* ----- flashcards ----- */
  var fc = { list: [], i: 0, flipped: false, filter: "all", streak: 0 };
  function fcBuild(filter) {
    fc.filter = filter; fc.list = shuffle(allWords(filter === "all" ? null : filter)); fc.i = 0; fc.flipped = false;
  }
  function vFlash() {
    if (!fc.list.length) fcBuild("all");
    var c = fc.list[fc.i % fc.list.length];
    var h = '<h2 class="a-title center">🃏 فلش‌کارت هوشمند</h2><p class="a-sub center">بزن تا برگردد • بلدی ← امتیاز • سخته ← دوباره می‌بینی</p><div class="a-row center wrap">' + "<button class='a-mini" + (fc.filter === "all" ? " on" : "") + "' onclick='LF.fcFilter(\"all\")'>🌍 همه</button>" + BOOKS.map(function (b) { return "<button class='a-mini" + (fc.filter === b.slug ? " on" : "") + "' onclick='LF.fcFilter(\"" + b.slug + "\")'>" + esc(b.titleFa) + "</button>"; }).join("") + "</div>";
    h += "<div class='a-fc-top'><span>کارت " + (fc.i + 1) + " از " + fc.list.length + "</span><span>🔥 " + fc.streak + "</span><span>⭐ " + getXP() + "</span></div>";
    h += "<div class='a-flip big" + (fc.flipped ? " on" : "") + "' onclick='LF.fcFlip()'><div class='a-flip-in'><div class='a-face front'><div style='font-size:64px'>" + c.emoji + "</div><div class='a-en xl'>" + esc(c.en) + "</div><div class='a-sub2'>" + esc(c.ph || "") + " • " + esc(c.book) + "</div><button class='a-mini light' onclick='event.stopPropagation();LF.speak(\"" + esc(c.en).replace(/"/g, "&quot;") + "\",\"en-US\")'>🇺🇸 پخش</button></div><div class='a-face back'><div class='a-fa xl'>" + esc(c.fa) + "</div><div class='a-en' dir='ltr'>“" + esc(c.exEn) + "”</div></div></div></div>";
    h += "<div class='a-row'><button class='a-btn bad' onclick='LF.fcMark(0)'>😅 سخته</button><button class='a-btn ok' onclick='LF.fcMark(1)'>😎 بلدم! (+۵)</button></div>";
    return h;
  }

  /* ----- games ----- */
  var gm = { game: "scramble", i: 0, guess: "", msg: "", words: [], memOpen: [], memDone: [], moves: 0, score: 0, time: 30, timer: null, opts: [] };
  function gmWords() { if (!gm.words.length) gm.words = shuffle(allWords()).slice(0, 12); return gm.words; }
  function vGames() {
    gmWords();
    var tabs = [["scramble", "🧩 به‌هم‌ریخته"], ["memory", "🧠 حافظه"], ["spelling", "✍️ املا"], ["speed", "⚡ سرعتی"]];
    var h = '<h2 class="a-title center">🎮 پارک بازی واژگان</h2><p class="a-sub center">بازی کن، XP جمع کن! ⭐ ' + getXP() + '</p><div class="a-tabs">' + tabs.map(function (t) { return "<button class='a-tab" + (gm.game === t[0] ? " on" : "") + "' onclick='LF.game(\"" + t[0] + "\")'>" + t[1] + "</button>"; }).join("") + "</div>";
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
  function vDict() {
    var q = dictQ.trim().toLowerCase();
    var all = allWords();
    var res = all.filter(function (v) { return !q || v.en.toLowerCase().indexOf(q) > -1 || v.fa.indexOf(dictQ.trim()) > -1; }).slice(0, 60);
    var h = '<h2 class="a-title center">📖 دیکشنری تصویری</h2><p class="a-sub center">۲۸۸ واژه هر ۶ کتاب — فارسی یا انگلیسی جست‌وجو کن</p><input class="a-in wide" placeholder="مثل apple یا سیب..." value="' + esc(dictQ) + '" oninput=\'LF.dict(this.value)\'/><p class="a-sub center">' + res.length + " واژه</p><div class='a-grid3'>";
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

  /* ---------- router ---------- */
  function route() {
    var hsh = location.hash || "#/";
    var parts = hsh.replace(/^#\/?/, "").split("/");
    var name = parts[0] || "";
    if (!app) return;
    var html = "", title = "";
    // reset per-route transient state
    if (name === "learn") {
      var lp = (parts[1] || "0_1").split("_");
      var lv = parseInt(lp[0], 10) || 0, ps = parseInt(lp[1], 10) || 1;
      if (lessonState._k !== lv + "_" + ps) { lessonState = { tab: "vocab", qi: 0, picked: null, score: 0, finished: false, fi: 0, flipped: false, showFa: true, _k: lv + "_" + ps }; }
      html = vLearn(lv, ps); title = "درس";
    }
    else if (name === "books") { html = vBooks(); }
    else if (name === "book") { html = vBookDetail(parts[1] || ""); }
    else if (name === "flashcards") { html = vFlash(); }
    else if (name === "games") { html = vGames(); }
    else if (name === "dictionary") { html = vDict(); }
    else if (name === "placement") { html = vPlace(); }
    else { html = vHome(); }
    showApp(html);
    try { if (window.scrollTo) { try { window.scrollTo({ top: 0 }); } catch (e2) { window.scrollTo(0, 0); } } } catch (e) {}
  }

  function showLanding() {
    landingEls.forEach(function (el) { el.style.display = ""; });
    if (app) app.style.display = "none";
    var nav = $("#app-nav");
    if (nav) nav.style.display = "none";
  }
  function showApp(html) {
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
    speakStory: function () {
      var hsh = location.hash.replace(/^#\/?/, "").split("/");
      if (hsh[0] !== "learn") return;
      var lp = (hsh[1] || "0_1").split("_");
      var f = findUnit(parseInt(lp[0], 10) || 0, parseInt(lp[1], 10) || 1);
      if (f) speak(f.unit.storyEn);
    },
    speakStoryEx: function (t) { speak(t); },
    toggleFa: function () { lessonState.showFa = !lessonState.showFa; rerender(); },
    tab: function (t) { lessonState.tab = t; lessonState.picked = null; rerender(); },
    answer: function (idx) {
      if (lessonState.picked !== null) return;
      lessonState.picked = idx;
      var hsh = location.hash.replace(/^#\/?/, "").split("/");
      var lp = (hsh[1] || "0_1").split("_");
      var f = findUnit(parseInt(lp[0], 10) || 0, parseInt(lp[1], 10) || 1);
      if (f && idx === f.unit.questions[lessonState.qi].answer) { lessonState.score++; addXP(10); }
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
    retryQ: function () { lessonState.qi = 0; lessonState.score = 0; lessonState.picked = null; lessonState.finished = false; rerender(); },
    flip: function () { lessonState.flipped = !lessonState.flipped; rerender(); },
    know: function (k) { if (k) addXP(5); lessonState.fi++; lessonState.flipped = false; rerender(); },
    fcFilter: function (f) { fcBuild(f); rerender(); },
    fcFlip: function () { fc.flipped = !fc.flipped; rerender(); },
    fcMark: function (ok) { if (ok) { addXP(5); fc.streak++; } else fc.streak = 0; fc.i++; fc.flipped = false; rerender(); },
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
    speedPick: function (o) {
      var w = gm.words[gm.i % gm.words.length];
      if (o === w.fa) { gm.score++; addXP(5); }
      gm.i++; rerender();
    },
    speedReset: function () { gm.score = 0; gm.i = 0; gm.time = 30; gm.opts = []; speedTick(); rerender(); },
    dict: function (v) { dictQ = v; rerender(); var inp = $(".a-in.wide"); if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); } },
    plPick: function (i) { pl.picked = i; rerender(); },
    plNext: function () {
      var qs = plQs();
      if (pl.picked === qs[pl.i].q.answer) { pl.score++; addXP(5); }
      if (pl.i + 1 >= qs.length) { pl.done = true; addXP(40); } else { pl.i++; pl.picked = null; }
      rerender();
    },
    plReset: function () { pl.i = 0; pl.picked = null; pl.score = 0; pl.done = false; rerender(); }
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
    app = document.getElementById("app-view");
    landingEls = Array.prototype.slice.call(document.querySelectorAll(".landing-only"));
    // XP badge in nav
    window.addEventListener("hashchange", route);
    fcBuild("all");
    gm.words = shuffle(allWords()).slice(0, 12);
    route();
  });
})();

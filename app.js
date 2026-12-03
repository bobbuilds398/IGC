(function () {
  "use strict";

  var CATS = window.QUIZ_CATEGORIES || [];
  var ALL = window.QUIZ_QUESTIONS || [];
  var COUNTS = [10, 20, 40, 0]; // 0 = toutes
  var LETTERS = ["1", "2", "3", "4", "5", "6"];

  var GLOSSARY = window.QUIZ_GLOSSARY || {};

  var $ = function (id) { return document.getElementById(id); };

  // ---------- Acronymes : sens entre parenthèses ----------
  function norm(s) {
    return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }
  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"); }
  var acronymRe = (function () {
    var keys = Object.keys(GLOSSARY).sort(function (a, b) { return b.length - a.length; });
    if (!keys.length) return null;
    return new RegExp("(?<![\\p{L}\\p{N}_.\\-/])(" + keys.map(escapeRe).join("|") + ")(?![\\p{L}\\p{N}_\\-/])", "gu");
  })();
  // Le texte donne-t-il déjà le sens de ce sigle juste à côté ?
  // Cas couverts : « Sens complet (SIGLE) », « SIGLE (sens complet) », « SIGLE signifie sens complet ».
  function covers(chunk, meaning) {
    var win = norm(chunk);
    var words = norm(meaning.split(",")[0]).split(/[^a-z0-9]+/).filter(function (w) { return w.length > 3; });
    if (!words.length) return false;
    var hits = words.filter(function (w) { return win.indexOf(w) !== -1; }).length;
    return hits / words.length >= 0.6;
  }
  function alreadyExplained(text, index, len, meaning) {
    var before = text.slice(Math.max(0, index - meaning.length - 5), index);
    var after = text.slice(index + len);
    if (/\(\s*$/.test(before) && covers(before, meaning)) return true;
    if (/^\s*(\(|:|=|signifie|désigne|veut dire|est l'acronyme|correspond)/i.test(after) && covers(after.slice(0, 160), meaning)) return true;
    return false;
  }
  // Renvoie un fragment DOM où chaque sigle est suivi de son sens entre parenthèses.
  function withAcronyms(text, q, skip) {
    var frag = document.createDocumentFragment();
    if (!text) return frag;
    if (skip === true || !acronymRe) { frag.appendChild(document.createTextNode(text)); return frag; }
    var local = (q && q.glossary) || {};
    var last = 0;
    text.replace(acronymRe, function (m, key, offset) {
      var meaning = local[key] || GLOSSARY[key];
      if (!meaning || (skip && skip.indexOf(key) !== -1) || alreadyExplained(text, offset, m.length, meaning)) return m;
      frag.appendChild(document.createTextNode(text.slice(last, offset + m.length)));
      var span = document.createElement("span");
      span.className = "acr";
      span.textContent = " (" + meaning + ")";
      frag.appendChild(span);
      last = offset + m.length;
      return m;
    });
    frag.appendChild(document.createTextNode(text.slice(last)));
    return frag;
  }
  function fill(el, text, q, skip) {
    el.textContent = "";
    el.appendChild(withAcronyms(text, q, skip));
  }
  // Dans l'énoncé et les propositions, on ne donne pas le sens quand il serait la réponse.
  function stemSkip(q) {
    return q.category === "acronymes" ? true : (q.no_expand || null);
  }
  var state = {
    selectedCats: CATS.map(function (c) { return c.id; }),
    count: 20,
    queue: [],
    index: 0,
    picked: [],
    answered: false,
    results: [] // {q, ok, picked}
  };

  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key));
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function show(name) {
    ["home", "quiz", "result"].forEach(function (s) {
      $("screen-" + s).hidden = s !== name;
    });
    $("btn-home").hidden = name === "home";
    if (name === "home") { $("progress-label").textContent = ""; setBar(0); }
    window.scrollTo(0, 0);
  }

  function setBar(ratio) { $("progress-bar").style.width = Math.round(ratio * 100) + "%"; }

  // ---------- Accueil ----------
  function renderHome() {
    var saved = store("igc-prefs");
    if (saved && Array.isArray(saved.cats)) {
      state.selectedCats = saved.cats.filter(function (id) {
        return CATS.some(function (c) { return c.id === id; });
      });
      if (typeof saved.count === "number") state.count = saved.count;
    }
    var list = $("category-list");
    list.innerHTML = "";
    CATS.forEach(function (c) {
      var n = ALL.filter(function (q) { return q.category === c.id; }).length;
      var label = document.createElement("label");
      label.className = "card";
      var box = document.createElement("input");
      box.type = "checkbox";
      box.checked = state.selectedCats.indexOf(c.id) !== -1;
      box.addEventListener("change", function () {
        if (box.checked) state.selectedCats.push(c.id);
        else state.selectedCats = state.selectedCats.filter(function (x) { return x !== c.id; });
        label.classList.toggle("selected", box.checked);
        updateStart();
      });
      label.classList.toggle("selected", box.checked);
      var txt = document.createElement("div");
      txt.innerHTML = "<strong></strong><span></span>";
      txt.querySelector("strong").textContent = c.title + " (" + n + ")";
      txt.querySelector("span").textContent = c.description;
      label.appendChild(box);
      label.appendChild(txt);
      list.appendChild(label);
    });

    var chips = $("count-list");
    chips.innerHTML = "";
    COUNTS.forEach(function (n) {
      var b = document.createElement("button");
      b.className = "chip" + (state.count === n ? " selected" : "");
      b.textContent = n === 0 ? "Toutes" : String(n);
      b.addEventListener("click", function () {
        state.count = n;
        Array.prototype.forEach.call(chips.children, function (el) { el.classList.remove("selected"); });
        b.classList.add("selected");
      });
      chips.appendChild(b);
    });

    var best = store("igc-best");
    $("best-score").textContent = best ? "Dernier score : " + best.score + " / " + best.total + " (" + best.date + ")" : "";
    updateStart();
  }

  function updateStart() {
    $("btn-start").disabled = state.selectedCats.length === 0;
  }

  function start(questions) {
    store("igc-prefs", { cats: state.selectedCats, count: state.count });
    var pool = questions || ALL.filter(function (q) { return state.selectedCats.indexOf(q.category) !== -1; });
    var doShuffle = $("opt-shuffle").checked;
    if (doShuffle) pool = shuffle(pool);
    if (!questions && state.count > 0) pool = pool.slice(0, state.count);
    state.queue = pool.map(function (q) {
      var order = q.options.map(function (_, i) { return i; });
      if (doShuffle) order = shuffle(order);
      return { q: q, order: order };
    });
    state.index = 0;
    state.results = [];
    if (!state.queue.length) return;
    show("quiz");
    renderQuestion();
  }

  // ---------- Question ----------
  function renderQuestion() {
    var item = state.queue[state.index];
    var q = item.q;
    state.picked = [];
    state.answered = false;
    $("progress-label").textContent = (state.index + 1) + " / " + state.queue.length;
    setBar(state.index / state.queue.length);
    $("q-theme").textContent = q.theme || "";
    fill($("q-text"), q.question, q, stemSkip(q));
    $("q-multi").hidden = q.answers.length < 2 || /plusieurs réponses/i.test(q.question);
    var ol = $("q-options");
    ol.innerHTML = "";
    item.order.forEach(function (orig, pos) {
      var li = document.createElement("li");
      li.className = "option";
      li.setAttribute("role", "button");
      li.tabIndex = 0;
      li.dataset.orig = orig;
      li.innerHTML = '<span class="num"></span><span class="body"><span class="label"></span></span>';
      li.querySelector(".num").textContent = LETTERS[pos];
      fill(li.querySelector(".label"), q.options[orig], q, stemSkip(q));
      var toggle = function () {
        if (state.answered) return;
        var k = state.picked.indexOf(orig);
        if (k === -1) state.picked.push(orig); else state.picked.splice(k, 1);
        li.classList.toggle("picked", k === -1);
        $("btn-validate").disabled = state.picked.length === 0;
      };
      li.addEventListener("click", toggle);
      li.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
      });
      ol.appendChild(li);
    });
    $("q-feedback").hidden = true;
    $("btn-validate").hidden = false;
    $("btn-validate").disabled = true;
    $("btn-next").hidden = true;
    window.scrollTo(0, 0);
  }

  function validate() {
    var item = state.queue[state.index];
    var q = item.q;
    state.answered = true;
    var ok = q.answers.length === state.picked.length &&
      q.answers.every(function (a) { return state.picked.indexOf(a) !== -1; });
    state.results.push({ q: q, ok: ok, picked: state.picked.slice() });

    Array.prototype.forEach.call($("q-options").children, function (li) {
      var orig = Number(li.dataset.orig);
      var isAns = q.answers.indexOf(orig) !== -1;
      var isPicked = state.picked.indexOf(orig) !== -1;
      li.classList.add("locked");
      li.classList.remove("picked");
      var tag = "";
      if (isAns && isPicked) { li.classList.add("correct"); tag = "Bonne réponse"; }
      else if (isAns) { li.classList.add("missed"); tag = "Bonne réponse non cochée"; }
      else if (isPicked) { li.classList.add("wrong"); tag = "Mauvaise réponse"; }
      var body = li.querySelector(".body");
      if (tag) {
        var t = document.createElement("span");
        t.className = "tag why";
        t.textContent = tag;
        body.insertBefore(t, body.firstChild);
      }
      var why = (q.options_explanations || [])[orig];
      if (why) {
        var w = document.createElement("span");
        w.className = "why";
        w.appendChild(withAcronyms(why, q));
        body.appendChild(w);
      }
    });

    var v = $("q-verdict");
    v.textContent = ok ? "Bonne réponse" : "Pas tout à fait";
    v.className = "verdict " + (ok ? "ok" : "ko");
    fill($("q-explanation"), q.explanation || "", q);
    fill($("q-source"), q.source ? "Source : " + q.source : "", q);
    $("q-feedback").hidden = false;
    $("btn-validate").hidden = true;
    $("btn-next").hidden = false;
    $("btn-next").textContent = state.index + 1 < state.queue.length ? "Question suivante" : "Voir le résultat";
    setBar((state.index + 1) / state.queue.length);
  }

  function next() {
    state.index++;
    if (state.index < state.queue.length) renderQuestion();
    else renderResult();
  }

  // ---------- Résultat ----------
  function renderResult() {
    var good = state.results.filter(function (r) { return r.ok; }).length;
    var total = state.results.length;
    $("r-score").textContent = good + " / " + total;
    $("r-detail").textContent = Math.round((good / total) * 100) + " % de bonnes réponses";
    store("igc-best", { score: good, total: total, date: new Date().toLocaleDateString("fr-FR") });
    var wrong = state.results.filter(function (r) { return !r.ok; });
    var ol = $("r-wrong");
    ol.innerHTML = "";
    wrong.forEach(function (r) {
      var li = document.createElement("li");
      var p = document.createElement("div");
      p.appendChild(withAcronyms(r.q.question, r.q, stemSkip(r.q)));
      var a = document.createElement("div");
      a.className = "ans";
      a.appendChild(withAcronyms("Réponse : " + r.q.answers.map(function (i) { return r.q.options[i]; }).join(" ; "), r.q, stemSkip(r.q)));
      li.appendChild(p);
      li.appendChild(a);
      ol.appendChild(li);
    });
    $("r-wrong-title").hidden = wrong.length === 0;
    $("btn-retry-wrong").hidden = wrong.length === 0;
    show("result");
    $("progress-label").textContent = "Terminé";
    setBar(1);
  }

  // ---------- Événements ----------
  $("btn-start").addEventListener("click", function () { start(); });
  $("btn-validate").addEventListener("click", validate);
  $("btn-next").addEventListener("click", next);
  $("btn-home").addEventListener("click", function () { renderHome(); show("home"); });
  $("btn-restart").addEventListener("click", function () { renderHome(); show("home"); });
  $("btn-retry-wrong").addEventListener("click", function () {
    start(state.results.filter(function (r) { return !r.ok; }).map(function (r) { return r.q; }));
  });

  renderHome();
  show("home");
})();

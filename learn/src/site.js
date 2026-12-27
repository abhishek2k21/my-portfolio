(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");
  var topBar = document.querySelector(".top");

  function esc(value) {
    return String(value).replace(/[&<>"]/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch];
    });
  }

  function syncTopHeight() {
    if (!topBar) return;
    var h = Math.ceil(topBar.getBoundingClientRect().height || topBar.offsetHeight || 68);
    if (h > 0) root.style.setProperty("--top-h", h + "px");
  }
  syncTopHeight();
  window.addEventListener("resize", syncTopHeight, { passive: true });
  if ("ResizeObserver" in window && topBar) {
    new ResizeObserver(syncTopHeight).observe(topBar);
  }

  function findScrollAnchor(container) {
    if (!container) return null;
    var nodes = container.querySelectorAll("h1, h2, h3, h4, p, li, figure, table, details, blockquote");
    var best = null;
    var bestDist = Infinity;
    var targetY = 88;
    for (var i = 0; i < nodes.length; i++) {
      var rect = nodes[i].getBoundingClientRect();
      if (rect.height === 0 && rect.width === 0) continue;
      if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
      var dist = Math.abs(rect.top - targetY);
      if (dist < bestDist) {
        bestDist = dist;
        best = { node: nodes[i], top: rect.top };
      }
    }
    return best;
  }

  function preserveLayoutScroll(mutate) {
    var startY = window.scrollY || root.scrollTop || 0;
    if (startY < 8) {
      mutate();
      return;
    }
    var mainEl = document.getElementById("main");
    var anchor = findScrollAnchor(mainEl);
    mutate();
    if (anchor && anchor.node && anchor.node.getClientRects().length) {
      var delta = anchor.node.getBoundingClientRect().top - anchor.top;
      if (Math.abs(delta) > 1) window.scrollBy(0, delta);
      window.requestAnimationFrame(function () {
        var delta2 = anchor.node.getBoundingClientRect().top - anchor.top;
        if (Math.abs(delta2) > 1) window.scrollBy(0, delta2);
      });
    } else {
      window.scrollTo(0, startY);
    }
  }

  function preserveLangScroll(prevLang, nextLang, mutate) {
    var startY = window.scrollY || root.scrollTop || 0;
    if (startY < 8 || prevLang === nextLang) {
      mutate();
      return;
    }
    var oldView = document.querySelector(".doc > .lang-" + prevLang);
    var newView = document.querySelector(".doc > .lang-" + nextLang);
    if (!oldView || !newView) {
      preserveLayoutScroll(mutate);
      return;
    }
    var oldHeads = Array.prototype.slice.call(oldView.querySelectorAll("h2, h3"));
    var oldRect = oldView.getBoundingClientRect();
    var viewOffset = startY - (oldRect.top + startY);
    var ratio = oldRect.height > 0 ? viewOffset / oldRect.height : 0;
    var headIdx = -1;
    var headTop = 0;
    var headFrac = 0;
    for (var i = 0; i < oldHeads.length; i++) {
      var r = oldHeads[i].getBoundingClientRect();
      if (r.top <= 120) {
        headIdx = i;
        headTop = r.top;
      } else {
        break;
      }
    }
    if (headIdx >= 0 && headIdx + 1 < oldHeads.length) {
      var curY = oldHeads[headIdx].getBoundingClientRect().top;
      var nxtY = oldHeads[headIdx + 1].getBoundingClientRect().top;
      if (nxtY > curY + 10) headFrac = (96 - curY) / (nxtY - curY);
    }
    mutate();
    var newHeads = Array.prototype.slice.call(newView.querySelectorAll("h2, h3"));
    if (headIdx >= 0 && headIdx < newHeads.length) {
      if (Math.abs(headTop) <= 140 || headIdx + 1 >= newHeads.length || newHeads.length !== oldHeads.length) {
        var newR = newHeads[headIdx].getBoundingClientRect();
        window.scrollBy(0, newR.top - headTop);
      } else {
        var cTop = newHeads[headIdx].getBoundingClientRect().top + (window.scrollY || 0);
        var nTop = newHeads[headIdx + 1].getBoundingClientRect().top + (window.scrollY || 0);
        var targetScroll = cTop + Math.max(0, Math.min(1, headFrac)) * (nTop - cTop) - 96;
        window.scrollTo(0, Math.max(0, targetScroll));
      }
    } else {
      var newRect = newView.getBoundingClientRect();
      var newTopDoc = newRect.top + (window.scrollY || 0);
      window.scrollTo(0, Math.max(0, newTopDoc + ratio * newRect.height));
    }
  }

  function isDark() {
    return root.getAttribute("data-theme") === "dark";
  }

  function paintToggle() {
    if (!toggle) return;
    var dark = isDark();
    var english = root.getAttribute("data-lang") === "en";
    toggle.removeAttribute("aria-pressed");
    var off = english ? toggle.getAttribute("data-en-off") : toggle.getAttribute("data-hi-off");
    var on = english ? toggle.getAttribute("data-en-on") : toggle.getAttribute("data-hi-on");
    toggle.textContent = dark ? (on || "Light mode") : (off || "Dark mode");
    toggle.setAttribute(
      "aria-label",
      dark
        ? (english ? "Switch to light mode" : "Roshni mode chalu karo")
        : (english ? "Switch to dark mode" : "Andhera mode chalu karo")
    );
  }

  paintToggle();

  function paintLang() {
    var english = root.getAttribute("data-lang") === "en";
    root.lang = english ? "en" : "hi-Latn";
    var title = root.getAttribute(english ? "data-title-en" : "data-title-hi");
    if (title) document.title = title;
    var desc = document.querySelector('meta[name="description"]');
    var descText = root.getAttribute(english ? "data-desc-en" : "data-desc-hi");
    if (desc && descText) desc.setAttribute("content", descText);
    function setMeta(selector, value) {
      var node = document.querySelector(selector);
      if (node && value) node.setAttribute("content", value);
    }
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', descText);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', descText);
    document.querySelectorAll("[data-lang-set]").forEach(function (button) {
      var on = button.getAttribute("data-lang-set") === (english ? "en" : "hi");
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  paintLang();
  document.querySelectorAll("[data-lang-set]").forEach(function (button) {
    button.addEventListener("click", function () {
      var prev = root.getAttribute("data-lang") === "en" ? "en" : "hi";
      var next = button.getAttribute("data-lang-set");
      preserveLangScroll(prev, next, function () {
        if (next === "en") root.setAttribute("data-lang", "en");
        else root.removeAttribute("data-lang");
        try {
          localStorage.setItem("learn-lang", next);
        } catch (error) {
          /* the toggle still applies for this page */
        }
        paintLang();
        paintToggle();
        paintReading();
        if (typeof paintDone === "function") paintDone();
        document.querySelectorAll("[data-placeholder-en]").forEach(function (field) {
          var englishNow = root.getAttribute("data-lang") === "en";
          field.setAttribute("placeholder", field.getAttribute(englishNow ? "data-placeholder-en" : "data-placeholder-hi") || "");
        });
        if (typeof window.__learnRerender === "function") window.__learnRerender();
        if (typeof window.__learnRenderQuiz === "function") window.__learnRenderQuiz();
        syncTopHeight();
      });
    });
  });

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = isDark() ? "light" : "dark";
      if (next === "dark") root.setAttribute("data-theme", "dark");
      else root.removeAttribute("data-theme");
      try {
        localStorage.setItem("learn-theme", next);
      } catch (error) {
        /* storage can be blocked; the toggle still works for this page */
      }
      paintToggle();
    });
  }

  function englishNow() {
    return root.getAttribute("data-lang") === "en";
  }

  function paintControl(button, on, onKey, offKey) {
    if (!button) return;
    var english = englishNow();
    var key = (english ? "data-en-" : "data-hi-") + (on ? onKey : offKey);
    var label = button.getAttribute(key) || "";
    if (label) button.setAttribute("aria-label", label);
    button.querySelectorAll("span").forEach(function (span) {
      var spanKey = (span.classList.contains("lang-en") ? "data-en-" : "data-hi-") + (on ? onKey : offKey);
      var text = button.getAttribute(spanKey);
      if (text) span.textContent = text;
    });
  }

  function paintReading() {
    var sideBtn = document.querySelector("[data-sidebar-toggle]");
    var focusBtn = document.querySelector("[data-focus-toggle]");
    var hidden = root.classList.contains("sidebar-hidden");
    var focused = !!(document.fullscreenElement || root.classList.contains("focus-reading"));
    if (sideBtn) {
      sideBtn.setAttribute("aria-expanded", hidden ? "false" : "true");
      paintControl(sideBtn, hidden, "show", "hide");
    }
    if (focusBtn) {
      focusBtn.setAttribute("aria-pressed", focused ? "true" : "false");
      paintControl(focusBtn, focused, "exit", "enter");
    }
  }

  paintReading();

  var sideBtn = document.querySelector("[data-sidebar-toggle]");
  if (sideBtn) {
    sideBtn.addEventListener("click", function () {
      preserveLayoutScroll(function () {
        var hidden = !root.classList.contains("sidebar-hidden");
        root.classList.toggle("sidebar-hidden", hidden);
        try {
          localStorage.setItem("learn-sidebar", hidden ? "hidden" : "shown");
        } catch (error) {
          /* the choice still applies on this page */
        }
        paintReading();
      });
    });
  }

  var focusBtn = document.querySelector("[data-focus-toggle]");
  var focusExitFab = null;
  function ensureFocusFab() {
    if (focusExitFab || !document.querySelector(".doc")) return;
    focusExitFab = document.createElement("button");
    focusExitFab.type = "button";
    focusExitFab.className = "focus-exit-fab";
    focusExitFab.textContent = englishNow() ? "Exit focus (Esc)" : "Focus band karo (Esc)";
    focusExitFab.addEventListener("click", leaveFocus);
    document.body.appendChild(focusExitFab);
  }
  function leaveFocus() {
    preserveLayoutScroll(function () {
      root.classList.remove("focus-reading");
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
      paintReading();
      syncTopHeight();
      if (focusBtn) focusBtn.focus({ preventScroll: true });
    });
  }
  if (focusBtn) {
    ensureFocusFab();
    focusBtn.addEventListener("click", function () {
      var on = !!(document.fullscreenElement || root.classList.contains("focus-reading"));
      if (on) {
        leaveFocus();
        return;
      }
      preserveLayoutScroll(function () {
        if (focusExitFab) focusExitFab.textContent = englishNow() ? "Exit focus (Esc)" : "Focus band karo (Esc)";
        root.classList.add("focus-reading");
        paintReading();
        if (focusExitFab) focusExitFab.focus({ preventScroll: true });
      });
    });
  }
  document.addEventListener("fullscreenchange", function () {
    if (!document.fullscreenElement) {
      preserveLayoutScroll(function () {
        root.classList.remove("focus-reading");
        paintReading();
        syncTopHeight();
      });
    } else {
      paintReading();
    }
  });

  var menu = document.querySelector("[data-nav-toggle]");
  var sidebar = document.getElementById("sidebar");
  var backdrop = document.querySelector("[data-backdrop]");

  function setOpen(open) {
    if (!sidebar) return;
    if (open) {
      syncTopHeight();
      sidebar.scrollTop = 0;
    }
    sidebar.classList.toggle("is-open", open);
    if (backdrop) backdrop.hidden = !open;
    if (menu) menu.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("nav-open", open);
  }

  if (menu && sidebar) {
    menu.addEventListener("click", function () {
      setOpen(!sidebar.classList.contains("is-open"));
    });
    if (backdrop) {
      backdrop.addEventListener("click", function () {
        setOpen(false);
      });
    }
    sidebar.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      if (document.fullscreenElement || root.classList.contains("focus-reading")) leaveFocus();
      setOpen(false);
    });
  }

  function copyTextFallback(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    var fig = button.closest("figure");
    var cap = fig ? fig.querySelector(".code__lang") : null;
    var blockName = cap ? cap.textContent.trim() : "code";
    button.setAttribute("aria-label", "Copy " + blockName);
    button.addEventListener("click", function () {
      var code = fig ? fig.querySelector("code") : null;
      var text = code ? code.textContent : "";
      var english = root.getAttribute("data-lang") === "en";
      var original = button.textContent;
      function done() {
        button.textContent = english ? "Copied" : "Copy ho gaya";
        button.classList.add("is-copied");
        window.setTimeout(function () {
          button.textContent = original;
          button.classList.remove("is-copied");
        }, 1200);
      }
      function fail() {
        button.textContent = english ? "Copy failed" : "Copy nahi hua";
        window.setTimeout(function () {
          button.textContent = original;
        }, 1500);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          if (copyTextFallback(text)) done();
          else fail();
        });
      } else if (copyTextFallback(text)) {
        done();
      } else {
        fail();
      }
    });
  });

  var speakRate = 1;

  function speakSupported() {
    return typeof window.speechSynthesis !== "undefined" && typeof window.SpeechSynthesisUtterance !== "undefined";
  }

  function pickVoice(lang) {
    var voices = window.speechSynthesis.getVoices() || [];
    var want = String(lang || "en-US").toLowerCase();
    var exact = null;
    var loose = null;
    voices.forEach(function (voice) {
      var name = String(voice.lang || "").toLowerCase();
      if (name === want) exact = voice;
      else if (!loose && name.indexOf(want.split("-")[0]) === 0) loose = voice;
    });
    return exact || loose;
  }

  document.querySelectorAll("[data-speak-box]").forEach(function (box) {
    var note = box.querySelector("[data-speak-note]");
    if (!speakSupported()) {
      box.setAttribute("data-speak-unsupported", "true");
      if (note) note.hidden = false;
      box.querySelectorAll("button").forEach(function (button) {
        button.disabled = true;
      });
      return;
    }
    box.querySelectorAll("[data-speak-rate]").forEach(function (button) {
      button.addEventListener("click", function () {
        speakRate = Number(button.getAttribute("data-speak-rate")) || 1;
        box.querySelectorAll("[data-speak-rate]").forEach(function (other) {
          other.setAttribute("aria-pressed", other === button ? "true" : "false");
        });
      });
    });
    box.querySelectorAll("[data-speak]").forEach(function (button) {
      button.addEventListener("click", function () {
        var text = button.getAttribute("data-text") || "";
        if (!text) return;
        window.speechSynthesis.cancel();
        var utter = new window.SpeechSynthesisUtterance(text);
        var lang = button.getAttribute("data-voice") || "en-US";
        utter.lang = lang;
        utter.rate = speakRate;
        var voice = pickVoice(lang);
        if (voice) utter.voice = voice;
        button.setAttribute("aria-pressed", "true");
        utter.onend = function () {
          button.setAttribute("aria-pressed", "false");
        };
        utter.onerror = function () {
          button.setAttribute("aria-pressed", "false");
          if (note) note.hidden = false;
        };
        window.speechSynthesis.speak(utter);
      });
    });
  });

  var DONE_KEY = "learn-done";
  var SR_KEY = "learn-sr";
  var SR_DAYS = [1, 3, 7];

  function readSr() {
    try {
      var raw = localStorage.getItem(SR_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch (error) {
      return {};
    }
  }

  function writeSr(map) {
    try {
      localStorage.setItem(SR_KEY, JSON.stringify(map));
    } catch (error) {
      /* ignore storage errors */
    }
  }

  function scheduleSr(id, advance) {
    if (!id) return null;
    var map = readSr();
    var now = Date.now();
    var cur = map[id];
    var stage = 0;
    if (cur && typeof cur.stage === "number") {
      if (advance && now >= (cur.dueAt || 0)) {
        stage = Math.min(SR_DAYS.length, cur.stage + 1);
      } else {
        stage = cur.stage;
      }
    }
    var days = stage < SR_DAYS.length ? SR_DAYS[stage] : 14;
    map[id] = {
      stage: stage,
      lastAt: now,
      dueAt: now + days * 86400000
    };
    writeSr(map);
    return map[id];
  }

  function removeSr(id) {
    var map = readSr();
    if (map[id]) {
      delete map[id];
      writeSr(map);
    }
  }

  function readDone() {
    try {
      var raw = localStorage.getItem(DONE_KEY);
      if (!raw) return [];
      var parsed = JSON.parse(raw);
      var list = [];
      if (Array.isArray(parsed)) list = parsed;
      else if (parsed && typeof parsed === "object") {
        Object.keys(parsed).forEach(function (key) {
          if (parsed[key]) list.push(key);
        });
      }
      var changed = !Array.isArray(parsed);
      var seen = {};
      var out = [];
      list.forEach(function (id) {
        if (typeof id !== "string" || !id) return;
        var next = id;
        if (next.indexOf("/") === -1) {
          next = "java-core/" + next;
          changed = true;
        }
        if (!seen[next]) {
          seen[next] = true;
          out.push(next);
        }
      });
      if (changed) writeDone(out);
      return out;
    } catch (error) {
      return [];
    }
  }

  function writeDone(list) {
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify(list));
    } catch (error) {
      /* the tick still updates on this page */
    }
  }

  function setDone(id, on) {
    var list = readDone();
    var at = list.indexOf(id);
    if (on && at === -1) list.push(id);
    if (!on && at !== -1) list.splice(at, 1);
    if (on) scheduleSr(id, false);
    else removeSr(id);
    writeDone(list);
    paintDone();
  }

  function coursePath(id) {
    var node = document.querySelector('script[data-course-path="' + id + '"]');
    if (!node) return [];
    try {
      var path = JSON.parse(node.textContent || "[]");
      return Array.isArray(path) ? path : [];
    } catch (error) {
      return [];
    }
  }

  function paintDone() {
    var done = readDone();
    var english = root.getAttribute("data-lang") === "en";
    document.querySelectorAll("[data-chapter-link]").forEach(function (link) {
      var on = done.indexOf(link.getAttribute("data-chapter-link")) !== -1;
      link.classList.toggle("is-done", on);
    });
    document.querySelectorAll("[data-done-status]").forEach(function (node) {
      var on = done.indexOf(node.getAttribute("data-chapter")) !== -1;
      node.classList.toggle("is-done", on);
    });
    document.querySelectorAll("[data-course-progress]").forEach(function (node) {
      var ids = (node.getAttribute("data-chapters") || "").split(",").filter(Boolean);
      var count = ids.filter(function (id) { return done.indexOf(id) !== -1; }).length;
      var hi = count + " / " + ids.length + " ho gaye";
      var en = count + " / " + ids.length + " done";
      node.innerHTML = english
        ? '<span class="lang-en">' + en + "</span>"
        : '<span class="lang-hi">' + hi + "</span>";
      var meter = node.nextElementSibling && node.nextElementSibling.querySelector("[data-course-meter]");
      if (meter) {
        var pct = ids.length ? Math.round((count / ids.length) * 100) : 0;
        meter.style.width = pct + "%";
        meter.parentElement.setAttribute("aria-valuenow", String(count));
      }
    });
    document.querySelectorAll("[data-continue-course]").forEach(function (cont) {
      var path = coursePath(cont.getAttribute("data-continue-course"));
      if (!path.length) return;
      var next = path.filter(function (item) { return done.indexOf(item.id) === -1; })[0] || path[path.length - 1];
      if (!next) return;
      cont.setAttribute("href", next.href);
      var label = cont.querySelector(english ? ".lang-en" : ".lang-hi");
      if (label && (next.title || next.titleEn)) {
        label.textContent = english
          ? "Continue: " + (next.titleEn || next.title)
          : "Aage: " + next.title;
      }
      var sr = readSr();
      var now = Date.now();
      var completed = path.filter(function (item) { return done.indexOf(item.id) !== -1; });
      var due = completed.filter(function (item) {
        var entry = sr[item.id];
        return entry && entry.dueAt && now >= entry.dueAt;
      });
      var row = cont.closest(".continue-row");
      if (row) {
        var box = row.parentElement.querySelector("[data-sr-box]");
        if (!completed.length) {
          if (box) box.remove();
        } else {
          if (!box) {
            box = document.createElement("div");
            box.className = "sr-box";
            box.setAttribute("data-sr-box", "true");
            row.insertAdjacentElement("afterend", box);
          }
          var pick = due[0] || completed[0];
          var pickTitle = esc(english ? (pick.titleEn || pick.title) : pick.title);
          var pickHref = esc(pick.href);
          if (due.length) {
            box.innerHTML =
              '<span class="sr-box__tag">' + (english ? "1-3-7d Review Due (" + due.length + ")" : "1-3-7 din Review Due (" + due.length + ")") + "</span>" +
              '<a class="sr-box__link" href="' + pickHref + '">' +
              (english ? "Recall now: " : "Abhi revise karo: ") + pickTitle + " →</a>";
          } else {
            var soonest = completed
              .map(function (item) { return sr[item.id] && sr[item.id].dueAt ? sr[item.id].dueAt : now + 86400000; })
              .sort(function (a, b) { return a - b; })[0];
            var daysLeft = Math.max(1, Math.ceil((soonest - now) / 86400000));
            box.innerHTML =
              '<span class="sr-box__tag">' + (english ? "1-3-7d Spaced Review" : "1-3-7 din Spaced Review") + "</span>" +
              '<a class="sr-box__link" href="' + pickHref + '">' +
              (english ? "Next review in " + daysLeft + "d · Quick recall: " : "Agla review " + daysLeft + " din me · Quick recall: ") + pickTitle + "</a>";
          }
        }
      }
    });
  }

  paintDone();
  document.querySelectorAll("[data-done-mark]").forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.closest("[data-done-status]").getAttribute("data-chapter");
      setDone(id, true);
    });
  });
  document.querySelectorAll("[data-done-undo]").forEach(function (button) {
    button.addEventListener("click", function () {
      var id = button.closest("[data-done-status]").getAttribute("data-chapter");
      setDone(id, false);
    });
  });

  var headerSearch = document.querySelector("[data-header-search]");
  if (headerSearch) {
    var headerInput = headerSearch.querySelector("[data-header-q]");
    var headerResults = headerSearch.querySelector("[data-header-results]");
    var headerToggle = headerSearch.querySelector("[data-header-search-toggle]");
    var headerClear = headerSearch.querySelector("[data-header-clear]");
    var headerItems = null;
    var headerLoading = false;
    var activeIdx = -1;

    headerResults.setAttribute("role", "listbox");
    headerInput.setAttribute("role", "combobox");
    headerInput.setAttribute("aria-autocomplete", "list");
    headerInput.setAttribute("aria-expanded", "false");

    function closeHeaderResults() {
      headerResults.hidden = true;
      headerResults.innerHTML = "";
      headerInput.setAttribute("aria-expanded", "false");
      headerInput.removeAttribute("aria-activedescendant");
      activeIdx = -1;
    }

    function headerScore(item, tokens) {
      var english = root.getAttribute("data-lang") === "en";
      var title = english ? item.titleEn || item.title : item.title;
      var headings = english ? item.headingsEn || item.headings : item.headings;
      var body = english ? item.summaryEn || item.summary : item.summary || "";
      var matched = 0;
      var points = 0;
      tokens.forEach(function (token) {
        var blob = (title + " " + headings + " " + body).toLowerCase();
        if (blob.indexOf(token) !== -1) {
          matched += 1;
          points += title.toLowerCase().indexOf(token) !== -1 ? 100 : 10;
        }
      });
      return matched ? matched * 1000 + points : -1;
    }

    function headerSnippet(item, tokens) {
      var english = root.getAttribute("data-lang") === "en";
      var headings = String(english ? item.headingsEn || item.headings : item.headings || "");
      var body = String(english ? item.summaryEn || item.summary : item.summary || "");
      var src = body || headings;
      var hMatch = headings.split(/[|·,]/).find(function (part) {
        var low = part.toLowerCase();
        return tokens.some(function (t) { return low.indexOf(t) !== -1; });
      });
      var text = hMatch ? hMatch.trim() : src;
      return text.length > 90 ? text.slice(0, 87) + "..." : text;
    }

    function paintActiveOption() {
      var opts = headerResults.querySelectorAll("a[role='option']");
      var activeId = "";
      opts.forEach(function (opt, i) {
        var on = i === activeIdx;
        opt.classList.toggle("is-active", on);
        opt.setAttribute("aria-selected", on ? "true" : "false");
        if (on) {
          activeId = opt.id || "";
          opt.scrollIntoView({ block: "nearest" });
        }
      });
      if (activeId) headerInput.setAttribute("aria-activedescendant", activeId);
      else headerInput.removeAttribute("aria-activedescendant");
    }

    function showHeader(query) {
      if (headerClear) headerClear.hidden = !query;
      if (!headerItems) return;
      var tokens = query.toLowerCase().split(/[^a-z0-9+]+/).filter(function (word) {
        return word && word.length > 1;
      });
      if (!tokens.length) {
        closeHeaderResults();
        return;
      }
      var ranked = headerItems.map(function (item) {
        return { item: item, score: headerScore(item, tokens) };
      }).filter(function (row) { return row.score >= 0; });
      ranked.sort(function (a, b) { return b.score - a.score; });
      var english = root.getAttribute("data-lang") === "en";
      var rootUrl = headerSearch.getAttribute("data-root") || "";
      activeIdx = -1;
      if (!ranked.length) {
        headerResults.innerHTML =
          '<p class="header-results__empty">' +
          esc(english ? 'No results for "' + query.trim() + '"' : 'Koi result nahi mila: "' + query.trim() + '"') +
          "</p>";
        headerResults.hidden = false;
        headerInput.setAttribute("aria-expanded", "true");
        return;
      }
      headerResults.innerHTML = ranked.slice(0, 8).map(function (row, idx) {
        var title = esc(english ? row.item.titleEn || row.item.title : row.item.title);
        var snip = esc(headerSnippet(row.item, tokens));
        return (
          '<a id="hs-opt-' + idx + '" role="option" aria-selected="false" href="' + esc(rootUrl + row.item.url) + '">' +
          '<span class="header-results__title">' + title + "</span>" +
          (snip ? '<span class="header-results__snippet">' + snip + "</span>" : "") +
          "</a>"
        );
      }).join("");
      headerResults.hidden = false;
      headerInput.setAttribute("aria-expanded", "true");
    }

    function loadHeader() {
      if (headerItems || headerLoading) return;
      headerLoading = true;
      fetch(headerSearch.getAttribute("data-index"))
        .then(function (response) { return response.json(); })
        .then(function (data) {
          headerItems = data;
          headerLoading = false;
          showHeader(headerInput.value || "");
        })
        .catch(function () { headerLoading = false; });
    }

    headerSearch.addEventListener("submit", function (event) {
      event.preventDefault();
      var opts = headerResults.querySelectorAll("a[role='option']");
      var target = activeIdx >= 0 && opts[activeIdx] ? opts[activeIdx] : opts[0];
      if (target && target.href) {
        window.location.href = target.href;
        return;
      }
      var q = (headerInput.value || "").trim();
      var rootUrl = headerSearch.getAttribute("data-root") || "";
      if (q) window.location.href = rootUrl + "search/?q=" + encodeURIComponent(q);
    });

    headerInput.addEventListener("focus", loadHeader);
    headerInput.addEventListener("input", function () {
      loadHeader();
      showHeader(headerInput.value || "");
    });
    headerInput.addEventListener("keydown", function (event) {
      var opts = headerResults.querySelectorAll("a[role='option']");
      if (event.key === "ArrowDown" && opts.length) {
        event.preventDefault();
        activeIdx = (activeIdx + 1) % opts.length;
        paintActiveOption();
      } else if (event.key === "ArrowUp" && opts.length) {
        event.preventDefault();
        activeIdx = activeIdx <= 0 ? opts.length - 1 : activeIdx - 1;
        paintActiveOption();
      } else if (event.key === "Escape") {
        closeHeaderResults();
        headerSearch.classList.remove("is-open");
        if (headerToggle) headerToggle.setAttribute("aria-expanded", "false");
        syncTopHeight();
      }
    });
    if (headerClear) {
      headerClear.addEventListener("click", function () {
        headerInput.value = "";
        closeHeaderResults();
        headerClear.hidden = true;
        headerInput.focus();
      });
    }
    if (headerToggle) {
      headerToggle.addEventListener("click", function () {
        var open = headerSearch.classList.toggle("is-open");
        headerToggle.setAttribute("aria-expanded", open ? "true" : "false");
        syncTopHeight();
        if (open) {
          loadHeader();
          headerInput.focus();
        }
      });
    }
    document.addEventListener("click", function (event) {
      if (!headerSearch.contains(event.target)) {
        closeHeaderResults();
      }
    });
  }

  var form = document.querySelector("[data-search]");
  var input = form ? form.querySelector("input[name='q']") : null;

  if (form) {
    var results = document.querySelector("[data-results]");
    var status = document.querySelector("[data-status]");
    var indexUrl = form.getAttribute("data-index");
    var rootUrl = form.getAttribute("data-root") || "./";
    var items = [];

    function esc(value) {
      return String(value).replace(/[&<>"]/g, function (ch) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch];
      });
    }

    var STOP = { vs: 1, and: 1, the: 1, a: 1, an: 1, of: 1, or: 1, to: 1, in: 1, for: 1 };

    function tokensOf(query) {
      return query.toLowerCase().split(/[^a-z0-9+]+/).filter(function (word) {
        return word && !STOP[word];
      });
    }

    function wordsOf(text) {
      return String(text || "").toLowerCase().split(/[^a-z0-9+]+/).filter(Boolean);
    }

    function hits(token, text) {
      return wordsOf(text).some(function (word) {
        return word.indexOf(token) !== -1;
      });
    }

    function scoreItem(item, tokens) {
      var english = document.documentElement.getAttribute("data-lang") === "en";
      var title = english ? item.titleEn || item.title : item.title;
      var headings = english ? item.headingsEn || item.headings : item.headings;
      var body = (english ? item.summaryEn || item.summary : item.summary || "") + "\n" + (english ? item.textEn || item.text : item.text || "");
      var matched = 0;
      var points = 0;
      tokens.forEach(function (token) {
        if (hits(token, title)) {
          matched += 1;
          points += 100;
        } else if (hits(token, headings)) {
          matched += 1;
          points += 40;
        } else if (hits(token, body)) {
          matched += 1;
          points += 10;
        }
      });
      if (!matched) return -1;
      return matched * 1000 + points;
    }

    function render(query) {
      var raw = query.trim().toLowerCase();
      var tag = "";
      var words = raw;
      if (raw.indexOf("tag:") === 0) {
        tag = raw.slice(4).trim();
        words = "";
      }
      var matched = items.filter(function (item) {
        var tags = (item.tags || []).map(function (t) {
          return String(t).toLowerCase();
        });
        if (tag && tags.indexOf(tag) === -1) return false;
        if (!words) return Boolean(tag);
        return scoreItem(item, tokensOf(words)) >= 0;
      });
      matched.sort(function (a, b) {
        return scoreItem(b, tokensOf(words)) - scoreItem(a, tokensOf(words));
      });

      var english = document.documentElement.getAttribute("data-lang") === "en";
      if (!raw) {
        status.textContent = english
          ? items.length + " notes. Type a word, or tag:jvm."
          : items.length + " notes. Ek shabd likho, ya tag:jvm.";
        results.innerHTML = "";
        return;
      }

      status.textContent = english
        ? matched.length + (matched.length === 1 ? " result" : " results")
        : matched.length + " nateeje";
      results.innerHTML = matched
        .slice(0, 40)
        .map(function (item) {
          var english = document.documentElement.getAttribute("data-lang") === "en";
          var title = english ? item.titleEn || item.title : item.title;
          var summary = english ? item.summaryEn || item.summary : item.summary;
          var kicker = item.kind + (item.section ? " · " + item.section : "");
          return (
            '<li><a href="' +
            esc(rootUrl + item.url) +
            '"><span class="kicker">' +
            esc(kicker) +
            "</span><strong>" +
            esc(title) +
            "</strong><span>" +
            esc(summary || "") +
            "</span></a></li>"
          );
        })
        .join("");
    }

    fetch(indexUrl)
      .then(function (response) {
        if (!response.ok) throw new Error("index");
        return response.json();
      })
      .then(function (data) {
        items = data;
        var params = new URLSearchParams(window.location.search);
        var initial = params.get("q") || "";
        if (!initial && params.get("tag")) initial = "tag:" + params.get("tag");
        if (input && initial) input.value = initial;
        render(input ? input.value : "");
      })
      .catch(function () {
        var english = document.documentElement.getAttribute("data-lang") === "en";
        status.textContent = english ? "Search index could not be loaded." : "Search index load nahi hua.";
      });

    window.__learnRerender = function () {
      render(input ? input.value : "");
    };

    if (input) {
      input.addEventListener("input", function () {
        render(input.value);
      });
    }
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (input) render(input.value);
    });
  }

  window.__learnTrack = function (name, detail) {
    try {
      document.dispatchEvent(new CustomEvent("learn:track", { detail: { name: name, data: detail || {} } }));
      if (typeof window.gtag === "function") window.gtag("event", name, detail || {});
    } catch (error) {
      /* analytics is optional */
    }
  };

  function setupGoalPicker() {
    var picker = document.querySelector("[data-goal-picker]");
    var trackLinks = document.querySelectorAll('.chapter-nav a[href*="#track-"]');

    function revealHashTarget() {
      var hash = window.location.hash;
      trackLinks.forEach(function (link) {
        var href = link.getAttribute("href") || "";
        var match = hash && href.endsWith(hash);
        link.classList.toggle("is-active", !!match);
      });
      if (!hash || hash.indexOf("#track-") !== 0) return;
      var target = document.querySelector(hash);
      if (!target) return;
      var details = target.closest("details.roadmap");
      if (details) details.open = true;
      setTimeout(function () {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 20);
    }

    window.addEventListener("hashchange", revealHashTarget);
    trackLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setTimeout(revealHashTarget, 20);
      });
    });
    if (window.location.hash) revealHashTarget();

    if (!picker) return;
    var buttons = picker.querySelectorAll("[data-goal-set]");
    var foot = picker.querySelector("[data-goal-foot]");
    var summary = picker.querySelector("[data-goal-summary]");
    var start = picker.querySelector("[data-goal-start]");
    var courses = document.querySelectorAll(".home-course[data-track]");
    var trackBlocks = document.querySelectorAll("[data-track-block]");

    function applyGoal(goal, persist) {
      if (persist) {
        try {
          localStorage.setItem("learn-goal", goal);
        } catch (error) {
          /* ignore storage errors */
        }
        window.__learnTrack("goal_select", { goal: goal });
      }
      var activeBtn = null;
      buttons.forEach(function (btn) {
        var on = btn.getAttribute("data-goal-set") === goal;
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        if (on) activeBtn = btn;
      });
      courses.forEach(function (item) {
        if (!goal || goal === "all") {
          item.classList.remove("is-goal-dim", "is-goal-match", "is-goal-hidden");
        } else {
          var match = item.getAttribute("data-track") === goal;
          item.classList.toggle("is-goal-match", match);
          item.classList.toggle("is-goal-hidden", !match);
          item.classList.remove("is-goal-dim");
        }
      });
      trackBlocks.forEach(function (block) {
        if (!goal || goal === "all") {
          block.hidden = false;
        } else {
          block.hidden = block.getAttribute("data-track-block") !== goal;
        }
      });
      if (foot && summary && start) {
        if (goal && goal !== "all" && activeBtn) {
          var english = englishNow();
          summary.textContent = activeBtn.getAttribute(english ? "data-en" : "data-hi") || "";
          start.setAttribute("href", activeBtn.getAttribute("data-goal-href") || "course/");
          foot.hidden = false;
        } else {
          foot.hidden = true;
        }
      }
    }

    var saved = "all";
    try {
      saved = localStorage.getItem("learn-goal") || "all";
    } catch (error) {
      saved = "all";
    }
    applyGoal(saved, false);

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyGoal(btn.getAttribute("data-goal-set") || "all", true);
      });
    });

    document.querySelectorAll("[data-lang-set]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var current = "all";
        try { current = localStorage.getItem("learn-goal") || "all"; } catch (e) { current = "all"; }
        applyGoal(current, false);
      });
    });
  }

  function setupChapterQuiz() {
    var host = document.querySelector("[data-chapter-quiz]");
    if (!host) return;
    var chapterId = host.getAttribute("data-chapter-id") || "";

    function readJson(key, fallback) {
      try {
        var raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (error) {
        return fallback;
      }
    }

    function writeJson(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        /* ignore */
      }
    }

    function localDateKey(offsetDays) {
      var d = new Date(Date.now() + (offsetDays || 0) * 86400000);
      var m = String(d.getMonth() + 1).padStart(2, "0");
      var day = String(d.getDate()).padStart(2, "0");
      return d.getFullYear() + "-" + m + "-" + day;
    }

    function bumpStreak() {
      var today = localDateKey(0);
      var streak = readJson("learn-streak", { count: 0, lastDate: "" });
      if (streak.lastDate === today) return streak.count || 1;
      var yest = localDateKey(-1);
      streak.count = streak.lastDate === yest ? (streak.count || 0) + 1 : 1;
      streak.lastDate = today;
      writeJson("learn-streak", streak);
      return streak.count;
    }

    function seededShuffle(list, seedStr) {
      var arr = list.slice();
      var h = 2166136261;
      for (var i = 0; i < seedStr.length; i++) {
        h ^= seedStr.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      for (var j = arr.length - 1; j > 0; j--) {
        h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
        var k = (h >>> 0) % (j + 1);
        var tmp = arr[j];
        arr[j] = arr[k];
        arr[k] = tmp;
      }
      return arr;
    }

    function snippet(text) {
      return String(text || "").replace(/\s+/g, " ").trim();
    }

    function renderQuiz() {
      var english = englishNow();
      var view = document.querySelector(english ? ".doc > .lang-en" : ".doc > .lang-hi");
      if (!view) {
        host.hidden = true;
        host.innerHTML = "";
        return;
      }
      var qaNodes = Array.prototype.slice.call(view.querySelectorAll("details.qa"));
      if (qaNodes.length < 3) {
        host.hidden = true;
        host.innerHTML = "";
        return;
      }
      host.hidden = false;
      var allAnswers = qaNodes.map(function (node) {
        return snippet((node.querySelector(".qa__a") || {}).textContent || "");
      }).filter(Boolean);
      Array.prototype.forEach.call(view.querySelectorAll("details.answer .answer__body"), function (node) {
        var extra = snippet(node.textContent || "");
        if (extra && allAnswers.indexOf(extra) === -1) allAnswers.push(extra);
      });
      var items = qaNodes.slice(0, 3).map(function (node) {
        var q = (node.querySelector("summary") || {}).textContent || "";
        var a = (node.querySelector(".qa__a") || {}).textContent || "";
        return { q: q.trim(), a: snippet(a) };
      });
      var scores = readJson("learn-quiz-scores", {});
      var attempts = readJson("learn-quiz-attempts", {});
      var savedAttempt = attempts[chapterId] || {};
      var streak = readJson("learn-streak", { count: 0, lastDate: "" });
      var best = scores[chapterId] ? scores[chapterId].best : null;
      var state = { answered: savedAttempt.answered || {}, correct: 0, total: items.length };
      items.forEach(function (item, idx) {
        var ans = state.answered[idx];
        if (ans && ans.ok === true) {
          state.correct += 1;
        }
      });

      host.innerHTML = "";
      var head = document.createElement("div");
      head.className = "quiz-box__head";
      var h2 = document.createElement("h2");
      h2.textContent = english ? "Quick Check Quiz (" + items.length + " Qs)" : "Quick Check Quiz (" + items.length + " sawal)";
      var stats = document.createElement("p");
      stats.className = "quiz-stats";
      stats.setAttribute("aria-live", "polite");
      function paintStats() {
        var bestTxt = best != null ? " · Best: " + best + "/" + items.length : "";
        var streakTxt = streak.count ? (english ? " · Streak: " + streak.count + "d" : " · Streak: " + streak.count + " din") : "";
        stats.textContent = "Score: " + state.correct + "/" + items.length + bestTxt + streakTxt;
      }
      paintStats();
      head.appendChild(h2);
      head.appendChild(stats);
      host.appendChild(head);

      var foot = document.createElement("div");
      foot.className = "quiz-box__foot";
      var retry = document.createElement("button");
      retry.type = "button";
      retry.className = "btn btn--ghost";
      retry.textContent = english ? "Retry quiz" : "Dobara try karo";
      retry.addEventListener("click", function () {
        var allAtt = readJson("learn-quiz-attempts", {});
        delete allAtt[chapterId];
        writeJson("learn-quiz-attempts", allAtt);
        renderQuiz();
      });
      var srNote = document.createElement("span");
      srNote.className = "quiz-stats";
      foot.appendChild(retry);
      foot.appendChild(srNote);

      function syncFooterVisibility() {
        var count = Object.keys(state.answered).length;
        foot.hidden = count === 0;
        if (!foot.hidden) {
          var existingSr = readSr()[chapterId];
          if (existingSr && existingSr.dueAt) {
            var rem = Math.ceil((existingSr.dueAt - Date.now()) / 86400000);
            srNote.textContent = rem <= 0
              ? (english ? "Due for 1-3-7d review today!" : "Aaj 1-3-7 din review due hai!")
              : (english ? "1-3-7d review: due in " + rem + "d" : "1-3-7 din review: " + rem + " din baad");
          } else {
            srNote.textContent = english ? "Finish quiz to start 1-3-7d review" : "1-3-7 din review shuru karne ke liye quiz poora karo";
          }
        }
      }

      function buildDistractorsForQuestion(item, idx, allItems, english, usedAcrossQuiz) {
        var blob = (item.q + " " + item.a).toLowerCase();
        var candidates = [];
        var bank = english
          ? [
              { re: /hashmap|treemap|linkedhashmap|map|bucket|treeify|hash/, opts: [
                "TreeMap stores keys in insertion order and allows null keys without a comparator.",
                "HashMap guarantees sorted key iteration by default.",
                "LinkedHashMap always evicts the oldest entry automatically without configuration.",
                "hashCode() directly decides the exact array bucket without masking or modulo."
              ]},
              { re: /set|hashset|treeset|linkedhashset|duplicate|comparable|comparator/, opts: [
                "TreeSet checks equality using equals() even when compareTo() returns 0.",
                "HashSet preserves insertion order across all Java versions.",
                "Adding a duplicate element to a Set throws DuplicateKeyException.",
                "Comparable and Comparator cannot be used on the same class."
              ]},
              { re: /thread|volatile|synchronized|lock|virtual|atomic|executor|concurrent/, opts: [
                "volatile guarantees atomic read-modify-write increments like count++.",
                "Virtual threads cannot block and always run on a single OS thread.",
                "synchronized locks are automatically released only when the JVM exits.",
                "Executors.newCachedThreadPool() caps active threads at CPU core count."
              ]},
              { re: /stream|optional|lambda|functional|method reference|flatmap|filter/, opts: [
                "Stream intermediate operations execute immediately before a terminal op.",
                "Optional.get() is a compile-time error if isPresent() was not checked.",
                "Lambdas require @FunctionalInterface or javac rejects them.",
                "Stream.forEach() always preserves encounter order on parallel streams."
              ]},
              { re: /exception|checked|unchecked|finally|throw|catch|try/, opts: [
                "RuntimeException is a checked exception because it extends Exception.",
                "A finally block runs even if System.exit(0) terminates the JVM.",
                "try-with-resources only works with classes extending Thread.",
                "Errors like OutOfMemoryError must always be declared in throws."
              ]},
              { re: /string|stringbuilder|pool|intern|immutable|record|sealed|switch/, opts: [
                "StringBuilder overrides equals() to compare character contents.",
                "Records are deeply immutable even when holding a mutable List component.",
                "Switch expressions forbid return statements inside block arms.",
                "Every String created with new String() is placed into the String pool."
              ]},
              { re: /jvm|heap|stack|gc|metaspace|escape|class|static|inherit|constructor|override|interface/, opts: [
                "Subclasses inherit parent constructors automatically without chaining.",
                "Static methods participate in runtime dynamic dispatch overriding.",
                "The final keyword makes a referenced List or object deeply immutable.",
                "Garbage collection moves local primitive variables from stack to Metaspace."
              ]}
            ]
          : [
              { re: /hashmap|treemap|linkedhashmap|map|bucket|treeify|hash/, opts: [
                "TreeMap keys ko insertion order me rakhta hai aur bina comparator ke null allow karta hai.",
                "HashMap default me keys ko sorted order me iterate karta hai.",
                "LinkedHashMap bina kisi config ke hamesha LRU cache ki tarah purge karta hai.",
                "hashCode() seedha array ka final bucket index return karta hai."
              ]},
              { re: /set|hashset|treeset|linkedhashset|duplicate|comparable|comparator/, opts: [
                "TreeSet duplicate check equals() se karta hai, compareTo() == 0 ko ignore karta hai.",
                "HashSet hamesha elements ko insertion order me maintain karta hai.",
                "Set me duplicate add karne par runtime par DuplicateKeyException aata hai.",
                "Comparable aur Comparator ek hi class ke saath use nahi ho sakte."
              ]},
              { re: /thread|volatile|synchronized|lock|virtual|atomic|executor|concurrent/, opts: [
                "volatile count++ jaise read-modify-write operations ko atomic bana deta hai.",
                "Virtual threads kabhi unmount nahi hote aur hamesha ek OS thread par chalte hain.",
                "Executors.newCachedThreadPool() threads ko CPU core count par cap karta hai.",
                "ReentrantLock ek hi thread ko dobara lock lene par deadlock kar deta hai."
              ]},
              { re: /stream|optional|lambda|functional|method reference|flatmap|filter/, opts: [
                "Stream ke intermediate operations terminal operation se pehle hi run ho jaate hain.",
                "Optional.get() bina isPresent() check ke compile hi nahi hota.",
                "Lambda tabhi compile hota hai jab interface par @FunctionalInterface laga ho.",
                "Stream.forEach() parallel stream par bhi hamesha encounter order follow karta hai."
              ]},
              { re: /exception|checked|unchecked|finally|throw|catch|try/, opts: [
                "RuntimeException bhi checked exception hai kyunki wo Exception extend karta hai.",
                "System.exit(0) ke baad bhi finally block hamesha execute hota hai.",
                "OutOfMemoryError jaise Errors ko method ke throws me likhna zaroori hai.",
                "Multi-catch block me parent aur child dono exception ek saath likh sakte hain."
              ]},
              { re: /string|stringbuilder|pool|intern|immutable|record|sealed|switch/, opts: [
                "StringBuilder equals() override karke characters compare karta hai.",
                "Record ke andar mutable List rakhne par bhi record deeply immutable rehta hai.",
                "Switch expression ke block arm me return likhna compile error deta hai.",
                "new String() se bana har object automatically String pool me chala jaata hai."
              ]},
              { re: /jvm|heap|stack|gc|metaspace|escape|class|static|inherit|constructor|override|interface/, opts: [
                "Subclass parent ke constructors ko automatically inherit kar leti hai.",
                "Static methods runtime polymorphism ke through override hote hain.",
                "final reference lagane se List ya object ke andar ka data bhi immutable ho jaata hai.",
                "Garbage collector local primitive variables ko stack se Metaspace me move karta hai."
              ]}
            ];
        bank.forEach(function (group) {
          if (group.re.test(blob)) {
            group.opts.forEach(function (o) { candidates.push(o); });
          }
        });
        var generalFallback = english
          ? [
              "Java compiles directly to native machine code without bytecode.",
              "The JVM skips runtime bounds checks on arrays in production mode.",
              "Private members are accessible from any class in the same package.",
              "All Java collections throw ConcurrentModificationException deterministically.",
              "Checked exceptions are resolved at link time rather than compile time.",
              "The == operator always compares deep object contents for all reference types.",
              "Method overloading is resolved at runtime based on the object's dynamic type.",
              "Every Java class must explicitly declare a no-argument constructor.",
              "Local variables receive default zero or null values automatically.",
              "Garbage collection runs at fixed 1-second intervals guaranteed by the JLS."
            ]
          : [
              "Java bina bytecode ke seedha native machine code me compile hota hai.",
              "Production mode me JVM arrays ke bounds check skip kar deta hai.",
              "Private members same package ki kisi bhi class se accessible hote hain.",
              "Saari Java collections har haal me deterministic ConcurrentModificationException deti hain.",
              "== operator har reference type ke liye object ke andar ka content compare karta hai.",
              "Method overloading runtime par object ke actual type ke hisaab se resolve hoti hai.",
              "Har Java class me explicit no-arg constructor likhna compulsory hota hai.",
              "Local variables ko JVM automatically default 0 ya null value de deta hai.",
              "Garbage collection har 1 second me chalna JLS ki guarantee hai.",
              "Interface ke saare methods Java 21 me bhi sirf abstract hi ho sakte hain."
            ];
        generalFallback.forEach(function (o) { candidates.push(o); });
        var chosen = [];
        for (var i = 0; i < candidates.length && chosen.length < 3; i++) {
          var cand = candidates[i];
          if (!usedAcrossQuiz[cand] && cand !== item.a) {
            usedAcrossQuiz[cand] = true;
            chosen.push(cand);
          }
        }
        return chosen;
      }

      var usedAcrossQuiz = {};
      items.forEach(function (it) { usedAcrossQuiz[it.a] = true; });
      items.forEach(function (item, idx) {
        var box = document.createElement("div");
        box.className = "quiz-q";
        var prompt = document.createElement("p");
        prompt.className = "quiz-q__prompt";
        prompt.textContent = (idx + 1) + ". " + item.q;
        box.appendChild(prompt);

        var chosenDist = buildDistractorsForQuestion(item, idx, items, english, usedAcrossQuiz);
        var opts = seededShuffle([item.a].concat(chosenDist), chapterId + ":" + idx);

        var list = document.createElement("div");
        list.className = "quiz-opts";

        function applyResult(chosenBtn, ok) {
          Array.prototype.forEach.call(list.children, function (sibling) {
            sibling.setAttribute("aria-disabled", "true");
            var raw = sibling.getAttribute("data-opt");
            if (raw === item.a) {
              sibling.classList.add("quiz-opt--ok");
              sibling.textContent = "✓ " + raw;
            } else if (sibling === chosenBtn && !ok) {
              sibling.classList.add("quiz-opt--bad");
              sibling.textContent = "✗ " + raw;
            }
          });
          var fb = box.querySelector(".quiz-feedback");
          if (!fb) {
            fb = document.createElement("p");
            fb.className = "quiz-feedback " + (ok ? "quiz-feedback--ok" : "quiz-feedback--bad");
            fb.setAttribute("role", "status");
            fb.setAttribute("aria-live", "polite");
            box.appendChild(fb);
          }
          fb.textContent = ok
            ? (english ? "✓ Correct!" : "✓ Sahi jawab!")
            : (english ? "✗ Not quite — see the green answer above." : "✗ Galat — upar green wala sahi jawab dekho.");
        }

        opts.forEach(function (optText, optIdx) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "quiz-opt";
          btn.setAttribute("data-opt", optText);
          btn.textContent = optText;
          if (state.answered[idx]) {
            var savedAns = state.answered[idx];
            if (savedAns.ok && optText === item.a) {
              applyResult(btn, true);
            } else if (!savedAns.ok && savedAns.optIdx === optIdx) {
              applyResult(btn, false);
            }
          }
          btn.addEventListener("click", function () {
            if (state.answered[idx]) return;
            var ok = optText === item.a;
            state.answered[idx] = { ok: ok, optIdx: optIdx };
            if (ok) state.correct += 1;
            var allAtt = readJson("learn-quiz-attempts", {});
            allAtt[chapterId] = { answered: state.answered };
            writeJson("learn-quiz-attempts", allAtt);
            applyResult(btn, ok);
            if (Object.keys(state.answered).length === items.length) {
              var prev = scores[chapterId] ? scores[chapterId].best : 0;
              best = Math.max(prev, state.correct);
              scores[chapterId] = { best: best, total: items.length };
              writeJson("learn-quiz-scores", scores);
              streak.count = bumpStreak();
              var srEntry = scheduleSr(chapterId, state.correct === items.length);
              if (srNote && srEntry) {
                var nextDays = srEntry.stage < SR_DAYS.length ? SR_DAYS[srEntry.stage] : 14;
                srNote.textContent = english
                  ? "Spaced review scheduled: revisit in " + nextDays + " day" + (nextDays > 1 ? "s" : "") + " (1-3-7d plan)."
                  : "Spaced review set: " + nextDays + " din baad dobara quiz lagao (1-3-7 din plan).";
              }
              window.__learnTrack("quiz_complete", { chapter: chapterId, score: state.correct, total: items.length });
            }
            paintStats();
            syncFooterVisibility();
          });
          list.appendChild(btn);
        });
        if (state.answered[idx] && !box.querySelector(".quiz-feedback")) {
          applyResult(null, !!state.answered[idx].ok);
        }
        box.appendChild(list);
        host.appendChild(box);
      });

      syncFooterVisibility();
      host.appendChild(foot);
    }

    renderQuiz();
    window.__learnRenderQuiz = renderQuiz;
  }

  function setupTableScrollHints() {
    var wraps = document.querySelectorAll(".table-wrap");
    if (!wraps.length) return;
    function update(wrap) {
      var overflow = wrap.scrollWidth > wrap.clientWidth + 2;
      var canScrollRight = overflow && wrap.scrollLeft + wrap.clientWidth < wrap.scrollWidth - 2;
      wrap.classList.toggle("has-scroll-right", canScrollRight);
      if (overflow) {
        wrap.setAttribute("tabindex", "0");
        wrap.setAttribute("role", "region");
        wrap.setAttribute("aria-label", englishNow() ? "Scrollable table" : "Scrollable table");
      } else {
        wrap.removeAttribute("tabindex");
        wrap.removeAttribute("role");
        wrap.removeAttribute("aria-label");
      }
    }
    wraps.forEach(function (wrap) {
      update(wrap);
      wrap.addEventListener("scroll", function () { update(wrap); }, { passive: true });
    });
    window.addEventListener("resize", function () {
      wraps.forEach(update);
    }, { passive: true });
  }

  setupGoalPicker();
  setupChapterQuiz();
  setupTableScrollHints();

  // Cmd/Ctrl+K focuses header or page search; Escape blurs
  document.addEventListener("keydown", function (event) {
    var searchField = input || document.querySelector("[data-header-q]");
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      if (searchField) {
        event.preventDefault();
        searchField.focus();
        searchField.select();
      }
    } else if (event.key === "Escape" && searchField && document.activeElement === searchField) {
      searchField.blur();
    }
  });

  // Reading progress bar on chapter/blog pages
  if (document.querySelector(".doc")) {
    var bar = document.createElement("div");
    bar.className = "read-progress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    var updateBar = function () {
      var scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      var height = document.documentElement.scrollHeight - window.innerHeight;
      var pct = height > 0 ? Math.min(100, Math.max(0, (scrollTop / height) * 100)) : 0;
      bar.style.width = pct.toFixed(1) + "%";
    };
    window.addEventListener("scroll", updateBar, { passive: true });
    window.addEventListener("resize", updateBar, { passive: true });
    updateBar();
  }

  // Wrap wide prose tables for horizontal scroll on mobile
  document.querySelectorAll(".prose table").forEach(function (table) {
    if (table.parentElement && table.parentElement.classList.contains("table-wrap")) return;
    var wrap = document.createElement("div");
    wrap.className = "table-wrap";
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });
})();

(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.querySelector("[data-theme-toggle]");

  function isDark() {
    return root.getAttribute("data-theme") === "dark";
  }

  function paintToggle() {
    if (!toggle) return;
    var dark = isDark();
    toggle.setAttribute("aria-pressed", dark ? "true" : "false");
    toggle.textContent = dark ? "Light mode" : "Dark mode";
  }

  paintToggle();

  function paintLang() {
    var english = root.getAttribute("data-lang") === "en";
    root.lang = english ? "en" : "hi";
    var title = root.getAttribute(english ? "data-title-en" : "data-title-hi");
    if (title) document.title = title;
    var desc = document.querySelector('meta[name="description"]');
    var descText = root.getAttribute(english ? "data-desc-en" : "data-desc-hi");
    if (desc && descText) desc.setAttribute("content", descText);
    document.querySelectorAll("[data-lang-set]").forEach(function (button) {
      var on = button.getAttribute("data-lang-set") === (english ? "en" : "hi");
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  paintLang();
  document.querySelectorAll("[data-lang-set]").forEach(function (button) {
    button.addEventListener("click", function () {
      var next = button.getAttribute("data-lang-set");
      if (next === "en") root.setAttribute("data-lang", "en");
      else root.removeAttribute("data-lang");
      try {
        localStorage.setItem("learn-lang", next);
      } catch (error) {
        /* the toggle still applies for this page */
      }
      paintLang();
      if (typeof window.__learnRerender === "function") window.__learnRerender();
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

  var menu = document.querySelector("[data-nav-toggle]");
  var sidebar = document.getElementById("sidebar");
  var backdrop = document.querySelector("[data-backdrop]");

  function setOpen(open) {
    if (!sidebar) return;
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
      if (event.key === "Escape") setOpen(false);
    });
  }

  var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  document.querySelectorAll("[data-steps]").forEach(function (figure) {
    var dataNode = figure.querySelector(".steps-data");
    if (!dataNode) return;
    var steps = [];
    try {
      steps = JSON.parse(dataNode.textContent);
    } catch (error) {
      return;
    }
    if (!steps.length) return;
    var index = 0;
    var timer = null;
    var nodes = figure.querySelectorAll("[data-node]");
    var title = figure.querySelector(".diagram__step");
    var line = figure.querySelector(".diagram__line");
    var play = figure.querySelector("[data-step='play']");
    var playLabel = play ? play.getAttribute("data-play-label") || play.textContent : "Play";
    var pauseLabel = play ? play.getAttribute("data-pause-label") || "Pause" : "Pause";
    var delay = 1400;

    function show(next, wrap) {
      if (wrap) index = (next + steps.length) % steps.length;
      else index = Math.max(0, Math.min(steps.length - 1, next));
      var focus = steps[index].focus;
      var on = typeof focus === "number" ? focus : index;
      nodes.forEach(function (node) {
        var active = Number(node.getAttribute("data-node")) === on;
        node.classList.toggle("is-on", active);
        if (active) node.setAttribute("aria-current", "step");
        else node.removeAttribute("aria-current");
      });
      if (title) title.textContent = steps[index].title || "";
      if (line) line.textContent = steps[index].line || "";
    }

    function setPlaying(on) {
      if (!play) return;
      play.setAttribute("aria-pressed", on ? "true" : "false");
      play.textContent = on ? pauseLabel : playLabel;
    }

    function stop() {
      if (timer) window.clearInterval(timer);
      timer = null;
      setPlaying(false);
    }

    function tick() {
      if (index >= steps.length - 1) {
        stop();
        return;
      }
      show(index + 1, false);
      if (index >= steps.length - 1) stop();
    }

    function start() {
      if (timer) {
        stop();
        return;
      }
      if (index >= steps.length - 1) show(0, false);
      setPlaying(true);
      timer = window.setInterval(tick, delay);
    }

    figure.querySelectorAll("[data-step]").forEach(function (button) {
      button.addEventListener("click", function () {
        var action = button.getAttribute("data-step");
        if (action === "prev") {
          stop();
          show(index - 1, true);
        } else if (action === "next") {
          stop();
          show(index + 1, true);
        } else {
          start();
        }
      });
    });

    figure.addEventListener("keydown", function (event) {
      var key = event.key;
      if (key !== "ArrowRight" && key !== "ArrowLeft") return;
      if (!event.target.closest("[data-step]")) return;
      event.preventDefault();
      stop();
      show(index + (key === "ArrowRight" ? 1 : -1), true);
    });

    motionQuery.addEventListener("change", function () {
      figure.classList.toggle("diagram--still", motionQuery.matches);
    });
    figure.classList.toggle("diagram--still", motionQuery.matches);
    show(0, false);
  });

  document.querySelectorAll("[data-copy]").forEach(function (button) {
    button.addEventListener("click", function () {
      var code = button.closest("figure").querySelector("code");
      var text = code ? code.textContent : "";
      var original = button.textContent;
      function done() {
        button.textContent = "Copied";
        window.setTimeout(function () {
          button.textContent = original;
        }, 1200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          button.textContent = "Copy failed";
        });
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

  var form = document.querySelector("[data-search]");
  if (!form) return;

  var input = form.querySelector("input[name='q']");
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

    if (!raw) {
      status.textContent = items.length + " notes. Type a word, or tag:jvm.";
      results.innerHTML = "";
      return;
    }

    status.textContent =
      matched.length + (matched.length === 1 ? " result" : " results");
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
      status.textContent = "Search index could not be loaded.";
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
})();

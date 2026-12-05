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
      var hay = (item.title + " " + item.text + " " + tags.join(" ") + " " + (item.section || "")).toLowerCase();
      return words.split(/\s+/).every(function (word) {
        return word && hay.indexOf(word) !== -1;
      });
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
        var kicker = item.kind + (item.section ? " · " + item.section : "");
        return (
          '<li><a href="' +
          esc(rootUrl + item.url) +
          '"><span class="kicker">' +
          esc(kicker) +
          "</span><strong>" +
          esc(item.title) +
          "</strong><span>" +
          esc(item.summary || "") +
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

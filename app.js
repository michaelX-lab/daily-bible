(function () {
  var app = document.getElementById("app");
  var entries = (window.DAILY_ENTRIES || []).slice().sort(function (a, b) {
    return b.date.localeCompare(a.date);
  });

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function formatDate(dateString) {
    var parts = dateString.split("-").map(Number);
    var date = new Date(parts[0], parts[1] - 1, parts[2]);
    return new Intl.DateTimeFormat("zh-Hant", {
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "long"
    }).format(date);
  }

  function verseUrl(entry) {
    var search = encodeURIComponent(entry.verseSearch || entry.verseReference || "");
    var version = encodeURIComponent(entry.verseVersion || "CUVMPT");
    return "https://www.biblegateway.com/passage/?search=" + search + "&version=" + version;
  }

  function excerpt(entry) {
    var text = (entry.reflection || []).join(" ").trim();
    return text.length > 92 ? text.slice(0, 92) + "…" : text;
  }

  function renderHome() {
    document.title = "每日讀經 · Daily Bible Study";
    var cards = entries.map(function (entry) {
      return [
        '<article class="day-card">',
        '  <p class="date">' + escapeHtml(formatDate(entry.date)) + "</p>",
        '  <h2><a href="#/' + escapeHtml(entry.date) + '">' + escapeHtml(entry.title) + "</a></h2>",
        '  <p class="verse-reference">' + escapeHtml(entry.verseReference) + "</p>",
        '  <p class="excerpt">' + escapeHtml(excerpt(entry)) + "</p>",
        '  <div class="card-actions">',
        '    <a class="button" href="#/' + escapeHtml(entry.date) + '">閱讀今天這一頁</a>',
        '    <a class="text-link" href="' + verseUrl(entry) + '" target="_blank" rel="noopener">原文經文 ↗</a>',
        "  </div>",
        "</article>"
      ].join("");
    }).join("");

    app.innerHTML = [
      '<section class="hero">',
      '  <p class="eyebrow">DAILY BIBLE STUDY</p>',
      "  <h1>每天讀一點，<br>想一點，禱告一點。</h1>",
      '  <p class="hero-copy">這裡收藏每天的經文與中文反思。點開日期，就是那一天的一小頁。</p>',
      "</section>",
      '<section aria-label="每日反思列表">',
      '  <div class="section-heading"><h2>每日一頁</h2><span>' + entries.length + " 天</span></div>",
      '  <div class="day-grid">' + (cards || '<p class="empty">還沒有內容，第一篇很快就來。</p>') + "</div>",
      "</section>"
    ].join("");
  }

  function renderDay(date) {
    var index = entries.findIndex(function (entry) { return entry.date === date; });
    if (index === -1) {
      app.innerHTML = '<section class="empty-page"><h1>找不到這一天</h1><p>這一頁還沒有建立。</p><a class="button" href="#/">回到每日列表</a></section>';
      return;
    }

    var entry = entries[index];
    var newer = entries[index - 1];
    var older = entries[index + 1];
    document.title = entry.title + " · 每日讀經";

    var reflection = (entry.reflection || []).map(function (paragraph) {
      return "<p>" + escapeHtml(paragraph) + "</p>";
    }).join("");

    var prayer = entry.prayer
      ? '<section class="prayer"><h2>禱告</h2><p>' + escapeHtml(entry.prayer) + "</p></section>"
      : "";

    app.innerHTML = [
      '<article class="day-page">',
      '  <a class="back-link" href="#/">← 所有日期</a>',
      '  <p class="date">' + escapeHtml(formatDate(entry.date)) + "</p>",
      "  <h1>" + escapeHtml(entry.title) + "</h1>",
      '  <section class="verse-box">',
      "    <div><span>今日經文</span><strong>" + escapeHtml(entry.verseReference) + "</strong></div>",
      '    <a class="button" href="' + verseUrl(entry) + '" target="_blank" rel="noopener">閱讀原文經文 ↗</a>',
      "  </section>",
      '  <section class="reflection"><h2>我的反思</h2>' + reflection + "</section>",
      prayer,
      '  <nav class="day-nav" aria-label="前後日期">',
      older ? '<a href="#/' + escapeHtml(older.date) + '">← 前一天</a>' : "<span></span>",
      newer ? '<a href="#/' + escapeHtml(newer.date) + '">後一天 →</a>' : "<span></span>",
      "  </nav>",
      "</article>"
    ].join("");
  }

  function render() {
    var route = window.location.hash.replace(/^#\/?/, "");
    if (/^\d{4}-\d{2}-\d{2}$/.test(route)) {
      renderDay(route);
    } else {
      renderHome();
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { window.localStorage.setItem("daily-bible-theme", theme); } catch (error) {}
    document.querySelectorAll("[data-set-theme]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-set-theme") === theme));
    });
  }

  document.querySelectorAll("[data-set-theme]").forEach(function (button) {
    button.addEventListener("click", function () {
      setTheme(button.getAttribute("data-set-theme"));
    });
  });

  var savedTheme = "dawn";
  try { savedTheme = window.localStorage.getItem("daily-bible-theme") || savedTheme; } catch (error) {}
  if (["dawn", "ocean", "plum"].indexOf(savedTheme) === -1) savedTheme = "dawn";
  setTheme(savedTheme);

  window.addEventListener("hashchange", render);
  render();
})();

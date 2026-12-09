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
    return new Intl.DateTimeFormat("zh-Hans", {
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "long"
    }).format(date);
  }

  function verseUrl(entry) {
    var search = encodeURIComponent(entry.verseSearch || entry.verseReference || "");
    var version = encodeURIComponent(entry.verseVersion || "CUVMPS");
    return "https://www.biblegateway.com/passage/?search=" + search + "&version=" + version;
  }

  function excerpt(entry) {
    var text = (entry.reflection || []).join(" ").trim();
    return text.length > 92 ? text.slice(0, 92) + "…" : text;
  }

  function renderHome() {
    document.title = "每日读经 · Daily Bible Study";
    var cards = entries.map(function (entry) {
      return [
        '<article class="day-card">',
        '  <p class="date">' + escapeHtml(formatDate(entry.date)) + "</p>",
        '  <h2><a href="#/' + escapeHtml(entry.date) + '">' + escapeHtml(entry.title) + "</a></h2>",
        '  <p class="verse-reference">' + escapeHtml(entry.verseReference) + "</p>",
        '  <p class="excerpt">' + escapeHtml(excerpt(entry)) + "</p>",
        '  <div class="card-actions">',
        '    <a class="button" href="#/' + escapeHtml(entry.date) + '">阅读今天这一页</a>',
        '    <a class="text-link" href="' + verseUrl(entry) + '" target="_blank" rel="noopener">原文经文 ↗</a>',
        "  </div>",
        "</article>"
      ].join("");
    }).join("");

    app.innerHTML = [
      '<section class="hero">',
      '  <p class="eyebrow">DAILY BIBLE STUDY</p>',
      "  <h1>每天读一点，<br>想一点，祷告一点。</h1>",
      '  <p class="hero-copy">这里收藏每天的经文与中文反思。点开日期，就是那一天的一小页。</p>',
      "</section>",
      '<section aria-label="每日反思列表">',
      '  <div class="section-heading"><h2>每日一页</h2><span>' + entries.length + " 天</span></div>",
      '  <div class="day-grid">' + (cards || '<p class="empty">还没有内容，第一篇很快就来。</p>') + "</div>",
      "</section>"
    ].join("");
  }

  function renderDay(date) {
    var index = entries.findIndex(function (entry) { return entry.date === date; });
    if (index === -1) {
      app.innerHTML = '<section class="empty-page"><h1>找不到这一天</h1><p>这一页还没有建立。</p><a class="button" href="#/">回到每日列表</a></section>';
      return;
    }

    var entry = entries[index];
    var newer = entries[index - 1];
    var older = entries[index + 1];
    document.title = entry.title + " · 每日读经";

    var reflection = (entry.reflection || []).map(function (paragraph) {
      return "<p>" + escapeHtml(paragraph) + "</p>";
    }).join("");

    var prayer = entry.prayer
      ? '<section class="prayer"><h2>祷告</h2><p>' + escapeHtml(entry.prayer) + "</p></section>"
      : "";

    var english = "";
    if (entry.reflectionEn && entry.reflectionEn.length) {
      english = [
        '<section class="reflection english" lang="en">',
        "<h2>English Translation</h2>",
        entry.titleEn ? '<h3 class="english-title">' + escapeHtml(entry.titleEn) + "</h3>" : "",
        entry.reflectionEn.map(function (paragraph) {
          return "<p>" + escapeHtml(paragraph) + "</p>";
        }).join(""),
        "</section>"
      ].join("");
    }

    app.innerHTML = [
      '<article class="day-page">',
      '  <a class="back-link" href="#/">← 所有日期</a>',
      '  <p class="date">' + escapeHtml(formatDate(entry.date)) + "</p>",
      "  <h1>" + escapeHtml(entry.title) + "</h1>",
      '  <section class="verse-box">',
      "    <div><span>今日经文</span><strong>" + escapeHtml(entry.verseReference) + "</strong></div>",
      '    <a class="button" href="' + verseUrl(entry) + '" target="_blank" rel="noopener">阅读原文经文 ↗</a>',
      "  </section>",
      '  <section class="reflection"><h2>我的反思</h2>' + reflection + "</section>",
      english,
      prayer,
      '  <nav class="day-nav" aria-label="前后日期">',
      older ? '<a href="#/' + escapeHtml(older.date) + '">← 前一天</a>' : "<span></span>",
      newer ? '<a href="#/' + escapeHtml(newer.date) + '">后一天 →</a>' : "<span></span>",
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
    try { window.localStorage.setItem("daily-bible-theme-v2", theme); } catch (error) {}
    document.querySelectorAll("[data-set-theme]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-set-theme") === theme));
    });
  }

  document.querySelectorAll("[data-set-theme]").forEach(function (button) {
    button.addEventListener("click", function () {
      setTheme(button.getAttribute("data-set-theme"));
    });
  });

  var savedTheme = "ocean";
  try { savedTheme = window.localStorage.getItem("daily-bible-theme-v2") || savedTheme; } catch (error) {}
  if (["dawn", "ocean", "plum"].indexOf(savedTheme) === -1) savedTheme = "ocean";
  setTheme(savedTheme);

  window.addEventListener("hashchange", render);
  render();
})();

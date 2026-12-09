(function () {
  var app = document.getElementById("app");
  var entries = (window.DAILY_ENTRIES || []).slice().sort(function (a, b) {
    return b.date.localeCompare(a.date);
  });

  var STRINGS = {
    zh: {
      htmlLang: "zh-Hans",
      metaDescription: "每日圣经研读与中文反思",
      brandTitle: "每日读经",
      brandSubtitle: "每日圣经研读",
      language: "语言",
      languageLabel: "选择语言",
      theme: "主题",
      themeLabel: "选择颜色主题",
      themes: { dawn: "晨光", ocean: "海蓝", plum: "暮紫" },
      footer1: "每天一小页，慢慢读，静静想。",
      footer2: "经文链接至 BibleGateway《现代标点和合本》。",
      homeTitle: "每日读经 · Daily Bible Study",
      eyebrow: "DAILY BIBLE STUDY",
      heroTitle: "每天读一点，<br>想一点，祷告一点。",
      heroCopy: "这里收藏每天的经文与中文反思。点开日期，就是那一天的一小页。",
      listLabel: "每日反思列表",
      dailyPages: "每日一页",
      dayCount: function (count) { return count + " 天"; },
      empty: "还没有内容，第一篇很快就来。",
      readPage: "阅读今天这一页",
      originalVerse: "原文经文 ↗",
      notFoundTitle: "找不到这一天",
      notFoundCopy: "这一页还没有建立。",
      backToList: "回到每日列表",
      allDates: "← 所有日期",
      todayVerse: "今日经文",
      readOriginal: "阅读原文经文 ↗",
      myReflection: "我的反思",
      prayer: "祷告",
      prevDay: "← 前一天",
      nextDay: "后一天 →",
      navLabel: "前后日期",
      dayTitleSuffix: " · 每日读经"
    },
    en: {
      htmlLang: "en",
      metaDescription: "Daily Bible study and reflections",
      brandTitle: "Daily Bible Study",
      brandSubtitle: "Daily reflections",
      language: "Language",
      languageLabel: "Choose language",
      theme: "Theme",
      themeLabel: "Choose a color theme",
      themes: { dawn: "Dawn", ocean: "Ocean", plum: "Plum" },
      footer1: "One small page each day — read slowly, reflect quietly.",
      footer2: "Scripture links open the NIV on BibleGateway.",
      homeTitle: "Daily Bible Study",
      eyebrow: "每日读经",
      heroTitle: "Read a little.<br>Reflect a little.<br>Pray a little.",
      heroCopy: "A home for each day's Scripture and reflection. Open a date to read that day's page.",
      listLabel: "Daily reflections",
      dailyPages: "Daily Pages",
      dayCount: function (count) { return count + (count === 1 ? " day" : " days"); },
      empty: "Nothing here yet — the first entry is coming soon.",
      readPage: "Read this day",
      originalVerse: "Read the passage ↗",
      notFoundTitle: "This day isn't here yet",
      notFoundCopy: "This page hasn't been created yet.",
      backToList: "Back to all days",
      allDates: "← All dates",
      todayVerse: "Today's passage",
      readOriginal: "Read the passage ↗",
      myReflection: "My Reflection",
      prayer: "Prayer",
      prevDay: "← Previous day",
      nextDay: "Next day →",
      navLabel: "Previous and next days",
      dayTitleSuffix: " · Daily Bible Study"
    }
  };

  var language = "zh";
  try {
    var savedLanguage = window.localStorage.getItem("daily-bible-language");
    if (savedLanguage === "zh" || savedLanguage === "en") language = savedLanguage;
  } catch (error) {}

  function t() { return STRINGS[language]; }
  function isEnglish() { return language === "en"; }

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
    return new Intl.DateTimeFormat(isEnglish() ? "en-US" : "zh-Hans", {
      year: "numeric",
      month: "long",
      day: "numeric",
      weekday: "long"
    }).format(date);
  }

  function entryTitle(entry) {
    return isEnglish() && entry.titleEn ? entry.titleEn : entry.title;
  }

  function entryReflection(entry) {
    if (isEnglish() && entry.reflectionEn && entry.reflectionEn.length) {
      return entry.reflectionEn;
    }
    return entry.reflection || [];
  }

  function entryVerseReference(entry) {
    if (isEnglish()) {
      return entry.verseReferenceEn || entry.verseSearch || entry.verseReference;
    }
    return entry.verseReference;
  }

  function verseUrl(entry) {
    var search = encodeURIComponent(entry.verseSearch || entry.verseReference || "");
    var version = encodeURIComponent(isEnglish() ? "NIV" : (entry.verseVersion || "CUVMPS"));
    return "https://www.biblegateway.com/passage/?search=" + search + "&version=" + version;
  }

  function excerpt(entry) {
    var text = entryReflection(entry).join(" ").trim();
    var limit = isEnglish() ? 170 : 92;
    return text.length > limit ? text.slice(0, limit) + "…" : text;
  }

  function renderHome() {
    var s = t();
    document.title = s.homeTitle;
    var cards = entries.map(function (entry) {
      return [
        '<article class="day-card">',
        '  <p class="date">' + escapeHtml(formatDate(entry.date)) + "</p>",
        '  <h2><a href="#/' + escapeHtml(entry.date) + '">' + escapeHtml(entryTitle(entry)) + "</a></h2>",
        '  <p class="verse-reference">' + escapeHtml(entryVerseReference(entry)) + "</p>",
        '  <p class="excerpt">' + escapeHtml(excerpt(entry)) + "</p>",
        '  <div class="card-actions">',
        '    <a class="button" href="#/' + escapeHtml(entry.date) + '">' + s.readPage + "</a>",
        '    <a class="text-link" href="' + verseUrl(entry) + '" target="_blank" rel="noopener">' + s.originalVerse + "</a>",
        "  </div>",
        "</article>"
      ].join("");
    }).join("");

    app.innerHTML = [
      '<section class="hero">',
      '  <p class="eyebrow">' + s.eyebrow + "</p>",
      "  <h1>" + s.heroTitle + "</h1>",
      '  <p class="hero-copy">' + s.heroCopy + "</p>",
      "</section>",
      '<section aria-label="' + s.listLabel + '">',
      '  <div class="section-heading"><h2>' + s.dailyPages + "</h2><span>" + s.dayCount(entries.length) + "</span></div>",
      '  <div class="day-grid">' + (cards || '<p class="empty">' + s.empty + "</p>") + "</div>",
      "</section>"
    ].join("");
  }

  function renderDay(date) {
    var s = t();
    var index = entries.findIndex(function (entry) { return entry.date === date; });
    if (index === -1) {
      document.title = s.notFoundTitle + s.dayTitleSuffix;
      app.innerHTML = '<section class="empty-page"><h1>' + s.notFoundTitle + "</h1><p>" + s.notFoundCopy + '</p><a class="button" href="#/">' + s.backToList + "</a></section>";
      return;
    }

    var entry = entries[index];
    var newer = entries[index - 1];
    var older = entries[index + 1];
    document.title = entryTitle(entry) + s.dayTitleSuffix;

    var reflection = entryReflection(entry).map(function (paragraph) {
      return "<p>" + escapeHtml(paragraph) + "</p>";
    }).join("");

    var prayerText = isEnglish() ? (entry.prayerEn || "") : (entry.prayer || "");
    var prayer = prayerText
      ? '<section class="prayer"><h2>' + s.prayer + "</h2><p>" + escapeHtml(prayerText) + "</p></section>"
      : "";

    app.innerHTML = [
      '<article class="day-page">',
      '  <a class="back-link" href="#/">' + s.allDates + "</a>",
      '  <p class="date">' + escapeHtml(formatDate(entry.date)) + "</p>",
      "  <h1>" + escapeHtml(entryTitle(entry)) + "</h1>",
      '  <section class="verse-box">',
      "    <div><span>" + s.todayVerse + "</span><strong>" + escapeHtml(entryVerseReference(entry)) + "</strong></div>",
      '    <a class="button" href="' + verseUrl(entry) + '" target="_blank" rel="noopener">' + s.readOriginal + "</a>",
      "  </section>",
      '  <section class="reflection"><h2>' + s.myReflection + "</h2>" + reflection + "</section>",
      prayer,
      '  <nav class="day-nav" aria-label="' + s.navLabel + '">',
      older ? '<a href="#/' + escapeHtml(older.date) + '">' + s.prevDay + "</a>" : "<span></span>",
      newer ? '<a href="#/' + escapeHtml(newer.date) + '">' + s.nextDay + "</a>" : "<span></span>",
      "  </nav>",
      "</article>"
    ].join("");
  }

  function render(preserveScroll) {
    var scrollY = window.scrollY;
    var route = window.location.hash.replace(/^#\/?/, "");
    if (/^\d{4}-\d{2}-\d{2}$/.test(route)) {
      renderDay(route);
    } else {
      renderHome();
    }
    window.scrollTo({ top: preserveScroll ? scrollY : 0, behavior: "instant" });
  }

  function applyStaticText() {
    var s = t();
    document.documentElement.setAttribute("lang", s.htmlLang);
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", s.metaDescription);
    document.querySelectorAll("[data-i18n]").forEach(function (element) {
      var key = element.getAttribute("data-i18n");
      if (s[key]) element.textContent = s[key];
    });
    document.querySelectorAll("[data-theme-name]").forEach(function (element) {
      var name = s.themes[element.getAttribute("data-theme-name")];
      if (name) element.textContent = name;
    });
    var languagePicker = document.querySelector(".language-picker");
    if (languagePicker) languagePicker.setAttribute("aria-label", s.languageLabel);
    var themePicker = document.querySelector(".theme-picker");
    if (themePicker) themePicker.setAttribute("aria-label", s.themeLabel);
  }

  function setLanguage(nextLanguage, rerender) {
    language = nextLanguage === "en" ? "en" : "zh";
    try { window.localStorage.setItem("daily-bible-language", language); } catch (error) {}
    document.querySelectorAll("[data-set-language]").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-set-language") === language));
    });
    applyStaticText();
    if (rerender) render(true);
  }

  document.querySelectorAll("[data-set-language]").forEach(function (button) {
    button.addEventListener("click", function () {
      setLanguage(button.getAttribute("data-set-language"), true);
    });
  });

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
  setLanguage(language, false);

  window.addEventListener("hashchange", function () { render(false); });
  render(false);
})();

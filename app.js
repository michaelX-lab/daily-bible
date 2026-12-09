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
      latest: "最新一篇",
      indexTitle: "目录索引",
      indexCopy: "按日期或圣经章节，快速找到想读的那一天。",
      searchLabel: "搜索",
      searchPlaceholder: "搜索标题、经文或日期…",
      bookLabel: "书卷",
      allBooks: "全部书卷",
      sortLabel: "排序",
      oldestFirst: "从第一天开始",
      newestFirst: "最新优先",
      noResults: "没有找到符合的日期，换个关键词试试。",
      resultCount: function (count) { return "共 " + count + " 天"; },
      dayNumber: function (number) { return "第 " + number + " 天"; },
      dayCount: function (count) { return count + " 天"; },
      empty: "还没有内容，第一篇很快就来。",
      readPage: "阅读今天这一页",
      readAloud: "🔊 朗读这一页",
      stopReading: "⏹ 停止朗读",
      musicLabel: "🎹 舒缓钢琴背景音乐",
      readingNow: "正在朗读…",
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
      latest: "Latest Entry",
      indexTitle: "Index",
      indexCopy: "Find the day you want to read by date or by Bible passage.",
      searchLabel: "Search",
      searchPlaceholder: "Search title, passage, or date…",
      bookLabel: "Book",
      allBooks: "All books",
      sortLabel: "Sort",
      oldestFirst: "Oldest first",
      newestFirst: "Newest first",
      noResults: "No days match — try a different search.",
      resultCount: function (count) { return count + (count === 1 ? " day" : " days"); },
      dayNumber: function (number) { return "Day " + number; },
      dayCount: function (count) { return count + (count === 1 ? " day" : " days"); },
      empty: "Nothing here yet — the first entry is coming soon.",
      readPage: "Read this day",
      readAloud: "🔊 Read aloud",
      stopReading: "⏹ Stop reading",
      musicLabel: "🎹 Soothing piano background music",
      readingNow: "Reading aloud…",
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

  // ---- Index (search / filter / sort across all days) ----
  var indexQuery = "";
  var indexBook = "";
  var indexSort = "oldest";
  try {
    var savedSort = window.localStorage.getItem("daily-bible-index-sort");
    if (savedSort === "oldest" || savedSort === "newest") indexSort = savedSort;
  } catch (error) {}

  // Day numbers count from the very first entry, whatever the sort order.
  var dayNumbers = {};
  entries.slice().reverse().forEach(function (entry, i) {
    dayNumbers[entry.date] = i + 1;
  });

  function bookKey(entry) {
    if (entry.bookEn) return entry.bookEn;
    return String(entry.verseSearch || entry.verseReference || "")
      .replace(/\s+\d+(:\d+.*)?$/, "")
      .trim();
  }

  function bookLabel(entry) {
    if (isEnglish()) return bookKey(entry);
    if (entry.bookZh) return entry.bookZh;
    return String(entry.verseReference || "")
      .replace(/第[0-9一二三四五六七八九十百]+章.*$/, "")
      .replace(/\s*\d+(:\d+.*)?$/, "")
      .trim();
  }

  function bookOptions() {
    var seen = {};
    var options = [];
    entries.slice().reverse().forEach(function (entry) {
      var key = bookKey(entry);
      if (key && !seen[key]) {
        seen[key] = true;
        options.push({ key: key, label: bookLabel(entry) });
      }
    });
    return options;
  }

  function matchesIndex(entry) {
    if (indexBook && bookKey(entry) !== indexBook) return false;
    var query = indexQuery.trim().toLowerCase();
    if (!query) return true;
    var haystack = [
      entry.date,
      entry.title,
      entry.titleEn,
      entry.verseReference,
      entry.verseReferenceEn,
      entry.verseSearch,
      bookKey(entry),
      bookLabel(entry),
      (entry.reflection || []).join(" "),
      (entry.reflectionEn || []).join(" ")
    ].join(" ").toLowerCase();
    return query.split(/\s+/).every(function (word) {
      if (/^\d+$/.test(word)) {
        // Match chapter/day numbers as whole numbers, so "6" finds
        // "Revelation 6" / "第6章" but not the year 2026.
        return new RegExp("(^|[^0-9])" + word + "([^0-9]|$)").test(haystack);
      }
      return haystack.indexOf(word) !== -1;
    });
  }

  function formatMonth(dateString) {
    var parts = dateString.split("-").map(Number);
    var date = new Date(parts[0], parts[1] - 1, 1);
    return new Intl.DateTimeFormat(isEnglish() ? "en-US" : "zh-Hans", {
      year: "numeric",
      month: "long"
    }).format(date);
  }

  function formatShortDate(dateString) {
    var parts = dateString.split("-").map(Number);
    var date = new Date(parts[0], parts[1] - 1, parts[2]);
    return new Intl.DateTimeFormat(isEnglish() ? "en-US" : "zh-Hans", {
      month: "short",
      day: "numeric",
      weekday: "short"
    }).format(date);
  }

  function indexListHtml() {
    var s = t();
    var filtered = entries.filter(matchesIndex);
    if (indexSort === "oldest") filtered = filtered.slice().reverse();
    if (!filtered.length) {
      return { count: 0, html: '<p class="empty">' + s.noResults + "</p>" };
    }
    var html = "";
    var currentMonth = "";
    filtered.forEach(function (entry) {
      var month = entry.date.slice(0, 7);
      if (month !== currentMonth) {
        if (currentMonth) html += "</div>";
        currentMonth = month;
        html += '<h3 class="index-month">' + escapeHtml(formatMonth(entry.date)) + '</h3><div class="index-list">';
      }
      html += [
        '<a class="index-row" href="#/' + escapeHtml(entry.date) + '">',
        '  <span class="index-day">' + s.dayNumber(dayNumbers[entry.date]) + "</span>",
        '  <span class="index-main"><strong>' + escapeHtml(entryTitle(entry)) + "</strong>",
        '  <small>' + escapeHtml(formatShortDate(entry.date)) + " · " + escapeHtml(entry.date) + "</small></span>",
        '  <span class="index-verse">' + escapeHtml(entryVerseReference(entry)) + "</span>",
        "</a>"
      ].join("");
    });
    html += "</div>";
    return { count: filtered.length, html: html };
  }

  function updateIndexList() {
    var result = indexListHtml();
    var container = document.getElementById("index-results");
    var count = document.getElementById("index-count");
    if (container) container.innerHTML = result.html;
    if (count) count.textContent = t().resultCount(result.count);
  }

  function renderHome() {
    var s = t();
    document.title = s.homeTitle;

    var latest = entries[0];
    var latestCard = latest ? [
      '<section aria-label="' + s.latest + '">',
      '  <div class="section-heading"><h2>' + s.latest + "</h2><span>" + s.dayCount(entries.length) + "</span></div>",
      '  <article class="day-card latest-card">',
      '    <p class="date">' + escapeHtml(formatDate(latest.date)) + " · " + s.dayNumber(dayNumbers[latest.date]) + "</p>",
      '    <h2><a href="#/' + escapeHtml(latest.date) + '">' + escapeHtml(entryTitle(latest)) + "</a></h2>",
      '    <p class="verse-reference">' + escapeHtml(entryVerseReference(latest)) + "</p>",
      '    <p class="excerpt">' + escapeHtml(excerpt(latest)) + "</p>",
      '    <div class="card-actions">',
      '      <a class="button" href="#/' + escapeHtml(latest.date) + '">' + s.readPage + "</a>",
      '      <button type="button" class="button button-secondary" data-read-date="' + escapeHtml(latest.date) + '">' + s.readAloud + "</button>",
      '      <a class="text-link" href="' + verseUrl(latest) + '" target="_blank" rel="noopener">' + s.originalVerse + "</a>",
      "    </div>",
      "  </article>",
      "</section>"
    ].join("") : '<p class="empty">' + s.empty + "</p>";

    var bookOpts = ['<option value="">' + s.allBooks + "</option>"].concat(
      bookOptions().map(function (option) {
        return '<option value="' + escapeHtml(option.key) + '"' +
          (option.key === indexBook ? " selected" : "") + ">" +
          escapeHtml(option.label) + "</option>";
      })
    ).join("");

    var indexSection = [
      '<section class="index-section" aria-label="' + s.indexTitle + '">',
      '  <div class="section-heading"><h2>' + s.indexTitle + '</h2><span id="index-count"></span></div>',
      '  <p class="index-copy">' + s.indexCopy + "</p>",
      '  <div class="index-controls">',
      '    <label class="index-field index-search"><span>' + s.searchLabel + "</span>",
      '      <input id="index-query" type="search" placeholder="' + s.searchPlaceholder + '" value="' + escapeHtml(indexQuery) + '"></label>',
      '    <label class="index-field"><span>' + s.bookLabel + "</span>",
      '      <select id="index-book">' + bookOpts + "</select></label>",
      '    <label class="index-field"><span>' + s.sortLabel + "</span>",
      '      <select id="index-sort">',
      '        <option value="oldest"' + (indexSort === "oldest" ? " selected" : "") + ">" + s.oldestFirst + "</option>",
      '        <option value="newest"' + (indexSort === "newest" ? " selected" : "") + ">" + s.newestFirst + "</option>",
      "      </select></label>",
      "  </div>",
      '  <div id="index-results"></div>',
      "</section>"
    ].join("");

    app.innerHTML = [
      '<section class="hero">',
      '  <p class="eyebrow">' + s.eyebrow + "</p>",
      "  <h1>" + s.heroTitle + "</h1>",
      '  <p class="hero-copy">' + s.heroCopy + "</p>",
      "</section>",
      latestCard,
      indexSection
    ].join("");

    var queryInput = document.getElementById("index-query");
    var bookSelect = document.getElementById("index-book");
    var sortSelect = document.getElementById("index-sort");
    if (queryInput) {
      queryInput.addEventListener("input", function () {
        indexQuery = queryInput.value;
        updateIndexList();
      });
    }
    if (bookSelect) {
      bookSelect.addEventListener("change", function () {
        indexBook = bookSelect.value;
        updateIndexList();
      });
    }
    if (sortSelect) {
      sortSelect.addEventListener("change", function () {
        indexSort = sortSelect.value;
        try { window.localStorage.setItem("daily-bible-index-sort", indexSort); } catch (error) {}
        updateIndexList();
      });
    }
    updateIndexList();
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
      '  <div class="read-bar"><button type="button" class="button" data-read-date="' + escapeHtml(entry.date) + '">' + s.readAloud + "</button></div>",
      '  <section class="reflection"><h2>' + s.myReflection + "</h2>" + reflection + "</section>",
      prayer,
      '  <nav class="day-nav" aria-label="' + s.navLabel + '">',
      older ? '<a href="#/' + escapeHtml(older.date) + '">' + s.prevDay + "</a>" : "<span></span>",
      newer ? '<a href="#/' + escapeHtml(newer.date) + '">' + s.nextDay + "</a>" : "<span></span>",
      "  </nav>",
      "</article>"
    ].join("");
  }

  // ---- Read aloud with soothing piano music (generated in the browser, no song) ----
  var readingDate = null;
  var pianoContext = null;
  var pianoTimer = null;
  var pianoStep = 0;

  function stopPianoMusic() {
    if (pianoTimer) { window.clearInterval(pianoTimer); pianoTimer = null; }
    if (pianoContext) {
      var context = pianoContext;
      pianoContext = null;
      if (context.close) context.close().catch(function () {});
    }
    var bar = document.getElementById("music-bar");
    if (bar) bar.remove();
  }

  function playPianoNote(frequency, when, volume) {
    var context = pianoContext;
    if (!context) return;
    var gain = context.createGain();
    gain.gain.setValueAtTime(0, when);
    gain.gain.linearRampToValueAtTime(volume, when + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + 3.2);
    gain.connect(context.destination);
    [[1, 1], [2, 0.35], [3, 0.12]].forEach(function (harmonic) {
      var oscillator = context.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency * harmonic[0];
      var harmonicGain = context.createGain();
      harmonicGain.gain.value = harmonic[1];
      oscillator.connect(harmonicGain);
      harmonicGain.connect(gain);
      oscillator.start(when);
      oscillator.stop(when + 3.3);
    });
  }

  function startPianoMusic() {
    stopPianoMusic();
    var AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    pianoContext = new AudioContextClass();
    if (pianoContext.resume) pianoContext.resume();
    pianoStep = 0;

    var bar = document.createElement("div");
    bar.id = "music-bar";
    bar.className = "music-bar";
    bar.innerHTML =
      '<span>' + escapeHtml(t().musicLabel) + "</span>" +
      '<button type="button" class="music-stop" id="music-stop">' + escapeHtml(t().stopReading) + "</button>";
    document.body.appendChild(bar);
    document.getElementById("music-stop").addEventListener("click", stopReading);

    // Gentle chord arpeggios: Cmaj7, Am7, Fmaj7, Gadd9 (frequencies in Hz).
    var chords = [
      [130.81, 196.00, 246.94, 329.63, 392.00],
      [110.00, 164.81, 196.00, 261.63, 329.63],
      [87.31, 130.81, 164.81, 220.00, 261.63],
      [98.00, 146.83, 196.00, 246.94, 293.66]
    ];
    var pattern = [0, 2, 3, 4, 3, 2];
    function scheduleStep() {
      if (!pianoContext) return;
      var chord = chords[Math.floor(pianoStep / pattern.length) % chords.length];
      var note = chord[pattern[pianoStep % pattern.length]];
      playPianoNote(note, pianoContext.currentTime + 0.05, pianoStep % pattern.length === 0 ? 0.055 : 0.038);
      pianoStep += 1;
    }
    scheduleStep();
    pianoTimer = window.setInterval(scheduleStep, 1450);
  }

  function stopReading() {
    readingDate = null;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    stopPianoMusic();
    document.querySelectorAll("[data-read-date]").forEach(function (button) {
      button.textContent = t().readAloud;
      button.removeAttribute("aria-pressed");
    });
  }

  function readEntry(date) {
    if (readingDate === date) { stopReading(); return; }
    var entry = entries.find(function (item) { return item.date === date; });
    if (!entry || !("speechSynthesis" in window)) return;
    stopReading();
    readingDate = date;
    startPianoMusic();
    document.querySelectorAll("[data-read-date]").forEach(function (button) {
      if (button.getAttribute("data-read-date") === date) {
        button.textContent = t().stopReading;
        button.setAttribute("aria-pressed", "true");
      }
    });
    var prayerText = isEnglish() ? (entry.prayerEn || "") : (entry.prayer || "");
    var parts = [entryTitle(entry), entryVerseReference(entry)]
      .concat(entryReflection(entry));
    if (prayerText) parts.push(prayerText);
    var utterance = new SpeechSynthesisUtterance(parts.join("\n\n"));
    utterance.lang = isEnglish() ? "en-US" : "zh-CN";
    utterance.rate = 0.95;
    var voices = window.speechSynthesis.getVoices();
    var match = voices.find(function (voice) {
      return voice.lang && voice.lang.toLowerCase().indexOf(isEnglish() ? "en" : "zh") === 0;
    });
    if (match) utterance.voice = match;
    utterance.onend = function () { if (readingDate === date) stopReading(); };
    utterance.onerror = function () { if (readingDate === date) stopReading(); };
    window.speechSynthesis.speak(utterance);
  }

  document.addEventListener("click", function (event) {
    var button = event.target.closest ? event.target.closest("[data-read-date]") : null;
    if (button) readEntry(button.getAttribute("data-read-date"));
  });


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

  window.addEventListener("hashchange", function () { stopReading(); render(false); });
  render(false);
})();

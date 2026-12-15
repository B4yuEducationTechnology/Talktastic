/**
 * TalkTastic Web Application Logic
 * Zero-dependency vanilla JS — works both on Cloudflare Pages (HTTPS) and file://.
 */
(function () {
  "use strict";

  var STORAGE = {
    theme: "tt_theme",
    lang: "tt_ui_lang",
    usedTopics: "tt_used_topics",
    customTopics: "tt_custom_topics",
    customVocab: "tt_custom_vocab",
    mastery: "tt_vocab_mastery",
    overrides: "tt_volunteer_overrides"
  };

  var I18N = {
    en: {
      navWeekly: "This Week",
      navGenerator: "Topic Generator",
      navFlashcards: "Flashcards",
      navArchive: "Archive",
      navHowItWorks: "How It Works",
      navHostStudio: "Host Studio",
      joinMeetBtn: "Join Saturday Meet",
      heroBadge: "🇮🇩 Free Weekly Community · Every Saturday 20:15 WIB",
      heroTitlePrefix: "Where Talks Turn",
      heroSubtitle:
        "Practice real-world English in a judgment-free circle every Saturday night. Prep 5 minutes with Bahasa Indonesia flashcards, then jump into Google Meet.",
      unitDays: "Days",
      unitHours: "Hours",
      unitMins: "Mins",
      unitSecs: "Secs",
      heroStudyCta: "Prep This Week's Flashcards ↓",
      heroWaCta: "Join WhatsApp Group (Free)",
      heroMeetLink: "Join Google Meet ↗",
      addCalendarCta: "+ Google Calendar",
      hostModeBtn: "Host Mode",
      thisWeeksTopic: "THIS WEEK'S TOPIC",
      downloadPngBtn: "Download PNG",
      copyWaBtn: "Copy WhatsApp Invite",
      shareToWaBtn: "Share to WhatsApp",
      tryAnotherBtn: "Try Another Topic",
      statTopics: "Curated Discussion Topics",
      statVideos: "Recorded Sessions on YouTube",
      statFree: "Community-Run & Beginner-Friendly",
      statSchedule: "20:15 – 21:15 WIB on Google Meet",
      ytEyebrow: "SEE WHAT IT'S REALLY LIKE",
      genEyebrow: "FOR HOSTS & VOLUNTEERS — MODERATOR WORKSPACE",
      genTitle: "Host & Moderator Studio",
      genDesc:
        "Pick or shuffle a topic for Saturday night, customize follow-up questions, export an official 1920×1080 Theme Card PNG, or launch fullscreen Google Meet Host Mode.",
      tabGenerate: "Generate & Customize",
      tabCustom: "+ Create Custom Topic",
      filterCategory: "Category:",
      filterLevel: "Level:",
      hideUsedLabel: "Hide already-used topics",
      generateRandomBtn: "Generate Random Topic",
      resetUsedBtn: "Reset Used",
      customPanelTitle: "Create a Custom Weekly Topic",
      autoGenBtn: "Auto-Generate Questions & Starter Vocab",
      customTitleLabel: "Topic Title (English) *",
      customTitleIdLabel: "Bahasa Indonesia Subtitle (optional)",
      customCategoryLabel: "Category",
      customLevelLabel: "Target Level",
      customGuestLabel: "Special Guest (optional)",
      customIconLabel: "Card Emoji / Icon",
      customQuestionsLabel: "Discussion Questions (one per line, up to 5 shown on Theme Card)",
      cancelBtn: "Cancel",
      saveCustomBtn: "Save & Load Topic",
      downloadCardPng: "Download Theme Card (PNG)",
      copyWaAnnouncement: "Copy WhatsApp Announcement",
      markUsedBtn: "Mark as Used",
      unmarkUsedBtn: "Marked as Used ✓",
      shareLinkBtn: "Share Link",
      questionsHeading: "Discussion Questions",
      mixBonusBtn: "Mix Bonus Questions",
      restoreBtn: "Reset",
      addBtn: "+ Add",
      startersHeading: "Speaking Starters (How to Begin Answering)",
      toggleIdHints: "Hide ID hints",
      showIdHints: "Show ID hints",
      vocabEyebrow: "PRE-SESSION PREP FOR INDONESIANS",
      vocabTitle: "Topic Vocabulary Flashcards",
      vocabDesc:
        "Learn natural expressions, pronunciation (IPA + audio), and Bahasa Indonesia meanings tailored to the active topic — so you never freeze mid-sentence on Saturday night.",
      activeDeckLabel: "Active Deck:",
      modeFlip: "Flip Cards",
      modeQuiz: "Quick Quiz",
      modeCheatsheet: "Meet Cheat Sheet",
      modeAddCard: "+ Add Card",
      focusUnmastered: "Focus on Unmastered",
      shuffleBtn: "Shuffle",
      resetProgressBtn: "Reset Progress",
      listenBtn: "Listen",
      slowBtn: "Slow 0.75×",
      flipHint: "Click card or press Space to reveal Bahasa Indonesia & example",
      indoTipLabel: "Tips untuk Pembelajar Indonesia:",
      exampleLabel: "In a sentence:",
      flipBackHint: "Click or press Space to flip back",
      prevBtn: "Prev",
      flipBtn: "Flip Card",
      nextBtn: "Next",
      rateLearning: "Still Learning",
      rateAlmost: "Getting There",
      rateMastered: "Mastered ✓",
      shortcutLegend: "Shortcuts: Space = Flip · ← / → = Prev / Next · A = Listen · 1 / 2 / 3 = Confidence",
      nextQuestionBtn: "Next Question →",
      retakeQuizBtn: "Retake Quiz",
      cheatsheetTip:
        "Keep this tab open on your phone or second window during Saturday's Google Meet call for quick inspiration!",
      addCardTitle: "Add Custom Vocabulary Card to Current Topic",
      saveCardBtn: "Save Flashcard",
      archiveEyebrow: "THEME CARD LIBRARY",
      archiveTitle: "Official Cards & Topic Archive",
      archiveDesc:
        "Browse all 31 official TalkTastic topics from past sessions plus 10 fresh weekly decks. Click any card to load its Theme Card and vocabulary flashcards instantly.",
      ytBannerTitle: "Watch Real TalkTastic Saturday Sessions",
      ytBannerDesc:
        "Curious what a Saturday session feels like? Watch 19+ recorded community discussions featuring Indonesian learners and international guests on the official Speaking English Community playlist.",
      ytWatchPlaylist: "Open TalkTastic Playlist ↗",
      ytVisitChannel: "YouTube Channel ↗",
      howEyebrow: "EVERY SATURDAY · 20:15 – 21:15 WIB",
      howTitle: "How TalkTastic Works",
      howDesc:
        "One simple weekly rhythm designed so Indonesians feel prepared, relaxed, and excited to speak English.",
      step1Title: "Prep 5 Minutes with Flashcards",
      step1Desc:
        "Check this week's Theme Card and flip through 8 curated vocabulary flashcards with IPA pronunciation, audio, and Bahasa Indonesia meanings before Saturday night.",
      step2Title: "Hop Into Google Meet at 20:15 WIB",
      step2Desc:
        "Join our friendly 1-hour community call every Saturday (20:15 – 21:15 West Indonesia Time). Cameras are welcome, and shy beginners can start slow.",
      step3Title: "Speak Without Fear of Mistakes",
      step3Desc:
        "Volunteers guide the room through the Theme Card questions with a fair turn timer, speaking starters, and warm encouragement — fluency grows through real connection.",
      footerQuickLinks: "Quick Links",
      footerCommunity: "Community & Host Tools",
      joinWaBtn: "Join WhatsApp Group",
      volunteerSetupBtn: "⚙ Volunteer Setup (Meet & WA Links)",
      hostShowVocab: "Vocab & Starters",
      joinMeetModalTitle: "Join Saturday's Google Meet",
      joinMeetModalDesc:
        "Our Google Meet link changes every week. Join our Speaking English Community WhatsApp group — we drop the fresh Meet link there every Saturday right before 20:15 WIB!",
      joinMeetWaCta: "Open WhatsApp Group for Meet Link ↗",
      joinMeetHostHint: "Hosting tonight? Paste this week's Meet link ⚙",
      mobilePrepCta: "Prep Flashcards",
      mobileWaCta: "Join WA Group"
    },
    id: {
      navWeekly: "Minggu Ini",
      navGenerator: "Generator Topik",
      navFlashcards: "Flashcard",
      navArchive: "Arsip Kartu",
      navHowItWorks: "Cara Ikut",
      navHostStudio: "Studio Host",
      joinMeetBtn: "Gabung Meet Sabtu",
      heroBadge: "🇮🇩 Komunitas Gratis Mingguan · Setiap Sabtu 20:15 WIB",
      heroTitlePrefix: "Where Talks Turn",
      heroSubtitle:
        "Latihan ngobrol bahasa Inggris di lingkaran yang ramah dan tanpa rasa takut dihakimi setiap Sabtu malam. Siapkan 5 menit dengan flashcard Bahasa Indonesia, lalu gabung di Google Meet.",
      unitDays: "Hari",
      unitHours: "Jam",
      unitMins: "Menit",
      unitSecs: "Detik",
      heroStudyCta: "Pelajari Flashcard Minggu Ini ↓",
      heroWaCta: "Gabung Grup WhatsApp (Gratis)",
      heroMeetLink: "Gabung Google Meet ↗",
      addCalendarCta: "+ Google Calendar",
      hostModeBtn: "Mode Host",
      thisWeeksTopic: "TOPIK MINGGU INI",
      downloadPngBtn: "Unduh PNG",
      copyWaBtn: "Salin Undangan WA",
      shareToWaBtn: "Bagikan ke WhatsApp",
      tryAnotherBtn: "Acak Topik Lain",
      statTopics: "Topik Diskusi Pilihan",
      statVideos: "Rekaman Sesi di YouTube",
      statFree: "Gratis & Ramah Pemula",
      statSchedule: "20:15 – 21:15 WIB di Google Meet",
      ytEyebrow: "LIHAT SUASANA SESI ASLINYA",
      genEyebrow: "UNTUK HOST & RELAWAN — RUANG MODERATOR",
      genTitle: "Studio Host & Moderator",
      genDesc:
        "Pilih atau acak topik untuk Sabtu malam, atur pertanyaan tambahan, ekspor Theme Card PNG 1920×1080, atau buka Mode Host layar penuh untuk Google Meet.",
      tabGenerate: "Pilih & Kustomisasi",
      tabCustom: "+ Buat Topik Baru",
      filterCategory: "Kategori:",
      filterLevel: "Level:",
      hideUsedLabel: "Sembunyikan topik yang sudah dipakai",
      generateRandomBtn: "Acak Topik Mingguan",
      resetUsedBtn: "Reset Riwayat",
      customPanelTitle: "Buat Topik Mingguan Baru",
      autoGenBtn: "Buat Otomatis Pertanyaan & Kosakata",
      customTitleLabel: "Judul Topik (Bahasa Inggris) *",
      customTitleIdLabel: "Subjudul Bahasa Indonesia (opsional)",
      customCategoryLabel: "Kategori",
      customLevelLabel: "Target Level",
      customGuestLabel: "Tamu Spesial (opsional)",
      customIconLabel: "Emoji / Ikon Kartu",
      customQuestionsLabel: "Pertanyaan Diskusi (satu per baris, maks. 5 tampil di kartu)",
      cancelBtn: "Batal",
      saveCustomBtn: "Simpan & Muat Topik",
      downloadCardPng: "Unduh Theme Card (PNG)",
      copyWaAnnouncement: "Salin Pengumuman WhatsApp",
      markUsedBtn: "Tandai Sudah Dipakai",
      unmarkUsedBtn: "Sudah Dipakai ✓",
      shareLinkBtn: "Bagikan Link",
      questionsHeading: "Pertanyaan Diskusi",
      mixBonusBtn: "Tambah Pertanyaan Bonus",
      restoreBtn: "Reset",
      addBtn: "+ Tambah",
      startersHeading: "Kalimat Pembuka (Cara Mulai Menjawab)",
      toggleIdHints: "Sembunyikan arti ID",
      showIdHints: "Tampilkan arti ID",
      vocabEyebrow: "PERSIAPAN SEBELUM SESI",
      vocabTitle: "Flashcard Kosakata Sesuai Topik",
      vocabDesc:
        "Pelajari ungkapan natural, pelafalan (IPA + audio), dan arti bahasa Indonesia khusus untuk topik aktif — supaya kamu tidak kehabisan kata saat sesi Sabtu malam.",
      activeDeckLabel: "Dek Aktif:",
      modeFlip: "Kartu Balik",
      modeQuiz: "Kuis Kilat",
      modeCheatsheet: "Contekan Meet",
      modeAddCard: "+ Tambah Kartu",
      focusUnmastered: "Fokus yang Belum Hafal",
      shuffleBtn: "Acak Kartu",
      resetProgressBtn: "Reset Progres",
      listenBtn: "Dengar",
      slowBtn: "Pelan 0.75×",
      flipHint: "Klik kartu atau tekan Spasi untuk lihat arti & contoh kalimat",
      indoTipLabel: "Tips untuk Pembelajar Indonesia:",
      exampleLabel: "Contoh dalam kalimat:",
      flipBackHint: "Klik atau tekan Spasi untuk kembali",
      prevBtn: "Sebelumnya",
      flipBtn: "Balik Kartu",
      nextBtn: "Berikutnya",
      rateLearning: "Masih Belajar",
      rateAlmost: "Hampir Hafal",
      rateMastered: "Sudah Kuasai ✓",
      shortcutLegend: "Pintasan: Spasi = Balik · ← / → = Geser · A = Dengar · 1 / 2 / 3 = Nilai",
      nextQuestionBtn: "Pertanyaan Berikutnya →",
      retakeQuizBtn: "Ulangi Kuis",
      cheatsheetTip:
        "Biarkan tab ini terbuka di HP atau jendela lain selama panggilan Google Meet hari Sabtu untuk inspirasi cepat!",
      addCardTitle: "Tambah Flashcard Kosakata ke Topik Ini",
      saveCardBtn: "Simpan Flashcard",
      archiveEyebrow: "KOLEKSI THEME CARD",
      archiveTitle: "Arsip Kartu Resmi & Ide Topik",
      archiveDesc:
        "Jelajahi 31 topik resmi TalkTastic dari sesi terdahulu ditambah 10 topik baru siap pakai. Klik kartu mana saja untuk langsung memuat Theme Card dan flashcard-nya.",
      ytBannerTitle: "Tonton Rekaman Sesi TalkTastic",
      ytBannerDesc:
        "Penasaran seperti apa suasana sesi hari Sabtu? Tonton 19+ rekaman diskusi komunitas bersama peserta Indonesia dan tamu internasional di playlist resmi YouTube.",
      ytWatchPlaylist: "Buka Playlist TalkTastic ↗",
      ytVisitChannel: "Channel YouTube ↗",
      howEyebrow: "SETIAP SABTU · 20:15 – 21:15 WIB",
      howTitle: "Cara Kerja TalkTastic",
      howDesc:
        "Ritme mingguan sederhana agar pembelajar Indonesia merasa siap, santai, dan percaya diri berbicara bahasa Inggris.",
      step1Title: "Persiapan 5 Menit dengan Flashcard",
      step1Desc:
        "Cek Theme Card minggu ini dan pelajari 8 kosakata pilihan lengkap dengan IPA, audio, dan arti bahasa Indonesia sebelum Sabtu malam.",
      step2Title: "Gabung Google Meet Jam 20:15 WIB",
      step2Desc:
        "Masuk ke ruang obrolan santai selama 1 jam setiap Sabtu (20:15 – 21:15 WIB). Nyalakan kamera kalau nyaman, pemula boleh mulai pelan-pelan.",
      step3Title: "Bicara Tanpa Takut Salah",
      step3Desc:
        "Relawan memandu pertanyaan Theme Card dengan timer giliran yang adil, kalimat pembuka, dan dukungan hangat — kelancaran tumbuh lewat obrolan nyata.",
      footerQuickLinks: "Tautan Cepat",
      footerCommunity: "Komunitas & Alat Host",
      joinWaBtn: "Gabung Grup WhatsApp",
      volunteerSetupBtn: "⚙ Pengaturan Relawan (Link Meet & WA)",
      hostShowVocab: "Kosakata & Pembuka",
      joinMeetModalTitle: "Gabung Google Meet Sabtu Malam",
      joinMeetModalDesc:
        "Link Google Meet kami berganti setiap minggu. Gabung ke grup WhatsApp Speaking English Community — link Meet terbaru dibagikan di sana setiap Sabtu menjelang jam 20:15 WIB!",
      joinMeetWaCta: "Buka Grup WhatsApp untuk Link Meet ↗",
      joinMeetHostHint: "Jadi host malam ini? Tempel link Meet minggu ini ⚙",
      mobilePrepCta: "Pelajari Flashcard",
      mobileWaCta: "Gabung Grup WA"
    }
  };

  /* ---------- Utilities ---------- */
  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function readJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      /* ignore storage quota/private-mode errors */
    }
  }

  function showToast(msg) {
    var el = $("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      el.hidden = true;
    }, 2800);
  }

  function getIsoWeekNumber(dateUtc) {
    var d = new Date(Date.UTC(dateUtc.getUTCFullYear(), dateUtc.getUTCMonth(), dateUtc.getUTCDate()));
    var dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
  }

  /* ---------- State ---------- */
  var state = {
    lang: localStorage.getItem(STORAGE.lang) || "en",
    theme: localStorage.getItem(STORAGE.theme) || "light",
    usedTopicIds: readJson(STORAGE.usedTopics, []),
    customTopics: readJson(STORAGE.customTopics, []),
    customVocabByTopic: readJson(STORAGE.customVocab, {}),
    masteryByTopic: readJson(STORAGE.mastery, {}),
    overrides: readJson(STORAGE.overrides, {}),

    activeTopicId: null,
    activeQuestions: [],
    showStarterIdHints: true,

    genCategory: "all",
    genLevel: "all",
    hideUsed: false,

    archiveSearch: "",
    archiveFilter: "all",
    archiveExpanded: false,

    vocabMode: "flip",
    cardOrder: [],
    cardPos: 0,
    isFlipped: false,
    focusUnmastered: false,

    quizQuestions: [],
    quizIndex: 0,
    quizScore: 0,
    quizAnswered: false,

    hostQIndex: 0,
    hostTimerTotal: 120,
    hostTimerLeft: 120,
    hostTimerInterval: null
  };

  function getAllTopics() {
    var base = window.TALKTASTIC_TOPICS || [];
    return base.concat(state.customTopics || []);
  }

  function getTopicById(id) {
    var all = getAllTopics();
    for (var i = 0; i < all.length; i++) {
      if (all[i].id === id) return all[i];
    }
    return all[0] || null;
  }

  function getActiveTopic() {
    return getTopicById(state.activeTopicId) || getAllTopics()[0];
  }

  function getEffectiveConfig() {
    var cfg = window.TALKTASTIC_CONFIG || {};
    var links = cfg.links || {};
    var ov = state.overrides || {};
    return {
      googleMeet: ov.googleMeet !== undefined ? ov.googleMeet : (links.googleMeet || ""),
      whatsappGroup: ov.whatsappGroup !== undefined ? ov.whatsappGroup : (links.whatsappGroup || ""),
      featuredTopicId: ov.featuredTopicId !== undefined ? ov.featuredTopicId : cfg.featuredTopicId,
      youtubePlaylist: links.youtubePlaylist || "https://youtube.com/playlist?list=PLjbaRD0N3eB2ut_zp4RLpiQkdc9M9qqW4",
      youtubeChannel: links.youtubeChannel || "https://www.youtube.com/@speakingenglishcommunity"
    };
  }

  function getTopicVocab(topic) {
    if (!topic) return [];
    var base = (topic.vocab || []).slice();
    var extra = state.customVocabByTopic[topic.id] || [];
    return base.concat(extra);
  }

  /* ---------- WIB Countdown & Calendar ---------- */
  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function getNextSaturdaySessionUtc() {
    var nowMs = Date.now();
    var wibOffset = 7 * 3600 * 1000;
    var wibNow = new Date(nowMs + wibOffset);

    var day = wibNow.getUTCDay(); // 0=Sun..6=Sat
    var minsNow = wibNow.getUTCHours() * 60 + wibNow.getUTCMinutes();
    var startMins = 20 * 60 + 15;
    var endMins = 21 * 60 + 15;

    var isLive = day === 6 && minsNow >= startMins && minsNow < endMins;
    var daysUntilSat = (6 - day + 7) % 7;
    if (day === 6 && minsNow >= endMins) {
      daysUntilSat = 7;
    }

    // Target 20:15 WIB = 13:15 UTC on that Saturday
    var targetWibMidnightUtc = Date.UTC(
      wibNow.getUTCFullYear(),
      wibNow.getUTCMonth(),
      wibNow.getUTCDate() + daysUntilSat,
      0,
      0,
      0
    );
    var startUtcMs = targetWibMidnightUtc + (20 * 60 + 15) * 60 * 1000 - wibOffset;
    var endUtcMs = startUtcMs + 60 * 60 * 1000;

    return {
      isLive: isLive,
      startUtcMs: startUtcMs,
      endUtcMs: endUtcMs,
      wibNow: wibNow
    };
  }

  function updateCountdown() {
    var info = getNextSaturdaySessionUtc();
    var nowMs = Date.now();

    var clockEl = $("wibClockText");
    if (clockEl) {
      clockEl.textContent =
        "WIB " + pad2(info.wibNow.getUTCHours()) + ":" + pad2(info.wibNow.getUTCMinutes());
    }

    var badgeEl = $("sessionStatusBadge");
    var dotEl = $("statusDot");

    if (info.isLive) {
      if (dotEl) dotEl.classList.add("is-live");
      if (badgeEl) {
        badgeEl.textContent = state.lang === "id" ? "SEDANG BERLANGSUNG!" : "LIVE NOW!";
      }
      var leftMs = Math.max(0, info.endUtcMs - nowMs);
      var minsLeft = Math.floor(leftMs / 60000);
      var secsLeft = Math.floor((leftMs % 60000) / 1000);
      $("countdownDays").textContent = "00";
      $("countdownHours").textContent = "00";
      $("countdownMins").textContent = pad2(minsLeft);
      $("countdownSecs").textContent = pad2(secsLeft);
    } else {
      if (dotEl) dotEl.classList.remove("is-live");
      if (badgeEl) {
        badgeEl.textContent = state.lang === "id" ? "Sesi Sabtu Berikutnya" : "Next Saturday Session";
      }
      var diff = Math.max(0, info.startUtcMs - nowMs);
      var d = Math.floor(diff / 86400000);
      var h = Math.floor((diff % 86400000) / 3600000);
      var m = Math.floor((diff % 3600000) / 60000);
      var s = Math.floor((diff % 60000) / 1000);
      $("countdownDays").textContent = pad2(d);
      $("countdownHours").textContent = pad2(h);
      $("countdownMins").textContent = pad2(m);
      $("countdownSecs").textContent = pad2(s);
    }

    var localEl = $("localTimeText");
    if (localEl) {
      try {
        var startDate = new Date(info.startUtcMs);
        var endDate = new Date(info.endUtcMs);
        var fmtDay = new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(startDate);
        var fmtStart = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" }).format(startDate);
        var fmtEnd = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit" }).format(endDate);
        localEl.textContent =
          (state.lang === "id" ? "Waktu lokal Anda: " : "Your local time: ") +
          fmtDay + ", " + fmtStart + " – " + fmtEnd;
      } catch (e) {
        localEl.textContent = "Saturday, 20:15 – 21:15 WIB";
      }
    }
  }

  function openGoogleCalendar() {
    var info = getNextSaturdaySessionUtc();
    var topic = getActiveTopic();
    var cfg = getEffectiveConfig();

    function toGCalUtc(ms) {
      var d = new Date(ms);
      return (
        d.getUTCFullYear() +
        pad2(d.getUTCMonth() + 1) +
        pad2(d.getUTCDate()) +
        "T" +
        pad2(d.getUTCHours()) +
        pad2(d.getUTCMinutes()) +
        "00Z"
      );
    }

    var dates = toGCalUtc(info.startUtcMs) + "/" + toGCalUtc(info.endUtcMs);
    var title = "TalkTastic Saturday English Session: " + (topic ? topic.title : "Weekly Topic");
    var meetNote = cfg.googleMeet
      ? "Google Meet: " + cfg.googleMeet + "\n"
      : "Google Meet: Fresh weekly link shared in WhatsApp Group (" +
        (cfg.whatsappGroup || "Speaking English Community") +
        ")\n";

    var details =
      "Speaking English Community — TalkTastic\n" +
      "Topic: " + (topic ? topic.cardNumber + " " + topic.title : "Weekly Conversation") + "\n" +
      meetNote +
      "Prep flashcards & questions: " + window.location.href;

    var url =
      "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(title) +
      "&dates=" + encodeURIComponent(dates) +
      "&details=" + encodeURIComponent(details) +
      "&location=" + encodeURIComponent(cfg.googleMeet || "Google Meet (link shared in WhatsApp Group)");

    window.open(url, "_blank", "noopener,noreferrer");
  }

  /* ---------- Topic Selection & Rendering ---------- */
  function pickInitialTopicId() {
    var hash = window.location.hash || "";
    var match = hash.match(/topic=([a-z0-9-_]+)/i);
    if (match && getTopicById(match[1])) {
      return match[1];
    }

    var cfg = getEffectiveConfig();
    if (cfg.featuredTopicId && getTopicById(cfg.featuredTopicId)) {
      return cfg.featuredTopicId;
    }

    var all = getAllTopics();
    var wibNow = new Date(Date.now() + 7 * 3600 * 1000);
    var weekNum = getIsoWeekNumber(wibNow);
    return all[weekNum % all.length].id;
  }

  function loadTopic(topicId, updateHash) {
    var topic = getTopicById(topicId);
    if (!topic) return;

    state.activeTopicId = topic.id;
    state.activeQuestions = (topic.questions || []).slice();

    if (updateHash) {
      try {
        history.replaceState(null, "", "#topic=" + encodeURIComponent(topic.id));
      } catch (e) {
        /* ignore */
      }
    }

    renderHeroThemeCard();
    renderGeneratorWorkspace();
    syncFlashcardDeck(true);
    renderArchive();
  }

  function renderQuestionsListIntoUl(ulEl, questions) {
    if (!ulEl) return;
    ulEl.innerHTML = questions
      .slice(0, 5)
      .map(function (q) {
        return "<li>" + escapeHtml(q) + "</li>";
      })
      .join("");
  }

  function renderHeroThemeCard() {
    var topic = getActiveTopic();
    if (!topic) return;

    $("heroCardNumber").textContent = topic.cardNumber || "#";
    $("heroCardLevel").textContent = topic.level || "B1-B2";
    $("heroCardTitle").textContent = topic.title;
    $("heroCardIcon").textContent = topic.icon || "💬";
    renderQuestionsListIntoUl($("heroCardQuestions"), state.activeQuestions);

    var guestEl = $("heroCardGuest");
    if (topic.specialGuest) {
      guestEl.textContent = "Special guest: " + topic.specialGuest;
      guestEl.hidden = false;
    } else {
      guestEl.hidden = true;
    }
  }

  function renderGeneratorWorkspace() {
    var topic = getActiveTopic();
    if (!topic) return;

    $("genCardNumber").textContent = topic.cardNumber || "#";
    $("genCardTitle").textContent = topic.title;
    $("genCardTitleId").textContent = topic.titleId || "";
    $("genCardCategory").textContent = topic.category || "everyday";
    $("genCardLevel").textContent = topic.level || "B1-B2";
    $("genCardIcon").textContent = topic.icon || "💬";

    var isUsed = state.usedTopicIds.indexOf(topic.id) !== -1;
    $("genCardUsedBadge").hidden = !isUsed;
    var usedBtn = $("toggleUsedBtn");
    if (usedBtn) {
      usedBtn.textContent = isUsed
        ? (I18N[state.lang].unmarkUsedBtn || "Marked as Used ✓")
        : "✓ " + (I18N[state.lang].markUsedBtn || "Mark as Used");
    }

    var guestEl = $("genCardGuest");
    if (topic.specialGuest) {
      guestEl.textContent = "Special guest: " + topic.specialGuest;
      guestEl.hidden = false;
    } else {
      guestEl.hidden = true;
    }

    renderQuestionsListIntoUl($("genCardQuestions"), state.activeQuestions);

    // Editable questions list
    var listEl = $("activeQuestionsList");
    listEl.innerHTML = state.activeQuestions
      .map(function (q, idx) {
        return (
          '<li class="q-item">' +
          '<div class="q-item-main"><span class="q-num">' + (idx + 1) + '.</span><span>' + escapeHtml(q) + "</span></div>" +
          (state.activeQuestions.length > 1
            ? '<button type="button" class="q-remove-btn" data-q-index="' + idx + '" title="Remove question">✕</button>'
            : "") +
          "</li>"
        );
      })
      .join("");

    // Speaking starters
    var startersEl = $("startersList");
    var starters = topic.starters || [];
    startersEl.innerHTML = starters
      .map(function (st) {
        return (
          '<li class="starter-item">' +
          '<span class="starter-en">"' + escapeHtml(st.en) + '"</span>' +
          (state.showStarterIdHints && st.id
            ? '<span class="starter-id">' + escapeHtml(st.id) + "</span>"
            : "") +
          "</li>"
        );
      })
      .join("");
  }

  function generateRandomTopic() {
    var all = getAllTopics();
    var pool = all.filter(function (t) {
      if (state.genCategory !== "all" && t.category !== state.genCategory) return false;
      if (state.genLevel !== "all" && t.level !== state.genLevel) return false;
      if (state.hideUsed && state.usedTopicIds.indexOf(t.id) !== -1) return false;
      return true;
    });

    if (!pool.length) {
      showToast(
        state.lang === "id"
          ? "Tidak ada topik yang cocok dengan filter ini."
          : "No topics match the current filters. Try loosening filters!"
      );
      return;
    }

    var candidates = pool.filter(function (t) {
      return t.id !== state.activeTopicId;
    });
    if (!candidates.length) candidates = pool;

    var chosen = candidates[Math.floor(Math.random() * candidates.length)];
    loadTopic(chosen.id, true);
    showToast("🎲 Loaded: " + chosen.cardNumber + " " + chosen.title);
  }

  function mixBonusQuestions() {
    var topic = getActiveTopic();
    if (!topic) return;
    var bonus = (topic.bonusQuestions || []).slice();
    if (!bonus.length) {
      showToast("No extra bonus questions on this card — add your own below!");
      return;
    }

    var next = null;
    for (var i = 0; i < bonus.length; i++) {
      if (state.activeQuestions.indexOf(bonus[i]) === -1) {
        next = bonus[i];
        break;
      }
    }

    if (!next) {
      showToast("All bonus questions are already included!");
      return;
    }

    if (state.activeQuestions.length >= 5) {
      state.activeQuestions[state.activeQuestions.length - 1] = next;
    } else {
      state.activeQuestions.push(next);
    }
    renderHeroThemeCard();
    renderGeneratorWorkspace();
    showToast("🔀 Mixed in a bonus follow-up question!");
  }

  /* ---------- Custom Topic Creator ---------- */
  function autoGenerateCustomFields() {
    var title = ($("customTitleInput").value || "").trim() || "Everyday Life in Indonesia";
    var bank = window.TALKTASTIC_QUESTION_BANK;
    if (!bank) return;

    var qs = bank.questionTemplates.map(function (tpl) {
      return tpl.replace(/\{topic\}/g, title);
    });
    $("customQuestionsInput").value = qs.join("\n");
    showToast("✨ Auto-generated 5 conversation questions!");
  }

  function saveCustomTopic() {
    var title = ($("customTitleInput").value || "").trim();
    if (!title) {
      showToast("Please enter a Topic Title first.");
      $("customTitleInput").focus();
      return;
    }

    var lines = ($("customQuestionsInput").value || "")
      .split(/\r?\n/)
      .map(function (s) { return s.trim(); })
      .filter(Boolean);

    var bank = window.TALKTASTIC_QUESTION_BANK;
    if (!lines.length && bank) {
      lines = bank.questionTemplates.slice(0, 4).map(function (tpl) {
        return tpl.replace(/\{topic\}/g, title);
      });
    }

    var slugBase = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "custom-topic";
    var id = "custom-" + slugBase + "-" + Date.now().toString().slice(-4);
    var cardNum = "#C" + (state.customTopics.length + 1);

    var starters = bank
      ? bank.starterTemplates.map(function (s) {
          return {
            en: s.en.replace(/\{topic\}/g, title.toLowerCase()),
            id: s.id.replace(/\{topic\}/g, title.toLowerCase())
          };
        })
      : [];

    var vocab = bank ? bank.universalVocab.slice() : [];

    var newTopic = {
      id: id,
      cardNumber: cardNum,
      title: title,
      titleId: ($("customTitleIdInput").value || "").trim(),
      category: $("customCategorySelect").value || "everyday",
      level: $("customLevelSelect").value || "B1-B2",
      icon: ($("customIconInput").value || "").trim() || "💬",
      isOfficial: false,
      isCustom: true,
      hasYouTube: false,
      specialGuest: ($("customGuestInput").value || "").trim() || null,
      questions: lines.slice(0, 5),
      bonusQuestions: [],
      starters: starters,
      vocab: vocab
    };

    state.customTopics.push(newTopic);
    writeJson(STORAGE.customTopics, state.customTopics);

    $("customTopicPanel").hidden = true;
    $("generatorControlsPanel").hidden = false;
    $("tabGenerateTopic").classList.add("active");
    $("tabCreateCustom").classList.remove("active");

    populateFeaturedTopicDropdown();
    loadTopic(newTopic.id, true);
    showToast("Saved custom topic: " + newTopic.title);
  }

  /* ---------- WhatsApp & Share ---------- */
  function copyWhatsAppAnnouncement() {
    var topic = getActiveTopic();
    if (!topic) return;
    var cfg = getEffectiveConfig();
    var vocab = getTopicVocab(topic).slice(0, 4);

    var lines = [
      "*Speaking English Community — TalkTast!c* 🎙️",
      "Where Talks Turn Fantastic!",
      "",
      "🗓️ *Every Saturday · 20:15 – 21:15 WIB*",
      "📍 *Google Meet:* " +
        (cfg.googleMeet || "Fresh link shared in this group right before 20:15 WIB"),
      cfg.whatsappGroup ? "💬 *WhatsApp Group:* " + cfg.whatsappGroup : "",
      "",
      "🃏 *Theme Card " + topic.cardNumber + ": " + topic.title + "*",
      ""
    ].filter(function (line, idx, arr) {
      return !(line === "" && arr[idx - 1] === "");
    });

    state.activeQuestions.slice(0, 5).forEach(function (q) {
      lines.push("• " + q);
    });

    if (vocab.length) {
      lines.push("");
      lines.push("📚 *Vocab Prep for Tonight:*");
      vocab.forEach(function (v) {
        lines.push("– *" + v.word + "* (" + v.ipa + "): " + v.idMeaning);
      });
    }

    if (window.location.protocol.indexOf("http") === 0) {
      lines.push("");
      lines.push("🔗 Open Theme Card & Flashcards: " + window.location.origin + window.location.pathname + "#topic=" + topic.id);
    }

    copyTextToClipboard(lines.join("\n"), "📋 WhatsApp announcement copied!");
  }

  function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg);
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {
      showToast("Copy failed — please copy manually from URL.");
    }
    document.body.removeChild(ta);
  }

  /* ---------- Flashcards, TTS, SRS & Quiz ---------- */
  function getTopicMasteryMap(topicId) {
    return state.masteryByTopic[topicId] || {};
  }

  function syncFlashcardDeck(resetIndex) {
    var selectEl = $("flashcardTopicSelect");
    var all = getAllTopics();
    if (selectEl) {
      selectEl.innerHTML = all
        .map(function (t) {
          var sel = t.id === state.activeTopicId ? " selected" : "";
          return '<option value="' + escapeHtml(t.id) + '"' + sel + ">" + escapeHtml(t.cardNumber + " — " + t.title) + "</option>";
        })
        .join("");
    }

    var topic = getActiveTopic();
    var vocab = getTopicVocab(topic);
    var masteryMap = getTopicMasteryMap(topic.id);

    var indices = [];
    for (var i = 0; i < vocab.length; i++) {
      if (state.focusUnmastered && masteryMap[vocab[i].word] === "mastered") continue;
      indices.push(i);
    }
    if (!indices.length && vocab.length) {
      // If everything is mastered and focusUnmastered was checked, show all cleanly
      for (var j = 0; j < vocab.length; j++) indices.push(j);
    }

    state.cardOrder = indices;
    if (resetIndex) {
      state.cardPos = 0;
      state.isFlipped = false;
    } else if (state.cardPos >= state.cardOrder.length) {
      state.cardPos = 0;
    }

    renderFlashcardProgress();
    renderCurrentFlashcard();
    renderCheatSheet();
    initQuiz();
  }

  function renderFlashcardProgress() {
    var topic = getActiveTopic();
    var vocab = getTopicVocab(topic);
    var masteryMap = getTopicMasteryMap(topic.id);
    var masteredCount = 0;
    for (var i = 0; i < vocab.length; i++) {
      if (masteryMap[vocab[i].word] === "mastered") masteredCount++;
    }
    var pct = vocab.length ? Math.round((masteredCount / vocab.length) * 100) : 0;
    $("vocabStatsText").textContent = masteredCount + " / " + vocab.length + " mastered";
    $("vocabProgressBar").style.width = pct + "%";
  }

  function renderCurrentFlashcard() {
    var topic = getActiveTopic();
    var vocab = getTopicVocab(topic);
    var card3d = $("flashcard3d");

    if (!vocab.length || !state.cardOrder.length) {
      $("cardPositionText").textContent = "0 / 0";
      return;
    }

    var idx = state.cardOrder[state.cardPos] || 0;
    var item = vocab[idx];
    var masteryMap = getTopicMasteryMap(topic.id);
    var status = masteryMap[item.word] || "new";

    $("cardPositionText").textContent = "Card " + (state.cardPos + 1) + " of " + state.cardOrder.length;
    $("fcCefr").textContent = item.cefr || "B1";
    $("fcPos").textContent = item.pos || "phrase";
    $("fcWord").textContent = item.word;
    $("fcIpa").textContent = item.ipa || "";

    $("fcWordBack").textContent = item.word;
    $("fcIdMeaning").textContent = item.idMeaning;
    $("fcTip").textContent = item.tip || "Praktikkan kata ini dalam kalimat pendek saat sesi Sabtu nanti!";
    $("fcExample").textContent = item.example;
    $("fcExampleId").textContent = item.exampleId || "";

    var badge = $("fcMasteryBadge");
    badge.className = "fc-mastery-badge";
    if (status === "mastered") {
      badge.textContent = "Mastered ✓";
      badge.classList.add("status-mastered");
    } else if (status === "almost") {
      badge.textContent = "Getting There";
      badge.classList.add("status-almost");
    } else if (status === "learning") {
      badge.textContent = "Still Learning";
      badge.classList.add("status-learning");
    } else {
      badge.textContent = "New";
    }

    if (state.isFlipped) {
      card3d.classList.add("is-flipped");
    } else {
      card3d.classList.remove("is-flipped");
    }
  }

  function flipCard(forceState) {
    state.isFlipped = typeof forceState === "boolean" ? forceState : !state.isFlipped;
    var card3d = $("flashcard3d");
    if (card3d) {
      card3d.classList.toggle("is-flipped", state.isFlipped);
    }
  }

  function moveCard(delta) {
    if (!state.cardOrder.length) return;
    state.cardPos = (state.cardPos + delta + state.cardOrder.length) % state.cardOrder.length;
    state.isFlipped = false;
    renderCurrentFlashcard();
  }

  function rateCurrentCard(rating) {
    var topic = getActiveTopic();
    var vocab = getTopicVocab(topic);
    if (!vocab.length || !state.cardOrder.length) return;
    var item = vocab[state.cardOrder[state.cardPos]];

    if (!state.masteryByTopic[topic.id]) state.masteryByTopic[topic.id] = {};
    state.masteryByTopic[topic.id][item.word] = rating;
    writeJson(STORAGE.mastery, state.masteryByTopic);

    renderFlashcardProgress();
    renderCurrentFlashcard();
    setTimeout(function () {
      moveCard(1);
    }, 220);
  }

  function speakText(text, rate) {
    if (!("speechSynthesis" in window)) {
      showToast("Audio pronunciation isn't supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    var utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = rate || 1;
    var voices = window.speechSynthesis.getVoices();
    for (var i = 0; i < voices.length; i++) {
      if (/en[-_](US|GB|AU)/i.test(voices[i].lang)) {
        utter.voice = voices[i];
        break;
      }
    }
    window.speechSynthesis.speak(utter);
  }

  function renderCheatSheet() {
    var topic = getActiveTopic();
    var vocab = getTopicVocab(topic);
    var grid = $("cheatsheetGrid");
    if (!grid) return;

    grid.innerHTML = vocab
      .map(function (v, idx) {
        return (
          '<article class="cs-card">' +
          '<div class="cs-head">' +
          '<div><span class="cs-word">' + escapeHtml(v.word) + '</span> <span class="cs-ipa mono">' + escapeHtml(v.ipa || "") + "</span></div>" +
          '<button type="button" class="audio-btn audio-xs" data-cs-speak="' + idx + '">🔊</button>' +
          "</div>" +
          '<div class="cs-meaning">' + escapeHtml(v.idMeaning) + "</div>" +
          '<p class="cs-example">"' + escapeHtml(v.example) + '"</p>' +
          "</article>"
        );
      })
      .join("");
  }

  /* ---------- Quiz Engine ---------- */
  function initQuiz() {
    var topic = getActiveTopic();
    var vocab = getTopicVocab(topic);
    if (vocab.length < 4) return;

    var shuffled = vocab.slice().sort(function () { return Math.random() - 0.5; });
    var chosen = shuffled.slice(0, Math.min(5, shuffled.length));

    state.quizQuestions = chosen.map(function (target, i) {
      var distractors = vocab
        .filter(function (v) { return v.word !== target.word; })
        .sort(function () { return Math.random() - 0.5; })
        .slice(0, 3);

      var isMeaningType = i % 2 === 0;
      if (isMeaningType) {
        var opts = [target].concat(distractors).sort(function () { return Math.random() - 0.5; });
        return {
          prompt: 'What is the Bahasa Indonesia meaning of "' + target.word + '"?',
          options: opts.map(function (o) { return o.idMeaning; }),
          correctIndex: opts.indexOf(target),
          explanation: target.word + " (" + target.ipa + ") = " + target.idMeaning + '. Example: "' + target.example + '"'
        };
      } else {
        var opts2 = [target].concat(distractors).sort(function () { return Math.random() - 0.5; });
        return {
          prompt: 'Which expression means: "' + target.idMeaning + '"?',
          options: opts2.map(function (o) { return o.word; }),
          correctIndex: opts2.indexOf(target),
          explanation: target.word + " (" + target.ipa + ") — " + (target.tip || target.example)
        };
      }
    });

    state.quizIndex = 0;
    state.quizScore = 0;
    state.quizAnswered = false;
    renderQuizStep();
  }

  function renderQuizStep() {
    var total = state.quizQuestions.length;
    if (!total) return;

    if (state.quizIndex >= total) {
      $("quizProgressText").textContent = "Quiz Complete!";
      $("quizScoreBadge").textContent = "Score: " + state.quizScore + " / " + total;
      $("quizPrompt").textContent =
        state.quizScore >= 4
          ? "Awesome job! You're ready to use these expressions this Saturday! 🎉"
          : "Nice practice! Flip through the cards once more and try again.";
      $("quizOptions").innerHTML = "";
      $("quizFeedback").hidden = true;
      $("quizNextBtn").hidden = true;
      $("quizRestartBtn").hidden = false;
      return;
    }

    var q = state.quizQuestions[state.quizIndex];
    state.quizAnswered = false;
    $("quizProgressText").textContent = "Question " + (state.quizIndex + 1) + " of " + total;
    $("quizScoreBadge").textContent = "Score: " + state.quizScore;
    $("quizPrompt").textContent = q.prompt;
    $("quizFeedback").hidden = true;
    $("quizNextBtn").hidden = true;
    $("quizRestartBtn").hidden = true;

    $("quizOptions").innerHTML = q.options
      .map(function (opt, idx) {
        return '<button type="button" class="quiz-option-btn" data-quiz-opt="' + idx + '">' + escapeHtml(opt) + "</button>";
      })
      .join("");
  }

  /* ---------- Archive Grid ---------- */
  function renderArchive() {
    var all = getAllTopics();
    var q = (state.archiveSearch || "").trim().toLowerCase();

    var filtered = all.filter(function (t) {
      if (state.archiveFilter === "official" && !t.isOfficial) return false;
      if (state.archiveFilter === "fresh" && (t.isOfficial || t.isCustom)) return false;
      if (state.archiveFilter === "youtube" && !t.hasYouTube) return false;
      if (state.archiveFilter === "unused" && state.usedTopicIds.indexOf(t.id) !== -1) return false;
      if (state.archiveFilter === "custom" && !t.isCustom) return false;

      if (q) {
        var haystack = [
          t.cardNumber,
          t.title,
          t.titleId || "",
          t.category,
          t.level,
          (t.questions || []).join(" "),
          (t.vocab || []).map(function (v) { return v.word + " " + v.idMeaning; }).join(" ")
        ]
          .join(" ")
          .toLowerCase();
        if (haystack.indexOf(q) === -1) return false;
      }
      return true;
    });

    $("archiveCountText").textContent = filtered.length + " topics";
    var grid = $("archiveGrid");
    var expandWrap = $("archiveExpandWrap");
    var expandBtn = $("archiveExpandBtn");

    if (!filtered.length) {
      grid.innerHTML = '<div class="card-surface" style="padding:1.5rem;grid-column:1/-1;text-align:center;">No topics match your search.</div>';
      if (expandWrap) expandWrap.hidden = true;
      return;
    }

    var defaultLimit = window.innerWidth < 768 ? 4 : 8;
    var isSearching = Boolean(q);
    var shouldPaginate = !isSearching && !state.archiveExpanded && filtered.length > defaultLimit;
    var visibleList = shouldPaginate ? filtered.slice(0, defaultLimit) : filtered;

    if (expandWrap && expandBtn) {
      if (isSearching || filtered.length <= defaultLimit) {
        expandWrap.hidden = true;
      } else {
        expandWrap.hidden = false;
        var remaining = filtered.length - defaultLimit;
        if (state.archiveExpanded) {
          expandBtn.textContent = state.lang === "id" ? "Tampilkan Lebih Sedikit ↑" : "Show Fewer Topics ↑";
        } else {
          expandBtn.textContent =
            state.lang === "id"
              ? "Lihat Semua " + filtered.length + " Topik (" + remaining + " lainnya) ↓"
              : "View All " + filtered.length + " Topics (" + remaining + " more) ↓";
        }
      }
    }

    grid.innerHTML = visibleList
      .map(function (t) {
        var isActive = t.id === state.activeTopicId;
        var isUsed = state.usedTopicIds.indexOf(t.id) !== -1;
        var vocabCount = getTopicVocab(t).length;
        return (
          '<article class="archive-card' +
          (isActive ? " is-active" : "") +
          '" data-load-topic="' +
          escapeHtml(t.id) +
          '" role="button" tabindex="0" aria-label="Load topic ' +
          escapeHtml(t.title) +
          '">' +
          "<div>" +
          '<div class="ac-top">' +
          '<div style="display:flex;align-items:center;gap:0.4rem;">' +
          '<span class="ac-num mono">' +
          escapeHtml(t.cardNumber) +
          "</span>" +
          (isActive ? '<span class="ac-active-pill">Active ✓</span>' : "") +
          "</div>" +
          '<span class="ac-icon">' +
          escapeHtml(t.icon || "💬") +
          "</span>" +
          "</div>" +
          '<h3 class="ac-title">' +
          escapeHtml(t.title) +
          "</h3>" +
          '<p class="ac-title-id">' +
          escapeHtml(t.titleId || "") +
          "</p>" +
          "</div>" +
          '<div class="ac-footer">' +
          '<div class="ac-meta">' +
          '<span class="mono">' +
          escapeHtml(t.level) +
          "</span>" +
          "<span>·</span>" +
          "<span>" +
          vocabCount +
          " cards</span>" +
          (t.hasYouTube ? '<span>·</span><span class="ac-yt">▶ YouTube</span>' : "") +
          (isUsed ? "<span>· ✓ Used</span>" : "") +
          "</div>" +
          '<span class="ac-load-link">' +
          (isActive ? "Loaded" : "Load →") +
          "</span>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  /* ---------- Host Mode & Timer ---------- */
  function openHostMode() {
    var topic = getActiveTopic();
    if (!topic) return;
    state.hostQIndex = 0;
    $("hostModeModal").hidden = false;
    renderHostQuestion();
    renderHostVocabStrip();
  }

  function renderHostQuestion() {
    var topic = getActiveTopic();
    var qs = state.activeQuestions.length ? state.activeQuestions : (topic.questions || []);
    if (state.hostQIndex >= qs.length) state.hostQIndex = 0;
    if (state.hostQIndex < 0) state.hostQIndex = qs.length - 1;

    $("hostTopicBadge").textContent = "Theme Card " + (topic.cardNumber || "#");
    $("hostTopicTitle").textContent = topic.title;
    $("hostQuestionCounter").textContent = "Question " + (state.hostQIndex + 1) + " of " + qs.length;
    $("hostQuestionText").textContent = qs[state.hostQIndex] || "";
  }

  function renderHostVocabStrip() {
    var topic = getActiveTopic();
    var vocab = getTopicVocab(topic).slice(0, 8);
    $("hostVocabStrip").innerHTML = vocab
      .map(function (v) {
        return (
          '<div class="host-vocab-chip">' +
          "<strong>" + escapeHtml(v.word) + "</strong>" +
          "<span>" + escapeHtml(v.idMeaning) + "</span>" +
          "</div>"
        );
      })
      .join("");
  }

  function formatTimer(sec) {
    return pad2(Math.floor(sec / 60)) + ":" + pad2(sec % 60);
  }

  function setHostTimer(seconds) {
    clearInterval(state.hostTimerInterval);
    state.hostTimerInterval = null;
    state.hostTimerTotal = seconds;
    state.hostTimerLeft = seconds;
    $("hostTimerDisplay").textContent = formatTimer(seconds);
    $("hostTimerStartBtn").textContent = "▶ Start";
  }

  function playSoftChime() {
    try {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      var ctx = new AudioCtx();
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, ctx.currentTime);
      gain.gain.setValueAtTime(0.14, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.65);
    } catch (e) {
      /* ignore audio autoplay blocks */
    }
  }

  /* ---------- Volunteer Setup & Meet Links ---------- */
  function populateFeaturedTopicDropdown() {
    var sel = $("setupFeaturedSelect");
    if (!sel) return;
    var all = getAllTopics();
    var html = '<option value="">Auto-rotate weekly (based on calendar week)</option>';
    html += all
      .map(function (t) {
        return '<option value="' + escapeHtml(t.id) + '">' + escapeHtml(t.cardNumber + " — " + t.title) + "</option>";
      })
      .join("");
    sel.innerHTML = html;
  }

  function openSetupModal() {
    populateFeaturedTopicDropdown();
    var cfg = getEffectiveConfig();
    $("setupMeetInput").value = cfg.googleMeet || "";
    $("setupWaInput").value = cfg.whatsappGroup || "";
    $("setupFeaturedSelect").value = cfg.featuredTopicId || "";
    $("setupModal").hidden = false;
  }

  function handleJoinMeet() {
    var cfg = getEffectiveConfig();
    if (cfg.googleMeet) {
      window.open(cfg.googleMeet, "_blank", "noopener,noreferrer");
    } else {
      var waLink = $("joinMeetWaLink");
      if (waLink) {
        waLink.href = cfg.whatsappGroup || "https://chat.whatsapp.com/BQUOhPG9AlLLbLFy621sri";
      }
      $("joinMeetModal").hidden = false;
    }
  }

  function handleJoinWhatsApp() {
    var cfg = getEffectiveConfig();
    if (cfg.whatsappGroup) {
      window.open(cfg.whatsappGroup, "_blank", "noopener,noreferrer");
    } else {
      showToast("Set your WhatsApp invite link below first!");
      openSetupModal();
    }
  }

  /* ---------- Theme & UI Language ---------- */
  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem(STORAGE.theme, state.theme);
    $("themeIcon").textContent = state.theme === "dark" ? "☀️" : "🌙";
  }

  function applyLanguage(lang) {
    state.lang = lang === "id" ? "id" : "en";
    localStorage.setItem(STORAGE.lang, state.lang);
    $("langBadge").textContent = state.lang.toUpperCase();

    var dict = I18N[state.lang];
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict[key]) {
        nodes[i].textContent = dict[key];
      }
    }
    updateCountdown();
    renderGeneratorWorkspace();
    if (state.activeTopicId) renderArchive();
  }

  /* ---------- Event Wiring ---------- */
  function bindEvents() {
    $("mobileMenuBtn").addEventListener("click", function () {
      var nav = $("navLinks");
      var open = nav.classList.toggle("open");
      this.setAttribute("aria-expanded", String(open));
    });

    $("navLinks").addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        $("navLinks").classList.remove("open");
      }
    });

    $("themeToggleBtn").addEventListener("click", function () {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    $("langToggleBtn").addEventListener("click", function () {
      applyLanguage(state.lang === "en" ? "id" : "en");
    });

    $("navJoinMeetBtn").addEventListener("click", handleJoinMeet);
    $("heroMeetBtn").addEventListener("click", handleJoinMeet);
    $("heroWaBtn").addEventListener("click", handleJoinWhatsApp);
    $("footerWaBtn").addEventListener("click", handleJoinWhatsApp);

    $("closeJoinMeetModalBtn").addEventListener("click", function () {
      $("joinMeetModal").hidden = true;
    });
    $("joinMeetModal").addEventListener("click", function (e) {
      if (e.target === this) this.hidden = true;
    });
    $("joinMeetCalBtn").addEventListener("click", openGoogleCalendar);
    $("joinMeetHostSetupBtn").addEventListener("click", function () {
      $("joinMeetModal").hidden = true;
      openSetupModal();
    });

    $("heroStudyBtn").addEventListener("click", function () {
      $("flashcards").scrollIntoView({ behavior: "smooth" });
    });

    $("mobilePrepBtn").addEventListener("click", function () {
      $("flashcards").scrollIntoView({ behavior: "smooth" });
    });
    $("mobileWaBtn").addEventListener("click", handleJoinWhatsApp);

    $("heroCalendarBtn").addEventListener("click", openGoogleCalendar);
    $("openHostModeBtn").addEventListener("click", openHostMode);

    $("heroShuffleBtn").addEventListener("click", generateRandomTopic);
    $("generateRandomBtn").addEventListener("click", generateRandomTopic);

    function triggerPngExport() {
      var topic = getActiveTopic();
      if (!topic || !window.TalkTasticCardExporter) return;
      showToast("Preparing 1920×1080 Theme Card PNG...");
      window.TalkTasticCardExporter.downloadPng(topic, { questions: state.activeQuestions }).then(function () {
        showToast("⬇ Theme Card PNG downloaded!");
      });
    }

    $("downloadCardPngBtn").addEventListener("click", triggerPngExport);

    $("heroCopyWaBtn").addEventListener("click", copyWhatsAppAnnouncement);
    $("copyWhatsAppBtn").addEventListener("click", copyWhatsAppAnnouncement);

    $("copyShareLinkBtn").addEventListener("click", function () {
      var topic = getActiveTopic();
      var url = window.location.href.split("#")[0] + "#topic=" + encodeURIComponent(topic.id);
      copyTextToClipboard(url, "🔗 Topic link copied!");
    });

    // Generator Tabs
    $("tabGenerateTopic").addEventListener("click", function () {
      this.classList.add("active");
      $("tabCreateCustom").classList.remove("active");
      $("generatorControlsPanel").hidden = false;
      $("customTopicPanel").hidden = true;
    });

    $("tabCreateCustom").addEventListener("click", function () {
      this.classList.add("active");
      $("tabGenerateTopic").classList.remove("active");
      $("generatorControlsPanel").hidden = true;
      $("customTopicPanel").hidden = false;
    });

    $("cancelCustomTopicBtn").addEventListener("click", function () {
      $("tabGenerateTopic").click();
    });

    $("autoGenQuestionsBtn").addEventListener("click", autoGenerateCustomFields);
    $("saveCustomTopicBtn").addEventListener("click", saveCustomTopic);

    // Filter pills
    $("categoryFilterPills").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.genCategory = btn.getAttribute("data-category");
      this.querySelectorAll(".filter-pill").forEach(function (el) {
        el.classList.toggle("active", el === btn);
      });
    });

    $("levelFilterPills").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-level]");
      if (!btn) return;
      state.genLevel = btn.getAttribute("data-level");
      this.querySelectorAll(".filter-pill").forEach(function (el) {
        el.classList.toggle("active", el === btn);
      });
    });

    $("hideUsedToggle").addEventListener("change", function () {
      state.hideUsed = this.checked;
    });

    $("resetUsedBtn").addEventListener("click", function () {
      state.usedTopicIds = [];
      writeJson(STORAGE.usedTopics, []);
      renderGeneratorWorkspace();
      renderArchive();
      showToast("Cleared used-topics history.");
    });

    $("toggleUsedBtn").addEventListener("click", function () {
      var topic = getActiveTopic();
      var idx = state.usedTopicIds.indexOf(topic.id);
      if (idx === -1) {
        state.usedTopicIds.push(topic.id);
        showToast("Marked " + topic.cardNumber + " as used.");
      } else {
        state.usedTopicIds.splice(idx, 1);
        showToast("Unmarked " + topic.cardNumber + ".");
      }
      writeJson(STORAGE.usedTopics, state.usedTopicIds);
      renderGeneratorWorkspace();
      renderArchive();
    });

    // Questions customizer
    $("activeQuestionsList").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-q-index]");
      if (!btn) return;
      var idx = parseInt(btn.getAttribute("data-q-index"), 10);
      if (state.activeQuestions.length > 1 && idx >= 0 && idx < state.activeQuestions.length) {
        state.activeQuestions.splice(idx, 1);
        renderHeroThemeCard();
        renderGeneratorWorkspace();
      }
    });

    $("addQuestionForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var val = ($("addQuestionInput").value || "").trim();
      if (!val) return;
      state.activeQuestions.push(val);
      $("addQuestionInput").value = "";
      renderHeroThemeCard();
      renderGeneratorWorkspace();
    });

    $("mixBonusBtn").addEventListener("click", mixBonusQuestions);
    $("restoreQuestionsBtn").addEventListener("click", function () {
      var topic = getActiveTopic();
      state.activeQuestions = (topic.questions || []).slice();
      renderHeroThemeCard();
      renderGeneratorWorkspace();
      showToast("Restored original questions.");
    });

    $("toggleStarterIdBtn").addEventListener("click", function () {
      state.showStarterIdHints = !state.showStarterIdHints;
      this.textContent = state.showStarterIdHints
        ? I18N[state.lang].toggleIdHints
        : I18N[state.lang].showIdHints;
      renderGeneratorWorkspace();
    });

    // Flashcard deck & modes
    $("flashcardTopicSelect").addEventListener("change", function () {
      loadTopic(this.value, true);
    });

    $("vocabModeTabs").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-mode]");
      if (!btn) return;
      var mode = btn.getAttribute("data-mode");
      state.vocabMode = mode;
      this.querySelectorAll(".tab-btn").forEach(function (el) {
        var active = el === btn;
        el.classList.toggle("active", active);
        el.setAttribute("aria-selected", String(active));
      });
      $("panelFlip").hidden = mode !== "flip";
      $("panelQuiz").hidden = mode !== "quiz";
      $("panelCheatsheet").hidden = mode !== "cheatsheet";
      $("panelAddCard").hidden = mode !== "add";
    });

    $("flashcard3d").addEventListener("click", function (e) {
      if (e.target.closest("button")) return;
      flipCard();
    });

    $("flipCardBtn").addEventListener("click", function () { flipCard(); });
    $("prevCardBtn").addEventListener("click", function () { moveCard(-1); });
    $("nextCardBtn").addEventListener("click", function () { moveCard(1); });

    $("fcSpeakNormalBtn").addEventListener("click", function (e) {
      e.stopPropagation();
      speakText($("fcWord").textContent, 1.0);
    });

    $("fcSpeakSlowBtn").addEventListener("click", function (e) {
      e.stopPropagation();
      speakText($("fcWord").textContent, 0.75);
    });

    $("fcSpeakExampleBtn").addEventListener("click", function (e) {
      e.stopPropagation();
      speakText($("fcExample").textContent, 0.95);
    });

    $("rateLearningBtn").addEventListener("click", function () { rateCurrentCard("learning"); });
    $("rateAlmostBtn").addEventListener("click", function () { rateCurrentCard("almost"); });
    $("rateMasteredBtn").addEventListener("click", function () { rateCurrentCard("mastered"); });

    $("focusUnmasteredToggle").addEventListener("change", function () {
      state.focusUnmastered = this.checked;
      syncFlashcardDeck(true);
    });

    $("shuffleCardsBtn").addEventListener("click", function () {
      state.cardOrder.sort(function () { return Math.random() - 0.5; });
      state.cardPos = 0;
      state.isFlipped = false;
      renderCurrentFlashcard();
      showToast("🔀 Shuffled vocabulary deck!");
    });

    $("resetMasteryBtn").addEventListener("click", function () {
      var topic = getActiveTopic();
      delete state.masteryByTopic[topic.id];
      writeJson(STORAGE.mastery, state.masteryByTopic);
      syncFlashcardDeck(true);
      showToast("Reset progress for this deck.");
    });

    // Cheat sheet audio
    $("cheatsheetGrid").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-cs-speak]");
      if (!btn) return;
      var idx = parseInt(btn.getAttribute("data-cs-speak"), 10);
      var vocab = getTopicVocab(getActiveTopic());
      if (vocab[idx]) speakText(vocab[idx].word, 0.95);
    });

    // Quiz events
    $("quizOptions").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-quiz-opt]");
      if (!btn || state.quizAnswered) return;
      state.quizAnswered = true;
      var chosenIdx = parseInt(btn.getAttribute("data-quiz-opt"), 10);
      var q = state.quizQuestions[state.quizIndex];
      var buttons = $("quizOptions").querySelectorAll(".quiz-option-btn");

      buttons.forEach(function (b, idx) {
        b.disabled = true;
        if (idx === q.correctIndex) b.classList.add("is-correct");
        else if (idx === chosenIdx) b.classList.add("is-wrong");
      });

      if (chosenIdx === q.correctIndex) {
        state.quizScore++;
        $("quizScoreBadge").textContent = "Score: " + state.quizScore;
      }
      $("quizFeedback").textContent = (chosenIdx === q.correctIndex ? "✓ Correct! " : "✕ Almost! ") + q.explanation;
      $("quizFeedback").hidden = false;
      $("quizNextBtn").hidden = false;
    });

    $("quizNextBtn").addEventListener("click", function () {
      state.quizIndex++;
      renderQuizStep();
    });
    $("quizRestartBtn").addEventListener("click", initQuiz);

    // Add Custom Card
    $("addCardForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var topic = getActiveTopic();
      var word = ($("newCardWord").value || "").trim();
      var meaning = ($("newCardMeaning").value || "").trim();
      var example = ($("newCardExample").value || "").trim();
      if (!word || !meaning || !example) return;

      var newCard = {
        word: word,
        pos: $("newCardPos").value,
        cefr: $("newCardCefr").value,
        ipa: ($("newCardIpa").value || "").trim() || "/—/",
        idMeaning: meaning,
        tip: ($("newCardTip").value || "").trim() || "Kartu tambahan dari peserta/relawan.",
        example: example,
        exampleId: ($("newCardExampleId").value || "").trim()
      };

      if (!state.customVocabByTopic[topic.id]) state.customVocabByTopic[topic.id] = [];
      state.customVocabByTopic[topic.id].push(newCard);
      writeJson(STORAGE.customVocab, state.customVocabByTopic);

      this.reset();
      syncFlashcardDeck(false);
      showToast("✓ Added '" + word + "' to " + topic.title);
      document.querySelector('#vocabModeTabs [data-mode="flip"]').click();
    });

    // Archive events
    $("archiveSearchInput").addEventListener("input", function () {
      state.archiveSearch = this.value;
      renderArchive();
    });

    $("archiveFilterPills").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) return;
      state.archiveFilter = btn.getAttribute("data-filter");
      this.querySelectorAll(".filter-pill").forEach(function (el) {
        el.classList.toggle("active", el === btn);
      });
      renderArchive();
    });

    $("archiveGrid").addEventListener("click", function (e) {
      var card = e.target.closest("[data-load-topic]");
      if (!card) return;
      var id = card.getAttribute("data-load-topic");
      loadTopic(id, true);
      $("flashcards").scrollIntoView({ behavior: "smooth" });
      showToast("Loaded topic & vocabulary flashcards!");
    });

    $("archiveGrid").addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var card = e.target.closest("[data-load-topic]");
      if (!card) return;
      e.preventDefault();
      var id = card.getAttribute("data-load-topic");
      loadTopic(id, true);
      $("flashcards").scrollIntoView({ behavior: "smooth" });
      showToast("Loaded topic & vocabulary flashcards!");
    });

    $("archiveExpandBtn").addEventListener("click", function () {
      state.archiveExpanded = !state.archiveExpanded;
      renderArchive();
    });

    var lastMobile = window.innerWidth < 768;
    window.addEventListener("resize", function () {
      var nowMobile = window.innerWidth < 768;
      if (nowMobile !== lastMobile) {
        lastMobile = nowMobile;
        if (!state.archiveExpanded) renderArchive();
      }
    });

    // Host Presenter Mode events
    $("closeHostModeBtn").addEventListener("click", function () {
      $("hostModeModal").hidden = true;
      clearInterval(state.hostTimerInterval);
      state.hostTimerInterval = null;
    });

    $("hostPrevQBtn").addEventListener("click", function () {
      state.hostQIndex--;
      renderHostQuestion();
    });

    $("hostNextQBtn").addEventListener("click", function () {
      state.hostQIndex++;
      renderHostQuestion();
    });

    $("hostVocabDrawerToggle").addEventListener("click", function () {
      var strip = $("hostVocabStrip");
      strip.hidden = !strip.hidden;
    });

    $("hostTimer1m").addEventListener("click", function () { setHostTimer(60); });
    $("hostTimer2m").addEventListener("click", function () { setHostTimer(120); });
    $("hostTimer3m").addEventListener("click", function () { setHostTimer(180); });
    $("hostTimerResetBtn").addEventListener("click", function () { setHostTimer(state.hostTimerTotal); });

    $("hostTimerStartBtn").addEventListener("click", function () {
      if (state.hostTimerInterval) {
        clearInterval(state.hostTimerInterval);
        state.hostTimerInterval = null;
        this.textContent = "▶ Resume";
        return;
      }
      if (state.hostTimerLeft <= 0) state.hostTimerLeft = state.hostTimerTotal;
      this.textContent = "⏸ Pause";
      var btn = this;
      state.hostTimerInterval = setInterval(function () {
        state.hostTimerLeft--;
        $("hostTimerDisplay").textContent = formatTimer(Math.max(0, state.hostTimerLeft));
        if (state.hostTimerLeft <= 0) {
          clearInterval(state.hostTimerInterval);
          state.hostTimerInterval = null;
          btn.textContent = "▶ Start";
          playSoftChime();
          showToast("⏱️ Speaker time is up!");
        }
      }, 1000);
    });

    // Volunteer Setup Modal
    $("openSetupModalBtn").addEventListener("click", openSetupModal);
    $("closeSetupModalBtn").addEventListener("click", function () { $("setupModal").hidden = true; });
    $("setupModal").addEventListener("click", function (e) {
      if (e.target === this) this.hidden = true;
    });

    $("saveSetupBtn").addEventListener("click", function () {
      state.overrides = {
        googleMeet: ($("setupMeetInput").value || "").trim(),
        whatsappGroup: ($("setupWaInput").value || "").trim(),
        featuredTopicId: $("setupFeaturedSelect").value || undefined
      };
      writeJson(STORAGE.overrides, state.overrides);
      $("setupModal").hidden = true;
      if (state.overrides.featuredTopicId) {
        loadTopic(state.overrides.featuredTopicId, true);
      }
      showToast("✓ Saved volunteer settings in this browser!");
    });

    $("clearSetupBtn").addEventListener("click", function () {
      state.overrides = {};
      localStorage.removeItem(STORAGE.overrides);
      $("setupModal").hidden = true;
      showToast("Cleared browser overrides.");
    });

    // Global keyboard shortcuts (disabled when typing in form inputs!)
    document.addEventListener("keydown", function (e) {
      var tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (!$("hostModeModal").hidden) {
        if (e.key === "Escape") $("closeHostModeBtn").click();
        else if (e.key === "ArrowLeft") $("hostPrevQBtn").click();
        else if (e.key === "ArrowRight") $("hostNextQBtn").click();
        return;
      }

      if (!$("joinMeetModal").hidden && e.key === "Escape") {
        $("joinMeetModal").hidden = true;
        return;
      }

      if (!$("setupModal").hidden && e.key === "Escape") {
        $("setupModal").hidden = true;
        return;
      }

      if (state.vocabMode === "flip" && !$("panelFlip").hidden) {
        if (e.code === "Space") {
          // Only hijack Space if focus is near flashcards or body
          var rect = $("flashcard3d").getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            e.preventDefault();
            flipCard();
          }
        } else if (e.key === "ArrowLeft") {
          moveCard(-1);
        } else if (e.key === "ArrowRight") {
          moveCard(1);
        } else if (e.key.toLowerCase() === "a") {
          speakText($("fcWord").textContent, 1.0);
        } else if (e.key === "1") {
          rateCurrentCard("learning");
        } else if (e.key === "2") {
          rateCurrentCard("almost");
        } else if (e.key === "3") {
          rateCurrentCard("mastered");
        }
      }
    });
  }

  function initScrollReveal() {
    var nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;

    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    nodes.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });
  }

  /* ---------- Init ---------- */
  function init() {
    var cfg = getEffectiveConfig();
    if ($("ytPlaylistLink")) $("ytPlaylistLink").href = cfg.youtubePlaylist;
    if ($("ytChannelLink")) $("ytChannelLink").href = cfg.youtubeChannel;

    applyTheme(state.theme);
    applyLanguage(state.lang);

    bindEvents();

    var initialId = pickInitialTopicId();
    loadTopic(initialId, false);

    updateCountdown();
    setInterval(updateCountdown, 1000);
    initScrollReveal();

    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();

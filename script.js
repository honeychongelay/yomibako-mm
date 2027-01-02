/**
 * YomiBako MM
 * Supports: N2 & N3 (Vocab, Kanji from single/multi JSONs, and Day-segmented Grammar)
 */

const APP = {
  AVAILABLE_SKILLS: {
    n5: ["kanji", "vocab", "grammar"], n4: ["kanji", "vocab", "grammar"],
    n3: ["kanji", "vocab", "grammar"],
    n2: ["vocab", "kanji", "grammar", "reading"],
    n1: ["grammar"]
  },

  // Books by level + skill. Future book = one entry here + its cover file.
  BOOKS: {
    n2: {
      grammar: [{ title: "N2 Grammar List", subtitle: "Thet Zin Aung Sensei", cover: "cover-grammar-n2.jpg", count: 180 }],
      kanji: [
        { id: "kanji-master", title: "新完全マスター 漢字", subtitle: "Kanji · N2", cover: "cover-kanji-master-n2.jpg", count: 504 },
        { id: "soumatome", title: "日本語総まとめ N2 漢字", subtitle: "Kanji · N2", cover: "cover-soumatome-n2-kanji.jpg", count: 664 }
      ],
      reading: [{ id: "shinkansen-n2", title: "新完全マスター 読解", subtitle: "Reading · N2", cover: "cover-shinkansen-n2-reading.svg", count: 15, href: "n2-reading.html" }],
      vocab: [
        { id: "tango2500", title: "N2単語 2500", subtitle: "Vocabulary · N2", cover: "cover-tango2500-n2.jpg", count: 1546 },
        { id: "mimikara", title: "耳から覚える 語彙 N2", subtitle: "Vocabulary · N2", cover: "cover-mimikara-n2-vocab.jpg", count: 1160 }
      ]
    },
    n1: {
      grammar: [{ title: "N1 Grammar List", subtitle: "Thet Zin Aung Sensei", cover: "cover-grammar-n1.jpg" }]
    },
    n5: {
      kanji: [{ id: "kanji-master-n5", title: "漢字マスター N5", subtitle: "Kanji · N5", cover: "cover-kanji-master-n5.jpg", count: 118 }],
      vocab: [{ title: "みんなの日本語 初級I", subtitle: "Vocabulary · N5", cover: "cover-minna-n5.jpg" }],
      grammar: [{ title: "N5 Grammar Note", subtitle: "MAY", cover: "cover-grammar-n5.jpg", count: 94 }]
    },
    n4: {
      kanji: [{ title: "にほんごチャレンジ N4・N5 かんじ", subtitle: "Kanji · N4", cover: "cover-nihongo-challenge-n4-kanji.jpg", count: 208 }],
      vocab: [{ title: "みんなの日本語 初級II", subtitle: "Vocabulary · N4", cover: "cover-minna-n4.jpg" }],
      grammar: [{ title: "N4 Grammar Note", subtitle: "CIC", cover: "cover-grammar-n4.jpg", count: 91 }]
    },
    n3: {
      grammar: [{ title: "N3 Grammar List", subtitle: "Thet Zin Aung Sensei", cover: "cover-grammar-n3.jpg", count: 131 }],
      kanji: [{ title: "日本語総まとめ N3 漢字", subtitle: "Kanji · N3", cover: "cover-soumatome-n3-kanji.jpg", count: 326 }],
      vocab: [{ title: "日本語総まとめ N3 語彙", subtitle: "Vocabulary · N3", cover: "cover-soumatome-n3-vocab.jpg" }]
    }
  },

  SKILL_ORDER: ["kanji", "vocab", "grammar", "reading"],
  SKILL_LABELS: {
    my: { kanji: "Kanji", vocab: "Vocabulary", grammar: "Grammar", reading: "စာပိုဒ်လေ့ကျင့်ရန်" },
    en: { kanji: "Kanji", vocab: "Vocabulary", grammar: "Grammar", reading: "Passages" }
  },
  LEVEL_PILLS: {
    my: { n5: "အစပျိုး", n4: "အခြေခံ", n3: "အလယ်အလတ်", n2: "အဆင့်မြင့်", n1: "အမြင့်ဆုံး" },
    en: { n5: "Beginner", n4: "Basic", n3: "Intermediate", n2: "Upper", n1: "Advanced" }
  },
  SKILL_POSES: { kanji: "write", vocab: "think", grammar: "celebrate", reading: "read" },
  VIEW_POSES: { home: "wave", skills: "celebrate", shelf: "read", reading: "read", shadowing: "write", settings: "think" },

  state: {
    level: "n2",
    skill: "kanji",
    currentBook: null,
    unitIndex: 0,
    sectionIndex: 0,
    searchQuery: "",
    lang: "my",
    view: "home",
    readingTab: "home",
    pendingReadingTab: null,
    cache: {},
    activeList: [],

    // Grammar Day segmentation
    grammarDayIndex: 0,
    grammarPageSize: 10,

    // Unified mode
    activeMode: "list",

    // Kanji Flashcard State
    fcDeck: [],
    fcCurrentIndex: 0,

    // Grammar Flashcard State
    grammarList: [],
    grammarFcDeck: [],
    grammarFcCurrentIndex: 0,

    todayGrammarDayIndex: null,
    shadow: {
      videosLoaded: false, videos: [], channelFilter: "", videoId: "", title: "", lines: [],
      translations: {}, trLang: "my", activeIndex: -1,
      loop: false, speed: 1, player: null, playerReady: false,
      pollTimer: null, userScrollUntil: 0, openToken: 0, trToken: 0
    }
  },

  STRINGS: {
    my: {
      home: "ပင်မ", readingHome: "ပင်မ", saved: "သိမ်းထားတာ", study: "လေ့လာရန်", reading: "ပုံပြင်", shadowing: "Shadowing", shadowingSub: "အသံထွက်လေ့ကျင့်ရန်", flashcards: "ကတ်", settings: "ဆက်တင်",
      homeLine: "Kanji · Vocabulary · Grammar ကို မြန်မာလို လေ့လာရန်", heroTitle: "Kanji · Vocabulary · Grammar ကို မြန်မာလို ရှင်းပြထားတယ်", heroSub: "N5 ကနေ N1 အထိ — စကားလုံးတိုင်း အသံပါတယ်၊ ဝတ္ထုနဲ့ shadowing လည်း ရှိတယ်။", startStudying: "လေ့လာမယ်", readStories: "ဝတ္ထု ဖတ်မယ်", chooseLevel: "Level ရွေးပါ", seeAll: "အားလုံးကြည့်ရန်", novelSeries: "ဝတ္ထု Series", random: "Random", shuffleStories: "Shuffle", chapters5: "အခန်း ၅ ခန်း",
      books: "စာအုပ်စင်", notYet: "မရှိသေးပါ", ready: "ရပြီ",
      studyAction: "လေ့လာရန်", levels: "Level များ",
      kanjiDesc: "အပတ် / ယူနစ် အလိုက် · မှတ်နည်းနဲ့ ဥပမာစကားလုံး",
      vocabDesc: "အပတ် / ယူနစ် အလိုက် · အဓိပ္ပာယ်ဇယား",
      grammarDesc: "နေ့ အလိုက် · ရှင်းပြချက်နဲ့ ဥပမာ",
      skillKanji: "Kanji", skillVocab: "Vocabulary", skillGrammar: "Grammar", passages: "စာပိုဒ်လေ့ကျင့်ရန်",
      week: "အပတ်", day: "နေ့", lesson: "အခန်း", unit: "ယူနစ်", section: "အပိုင်း", cards: "ကတ်",
      fcHint: "ကတ်ကို နှိပ်ပြီး လှန်ရန်", emptySection: "ဒီအပိုင်းမှာ စာရင်း မရှိသေးပါ။",
      readingDesc: "စာပိုဒ်ဖတ်ပြီး မေးခွန်းဖြေရန်",
      back: "ပြန်သွားရန်", list: "စာရင်း",
      searchPlaceholder: "Kanji, vocabulary ရှာရန်", meaning: "အဓိပ္ပာယ်", word: "စကားလုံး", hiragana: "Hiragana",
      grammarDaySelect: "လေ့ကျင့်မည့် Grammar နေ့ ရွေးပါ",
      weekUnitSelect: "လေ့ကျင့်မည့် အပတ် / ယူနစ် ရွေးပါ",
      selectAll: "အကုန်ရွေးရန်", clear: "ရှင်းရန်", start: "စတင်ရန်",
      shuffle: "ရောရန်",
      previous: "အရင်", next: "နောက်", flip: "လှန်ရန်",
      language: "ဘာသာစကား",
      languageDesc: "UI စာသားတွေကို မြန်မာ / English ပြောင်းနိုင်ပါတယ်။",
      todayGrammar: "ဒီနေ့ Grammar · N2", studyGrammar: "Grammar လေ့လာရန်",
      mnemonic: "မှတ်နည်း",
      byDay: "နေ့ အလိုက်", loading: "ဖွင့်နေပါတယ်…",
      preparingCards: "ကတ်များ ပြင်ဆင်နေပါတယ်…",
      noResults: "ရှာတာနဲ့ ကိုက်တာ မရှိပါ။",
      selectDayAlert: "နေ့ တစ်ခု အနည်းဆုံး ရွေးပါ။",
      selectUnitAlert: "အပတ် / ယူနစ် တစ်ခု အနည်းဆုံး ရွေးပါ။",
      noGrammarInDays: "ရွေးထားတဲ့ နေ့တွေမှာ Grammar မရှိပါ။",
      noWordsInUnits: "ရွေးထားတဲ့ အပတ် / ယူနစ်တွေမှာ စကားလုံး မရှိပါ။",
      noGrammarLoaded: "Grammar မဖွင့်ရသေးပါ။",
      noSections: "ဒီယူနစ်မှာ အပိုင်း မရှိပါ။",
      all: "အားလုံး",
      shadowPaste: "YouTube link ထည့်ရန်", shadowOpen: "ဖွင့်ရန်",
      shadowLoop: "ဒီစာကြောင်း ထပ်ခါ", shadowOff: "ပိတ်",
      shadowVideoCount: "video {n} ခု", shadowOtherChannel: "အခြား Channel", shadowAll: "အားလုံး",
      shadowExplain: "Japanese subtitle နဲ့ လေ့ကျင့်ရန် · စာကြောင်းကို နှိပ်ပြီး နားထောင်၊ လိုက်ဆိုရန်",
      shadowPrev: "အရင်စာကြောင်း", shadowNext: "နောက်စာကြောင်း",
      shadowLoading: "ဖွင့်နေပါတယ်…",
      shadowBadLink: "YouTube link မဟုတ်ပါ။",
      shadowNoCaptions: "ဒီ video မှာ Japanese subtitle မရှိပါ။",
      shadowBlocked: "Subtitle ဖွင့်လို့မရသေးပါ။ နောက်မှ ထပ်စမ်းကြည့်ပါ။",
      shadowTrLoading: "ဘာသာပြန်နေပါတယ်…",
      shadowTrFailed: "ဘာသာပြန် မရပါ။ Japanese ပဲ ပြထားပါတယ်။",
      fbTitle: "Developer ကို message ပို့ရန်",
      fbDesc: "အသစ်ထည့်စေချင်တာ၊ ပြင်စေချင်တာ ရှိရင် ဒီကနေ တိုက်ရိုက် ပြောနိုင်ပါတယ်။",
      fbTypeRequest: "တောင်းဆိုချက်", fbTypeBug: "အမှားအယွင်း", fbTypeOther: "အခြား",
      fbNameLabel: "နာမည် (မထည့်လည်း ရပါတယ်)", fbNamePlaceholder: "ဥပမာ - Honey",
      fbMessageLabel: "Message",
      fbMessagePlaceholder: "ဘာထည့်စေချင်လဲ၊ ဘာအဆင်မပြေဘူးလဲ ရေးပေးပါ…",
      fbSend: "Message ပို့ရန်", fbCopy: "Message ကူးယူရန်",
      fbHelp: "Message က developer ဆီ email နဲ့ တိုက်ရိုက် ရောက်သွားပါမယ်။ Account ဖွင့်စရာ မလိုပါဘူး။",
      fbEmpty: "Message အရင် ရေးပေးပါ။",
      fbSending: "ပို့နေပါတယ်…",
      fbSent: "ပို့ပြီးပါပြီ။ ကျေးဇူးတင်ပါတယ်!",
      fbSendFail: "ပို့လို့ မရပါ။ Internet စစ်ပြီး ထပ်ကြိုးစားပါ၊ ဒါမှမဟုတ် Message ကူးယူရန် ကို သုံးပေးပါ။",
      fbCopied: "Message ကူးယူပြီးပါပြီ။ ကြိုက်တဲ့နေရာမှာ paste လုပ်ပြီး ပို့နိုင်ပါတယ်။",
      fbCopyFail: "ကူးယူလို့ မရပါ။ Message ကို ကိုယ်တိုင် select လုပ်ပြီး ကူးပေးပါ။",
      fbImageLabel: "ပုံ ထည့်ရန် (မထည့်လည်း ရပါတယ်)",
      fbImageChoose: "ပုံ ရွေးရန်",
      fbImageHint: "Image file · အများဆုံး 5 MB",
      fbImageRemove: "ဖျက်ရန်",
      fbImageTooBig: "ပုံက 5 MB ထက် ကြီးနေပါတယ်။ ပုံအသေးလေး ရွေးပေးပါ။",
      fbImageWrongType: "Image file ပဲ ထည့်လို့ ရပါတယ်။",
      fbHistory: "ပို့ခဲ့ဖူးသော message များ",
      fbHistoryDelete: "ဒီ message ကို ဖျက်ရန်",
      fbHistoryClearAll: "အကုန် ဖျက်ရန်",
      fbHistoryNote: "ဒီ history က ဒီ device မှာပဲ သိမ်းထားတာ၊ တခြားသူ မမြင်ရဘူး"
    },
    en: {
      home: "Home", readingHome: "Home", saved: "Saved", study: "Study", reading: "Stories", shadowing: "Shadowing", shadowingSub: "Speaking practice", flashcards: "Flashcards", settings: "Settings",
      homeLine: "Kanji · Vocabulary · Grammar, explained in Burmese", heroTitle: "Kanji · Vocabulary · Grammar, explained in Burmese", heroSub: "N5 to N1 — with audio for every word, stories and shadowing.", startStudying: "Start studying", readStories: "Read stories", chooseLevel: "Choose your level", seeAll: "See all", novelSeries: "Novel Series", random: "Random", shuffleStories: "Shuffle", chapters5: "5 chapters",
      books: "Books", notYet: "Coming soon", ready: "Ready",
      studyAction: "Study", levels: "Levels",
      kanjiDesc: "By Week / Unit · mnemonics and example words",
      vocabDesc: "By Week / Unit · meaning tables",
      grammarDesc: "By Day · explanations and examples",
      readingDesc: "Read passages and answer questions",
      skillKanji: "Kanji", skillVocab: "Vocabulary", skillGrammar: "Grammar", passages: "Passages",
      week: "Week", day: "Day", lesson: "Lesson", unit: "Unit", section: "Section", cards: "Cards",
      fcHint: "Tap the card to flip it", emptySection: "Nothing in this section yet.",
      back: "Back", list: "List",
      searchPlaceholder: "Search kanji, vocabulary", meaning: "Meaning", word: "Word", hiragana: "Hiragana",
      grammarDaySelect: "Choose Grammar Days to practise",
      weekUnitSelect: "Choose Weeks / Units to practise",
      selectAll: "Select all", clear: "Clear", start: "Start",
      shuffle: "Shuffle",
      previous: "Previous", next: "Next", flip: "Flip",
      language: "Language",
      languageDesc: "Switch the interface between Burmese and English.",
      todayGrammar: "Today's Grammar · N2", studyGrammar: "Study Grammar",
      mnemonic: "Mnemonic",
      byDay: "By Day", loading: "Loading…",
      preparingCards: "Preparing cards…",
      noResults: "No matches found.",
      selectDayAlert: "Please select at least one Day.",
      selectUnitAlert: "Please select at least one Week / Unit.",
      noGrammarInDays: "No grammar in the selected Days.",
      noWordsInUnits: "No words in the selected Weeks / Units.",
      noGrammarLoaded: "No grammar patterns loaded.",
      noSections: "No sections available in this unit.",
      all: "All",
      shadowPaste: "Paste a YouTube link", shadowOpen: "Open",
      shadowLoop: "Loop line", shadowOff: "Off",
      shadowVideoCount: "{n} videos", shadowOtherChannel: "Other channel", shadowAll: "All",
      shadowExplain: "Practise with Japanese subtitles · tap a line to listen and repeat",
      shadowPrev: "Previous line", shadowNext: "Next line",
      shadowLoading: "Loading…",
      shadowBadLink: "That is not a YouTube link.",
      shadowNoCaptions: "This video has no Japanese subtitles.",
      shadowBlocked: "Subtitles could not be loaded. Please try again later.",
      shadowTrLoading: "Translating…",
      shadowTrFailed: "Translation unavailable. Showing Japanese only.",
      fbTitle: "Send a message to the developer",
      fbDesc: "Want a new feature, or something fixed? Tell the developer directly from here.",
      fbTypeRequest: "Request", fbTypeBug: "Bug report", fbTypeOther: "Other",
      fbNameLabel: "Name (optional)", fbNamePlaceholder: "e.g. Honey",
      fbMessageLabel: "Message",
      fbMessagePlaceholder: "What would you like added, or what is not working?",
      fbSend: "Send message", fbCopy: "Copy message",
      fbHelp: "Your message goes directly to the developer by email. No account needed.",
      fbEmpty: "Please write a message first.",
      fbSending: "Sending…",
      fbSent: "Message sent. Thank you!",
      fbSendFail: "Could not send. Check your connection and try again, or use Copy message instead.",
      fbCopied: "Message copied. Paste it wherever you like to send it.",
      fbCopyFail: "Copy failed. Please select the message text and copy it manually.",
      fbImageLabel: "Attach an image (optional)",
      fbImageChoose: "Choose image",
      fbImageHint: "Image file · max 5 MB",
      fbImageRemove: "Remove",
      fbImageTooBig: "That image is over 5 MB. Please choose a smaller one.",
      fbImageWrongType: "Only image files can be attached.",
      fbHistory: "Messages you sent before",
      fbHistoryDelete: "Delete this message",
      fbHistoryClearAll: "Clear all",
      fbHistoryNote: "This history is saved only on this device. Nobody else can see it."
    }
  },

  t(key) {
    const table = this.STRINGS[this.state.lang] || this.STRINGS.my;
    return table[key] || this.STRINGS.my[key] || key;
  },

  esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  },

  longClass(value, maxChars) {
    return (String(value || "").length > maxChars) ? " is-long" : "";
  },

  booksFor(level, skill) {
    return (this.BOOKS[level] && this.BOOKS[level][skill]) || [];
  },

  // Kanji books organised by Week (Soumatome) vs Unit (Kanji Master).
  kanjiIsWeek() {
    return this.state.level === "n5" || this.state.level === "n3" || this.state.level === "n4" ||
      (this.state.level === "n2" && this.state.currentBook && this.state.currentBook.id === "soumatome");
  },
  kanjiTotal() {
    if (this.state.level === "n5") return 4;
    if (this.state.level === "n3") return 6;
    if (this.state.level === "n4") return this.N4_KANJI_GROUPS;
    if (this.kanjiIsWeek()) return 8;
    return this.state.level === "n2" ? 18 : 10;
  },
  kanjiWeekFile() {
    if (this.state.level === "n5") return "data/n5/kanji.json";
    if (this.state.level === "n3") return "data/n3/kanji.json";
    if (this.state.level === "n4") return "data/n4/kanji.json";
    return "data/n2/kanji-soumatome.json";
  },
  N4_KANJI_GROUPS: 7,
  isMimikara() {
    return this.state.level === "n2" && this.state.skill === "vocab" &&
      this.state.currentBook && this.state.currentBook.id === "mimikara";
  },
  MIMIKARA_RANGES: ["1–100","101–220","221–270","271–370","371–460","461–510","511–580","581–655","656–680","681–740","741–790","791–840","841–890","891–990","991–1090","1091–1160"],

  skillLabel(skill) {
    const table = this.SKILL_LABELS[this.state.lang] || this.SKILL_LABELS.my;
    return table[skill] || this.capitalize(skill || "");
  },

  // Week/Day/Lesson/Unit/Section label in the UI language, e.g. အပတ် 1 / Week 1.
  partLabel(kind, num) {
    return this.t(kind) + " " + num;
  },

  // Scope word for search/counts: what the current list actually covers.
  scopeKind() {
    const { level, skill } = this.state;
    if (skill === "grammar") return "allGrammar";
    if (skill === "kanji") return this.kanjiIsWeek() ? "week" : "unit";
    if (this.isMimikara()) return "unit";
    if (level === "n3") return "day";
    if (level === "n5" || level === "n4") return "lesson";
    return "section";
  },

  updateSearchPlaceholder() {
    if (!this.dom.searchInput) return;
    const kind = this.scopeKind();
    const enWord = { week: "Week", day: "Day", lesson: "Lesson", section: "Section", unit: "Unit" }[kind];
    this.dom.searchInput.placeholder = (kind === "allGrammar")
      ? (this.state.lang === "en" ? "Search all Grammar" : "Grammar အားလုံးထဲရှာရန်")
      : (this.state.lang === "en" ? "Search this " + enWord : "ဒီ " + enWord + " ထဲရှာရန်");
  },

  // One back system: the in-page back button names its destination.
  updateBackLabels() {
    const level = this.state.level.toUpperCase();
    if (this.dom.shelfBackBtn) this.dom.shelfBackBtn.textContent = "‹ " + level;
    if (this.dom.backToSkillsBtn) {
      this.dom.backToSkillsBtn.textContent = "‹ " + (this.state.currentBook ? this.t("books") : level);
    }
    const shadowBackBtn = document.getElementById("shadowBackBtn");
    if (shadowBackBtn) shadowBackBtn.textContent = "‹ Shadowing";
  },

  showComingSoon() {
    const toast = document.getElementById("appToast");
    if (!toast) return;
    toast.textContent = "မရှိသေးပါ / Coming soon";
    toast.style.display = "block";
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { toast.style.display = "none"; }, 2200);
  },

  formatBookCount(book) {
    if (!book || !book.count) return "";
    const skill = this.state.skill;
    if (this.state.lang === "en") {
      const noun = skill === "vocab" ? "words" : skill === "kanji" ? "kanji" : "patterns";
      return book.count.toLocaleString("en-US") + " " + noun;
    }
    const digits = String(book.count).replace(/[0-9]/g, d => "၀၁၂၃၄၅၆၇၈၉"[Number(d)]);
    const noun = skill === "vocab" ? "စကားလုံး" : skill === "kanji" ? "Kanji" : "Grammar";
    return noun + " " + digits;
  },

  updateModeToggleLabels() {
    if (!this.dom.modeListBtn || !this.dom.modeFlashcardBtn) return;
    const listCount = this.state.skill === "grammar"
      ? this.state.grammarList.length
      : (this.state.activeList || []).length;
    const deckCount = this.state.skill === "grammar"
      ? this.state.grammarFcDeck.length
      : this.state.fcDeck.length;
    this.dom.modeListBtn.textContent = this.t("list") + (listCount ? " (" + listCount + ")" : "");
    this.dom.modeFlashcardBtn.textContent = this.t("cards") + (deckCount ? " (" + deckCount + ")" : "");
  },

  updateFcHint() {
    let seen = false;
    try { seen = localStorage.getItem("ybmm-fc-hint-seen") === "1"; } catch (e) {}
    document.querySelectorAll("[data-fc-hint]").forEach(el => {
      el.style.display = seen ? "none" : "";
    });
  },

  dismissFcHint() {
    try { localStorage.setItem("ybmm-fc-hint-seen", "1"); } catch (e) {}
    document.querySelectorAll("[data-fc-hint]").forEach(el => { el.style.display = "none"; });
  },

  updateTodayGrammarBtn() {
    const label = document.getElementById("todayGrammarBtnLabel");
    if (!label) return;
    label.textContent = this.t("studyGrammar") +
      (this.state.todayGrammarDayIndex == null ? "" : " · " + this.partLabel("day", this.state.todayGrammarDayIndex + 1));
  },

  dom: {
    navHomeLogo: document.getElementById("navHomeLogo"),
    breadcrumbTrail: document.getElementById("breadcrumbTrail"),
    trailHome: document.getElementById("trailHome"),
    trailLevel: document.getElementById("trailLevel"),
    trailSkill: document.getElementById("trailSkill"),
    trailSkillSep: document.getElementById("trailSkillSep"),
    trailBook: document.getElementById("trailBook"),
    trailBookSep: document.getElementById("trailBookSep"),
    viewShelf: document.getElementById("viewShelf"),
    shelfLevelBadge: document.getElementById("shelfLevelBadge"),
    shelfHeading: document.getElementById("shelfHeading"),
    shelfGrid: document.getElementById("shelfGrid"),
    shelfBackBtn: document.getElementById("shelfBackBtn"),
    viewHome: document.getElementById("viewHome"),
    viewSettings: document.getElementById("viewSettings"),
    viewReading: document.getElementById("viewReading"),
    viewN2Reading: document.getElementById("viewN2Reading"),
    n2ReadingFrame: document.getElementById("n2ReadingFrame"),
    viewShadowing: document.getElementById("viewShadowing"),
    readingFrame: document.getElementById("readingFrame"),
    viewSkills: document.getElementById("viewSkills"),
    viewContent: document.getElementById("viewContent"),
    skillLevelBadge: document.getElementById("skillLevelBadge"),
    backToHomeBtn: document.getElementById("backToHomeBtn"),
    backToSkillsBtn: document.getElementById("backToSkillsBtn"),
    contentHeading: document.getElementById("contentHeading"),
    searchInput: document.getElementById("searchInput"),
    clearSearchBtn: document.getElementById("clearSearchBtn"),
    unitsStrip: document.getElementById("unitsStrip"),
    unitsTrack: document.getElementById("unitsTrack"),
    sectionsStrip: document.getElementById("sectionsStrip"),
    sectionsTrack: document.getElementById("sectionsTrack"),
    countTag: document.getElementById("countTag"),
    noticeBanner: document.getElementById("noticeBanner"),
    tableContainer: document.getElementById("tableContainer"),
    grammarContainer: document.getElementById("grammarContainer"),
    kanjiContainer: document.getElementById("kanjiContainer"),
    tableBody: document.getElementById("tableBody"),
    stepperFooter: document.getElementById("stepperFooter"),
    prevSectionBtn: document.getElementById("prevSectionBtn"),
    nextSectionBtn: document.getElementById("nextSectionBtn"),
    stepIndicator: document.getElementById("stepIndicator"),

    // Mode Switcher
    modeToggleWrap: document.getElementById("kanjiModeToggleWrap"),
    modeListBtn: document.getElementById("modeListBtn"),
    modeFlashcardBtn: document.getElementById("modeFlashcardBtn"),

    // Kanji Flashcards
    flashcardContainer: document.getElementById("flashcardContainer"),
    fcUnitsCheckboxes: document.getElementById("fcUnitsCheckboxes"),
    fcSelectAllBtn: document.getElementById("fcSelectAllBtn"),
    fcClearAllBtn: document.getElementById("fcClearAllBtn"),
    fcStartPracticeBtn: document.getElementById("fcStartPracticeBtn"),
    fcStage: document.getElementById("fcStage"),
    fcCounterBadge: document.getElementById("fcCounterBadge"),
    fcShuffleBtn: document.getElementById("fcShuffleBtn"),
    fcCardElement: document.getElementById("fcCardElement"),
    fcCardInner: document.getElementById("fcCardInner"),
    fcFrontVocab: document.getElementById("fcFrontVocab"),
    fcFrontRootKanji: document.getElementById("fcFrontRootKanji"),
    fcBackReading: document.getElementById("fcBackReading"),
    fcBackMeaning: document.getElementById("fcBackMeaning"),
    fcBackOn: document.getElementById("fcBackOn"),
    fcBackKun: document.getElementById("fcBackKun"),
    fcBackMnemonic: document.getElementById("fcBackMnemonic"),
    fcPrevBtn: document.getElementById("fcPrevBtn"),
    fcFlipBtn: document.getElementById("fcFlipBtn"),
    fcNextBtn: document.getElementById("fcNextBtn"),

    // Grammar Flashcards
    grammarFlashcardContainer: document.getElementById("grammarFlashcardContainer"),
    grammarFcRangesCheckboxes: document.getElementById("grammarFcRangesCheckboxes"),
    grammarFcSelectAllBtn: document.getElementById("grammarFcSelectAllBtn"),
    grammarFcClearAllBtn: document.getElementById("grammarFcClearAllBtn"),
    grammarFcStartPracticeBtn: document.getElementById("grammarFcStartPracticeBtn"),
    grammarFcStage: document.getElementById("grammarFcStage"),
    grammarFcCounterBadge: document.getElementById("grammarFcCounterBadge"),
    grammarFcShuffleBtn: document.getElementById("grammarFcShuffleBtn"),
    grammarFcCardElement: document.getElementById("grammarFcCardElement"),
    grammarFcCardInner: document.getElementById("grammarFcCardInner"),
    grammarFcFrontPattern: document.getElementById("grammarFcFrontPattern"),
    grammarFcBackMeaning: document.getElementById("grammarFcBackMeaning"),
    grammarFcBackJp: document.getElementById("grammarFcBackJp"),
    grammarFcBackMm: document.getElementById("grammarFcBackMm"),
    grammarFcPrevBtn: document.getElementById("grammarFcPrevBtn"),
    grammarFcFlipBtn: document.getElementById("grammarFcFlipBtn"),
    grammarFcNextBtn: document.getElementById("grammarFcNextBtn")
  },

  init() {
    this.bindEvents();
    this.initFeedback();
    this.initLanguage();
    this.loadSidePanel();
    this.initHomeDesign();
    this.showHomeView();
  },

  setNavActive(name) {
    document.querySelectorAll("[data-nav]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.nav === name);
    });
  },

  initLanguage() {
    let lang = "my";
    try { lang = localStorage.getItem("nihon-master-lang") || "my"; } catch (e) {}
    this.applyLanguage(lang);
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.addEventListener("click", () => this.applyLanguage(btn.dataset.lang));
    });
  },

  // ---- Developer feedback (Settings) ----
  // Sends by email via FormSubmit's AJAX endpoint. The endpoint uses a
  // random alias, so the destination address never appears in site code.
  // Copying stays as a fallback if sending fails.
  feedbackType: "request",
  feedbackSending: false,
  feedbackImage: null,
  feedbackImageUrl: null,

  initFeedback() {
    const msg = document.getElementById("fbMessage");
    if (!msg) return;
    document.querySelectorAll("[data-fb-type]").forEach(btn => {
      btn.addEventListener("click", () => {
        this.feedbackType = btn.dataset.fbType;
        document.querySelectorAll("[data-fb-type]").forEach(b =>
          b.classList.toggle("active", b === btn));
      });
    });
    msg.addEventListener("input", () => this.updateFeedbackCount());
    const imageInput = document.getElementById("fbImage");
    if (imageInput) imageInput.addEventListener("change", () => this.onFeedbackImage(imageInput));
    const imageRemove = document.getElementById("fbImageRemove");
    if (imageRemove) imageRemove.addEventListener("click", () => this.clearFeedbackImage());
    document.getElementById("fbSendBtn").addEventListener("click", () => this.sendFeedback());
    const fbClear = document.getElementById("fbHistoryClear");
    if (fbClear) fbClear.addEventListener("click", () => this.clearFeedbackHistory());
    document.getElementById("fbCopyBtn").addEventListener("click", () => this.copyFeedback());
    this.updateFeedbackCount();
    this.renderFeedbackHistory();
  },

  updateFeedbackCount() {
    const msg = document.getElementById("fbMessage");
    const count = document.getElementById("fbCount");
    if (msg && count) count.textContent = msg.value.length + " / 2000";
  },

  feedbackStatus(key, kind) {
    const el = document.getElementById("fbStatus");
    if (!el) return;
    el.textContent = key ? this.t(key) : "";
    el.className = "fb-status" + (kind ? " " + kind : "");
  },

  formatFeedbackImageSize(bytes) {
    if (bytes < 1024 * 1024) return Math.max(1, Math.round(bytes / 1024)) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  },

  onFeedbackImage(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    if (!/^image\//.test(file.type || "")) {
      input.value = "";
      this.feedbackStatus("fbImageWrongType", "error");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      input.value = "";
      this.feedbackStatus("fbImageTooBig", "error");
      return;
    }
    if (this.feedbackImageUrl) URL.revokeObjectURL(this.feedbackImageUrl);
    this.feedbackImage = file;
    this.feedbackImageUrl = URL.createObjectURL(file);
    const preview = document.getElementById("fbImagePreview");
    const thumb = document.getElementById("fbImageThumb");
    const meta = document.getElementById("fbImageMeta");
    if (thumb) thumb.src = this.feedbackImageUrl;
    if (meta) meta.textContent = file.name + " · " + this.formatFeedbackImageSize(file.size);
    if (preview) preview.style.display = "";
    this.feedbackStatus("", "");
  },

  clearFeedbackImage() {
    this.feedbackImage = null;
    if (this.feedbackImageUrl) URL.revokeObjectURL(this.feedbackImageUrl);
    this.feedbackImageUrl = null;
    const input = document.getElementById("fbImage");
    if (input) input.value = "";
    const preview = document.getElementById("fbImagePreview");
    if (preview) preview.style.display = "none";
    const thumb = document.getElementById("fbImageThumb");
    if (thumb) thumb.removeAttribute("src");
    const meta = document.getElementById("fbImageMeta");
    if (meta) meta.textContent = "";
  },

  setFeedbackControlsDisabled(disabled) {
    ["fbSendBtn", "fbCopyBtn", "fbName", "fbMessage", "fbImage", "fbImageRemove"]
      .forEach(id => {
        const el = document.getElementById(id);
        if (el) el.disabled = disabled;
      });
    document.querySelectorAll("[data-fb-type]").forEach(btn => { btn.disabled = disabled; });
    const imageBtn = document.getElementById("fbImageBtn");
    if (imageBtn) imageBtn.classList.toggle("disabled", disabled);
  },

  // Returns {name, message} or null (with inline warning) if invalid.
  readFeedback() {
    const message = document.getElementById("fbMessage").value.trim();
    if (!message) {
      this.feedbackStatus("fbEmpty", "error");
      document.getElementById("fbMessage").focus();
      return null;
    }
    const name = document.getElementById("fbName").value.trim();
    return { name, message: message.slice(0, 2000) };
  },

  feedbackText({ name, message }) {
    const typeLabel = { request: "Request", bug: "Bug", other: "Other" }[this.feedbackType] || "Other";
    const lines = ["[" + typeLabel + "] " + message];
    if (name) lines.push("", "— " + name);
    lines.push("", "---",
      "Sent from YomiBako Settings · Level: " + String(this.state.level || "").toUpperCase() +
      " · Skill: " + (this.state.skill || "-") + " · Language: " + this.state.lang);
    return lines.join("\n");
  },

  saveFeedbackHistory(entry) {
    let list = [];
    try { list = JSON.parse(localStorage.getItem("yb_feedback_history") || "[]"); } catch (e) {}
    list.unshift(entry);
    list = list.slice(0, 5);
    try { localStorage.setItem("yb_feedback_history", JSON.stringify(list)); } catch (e) {}
    this.renderFeedbackHistory();
  },

  deleteFeedbackHistory(index) {
    let list = [];
    try { list = JSON.parse(localStorage.getItem("yb_feedback_history") || "[]"); } catch (e) {}
    if (index < 0 || index >= list.length) return;
    list.splice(index, 1);
    try { localStorage.setItem("yb_feedback_history", JSON.stringify(list)); } catch (e) {}
    this.renderFeedbackHistory();
  },

  clearFeedbackHistory() {
    try { localStorage.removeItem("yb_feedback_history"); } catch (e) {}
    this.renderFeedbackHistory();
  },

  renderFeedbackHistory() {
    const wrap = document.getElementById("fbHistoryWrap");
    const listEl = document.getElementById("fbHistoryList");
    if (!wrap || !listEl) return;
    let list = [];
    try { list = JSON.parse(localStorage.getItem("yb_feedback_history") || "[]"); } catch (e) {}
    if (!list.length) { wrap.style.display = "none"; return; }
    wrap.style.display = "";
    const clearBtn = document.getElementById("fbHistoryClear");
    if (clearBtn) {
      clearBtn.style.display = list.length > 1 ? "" : "none";
      clearBtn.textContent = this.t("fbHistoryClearAll");
    }
    const trash = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/></svg>';
    listEl.innerHTML = list.map((item, index) => {
      const date = new Date(item.at);
      const when = isNaN(date) ? "" : date.toLocaleDateString() + " " +
        date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const typeKey = { request: "fbTypeRequest", bug: "fbTypeBug", other: "fbTypeOther" }[item.type] || "fbTypeOther";
      return "<li><div class=\"fb-hist-text\"><span class=\"fb-hist-meta\">" + this.esc(this.t(typeKey)) +
        (when ? " · " + this.esc(when) : "") + "</span>" + this.esc(item.message) + "</div>" +
        '<button class="fb-hist-delete" type="button" data-fb-hist-delete="' + index +
        '" aria-label="' + this.esc(this.t("fbHistoryDelete")) + '" title="' +
        this.esc(this.t("fbHistoryDelete")) + '">' + trash + "</button></li>";
    }).join("");
    listEl.querySelectorAll("[data-fb-hist-delete]").forEach(btn => {
      btn.addEventListener("click", () => this.deleteFeedbackHistory(Number(btn.dataset.fbHistDelete)));
    });
  },

  async sendFeedback() {
    if (this.feedbackSending) return;
    const data = this.readFeedback();
    if (!data) return;
    const typeLabel = { request: "Request", bug: "Bug", other: "Other" }[this.feedbackType] || "Other";
    const firstLine = data.message.split("\n")[0].slice(0, 60);
    const payload = {
      _subject: "[YomiBako " + typeLabel + "] " + firstLine,
      type: typeLabel,
      message: data.message,
      context: "Level: " + String(this.state.level || "").toUpperCase() +
        " · Skill: " + (this.state.skill || "-") + " · Language: " + this.state.lang,
      _url: "https://yomibako-mm.vercel.app/",
      _captcha: "false",
      _template: "box"
    };
    if (data.name) payload.name = data.name;
    const btn = document.getElementById("fbSendBtn");
    this.feedbackSending = true;
    this.setFeedbackControlsDisabled(true);
    if (btn) btn.textContent = this.t("fbSending");
    this.feedbackStatus("fbSending", "");
    try {
      if (this.feedbackImage) {
        // Attachments only work on FormSubmit's non-AJAX endpoint (the AJAX
        // endpoint drops the file). That endpoint returns an HTML page with
        // no CORS headers, so use no-cors: the response is opaque and a
        // resolved fetch is treated as success, a network error as failure.
        // No Content-Type header: the browser sets the multipart boundary.
        const form = new FormData();
        Object.keys(payload).forEach(key => form.append(key, payload[key]));
        form.append("attachment", this.feedbackImage, this.feedbackImage.name);
        await fetch("https://formsubmit.co/e35b9e5b4c5cd70945bcbda4c1a2b294", {
          method: "POST",
          mode: "no-cors",
          body: form
        });
      } else {
        const res = await fetch("https://formsubmit.co/ajax/e35b9e5b4c5cd70945bcbda4c1a2b294", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        });
        let result = null;
        try { result = await res.json(); } catch (e) {}
        if (!res.ok || (result && (result.success === false || result.success === "false"))) {
          throw new Error("send failed");
        }
      }
      document.getElementById("fbMessage").value = "";
      this.clearFeedbackImage();
      this.updateFeedbackCount();
      this.feedbackStatus("fbSent", "ok");
      this.saveFeedbackHistory({ type: this.feedbackType, message: data.message, at: Date.now() });
    } catch (e) {
      this.feedbackStatus("fbSendFail", "error");
    } finally {
      this.feedbackSending = false;
      this.setFeedbackControlsDisabled(false);
      if (btn) btn.textContent = this.t("fbSend");
    }
  },

  async copyFeedback() {
    const data = this.readFeedback();
    if (!data) return;
    const text = this.feedbackText(data);
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (err) {}
      ta.remove();
      if (!ok) { this.feedbackStatus("fbCopyFail", "error"); return; }
    }
    this.feedbackStatus("fbCopied", "ok");
    this.saveFeedbackHistory({ type: this.feedbackType, message: data.message, at: Date.now() });
  },

  applyLanguage(lang) {
    this.state.lang = (lang === "en") ? "en" : "my";
    document.documentElement.lang = this.state.lang;
    try { localStorage.setItem("nihon-master-lang", this.state.lang); } catch (e) {}
    const n2Frame = document.getElementById("n2ReadingFrame");
    if (n2Frame && n2Frame.contentWindow) n2Frame.contentWindow.postMessage({ type: "yb-lang", lang: this.state.lang }, "*");
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === this.state.lang);
    });
    document.querySelectorAll("[data-i18n]").forEach(el => {
      if (el.dataset.i18n === "heroTitle") {
        el.innerHTML = this.t("heroTitle")
          .replace("Burmese", '<span class="hero-accent">Burmese</span>')
          .replace("မြန်မာလို", '<span class="hero-accent">မြန်မာလို</span>');
      } else {
        el.textContent = this.t(el.dataset.i18n);
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      el.placeholder = this.t(el.dataset.i18nPlaceholder);
    });
    document.querySelectorAll("[data-level-pill]").forEach(el => {
      const pills = this.LEVEL_PILLS[this.state.lang] || this.LEVEL_PILLS.my;
      el.textContent = pills[el.dataset.levelPill] || "";
    });
    const shadowPrevBtn = document.getElementById("shadowPrevBtn");
    const shadowNextBtn = document.getElementById("shadowNextBtn");
    if (shadowPrevBtn) shadowPrevBtn.setAttribute("aria-label", this.t("shadowPrev"));
    if (shadowNextBtn) shadowNextBtn.setAttribute("aria-label", this.t("shadowNext"));
    this.renderFeedbackHistory();
    if (this.state.shadow.videosLoaded) this.renderShadowVideos();
    if (this.renderHomeDesign) this.renderHomeDesign();
    this.updateSkillBadges();
    this.updateBackLabels();
    this.updateSearchPlaceholder();
    this.updateModeToggleLabels();
    this.updateTodayGrammarBtn();
    if (this.state.view === "shelf" || this.state.view === "content") {
      this.dom.trailSkill.textContent = this.skillLabel(this.state.skill);
    }
    this.relabelTracks();
    this.updateLevelSublabels();
    this.updateContentHeading();
    if (this.state.view === "shelf") this.renderShelf();
    if (this.state.view === "reading") this.dom.trailLevel.textContent = this.t("reading");
    if (this.state.view === "content") {
      if (this.state.activeMode === "flashcard") this.updateFlashcardCountTag();
      else if (this.state.activeList && this.state.activeList.length) this.renderCurrentSkillView();
    }
  },

  // Re-label unit/section/day tracks + flashcard checkboxes in place on
  // language switch (selections and scroll positions are kept).
  relabelTracks() {
    if (this.state.view !== "content") return;
    const { level, skill } = this.state;
    // Tracks stay hidden in flashcard mode; only checkbox labels below.
    if (this.state.activeMode !== "flashcard") {
    if (skill === "grammar") {
      if (this.state.grammarList.length) this.renderGrammarDaysTrack();
    } else if (skill === "kanji") {
      this.renderUnitsTrack(this.kanjiTotal(), this.kanjiIsWeek());
    } else if (skill === "vocab") {
      if (level === "n2" && this.isMimikara()) this.renderUnitsTrack(16, false, i => this.MIMIKARA_RANGES[i]);
      else if (level === "n2") this.renderUnitsTrack(12, false);
      else if (level === "n3") this.renderUnitsTrack(6, true);
      else if (level === "n5" || level === "n4") {
        this.renderUnitsTrack(25, false, i => this.partLabel("lesson", this.lessonNo(level, i)));
      }
      const chapterData = this.state.cache[level + "_" + skill + "_" + (this.isMimikara() ? "mimikara_" : "") + this.state.unitIndex];
      if (chapterData && chapterData.sections) this.renderSections(chapterData);
    }
    }
    // Flashcard checkbox labels
    if (this.dom.fcUnitsCheckboxes) {
      this.dom.fcUnitsCheckboxes.querySelectorAll(".fc-chk-label").forEach(label => {
        const input = label.querySelector("input");
        if (input) label.lastChild.textContent = " " + this.partLabel(this.kanjiIsWeek() ? "week" : "unit", input.value) + "\n      ";
      });
    }
    if (this.dom.grammarFcRangesCheckboxes) {
      this.dom.grammarFcRangesCheckboxes.querySelectorAll(".fc-chk-label").forEach((label, i) => {
        if (label.querySelector("input")) {
          const g = this.grammarGroups()[i]; label.lastChild.textContent = " " + (g ? this.partLabel(g.kind, g.num) : this.partLabel("day", i + 1)) + "\n      ";
        }
      });
    }
  },

  updateSkillBadges() {
    const readySkills = this.AVAILABLE_SKILLS[this.state.level] || [];
    document.querySelectorAll(".skill-card").forEach(card => {
      const skillName = card.dataset.skill;
      const badge = card.querySelector(".skill-badge-tag");
      if (!badge) return;
      if (!readySkills.includes(skillName)) {
        badge.textContent = this.t("notYet");
      } else if (skillName === "kanji") {
        badge.textContent = (this.state.level === "n5")
          ? this.t("week") + " 1–4 · " + this.t("cards")
          : (this.state.level === "n4")
          ? this.t("week") + " 1–" + this.N4_KANJI_GROUPS + " · " + this.t("cards")
          : (this.state.level === "n3")
          ? this.t("week") + " 1–6 · " + this.t("cards")
          : this.state.level === "n2"
          ? this.t("unit") + " 1–18 · " + this.t("week") + " 1–8 · " + this.t("cards")
          : this.t("unit") + " 1–18 · " + this.t("cards");
      } else if (skillName === "grammar") {
        badge.textContent = (this.state.level === "n5" ? this.t("lesson") + " 1–25" : this.t("byDay")) + " · " + this.t("cards");
      } else if (skillName === "vocab") {
        badge.textContent = (this.state.level === "n3") ? this.t("week") + " 1–6 · " + this.t("day") + " 1–6"
          : (this.state.level === "n5") ? this.t("lesson") + " 1–25"
          : (this.state.level === "n4") ? this.t("lesson") + " 26–50" : this.t("unit") + " 1–12 · 1–1160";
      } else {
        badge.textContent = this.t("ready");
      }
    });
  },

  updateContentHeading() {
    const { level, skill, unitIndex, sectionIndex } = this.state;
    if (!this.dom.contentHeading) return;
    if (skill === "grammar") {
      this.dom.contentHeading.textContent = level.toUpperCase() + " " + this.skillLabel("grammar");
    } else if (skill === "kanji") {
      const label = this.partLabel(this.kanjiIsWeek() ? "week" : "unit", unitIndex + 1);
      this.dom.contentHeading.textContent = level.toUpperCase() + " " + this.skillLabel("kanji") + " — " + label;
    } else if (skill === "vocab") {
      const chapterData = this.state.cache[level + "_" + skill + "_" + (this.isMimikara() ? "mimikara_" : "") + unitIndex];
      const sec = chapterData && chapterData.sections ? chapterData.sections[sectionIndex] : null;
      this.dom.contentHeading.textContent = sec
        ? (level === "n3"
          ? `${level.toUpperCase()} ${this.skillLabel("vocab")} · ${this.partLabel("week", unitIndex + 1)} • ${this.partLabel("day", sec.section || sectionIndex + 1)}`
          : (level === "n5" || level === "n4")
          ? `${level.toUpperCase()} ${this.skillLabel("vocab")} · ${this.partLabel("lesson", this.lessonNo(level, unitIndex))} • ${sec.title || ""}`
          : this.isMimikara()
          ? `${level.toUpperCase()} ${this.skillLabel("vocab")} · ${this.MIMIKARA_RANGES[unitIndex]}`
          : this.isMimikara()
        ? `${level.toUpperCase()} ${this.skillLabel("vocab")} · ${this.MIMIKARA_RANGES[unitIndex]}`
        : `${level.toUpperCase()} ${this.skillLabel("vocab")} · ${this.partLabel("unit", unitIndex + 1)} • ${sec.section || sectionIndex + 1} ${sec.title || ""}`)
        : `${level.toUpperCase()} ${this.skillLabel("vocab")}`;
    }
  },

  updateFlashcardCountTag() {
    if (this.state.skill === "kanji") {
      this.dom.countTag.textContent = this.state.level.toUpperCase() + " " + this.skillLabel("kanji") + " " + this.t("cards");
    } else if (this.state.skill === "grammar") {
      this.dom.countTag.textContent = this.skillLabel("grammar") + " " + this.t("cards");
    }
  },


  // Level sublabels generated from AVAILABLE_SKILLS so they cannot go stale
  // (e.g. N3 gained Vocabulary). Levels with nothing ready yet list all four.
  updateLevelSublabels() {
    document.querySelectorAll(".level-card").forEach(card => {
      const sub = card.querySelector("[data-level-sub]");
      if (!sub) return;
      const ready = this.AVAILABLE_SKILLS[card.dataset.level] || [];
      const skills = ready.length ? this.SKILL_ORDER.filter(k => ready.includes(k)) : this.SKILL_ORDER;
      sub.textContent = skills.map(k => this.skillLabel(k)).join(" · ");
    });
  },

  reducedMotion() {
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
    catch (e) { return false; }
  },

  // Small non-blocking mascot reaction on navigation (~900ms, no layout shift).
  // Tiny logo bounce/wiggle on tap (reduced-motion safe).
  bounceLogo(el) {
    if (!el || this.reducedMotion()) return;
    el.classList.remove("logo-wiggle");
    void el.offsetWidth; // restart animation
    el.classList.add("logo-wiggle");
    setTimeout(() => el.classList.remove("logo-wiggle"), 550);
  },

  showMascotReaction(pose) {
    if (this.reducedMotion()) return;
    const wrap = document.getElementById("mascotReaction");
    const img = document.getElementById("mascotReactionImg");
    if (!wrap || !img) return;
    img.src = "mascot-" + pose + ".png";
    wrap.classList.remove("show");
    void wrap.offsetWidth; // restart pop animation
    wrap.classList.add("show");
    if (this._reactionTimer) clearTimeout(this._reactionTimer);
    this._reactionTimer = setTimeout(() => wrap.classList.remove("show"), 900);
  },

  animateViewIn(view) {
    if (this.reducedMotion()) return;
    const el = {
      home: this.dom.viewHome, skills: this.dom.viewSkills, shelf: this.dom.viewShelf,
      content: this.dom.viewContent, reading: this.dom.viewReading, n2reading: this.dom.viewN2Reading, shadowing: this.dom.viewShadowing, settings: this.dom.viewSettings
    }[view];
    if (!el) return;
    el.classList.remove("view-enter");
    void el.offsetWidth;
    el.classList.add("view-enter");
  },

  setView(view) {
    if (view !== "content") this.stopVocabAudio(true);
    this.state.view = view;
    document.body.classList.toggle("is-reading", view === "reading");
    if (view !== "shadowing") {
      if (this.dom.viewShadowing) this.dom.viewShadowing.style.display = "none";
      this.pauseShadowPlayer();
    }
    // Reading swaps the header language toggle for Home/Saved tabs.
    const tabs = document.getElementById("readingTabs");
    const langToggle = document.getElementById("headerLangToggle");
    if (tabs) tabs.style.display = (view === "reading") ? "flex" : "none";
    if (langToggle) langToggle.style.display = (view === "reading") ? "none" : "";
    if (!this._viewReady) { this._viewReady = true; return; }
    this.animateViewIn(view);
    const pose = this._reactionOverride
      || (view === "content" ? (this.SKILL_POSES[this.state.skill] || "think") : this.VIEW_POSES[view]);
    this._reactionOverride = null;
    if (pose) this.showMascotReaction(pose);
  },

  setReadingTab(tab) {
    this.state.readingTab = tab;
    document.querySelectorAll("[data-reading-tab]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.readingTab === tab);
    });
    const frame = this.dom.readingFrame;
    const win = frame && frame.contentWindow;
    try {
      if (win && typeof win.openLibrary === "function" && typeof win.goHome === "function") {
        if (tab === "saved") win.openLibrary("saved"); else win.goHome();
        this.state.pendingReadingTab = null;
        return;
      }
    } catch (e) {}
    // Iframe not loaded yet: apply once it is.
    this.state.pendingReadingTab = tab;
  },

  goBack() {
    this._reactionOverride = "wave";
    if (this.state.view === "shadowing" && document.getElementById("shadowPlayer").style.display !== "none") this.showShadowList();
    else if (this.state.view === "content" && this.state.currentBook) this.openShelfView(this.state.skill);
    else if (this.state.view === "content" || this.state.view === "shelf") this.openSkillsView(this.state.level);
    else this.showHomeView();
  },

  async loadSidePanel() {
    const dayIndex = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    try {
      const res = await fetch("data/n2/grammar.json");
      if (res.ok) {
        const list = this.normalizeGrammar(await res.json());
        const itemIndex = dayIndex % list.length;
        const item = list[itemIndex];
        this.state.todayGrammarDayIndex = Math.floor(itemIndex / this.state.grammarPageSize);
        this.updateTodayGrammarBtn();
        const pat = document.getElementById("todayGrammarPattern");
        const mean = document.getElementById("todayGrammarMeaning");
        if (pat) pat.textContent = item.pattern;
        if (mean) mean.textContent = item.meaning_burmese;
      }
    } catch (e) {}
    try {
      const res = await fetch("data/n3/kanji.json");
      if (res.ok) {
        const data = await res.json();
        const cards = (data.weeks && data.weeks[0] && data.weeks[0].cards) || [];
        const withMnemonic = cards.filter(k => k.mnemonic);
        const item = withMnemonic[dayIndex % withMnemonic.length];
        const tipK = document.getElementById("tipKanji");
        const tipM = document.getElementById("tipMnemonic");
        if (item && tipK) tipK.textContent = item.kanji;
        if (item && tipM) tipM.innerHTML = this.formatMnemonic(item.mnemonic, item.meaning);
      }
    } catch (e) {}
  },

  showSettingsView() {
    this.dom.viewHome.style.display = "none";
    if (this.dom.viewShelf) this.dom.viewShelf.style.display = "none";
    this.dom.viewSkills.style.display = "none";
    this.dom.viewContent.style.display = "none";
    if (this.dom.viewReading) this.dom.viewReading.style.display = "none";
    if (this.dom.viewN2Reading) this.dom.viewN2Reading.style.display = "none";
    if (this.dom.viewSettings) this.dom.viewSettings.style.display = "block";
    this.dom.breadcrumbTrail.style.display = "none";
    this.setNavActive("settings");
    this.setView("settings");
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  showReadingView() {
    this.dom.viewHome.style.display = "none";
    if (this.dom.viewShelf) this.dom.viewShelf.style.display = "none";
    this.dom.viewSkills.style.display = "none";
    this.dom.viewContent.style.display = "none";
    if (this.dom.viewSettings) this.dom.viewSettings.style.display = "none";
    if (this.dom.viewReading) this.dom.viewReading.style.display = "block";
    // Lazy-load the 2.3MB reading file only on first open.
    const frame = this.dom.readingFrame;
    if (frame && !frame.getAttribute("src")) frame.setAttribute("src", frame.dataset.src + "?lang=" + this.state.lang);
    else if (frame && frame.contentWindow) frame.contentWindow.postMessage({ type: "yb-lang", lang: this.state.lang }, "*");
    this.dom.breadcrumbTrail.style.display = "flex";
    this.dom.trailLevel.textContent = this.t("reading");
    this.dom.trailSkillSep.style.display = "none";
    this.dom.trailSkill.style.display = "none";
    this.dom.trailBookSep.style.display = "none";
    this.dom.trailBook.style.display = "none";
    this.setNavActive("reading");
    this.setView("reading");
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  showN2ReadingView(book) {
    this.state.level = "n2"; this.state.skill = "reading"; this.state.currentBook = book || null;
    this.dom.viewHome.style.display = "none";
    if (this.dom.viewShelf) this.dom.viewShelf.style.display = "none";
    this.dom.viewSkills.style.display = "none";
    this.dom.viewContent.style.display = "none";
    if (this.dom.viewSettings) this.dom.viewSettings.style.display = "none";
    if (this.dom.viewReading) this.dom.viewReading.style.display = "none";
    if (this.dom.viewShadowing) this.dom.viewShadowing.style.display = "none";
    if (this.dom.viewN2Reading) this.dom.viewN2Reading.style.display = "block";
    const frame = this.dom.n2ReadingFrame;
    if (frame && !frame.getAttribute("src")) frame.setAttribute("src", frame.dataset.src);
    this.dom.breadcrumbTrail.style.display = "flex";
    this.dom.trailLevel.textContent = "N2";
    this.dom.trailSkillSep.style.display = "inline";
    this.dom.trailSkill.style.display = "inline";
    this.dom.trailSkill.textContent = this.skillLabel("reading");
    this.dom.trailBookSep.style.display = "inline";
    this.dom.trailBook.style.display = "inline";
    this.dom.trailBook.textContent = book ? book.title : "読解";
    this.setNavActive("study");
    this.setView("n2reading");
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  bindEvents() {
    const n2Back = document.getElementById("n2ReadingBackBtn");
    if (n2Back) n2Back.addEventListener("click", () => this.openShelfView("reading"));
    document.querySelectorAll(".level-card").forEach(card => {
      card.addEventListener("click", () => {
        if (card.disabled || card.classList.contains("is-disabled")) { this.showComingSoon(); return; }
        this.openSkillsView(card.dataset.level);
      });
    });

    document.querySelectorAll("[data-nav]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        const target = btn.dataset.nav;
        if (target === "study") this.showHomeView();
        else if (target === "reading") this.showReadingView();
        else if (target === "shadowing") this.showShadowingView();
        else if (target === "settings") this.showSettingsView();
      });
    });

    const mobileLogo = document.getElementById("navHomeLogoMobile");
    if (mobileLogo) mobileLogo.addEventListener("click", () => { this.bounceLogo(mobileLogo); this.showHomeView(); });
    document.querySelectorAll("[data-mini-level]").forEach(btn => {
      btn.addEventListener("click", () => this.openSkillsView(btn.dataset.miniLevel));
    });
    const openTodayGrammar = () => {
      this.state.level = "n2";
      const book = this.booksFor("n2", "grammar")[0] || null;
      this.openContentView("grammar", { book, grammarDayIndex: this.state.todayGrammarDayIndex });
    };
    const todayBtn = document.getElementById("todayGrammarBtn");
    if (todayBtn) todayBtn.addEventListener("click", (e) => { e.stopPropagation(); openTodayGrammar(); });
    const todayCard = document.getElementById("todayGrammarCard");
    if (todayCard) todayCard.addEventListener("click", openTodayGrammar);

    document.querySelectorAll(".skill-card").forEach(card => {
      card.addEventListener("click", (e) => {
        if (card.classList.contains("is-disabled")) {
          e.preventDefault();
          this.showComingSoon();
          return;
        }
        this.openContentView(card.dataset.skill);
      });
    });

    this.dom.navHomeLogo.addEventListener("click", () => { this.bounceLogo(this.dom.navHomeLogo); this.showHomeView(); });
    this.dom.backToHomeBtn.addEventListener("click", () => this.showHomeView());
    this.dom.backToSkillsBtn.addEventListener("click", () => this.goBack());
    if (this.dom.shelfBackBtn) this.dom.shelfBackBtn.addEventListener("click", () => this.goBack());
    document.querySelectorAll("[data-reading-tab]").forEach(btn => {
      btn.addEventListener("click", () => this.setReadingTab(btn.dataset.readingTab));
    });
    if (this.dom.readingFrame) this.dom.readingFrame.addEventListener("load", () => {
      if (this.state.pendingReadingTab) this.setReadingTab(this.state.pendingReadingTab);
    });

    this.dom.searchInput.addEventListener("input", (e) => {
      if (this.state.activeMode === "flashcard") return;
      this.state.searchQuery = e.target.value.trim().toLowerCase();
      this.dom.clearSearchBtn.style.display = this.state.searchQuery ? "block" : "none";
      this.renderCurrentSkillView();
    });

    this.dom.clearSearchBtn.addEventListener("click", () => {
      if (this.state.activeMode === "flashcard") return;
      this.dom.searchInput.value = "";
      this.state.searchQuery = "";
      this.dom.clearSearchBtn.style.display = "none";
      this.renderCurrentSkillView();
    });

    this.dom.modeListBtn.addEventListener("click", () => this.switchMode("list"));
    this.dom.modeFlashcardBtn.addEventListener("click", () => this.switchMode("flashcard"));

    // Kanji Flashcards
    this.dom.fcSelectAllBtn.addEventListener("click", () => this.toggleCheckboxes(this.dom.fcUnitsCheckboxes, true));
    this.dom.fcClearAllBtn.addEventListener("click", () => this.toggleCheckboxes(this.dom.fcUnitsCheckboxes, false));
    this.dom.fcStartPracticeBtn.addEventListener("click", () => this.buildAndStartKanjiFlashcardDeck());
    this.dom.fcShuffleBtn.addEventListener("click", () => this.shuffleKanjiDeck());
    this.bindCardTapAndSwipe(this.dom.fcCardElement, "kanji");
    this.dom.fcFlipBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.tapFlashcard("kanji");
    });
    this.dom.fcPrevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.navigateKanjiCard(-1);
    });
    this.dom.fcNextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.navigateKanjiCard(1);
    });

    // Grammar Flashcards
    this.dom.grammarFcSelectAllBtn.addEventListener("click", () => this.toggleCheckboxes(this.dom.grammarFcRangesCheckboxes, true));
    this.dom.grammarFcClearAllBtn.addEventListener("click", () => this.toggleCheckboxes(this.dom.grammarFcRangesCheckboxes, false));
    this.dom.grammarFcStartPracticeBtn.addEventListener("click", () => this.buildAndStartGrammarFlashcardDeck());
    this.dom.grammarFcShuffleBtn.addEventListener("click", () => this.shuffleGrammarDeck());
    this.bindCardTapAndSwipe(this.dom.grammarFcCardElement, "grammar");
    this.dom.grammarFcFlipBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.tapFlashcard("grammar");
    });
    this.dom.grammarFcPrevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.navigateGrammarCard(-1);
    });
    this.dom.grammarFcNextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.navigateGrammarCard(1);
    });

    this.dom.prevSectionBtn.addEventListener("click", () => {
      if (this.state.skill === "grammar") {
        this.prevGrammarDay();
      } else {
        this.prevSection();
      }
    });

    this.dom.nextSectionBtn.addEventListener("click", () => {
      if (this.state.skill === "grammar") {
        this.nextGrammarDay();
      } else {
        this.nextSection();
      }
    });
    const shadowOpenBtn = document.getElementById("shadowOpenBtn");
    if (shadowOpenBtn) shadowOpenBtn.addEventListener("click", () => this.openShadowFromInput());
    const shadowUrlInput = document.getElementById("shadowUrlInput");
    if (shadowUrlInput) shadowUrlInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") this.openShadowFromInput();
    });
    const shadowBackBtn = document.getElementById("shadowBackBtn");
    if (shadowBackBtn) shadowBackBtn.addEventListener("click", () => this.showShadowList());
    const shadowPrevBtn = document.getElementById("shadowPrevBtn");
    if (shadowPrevBtn) shadowPrevBtn.addEventListener("click", () => this.stepShadowLine(-1));
    const shadowNextBtn = document.getElementById("shadowNextBtn");
    if (shadowNextBtn) shadowNextBtn.addEventListener("click", () => this.stepShadowLine(1));
    const shadowLoopBtn = document.getElementById("shadowLoopBtn");
    if (shadowLoopBtn) shadowLoopBtn.addEventListener("click", () => {
      this.state.shadow.loop = !this.state.shadow.loop;
      shadowLoopBtn.classList.toggle("active", this.state.shadow.loop);
      shadowLoopBtn.setAttribute("aria-pressed", String(this.state.shadow.loop));
    });
    document.querySelectorAll("[data-shadow-speed]").forEach(btn => {
      btn.addEventListener("click", () => this.setShadowSpeed(Number(btn.dataset.shadowSpeed)));
    });
    document.querySelectorAll("[data-shadow-tr]").forEach(btn => {
      btn.addEventListener("click", () => this.setShadowTranslation(btn.dataset.shadowTr));
    });
    ["wheel", "touchmove"].forEach(evt => {
      window.addEventListener(evt, () => {
        if (this.state.view === "shadowing") {
          this.state.shadow.userScrollUntil = Date.now() + 4000;
        }
      }, { passive: true });
    });
  },

  showHomeView() {
    this.dom.viewHome.style.display = "block";
    if (this.dom.viewShelf) this.dom.viewShelf.style.display = "none";
    this.dom.viewSkills.style.display = "none";
    this.dom.viewContent.style.display = "none";
    if (this.dom.viewSettings) this.dom.viewSettings.style.display = "none";
    if (this.dom.viewReading) this.dom.viewReading.style.display = "none";
    if (this.dom.viewN2Reading) this.dom.viewN2Reading.style.display = "none";
    this.dom.breadcrumbTrail.style.display = "none";
    this.setNavActive("study");
    this.setView("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  openSkillsView(level) {
    this.state.level = level.toLowerCase();
    this.state.currentBook = null;
    this.dom.skillLevelBadge.textContent = level.toUpperCase();
    this.dom.trailLevel.textContent = level.toUpperCase();

    const readySkills = this.AVAILABLE_SKILLS[this.state.level] || [];

    document.querySelectorAll(".skill-card").forEach(card => {
      const skillName = card.dataset.skill;
      const badge = card.querySelector(".skill-badge-tag");

      const mascot = card.querySelector(".skill-mascot");
      if (readySkills.includes(skillName)) {
        if (mascot && mascot.dataset.pose) mascot.src = mascot.dataset.pose;
        card.classList.remove("is-disabled");
        card.classList.add("is-ready");
        card.disabled = false;
        card.removeAttribute("aria-disabled");
      } else {
        if (mascot) mascot.src = "mascot-sleep.png";
        card.classList.add("is-disabled");
        card.classList.remove("is-ready");
        card.disabled = false; // tappable: tap shows the coming-soon notice
        card.setAttribute("aria-disabled", "true");
      }
    });
    this.updateSkillBadges();
    this.updateBackLabels();

    this.dom.viewHome.style.display = "none";
    this.dom.viewSkills.style.display = "block";
    this.dom.viewContent.style.display = "none";
    if (this.dom.viewShelf) this.dom.viewShelf.style.display = "none";
    if (this.dom.viewSettings) this.dom.viewSettings.style.display = "none";
    if (this.dom.viewReading) this.dom.viewReading.style.display = "none";
    if (this.dom.viewN2Reading) this.dom.viewN2Reading.style.display = "none";
    this.setNavActive("study");
    
    this.dom.breadcrumbTrail.style.display = "flex";
    this.dom.trailSkillSep.style.display = "none";
    this.dom.trailSkill.style.display = "none";
    this.dom.trailBookSep.style.display = "none";
    this.dom.trailBook.style.display = "none";
    this.setView("skills");
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  openShelfView(skill) {
    this.state.skill = skill.toLowerCase();
    this.state.currentBook = null;
    this.dom.shelfLevelBadge.textContent = this.state.level.toUpperCase();
    this.dom.trailLevel.textContent = this.state.level.toUpperCase();
    this.dom.trailSkillSep.style.display = "inline";
    this.dom.trailSkill.style.display = "inline";
    this.dom.trailSkill.textContent = this.skillLabel(skill);
    this.dom.trailBookSep.style.display = "none";
    this.dom.trailBook.style.display = "none";
    this.dom.breadcrumbTrail.style.display = "flex";
    this.updateBackLabels();
    this.renderShelf();
    this.dom.viewHome.style.display = "none";
    this.dom.viewSkills.style.display = "none";
    this.dom.viewContent.style.display = "none";
    if (this.dom.viewSettings) this.dom.viewSettings.style.display = "none";
    if (this.dom.viewReading) this.dom.viewReading.style.display = "none";
    if (this.dom.viewN2Reading) this.dom.viewN2Reading.style.display = "none";
    if (this.dom.viewShelf) this.dom.viewShelf.style.display = "block";
    this.setNavActive("study");
    this.setView("shelf");
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  renderShelf() {
    const books = this.booksFor(this.state.level, this.state.skill);
    this.dom.shelfHeading.textContent =
      this.state.level.toUpperCase() + " " + this.skillLabel(this.state.skill) + " · " + this.t("books");
    this.dom.shelfGrid.innerHTML = "";
    books.forEach((book, i) => {
      const btn = document.createElement("button");
      btn.className = "book-card";
      btn.type = "button";
      const countLabel = this.formatBookCount(book);
      btn.innerHTML =
        '<span class="book-cover"><img src="' + this.esc(book.cover) + '" alt="' + this.esc(book.title) + '" loading="lazy" /></span>' +
        '<span class="book-plank" aria-hidden="true"></span>' +
        '<span class="book-title">' + this.esc(book.title) + "</span>" +
        '<span class="book-sub">' + this.esc(book.subtitle) + "</span>" +
        (countLabel ? '<span class="book-sub">' + this.esc(countLabel) + "</span>" : "");
      if (book.disabled) {
        btn.classList.add("is-disabled");
        btn.setAttribute("aria-disabled", "true");
        btn.addEventListener("click", () => this.showComingSoon());
      } else {
        btn.addEventListener("click", () => { if (books[i].href) { this.showN2ReadingView(books[i]); return; } this.openContentView(this.state.skill, { book: books[i] }); });
      }
      this.dom.shelfGrid.appendChild(btn);
    });
  },

  openContentView(skill, opts) {
    skill = skill.toLowerCase();
    if (!opts || !opts.book) {
      if (this.booksFor(this.state.level, skill).length) { this.openShelfView(skill); return; }
    }
    this.state.currentBook = (opts && opts.book) || null;
    this.state.skill = skill;
    this.state.unitIndex = 0;
    this.state.sectionIndex = 0;
    this.state.grammarDayIndex = (opts && opts.grammarDayIndex != null) ? opts.grammarDayIndex : 0;
    this.state.searchQuery = "";
    this.state.fcDeck = [];
    this.state.grammarFcDeck = [];
    if (this.dom.fcStage) this.dom.fcStage.style.display = "none";
    if (this.dom.grammarFcStage) this.dom.grammarFcStage.style.display = "none";
    this.dom.searchInput.value = "";
    this.dom.clearSearchBtn.style.display = "none";

    this.dom.trailSkillSep.style.display = "inline";
    this.dom.trailSkill.style.display = "inline";
    this.dom.trailSkill.textContent = this.skillLabel(skill);
    if (this.state.currentBook) {
      this.dom.trailBookSep.style.display = "inline";
      this.dom.trailBook.style.display = "inline";
      this.dom.trailBook.textContent = this.state.currentBook.title;
    } else {
      this.dom.trailBookSep.style.display = "none";
      this.dom.trailBook.style.display = "none";
    }
    this.dom.breadcrumbTrail.style.display = "flex";
    this.updateBackLabels();
    this.updateSearchPlaceholder();

    this.dom.viewHome.style.display = "none";
    this.dom.viewSkills.style.display = "none";
    this.dom.viewContent.style.display = "block";
    if (this.dom.viewShelf) this.dom.viewShelf.style.display = "none";
    if (this.dom.viewSettings) this.dom.viewSettings.style.display = "none";
    if (this.dom.viewReading) this.dom.viewReading.style.display = "none";
    if (this.dom.viewN2Reading) this.dom.viewN2Reading.style.display = "none";
    this.setNavActive("study");
    this.setView("content");

    if (this.state.skill === "kanji" || this.state.skill === "grammar") {
      this.dom.modeToggleWrap.style.display = "flex";
    } else {
      this.dom.modeToggleWrap.style.display = "none";
    }

    if (this.state.skill === "kanji") {
      const totalUnits = this.kanjiTotal();
      this.initKanjiCheckboxes(totalUnits);
    }

    this.switchMode("list");
    this.loadData();
  },

  switchMode(mode) {
    this.state.activeMode = mode;
    document.body.classList.toggle("is-flashcard", mode === "flashcard");
    // Search is hidden (CSS) and disabled in flashcard mode so it cannot
    // break the mode; switching back to list restores it with its query.
    if (this.dom.searchInput) this.dom.searchInput.disabled = (mode === "flashcard");
    if (this.dom.clearSearchBtn) this.dom.clearSearchBtn.disabled = (mode === "flashcard");
    if (mode === "flashcard") this.updateFcHint();
    this.updateModeToggleLabels();
    this.dom.modeListBtn.classList.toggle("active", mode === "list");
    this.dom.modeFlashcardBtn.classList.toggle("active", mode === "flashcard");

    this.dom.tableContainer.style.display = "none";
    this.dom.kanjiContainer.style.display = "none";
    this.dom.grammarContainer.style.display = "none";
    this.dom.flashcardContainer.style.display = "none";
    this.dom.grammarFlashcardContainer.style.display = "none";

    if (this.state.skill === "kanji") {
      if (mode === "flashcard") {
        this.dom.unitsStrip.style.display = "none";
        this.dom.stepperFooter.style.display = "none";
        this.dom.flashcardContainer.style.display = "flex";
        this.updateFlashcardCountTag();
      } else {
        this.dom.unitsStrip.style.display = "block";
        this.renderCurrentSkillView();
      }
    } else if (this.state.skill === "grammar") {
      if (mode === "flashcard") {
        this.dom.unitsStrip.style.display = "none";
        this.dom.stepperFooter.style.display = "none";
        this.dom.grammarFlashcardContainer.style.display = "flex";
        this.updateFlashcardCountTag();
        this.initGrammarDayCheckboxes();
      } else {
        this.dom.unitsStrip.style.display = "block";
        this.renderGrammarDaysTrack();
        this.renderCurrentSkillView();
      }
    } else {
      this.renderCurrentSkillView();
    }
  },

  toggleCheckboxes(container, status) {
    if (!container) return;
    container.querySelectorAll("input[type='checkbox']").forEach(chk => {
      chk.checked = status;
    });
  },

  // ==========================================
  // GRAMMAR DAY TRACK (Day 1, Day 2, ...)
  // ==========================================
  // Grammar groups: N5 by Lesson (အခန်း 1-25), other levels by Day chunks.
  grammarGroups() {
    const list = this.state.grammarList || [];
    if (this.state.level === "n5" && list.some(x => x.lesson)) {
      const byLesson = new Map();
      list.forEach(x => { const k = x.lesson || 1; if (!byLesson.has(k)) byLesson.set(k, []); byLesson.get(k).push(x); });
      return [...byLesson.keys()].sort((a, b) => a - b).map(num => ({ kind: "lesson", num, items: byLesson.get(num) }));
    }
    const groups = [];
    for (let i = 0; i < list.length; i += this.state.grammarPageSize) {
      groups.push({ kind: "day", num: groups.length + 1, items: list.slice(i, i + this.state.grammarPageSize) });
    }
    return groups;
  },

  renderGrammarDaysTrack() {
    const groups = this.grammarGroups();
    if (groups.length === 0) {
      this.dom.unitsStrip.style.display = "none";
      return;
    }
    this.dom.unitsTrack.innerHTML = "";
    this.dom.unitsStrip.style.display = "block";
    groups.forEach((g, i) => {
      const btn = document.createElement("button");
      btn.className = `unit-tag ${this.state.grammarDayIndex === i ? "active" : ""}`;
      btn.textContent = this.partLabel(g.kind, g.num);
      btn.addEventListener("click", () => {
        this.state.grammarDayIndex = i;
        this.renderGrammarDaysTrack();
        this.renderCurrentSkillView();
      });
      this.dom.unitsTrack.appendChild(btn);
    });
    const allBtn = document.createElement("button");
    allBtn.className = `unit-tag ${this.state.grammarDayIndex === -1 ? "active" : ""}`;
    allBtn.textContent = this.t("all");
    allBtn.addEventListener("click", () => {
      this.state.grammarDayIndex = -1;
      this.renderGrammarDaysTrack();
      this.renderCurrentSkillView();
    });
    this.dom.unitsTrack.appendChild(allBtn);
  },

  prevGrammarDay() {
    if (this.state.grammarDayIndex > 0) {
      this.state.grammarDayIndex--;
      this.renderGrammarDaysTrack();
      this.renderCurrentSkillView();
    }
  },

  nextGrammarDay() {
    const groups = this.grammarGroups();
    if (this.state.grammarDayIndex < groups.length - 1) {
      this.state.grammarDayIndex++;
      this.renderGrammarDaysTrack();
      this.renderCurrentSkillView();
    }
  },

  updateGrammarStepper() {
    const groups = this.grammarGroups();
    if (this.state.searchQuery || this.state.grammarDayIndex === -1 || groups.length <= 1) {
      this.dom.stepperFooter.style.display = "none";
      return;
    }
    const g = groups[this.state.grammarDayIndex] || groups[0];
    this.dom.stepperFooter.style.display = "flex";
    this.dom.stepIndicator.textContent = this.partLabel(g.kind, g.num) + " / " + groups.length;
    this.dom.prevSectionBtn.textContent = "← " + this.t("previous") + " " + this.t(g.kind);
    this.dom.nextSectionBtn.textContent = this.t("next") + " " + this.t(g.kind) + " →";
    this.dom.prevSectionBtn.disabled = this.state.grammarDayIndex === 0;
    this.dom.nextSectionBtn.disabled = this.state.grammarDayIndex === groups.length - 1;
  },

  // ==========================================
  // GRAMMAR FLASHCARDS
  // ==========================================
  initGrammarDayCheckboxes() {
    const groups = this.grammarGroups();
    this.dom.grammarFcRangesCheckboxes.innerHTML = "";
    if (groups.length === 0) {
      this.dom.grammarFcRangesCheckboxes.innerHTML = "<p style='color:#64748b;'>" + this.t("noGrammarLoaded") + "</p>";
      return;
    }
    groups.forEach((g, i) => {
      const label = document.createElement("label");
      label.className = "fc-chk-label";
      label.innerHTML = `
        <input type="checkbox" value="${i}" ${i === 0 ? "checked" : ""}>
        ${this.partLabel(g.kind, g.num)}
      `;
      this.dom.grammarFcRangesCheckboxes.appendChild(label);
    });
  },

  buildAndStartGrammarFlashcardDeck() {
    const selected = Array.from(
      this.dom.grammarFcRangesCheckboxes.querySelectorAll("input[type='checkbox']:checked")
    ).map(chk => Number(chk.value));
    if (selected.length === 0) {
      this.showNotice(this.t("selectDayAlert"), "mascot-think.png");
      return;
    }
    const groups = this.grammarGroups();
    let deck = [];
    selected.forEach(i => { if (groups[i]) deck = deck.concat(groups[i].items); });
    if (deck.length === 0) {
      this.showNotice(this.t("noGrammarInDays"), "mascot-think.png");
      return;
    }
    this.state.grammarFcDeck = deck.sort(() => Math.random() - 0.5);
    this.state.grammarFcCurrentIndex = 0;
    this.hideNotice();
    this.updateModeToggleLabels();
    this.dom.grammarFcStage.style.display = "flex";
    this.renderCurrentGrammarFlashcard();
  },

  renderCurrentGrammarFlashcard() {
    const deck = this.state.grammarFcDeck;
    const idx = this.state.grammarFcCurrentIndex;
    const item = deck[idx];

    if (!item) return;

    this.dom.grammarFcCardInner.classList.add("no-anim");
    this.dom.grammarFcCardInner.classList.remove("is-flipped");
    void this.dom.grammarFcCardInner.offsetWidth;
    this.dom.grammarFcCardInner.classList.remove("no-anim");
    this.dom.grammarFcCounterBadge.textContent = `${this.state.lang === "en" ? "Card" : "ကတ်"} ${idx + 1} / ${deck.length}`;

    this.dom.grammarFcFrontPattern.textContent = item.pattern || "";
    this.dom.grammarFcBackMeaning.textContent = item.meaning_burmese || "";
    this.dom.grammarFcBackJp.textContent = item.example_jp || "";
    this.dom.grammarFcBackMm.textContent = item.example_burmese || "";
  },


  // Tap cycle: front -> flip to back -> next card front. End of deck:
  // celebrate reaction + wrap to first card. Buttons stay as secondary.
  tapFlashcard(kind) {
    this.dismissFcHint();
    const isGrammar = kind === "grammar";
    const inner = isGrammar ? this.dom.grammarFcCardInner : this.dom.fcCardInner;
    const deck = isGrammar ? this.state.grammarFcDeck : this.state.fcDeck;
    if (!deck.length) return;
    if (!inner.classList.contains("is-flipped")) {
      inner.classList.add("is-flipped");
      return;
    }
    const idx = isGrammar ? this.state.grammarFcCurrentIndex : this.state.fcCurrentIndex;
    if (idx >= deck.length - 1) {
      this.showMascotReaction("celebrate");
      if (isGrammar) { this.state.grammarFcCurrentIndex = 0; this.renderCurrentGrammarFlashcard(); }
      else { this.state.fcCurrentIndex = 0; this.renderCurrentKanjiFlashcard(); }
    } else if (isGrammar) {
      this.navigateGrammarCard(1);
    } else {
      this.navigateKanjiCard(1);
    }
    this.flashcardAdvanceFx(isGrammar ? this.dom.grammarFcCardElement : this.dom.fcCardElement);
  },

  flashcardAdvanceFx(cardEl) {
    if (!cardEl || this.reducedMotion()) return;
    cardEl.classList.remove("card-advance");
    void cardEl.offsetWidth;
    cardEl.classList.add("card-advance");
    const peek = cardEl.querySelector(".fc-peek-mascot");
    if (peek) {
      peek.classList.remove("peek-bounce");
      void peek.offsetWidth;
      peek.classList.add("peek-bounce");
    }
  },

  swipeFlashcard(kind, dir) {
    if (kind === "grammar") this.navigateGrammarCard(dir);
    else this.navigateKanjiCard(dir);
    this.flashcardAdvanceFx(kind === "grammar" ? this.dom.grammarFcCardElement : this.dom.fcCardElement);
  },

  bindCardTapAndSwipe(el, kind) {
    if (!el) return;
    let startX = null, startY = null, swipedAt = 0;
    el.addEventListener("touchstart", (e) => {
      const t = e.changedTouches && e.changedTouches[0];
      if (t) { startX = t.clientX; startY = t.clientY; }
    }, { passive: true });
    el.addEventListener("touchend", (e) => {
      const t = e.changedTouches && e.changedTouches[0];
      if (!t || startX == null) return;
      const dx = t.clientX - startX, dy = t.clientY - startY;
      startX = startY = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        swipedAt = Date.now();
        this.swipeFlashcard(kind, dx < 0 ? 1 : -1);
      }
    }, { passive: true });
    el.addEventListener("click", () => {
      if (Date.now() - swipedAt < 350) return; // swipe already handled
      this.tapFlashcard(kind);
    });
  },

  navigateGrammarCard(delta) {
    const newIdx = this.state.grammarFcCurrentIndex + delta;
    if (newIdx >= 0 && newIdx < this.state.grammarFcDeck.length) {
      this.state.grammarFcCurrentIndex = newIdx;
      this.renderCurrentGrammarFlashcard();
    }
  },

  shuffleGrammarDeck() {
    this.state.grammarFcDeck.sort(() => Math.random() - 0.5);
    this.state.grammarFcCurrentIndex = 0;
    this.renderCurrentGrammarFlashcard();
  },

  // ==========================================
  // KANJI FLASHCARDS (Supports N2 & N3)
  // ==========================================
  initKanjiCheckboxes(totalUnits) {
    this.dom.fcUnitsCheckboxes.innerHTML = "";
    const isWeek = this.kanjiIsWeek();

    for (let i = 1; i <= totalUnits; i++) {
      const label = document.createElement("label");
      label.className = "fc-chk-label";
      label.innerHTML = `
        <input type="checkbox" value="${i}" ${i === 1 ? "checked" : ""}>
        ${this.partLabel(isWeek ? 'week' : 'unit', i)}
      `;
      this.dom.fcUnitsCheckboxes.appendChild(label);
    }
  },

  async buildAndStartKanjiFlashcardDeck() {
    const selectedUnits = Array.from(
      this.dom.fcUnitsCheckboxes.querySelectorAll("input[type='checkbox']:checked")
    ).map(chk => parseInt(chk.value, 10));

    if (selectedUnits.length === 0) {
      this.showNotice(this.t("selectUnitAlert"), "mascot-think.png");
      return;
    }

    this.showNotice(this.t("preparingCards"));
    const deck = [];

    // Week-book Single JSON Flashcards (N3 Soumatome / N2 Soumatome)
    if (this.kanjiIsWeek()) {
      const weekCacheKey = this.state.level + "_kanji_week_full";
      let n3KanjiFull = this.state.cache[weekCacheKey];
      if (!n3KanjiFull) {
        try {
          const res = await fetch(this.kanjiWeekFile());
          if (res.ok) {
            n3KanjiFull = await res.json();
            this.state.cache[weekCacheKey] = n3KanjiFull;
          }
        } catch (e) {}
      }

      if (n3KanjiFull && n3KanjiFull.weeks) {
        selectedUnits.forEach(wNum => {
          const weekObj = n3KanjiFull.weeks.find(w => w.week === wNum);
          if (weekObj && weekObj.cards) {
            weekObj.cards.forEach(k => {
              const onR = k.readings?.on || "—";
              const kunR = k.readings?.kun || "—";
              if (k.vocab && k.vocab.length > 0) {
                k.vocab.forEach(v => {
                  deck.push({
                    vocab: v.kanji || k.kanji,
                    hiragana: v.hiragana || "",
                    meaning: v.meaning || "",
                    parent_kanji: k.kanji,
                    on: onR,
                    kun: kunR,
                    mnemonic: k.mnemonic || ""
                  });
                });
              } else {
                deck.push({
                  vocab: k.kanji,
                  hiragana: kunR !== "—" ? kunR : onR,
                  meaning: k.meaning || "",
                  parent_kanji: k.kanji,
                  on: onR,
                  kun: kunR,
                  mnemonic: k.mnemonic || ""
                });
              }
            });
          }
        });
      }
    } else {
      // N2 Multi-file JSON Flashcards
      for (const u of selectedUnits) {
        const numPadded = String(u).padStart(2, "0");
        const numRaw = String(u);

        const paths = [
          `data/${this.state.level}/kanji/chapter${numPadded}.json`,
          `data/${this.state.level}/kanji/chapter${numRaw}.json`,
          `data/${this.state.level}/kanji/unit${numPadded}.json`,
          `data/${this.state.level}/kanji/unit${numRaw}.json`
        ];

        let data = this.state.cache[`${this.state.level}_kanji_${u - 1}`];
        if (!data) {
          for (const p of paths) {
            try {
              const res = await fetch(p);
              if (res.ok) { data = await res.json(); break; }
            } catch (e) {}
          }
        }

        if (data) {
          const cards = data.cards || data.vocab || data;
          if (Array.isArray(cards)) {
            cards.forEach(k => {
              const onR = (k.readings && k.readings.on) ? k.readings.on : "—";
              const kunR = (k.readings && k.readings.kun) ? k.readings.kun : "—";

              if (k.vocab && k.vocab.length > 0) {
                k.vocab.forEach(v => {
                  deck.push({
                    vocab: v.kanji || k.kanji,
                    hiragana: v.hiragana || "",
                    meaning: v.meaning || "",
                    parent_kanji: k.kanji,
                    on: onR,
                    kun: kunR,
                    mnemonic: k.mnemonic || ""
                  });
                });
              } else {
                deck.push({
                  vocab: k.kanji,
                  hiragana: kunR !== "—" ? kunR : onR,
                  meaning: k.meaning || "",
                  parent_kanji: k.kanji,
                  on: onR,
                  kun: kunR,
                  mnemonic: k.mnemonic || ""
                });
              }
            });
          }
        }
      }
    }

    this.hideNotice();

    if (deck.length === 0) {
      this.showNotice(this.t("noWordsInUnits"), "mascot-think.png");
      return;
    }

    this.state.fcDeck = deck.sort(() => Math.random() - 0.5);
    this.state.fcCurrentIndex = 0;
    this.updateModeToggleLabels();

    this.dom.fcStage.style.display = "flex";
    this.renderCurrentKanjiFlashcard();
  },

  renderCurrentKanjiFlashcard() {
    const deck = this.state.fcDeck;
    const idx = this.state.fcCurrentIndex;
    const item = deck[idx];

    if (!item) return;

    this.dom.fcCardInner.classList.add("no-anim");
    this.dom.fcCardInner.classList.remove("is-flipped");
    void this.dom.fcCardInner.offsetWidth;
    this.dom.fcCardInner.classList.remove("no-anim");
    this.dom.fcCounterBadge.textContent = `${this.state.lang === "en" ? "Card" : "ကတ်"} ${idx + 1} / ${deck.length}`;

    this.dom.fcFrontVocab.textContent = item.vocab;
    this.dom.fcFrontRootKanji.textContent = item.parent_kanji;

    this.dom.fcBackReading.textContent = item.hiragana;
    this.dom.fcBackMeaning.textContent = item.meaning;
    this.dom.fcBackOn.textContent = item.on;
    this.dom.fcBackKun.textContent = item.kun;

    if (item.mnemonic) {
      this.dom.fcBackMnemonic.style.display = "block";
      this.dom.fcBackMnemonic.innerHTML = `${this.t("mnemonic")} · ${this.formatMnemonic(item.mnemonic, item.meaning)}`;
    } else {
      this.dom.fcBackMnemonic.style.display = "none";
    }
  },

  navigateKanjiCard(delta) {
    const newIdx = this.state.fcCurrentIndex + delta;
    if (newIdx >= 0 && newIdx < this.state.fcDeck.length) {
      this.state.fcCurrentIndex = newIdx;
      this.renderCurrentKanjiFlashcard();
    }
  },

  shuffleKanjiDeck() {
    this.state.fcDeck.sort(() => Math.random() - 0.5);
    this.state.fcCurrentIndex = 0;
    this.renderCurrentKanjiFlashcard();
  },

  // ==========================================
  // DATA LOADING
  // ==========================================
  async loadData() {
    const { level, skill, unitIndex } = this.state;
    // Guard against stale renders: if the user navigates elsewhere while
    // a fetch is in flight, the older load must not overwrite the new page.
    const loadSeq = (this._loadSeq = (this._loadSeq || 0) + 1);
    const stale = () => loadSeq !== this._loadSeq;
    this.showNotice(this.t("loading"));

    // 1. GRAMMAR (N2 / N3)
    if (skill === "grammar") {
      this.dom.sectionsStrip.style.display = "none";
      this.updateContentHeading();

      const candidateGrammarPaths = [
        `data/${level}/grammar.json`,
        `data/${level.toUpperCase()}/grammar.json`,
        `data/${level}/grammar/grammar.json`
      ];

      const cacheKey = `${level}_grammar`;
      let loadedGrammar = this.state.cache[cacheKey] || null;

      if (!loadedGrammar) {
        for (const p of candidateGrammarPaths) {
          try {
            const res = await fetch(p);
            if (res.ok) { loadedGrammar = await res.json(); break; }
          } catch (e) {}
        }
      }

      if (stale()) return;
      if (loadedGrammar) {
        this.state.cache[cacheKey] = loadedGrammar;
        this.hideNotice();
        this.state.grammarList = this.normalizeGrammar(loadedGrammar);
        this.state.activeList = this.state.grammarList;

        if (this.state.activeMode === "flashcard") {
          this.initGrammarDayCheckboxes();
          this.updateModeToggleLabels();
        } else {
          this.renderGrammarDaysTrack();
          this.renderCurrentSkillView();
        }
      } else {
        this.showNotice(`【${level.toUpperCase()} - Grammar】File not found at data/${level}/grammar.json`);
        this.clearContentDisplay();
      }
      return;
    }

    // 2. KANJI (N3 Single File OR N2 Unit Files)
    if (skill === "kanji") {
      
      this.dom.sectionsStrip.style.display = "none";
      this.dom.stepperFooter.style.display = "none";

      if (this.kanjiIsWeek()) {
        this.renderUnitsTrack(this.kanjiTotal(), true);
        this.dom.unitsStrip.style.display = (this.state.activeMode === "list") ? "block" : "none";
        this.updateContentHeading();

        const weekCacheKey = level + "_kanji_week_full";
        let n3KanjiFull = this.state.cache[weekCacheKey];
        if (!n3KanjiFull) {
          try {
            const res = await fetch(this.kanjiWeekFile());
            if (res.ok) {
              n3KanjiFull = await res.json();
              this.state.cache[weekCacheKey] = n3KanjiFull;
            }
          } catch (e) {}
        }

        if (stale()) return;
        if (n3KanjiFull && n3KanjiFull.weeks) {
          const currentWeek = n3KanjiFull.weeks.find(w => w.week === unitIndex + 1) || n3KanjiFull.weeks[unitIndex];
          if (currentWeek) {
            this.hideNotice();
            this.state.activeList = currentWeek.cards || [];
            this.updateModeToggleLabels();
            if (this.state.activeMode === "list") this.renderCurrentSkillView();
            return;
          }
        }

        this.showNotice(`【${level.toUpperCase()} - Kanji】Week ${unitIndex + 1} data not found.`);
        this.clearContentDisplay();
        return;
      }

      // N2 Logic
      const totalUnits = (level === "n2") ? 18 : 10;
      this.renderUnitsTrack(totalUnits, false);
      this.dom.unitsStrip.style.display = (this.state.activeMode === "list") ? "block" : "none";
      this.updateContentHeading();

      const numPadded = String(unitIndex + 1).padStart(2, "0");
      const numRaw = String(unitIndex + 1);

      const candidateKanjiPaths = [
        `data/${level}/kanji/chapter${numPadded}.json`,
        `data/${level}/kanji/chapter${numRaw}.json`,
        `data/${level}/kanji/unit${numPadded}.json`,
        `data/${level}/kanji/unit${numRaw}.json`
      ];

      const cacheKey = `${level}_kanji_${unitIndex}`;
      let loadedKanji = this.state.cache[cacheKey] || null;

      if (!loadedKanji) {
        for (const p of candidateKanjiPaths) {
          try {
            const res = await fetch(p);
            if (res.ok) { loadedKanji = await res.json(); break; }
          } catch (e) {}
        }
      }

      if (stale()) return;
      if (loadedKanji) {
        this.state.cache[cacheKey] = loadedKanji;
        this.hideNotice();
        this.state.activeList = loadedKanji.cards || loadedKanji.vocab || loadedKanji;
        this.updateModeToggleLabels();
        if (this.state.activeMode === "list") this.renderCurrentSkillView();
      } else {
        this.showNotice(`【${level.toUpperCase()} - Kanji】Unit ${unitIndex + 1} file not found.`);
        this.clearContentDisplay();
      }
      return;
    }

    // 3. VOCABULARY
    const isMinna = (level === "n5" || level === "n4");
    const lessonPadded = String(this.lessonNo(level, unitIndex)).padStart(2, "0");
    const numPadded = String(unitIndex + 1).padStart(2, "0");
    const numRaw = String(unitIndex + 1);

    const candidatePaths = [
      ...(isMinna ? [`data/${level}/${skill}/lesson${lessonPadded}.json`] : []),
      `data/${level}/${skill}/week${numPadded}.json`,
      `data/${level}/${skill}/chapter${numPadded}.json`,
      `data/${level}/${skill}/chapter${numRaw}.json`,
      `data/${level}/${skill}/unit${numPadded}.json`,
      `data/${level}/${skill}/unit${numRaw}.json`
    ];
    const cacheKey = `${level}_${skill}_${this.isMimikara() ? "mimikara_" : ""}${unitIndex}`;

    if (level === "n2" && skill === "vocab" && this.isMimikara()) {
      this.renderUnitsTrack(16, false, i => this.MIMIKARA_RANGES[i]);
      this.dom.unitsStrip.style.display = "block";
    } else if (level === "n2" && skill === "vocab") {
      this.renderUnitsTrack(12, false);
      this.dom.unitsStrip.style.display = "block";
    } else if (level === "n3" && skill === "vocab") {
      this.renderUnitsTrack(6, true);
      this.dom.unitsStrip.style.display = "block";
    } else if (isMinna && skill === "vocab") {
      this.renderUnitsTrack(25, false, i => this.partLabel("lesson", this.lessonNo(level, i)));
      this.dom.unitsStrip.style.display = "block";
    } else {
      this.dom.unitsStrip.style.display = "none";
    }

    let loadedChapter = this.state.cache[cacheKey] || null;
    if (!loadedChapter && this.isMimikara()) {
      let book = this.state.cache["n2_vocab_mimikara_book"] || null;
      if (!book) {
        try {
          const res = await fetch("data/n2/vocab-mimikara.json");
          if (res.ok) { book = await res.json(); this.state.cache["n2_vocab_mimikara_book"] = book; }
        } catch (e) {}
      }
      if (book && book.chapters && book.chapters[unitIndex]) {
        loadedChapter = book.chapters[unitIndex];
        this.state.cache[cacheKey] = loadedChapter;
      }
    }
    if (!loadedChapter) {
      for (const p of candidatePaths) {
        try {
          const res = await fetch(p);
          if (res.ok) { loadedChapter = await res.json(); break; }
        } catch (e) {}
      }
    }

    if (stale()) return;
    if (loadedChapter) {
      this.state.cache[cacheKey] = loadedChapter;
      this.hideNotice();
      this.renderSections(loadedChapter);
    } else {
      this.showNotice(`【${level.toUpperCase()} - ${this.capitalize(skill)}】Unit ${unitIndex + 1} data not available.`);
      this.clearContentDisplay();
    }
  },

  normalizeGrammar(rawList) {
    if (!Array.isArray(rawList)) rawList = rawList.grammar || rawList.data || [];
    return rawList
      .filter(item => item && (item.Grammar || item["Grammar Pattern"] || item.pattern))
      .map((item, idx) => ({
        no: item.no || idx + 1,
        pattern: item["Grammar"] || item["Grammar Pattern"] || item.pattern || "",
        meaning_burmese: item["မြန်မာဘာသာပြန်"] || item["Myanmar Meaning"] || item.meaning_burmese || "",
        example_jp: item["Example Sentence (Japanese)"] || item["Example (Japanese)"] || item.example_jp || "",
        example_burmese: item["ဥပမာ စာကြောင်း (Burmese)"] || item["Example (Myanmar)"] || item.example_burmese || "",
        usage: item.usage || "",
        explanation_burmese: item.explanation_burmese || "",
        lesson: item.lesson || null,
        poster: item.poster || null,
        form_table: item.form_table || null,
        extra_examples: Array.isArray(item.extra_examples) ? item.extra_examples : []
      }));
  },

  // Clean infographic table for form/conjugation patterns (no cartoon).
  formTableHtml(ft) {
    if (!ft || !Array.isArray(ft.rows)) return "";
    const head = (ft.cols || []).map(c => `<th>${this.esc(c)}</th>`).join("");
    const body = ft.rows.map(r => `<tr>${r.map((c, i) => `<td${i === 0 ? ' class="ft-first"' : ""}>${this.esc(c)}</td>`).join("")}</tr>`).join("");
    return `<div class="form-poster">
      ${ft.title ? `<div class="form-poster-title">${this.esc(ft.title)}</div>` : ""}
      <div class="form-table-wrap"><table class="form-table">${head ? `<thead><tr>${head}</tr></thead>` : ""}<tbody>${body}</tbody></table></div>
      ${ft.note ? `<div class="form-poster-note">${this.esc(ft.note)}</div>` : ""}
    </div>`;
  },

  // Verb Group poster, layout faithful to Honey's PDF (hiragana chart +
  // i/e Line highlight + examples + exceptions table), logos and the
  // romaji chart removed.
  verbGroupPosterHtml() {
    const chart = [
      ["ん","わ","ら","や","ま","は","な","た","さ","か","あ"],
      ["","", "り","","み","ひ","に","ち","し","き","い"],
      ["","","る","ゆ","む","ふ","ぬ","つ","す","く","う"],
      ["","","れ","","め","へ","ね","て","せ","け","え"],
      ["","を","ろ","よ","も","ほ","の","と","そ","こ","お"]
    ];
    const chartHtml = (hlRow, cls) => `<div class="vg-chart" aria-hidden="true">${chart.map((row, r) =>
      row.map(c => `<span class="vg-cell${r === hlRow && c ? " " + cls : ""}">${c}</span>`).join("")).join("")}</div>`;
    const ex = (rows) => rows.map(([a, b, mm]) =>
      `<div class="vg-ex"><span>${a}</span><span class="vg-hl">${b}</span><span>ます</span><span class="vg-mm">${mm}</span></div>`).join("");
    const exceptions = [
      ["借ります","かります","ချေးယူသည်"],["浴びます","あびます","ရေချိုးသည်"],["見ます／診ます","みます","ကြည့်သည်"],
      ["居ます","います","ရှိသည်"],["出来ます","できます","ပြုလုပ်နိုင်သည်"],["起きます","おきます","အိပ်ရာထသည် / ဖြစ်ပေါ်သည်"],
      ["着ます","きます","ဝတ်ဆင်သည်"],["降ります","おります","ဆင်းသည် (電車を 降ります ရထားပေါ်ကဆင်း)"],
      ["足ります","たります","လုံလောက်သည်"],["過ぎます","すぎます","ကျော်လွန်သည် (အချိန်)"],
      ["落ちます","おちます","ကျသည် (သစ်ရွက်ကြွေ)"],["煮ます","にます","ချက်ပြုတ်သည်"],
      ["下ります","おります","ဆင်းသည် / အပေါ်မှ အောက်သို့ ကျသည်"],["信じます","しんじます","ယုံကြည်သည်"],
      ["生きます","いきます","အသက်ရှင်သည်"],["存じます","ぞんじます","သိသည်"]
    ];
    return `<div class="vg-poster">
      <div class="vg-title">ます Form မှ Group ခွဲခြင်း</div>
      <div class="vg-group3"><span class="vg-tag vg-tag3">Group III</span>
        <span class="vg-cloud">来ます　きます　လာသည်<br>します　ပြုလုပ်သည်</span></div>
      <div class="vg-section">
        <div class="vg-chart-label">ひらがな</div>
        <div class="vg-row">${chartHtml(1, "vg-hl-i")}
          <div class="vg-side"><p>い Line နဲ့ အဆုံးသတ်တဲ့ Verb တွေကို Group I လို့ သတ်မှတ်ပါတယ်</p>
          <p><span class="vg-line vg-line-i">い Line</span> + ます <span class="vg-tag vg-tag1">Group I</span></p>
          ${ex([["か","い","ဝယ်သည်"],["か","き","ရေးသည်"],["はな","し","စကားပြောသည်"],["ま","ち","စောင့်သည်"],["よ","び","ခေါ်သည်"],["の","み","သောက်သည်"],["かえ","り","ပြန်သည် (အိမ်)"],["あ","り","ရှိသည်"]])}
          </div></div>
      </div>
      <div class="vg-section">
        <div class="vg-chart-label">ひらがな</div>
        <div class="vg-row">${chartHtml(3, "vg-hl-e")}
          <div class="vg-side"><p>え Line နဲ့ အဆုံးသတ်တဲ့ Verb တွေကို Group II လို့ သတ်မှတ်ပါတယ်</p>
          <p><span class="vg-line vg-line-e">え Line</span> + ます <span class="vg-tag vg-tag2">Group II</span></p>
          ${ex([["た","べ","စားသည်"],["ね","","အိပ်သည်"],["（電話を）か","け","ဖုန်းဆက်သည်"]])}
          <p class="vg-warn">※ ခြွင်းချက်အနေနဲ့ い Line နဲ့ အဆုံးသတ်ပေမယ့် Group II ဖြစ်တဲ့ Verb တွေလည်း ရှိပါတယ်</p>
          </div></div>
      </div>
      <div class="vg-exceptions">
        <div class="vg-exc-title">※ Group II ရဲ့ ခြွင်းချက် Verb များ</div>
        <div class="form-table-wrap"><table class="form-table vg-exc-table">
          <thead><tr><th>No</th><th>かんじ</th><th>よみかた</th><th>いみ</th></tr></thead>
          <tbody>${exceptions.map((r, i) => `<tr><td>${i + 1}</td><td class="ft-first">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>
    </div>`;
  },

  lessonNo(level, unitIndex) { return (level === "n4" ? 26 : 1) + unitIndex; },

  renderUnitsTrack(total, isWeek = false, labelFn = null) {
    if (this.dom.unitsStrip) this.dom.unitsStrip.dataset.label =
      (this.state.level === "n5" || this.state.level === "n4") && this.state.skill === "vocab" ? "LESSON" :
      this.isMimikara() ? "RANGE" : isWeek ? "WEEK" : "UNIT";
    this.dom.unitsTrack.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const btn = document.createElement("button");
      btn.className = `unit-tag ${i === this.state.unitIndex ? "active" : ""}`;
      btn.textContent = labelFn ? labelFn(i) : this.partLabel(isWeek ? "week" : "unit", i + 1);
      btn.addEventListener("click", () => {
        this.state.unitIndex = i;
        this.state.sectionIndex = 0;
        this.loadData();
      });
      this.dom.unitsTrack.appendChild(btn);
    }
  },

  renderSections(chapterData) {
    if (!chapterData.sections || chapterData.sections.length === 0) {
      this.showNotice(this.t("noSections"));
      return;
    }

    if (this.dom.sectionsStrip) this.dom.sectionsStrip.dataset.label =
      (this.state.level === "n3" && this.state.skill === "vocab") ? "DAY" :
      (this.state.level === "n5" || this.state.level === "n4") && this.state.skill === "vocab" ? "" : "SECTION";
    this.dom.sectionsTrack.innerHTML = "";
    this.dom.sectionsStrip.style.display = chapterData.sections.length > 1 ? "block" : "none";

    chapterData.sections.forEach((sec, idx) => {
      const btn = document.createElement("button");
      btn.className = `sec-tag ${idx === this.state.sectionIndex ? "active" : ""}`;
      btn.textContent = (this.state.level === "n3" && this.state.skill === "vocab") ? this.partLabel("day", sec.section || idx + 1) : `${sec.section || idx + 1} ${sec.title || ""}`;
      btn.addEventListener("click", () => {
        this.state.sectionIndex = idx;
        Array.from(this.dom.sectionsTrack.children).forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        this.updateActiveDataset();
      });
      this.dom.sectionsTrack.appendChild(btn);
    });

    this.updateActiveDataset();
  },

  updateActiveDataset() {
    const { level, skill, unitIndex, sectionIndex } = this.state;
    const cacheKey = `${level}_${skill}_${this.isMimikara() ? "mimikara_" : ""}${unitIndex}`;
    const chapterData = this.state.cache[cacheKey];

    if (!chapterData) return;
    const sec = chapterData.sections[sectionIndex];
    this.state.activeList = sec ? (sec.vocab || []) : [];

    this.dom.contentHeading.textContent = sec
      ? (level === "n3"
        ? `${level.toUpperCase()} ${this.skillLabel("vocab")} · ${this.partLabel("week", unitIndex + 1)} • ${this.partLabel("day", sec.section || sectionIndex + 1)}`
        : (level === "n5" || level === "n4")
        ? `${level.toUpperCase()} ${this.skillLabel("vocab")} · ${this.partLabel("lesson", this.lessonNo(level, unitIndex))} • ${sec.title || ""}`
        : this.isMimikara()
        ? `${level.toUpperCase()} ${this.skillLabel("vocab")} · ${this.MIMIKARA_RANGES[unitIndex]}`
        : `${level.toUpperCase()} ${this.skillLabel("vocab")} · ${this.partLabel("unit", unitIndex + 1)} • ${sec.section || sectionIndex + 1} ${sec.title || ""}`)
      : `${level.toUpperCase()} ${this.skillLabel("vocab")}`;

    this.renderCurrentSkillView();
    this.updateStepper(chapterData.sections.length);
  },

  renderCurrentSkillView() {
    document.body.classList.toggle("is-vocab", this.state.skill === "vocab");
    if (this.state.skill === "vocab" && this.state.searchQuery) {
      this.state.searchQuery = "";
      if (this.dom.searchInput) this.dom.searchInput.value = "";
      if (this.dom.clearSearchBtn) this.dom.clearSearchBtn.style.display = "none";
    }
    if (this.state.activeMode === "flashcard") { this.stopVocabAudio(true); return; }
    this.updateSearchPlaceholder();
    this.dom.tableContainer.style.display = "none";
    this.dom.grammarContainer.style.display = "none";
    this.dom.kanjiContainer.style.display = "none";
    this.dom.flashcardContainer.style.display = "none";
    this.dom.grammarFlashcardContainer.style.display = "none";

    let list = this.state.activeList || [];

    // Search filter
    if (this.state.searchQuery) {
      const q = this.state.searchQuery;
      list = list.filter(v =>
        (v.kanji && v.kanji.toLowerCase().includes(q)) ||
        (v.pattern && v.pattern.toLowerCase().includes(q)) ||
        (v.meaning && v.meaning.toLowerCase().includes(q)) ||
        (v.meaning_burmese && v.meaning_burmese.toLowerCase().includes(q)) ||
        (v.mnemonic && v.mnemonic.toLowerCase().includes(q)) ||
        (v.hiragana && v.hiragana.toLowerCase().includes(q)) ||
        (v.vocab && v.vocab.some(sub => (sub.kanji && sub.kanji.includes(q)) || (sub.meaning && sub.meaning.includes(q))))
      );
      this.dom.countTag.textContent = this.state.lang === "en" ? `Results: ${list.length}` : `ရှာတွေ့တာ: ${list.length} ခု`;
    }

    if (list.length === 0) {
      // Search with no match vs a section that is simply empty.
      this.showNotice(this.t(this.state.searchQuery ? "noResults" : "emptySection"), "mascot-think.png");
      this.updateModeToggleLabels();
      return;
    }
    this.updateModeToggleLabels();
    this.hideNotice();
    if (this.state.skill !== "vocab") this.stopVocabAudio(true);

    // 1. KANJI MASTER CARDS
    if (this.state.skill === "kanji") {
      if (!this.state.searchQuery) {
        const scope = this.partLabel(this.kanjiIsWeek() ? "week" : "unit", this.state.unitIndex + 1);
        this.dom.countTag.textContent = this.state.lang === "en"
          ? `This ${scope}: ${list.length} kanji`
          : `ဒီ ${this.kanjiIsWeek() ? "Week" : "Unit"}: Kanji ${list.length} လုံး`;
      }
      this.dom.kanjiContainer.style.display = "flex";
      this.dom.kanjiContainer.innerHTML = "";

      list.forEach((k, idx) => {
        const card = document.createElement("div");
        card.className = "kanji-master-card accent-" + (idx % 4);
        const onReading = (k.readings && k.readings.on) ? k.readings.on : "—";
        const kunReading = (k.readings && k.readings.kun) ? k.readings.kun : "—";

        card.innerHTML = `
          <div class="kanji-card-top">
            <div class="kanji-glyph-wrap">
              <span class="kanji-num-badge">${this.esc(k.id || idx + 1)}.</span>
              <div class="kanji-glyph">${this.esc(k.kanji || "")}</div>
            </div>
            <div class="kanji-meta">
              <div class="kanji-meta-row"><span class="badge-on">ON</span><span class="kmt-reading">${this.esc(onReading)}</span></div>
              <div class="kanji-meta-row"><span class="badge-kun">KUN</span><span class="kmt-reading">${this.esc(kunReading)}</span></div>
              <div class="kanji-meta-row kanji-meta-meaning"><span class="kanji-meta-label">${this.t("meaning")}</span><span class="kmt-meaning">${this.esc(k.meaning || "")}</span></div>
            </div>
          </div>

          ${k.mnemonic ? `
          <div class="kanji-mnemonic-box">
            ${this.t("mnemonic")} · ${this.formatMnemonic(k.mnemonic, k.meaning)}
          </div>` : ""}

          ${(k.vocab && k.vocab.length > 0) ? `
          <div class="kanji-vocab-table-wrap">
            <table class="kanji-sub-table">
              <thead>
                <tr>
                  <th>${this.t("word")}</th>
                  <th class="col-hiragana">${this.t("hiragana")}</th>
                  <th>${this.t("meaning")}</th>
                </tr>
              </thead>
              <tbody>
                ${k.vocab.map(v => `
                  <tr>
                    <td class="col-word"><span class="word-main${this.longClass(v.kanji, 9)}">${this.esc(v.kanji || "")}</span>${(v.hiragana && v.hiragana !== v.kanji) ? `<span class="word-reading${this.longClass(v.hiragana, 11)}">${this.esc(v.hiragana)}</span>` : ""}</td>
                    <td class="col-hiragana">${(v.hiragana && v.hiragana !== v.kanji) ? `<span class="hiragana-text${this.longClass(v.hiragana, 11)}">${this.esc(v.hiragana)}</span>` : ""}</td>
                    <td class="kv-meaning">${this.esc(v.meaning || "")}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>` : ""}
        `;
        this.dom.kanjiContainer.appendChild(card);
      });
      return;
    }

    // 2. GRAMMAR CARDS
    if (this.state.skill === "grammar") {
      this.dom.grammarContainer.style.display = "flex";
      this.dom.grammarContainer.innerHTML = "";

      let displayGrammar = list;

      if (!this.state.searchQuery && this.state.grammarDayIndex !== -1) {
        const groups = this.grammarGroups();
        const g = groups[this.state.grammarDayIndex] || groups[0];
        displayGrammar = g ? g.items : list;
        this.dom.countTag.textContent = this.state.lang === "en"
          ? `${this.partLabel(g.kind, g.num)}: ${displayGrammar.length} patterns`
          : `ဒီ ${this.t(g.kind)} ${g.num}: Grammar ${displayGrammar.length} ခု`;
      } else if (!this.state.searchQuery) {
        this.dom.countTag.textContent = this.state.lang === "en" ? `All Grammar: ${list.length} patterns` : `Grammar အားလုံး: ${list.length} ခု`;
      }

      displayGrammar.forEach((item, idx) => {
        const card = document.createElement("div");
        const isPoster = item.poster === "verb-group";
        const hasDetail = !isPoster && !!(item.usage || item.explanation_burmese || item.form_table);
        card.className = "grammar-item-card accent-" + (idx % 4) + (hasDetail ? " is-expandable" : "") + (isPoster ? " is-poster" : "") + (item.form_table && !isPoster ? " has-form-table" : "");
        if (hasDetail) { card.setAttribute("role", "button"); card.setAttribute("tabindex", "0"); card.setAttribute("aria-expanded", "false"); }
        card.innerHTML = `
          <div class="grammar-card-header">
            <div class="grammar-pattern-wrap">
              <span class="grammar-index-badge">#${this.esc(item.no || "-")}</span>
              <h3 class="grammar-pattern-title">${this.esc(item.pattern || "")}</h3>
            </div>
            <span class="grammar-meaning-badge">${this.esc(item.meaning_burmese || "")}</span>
            ${hasDetail ? `<span class="grammar-chevron" aria-hidden="true">›</span>` : ""}
          </div>

          ${(item.example_jp || item.example_burmese) ? `
          <div class="grammar-example-box">
            ${item.example_jp ? `<p class="ex-jp-text">${this.esc(item.example_jp)}</p>` : ""}
            ${item.example_burmese ? `<p class="ex-mm-text">${this.esc(item.example_burmese)}</p>` : ""}
          </div>` : ""}
          ${isPoster ? this.verbGroupPosterHtml() : ""}
          ${hasDetail ? `<div class="grammar-detail" hidden>
            ${item.form_table ? this.formTableHtml(item.form_table) : ""}
            ${item.usage ? `<div class="grammar-usage-box">${this.esc(item.usage).replace(/\n/g, "<br>")}</div>` : ""}
            ${item.explanation_burmese ? `<p class="grammar-explanation">${this.esc(item.explanation_burmese)}</p>` : ""}
          </div>` : ""}
        `;
        if (hasDetail) {
          const toggle = () => {
            const detail = card.querySelector(".grammar-detail");
            const open = detail.hidden;
            detail.hidden = !open;
            card.classList.toggle("is-open", open);
            card.setAttribute("aria-expanded", String(open));
          };
          card.addEventListener("click", toggle);
          card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
          });
        }
        this.dom.grammarContainer.appendChild(card);
      });

      this.updateGrammarStepper();
      return;
    }

    // 3. VOCABULARY TABLE
    if (!this.state.searchQuery) {
      const scopeWord = { day: "Day", lesson: "Lesson", section: "Section" }[this.scopeKind()] || "Section";
      this.dom.countTag.textContent = this.state.lang === "en"
        ? `This ${scopeWord}: ${list.length} words`
        : `ဒီ ${scopeWord}: စကားလုံး ${list.length} လုံး`;
    }
    this.dom.tableContainer.style.display = "block";
    this.dom.tableBody.innerHTML = "";
    list.forEach(item => {
      const tr = document.createElement("tr");
      const showReading = item.hiragana && item.hiragana !== item.kanji;
      tr.innerHTML = `
        <td class="col-no">${this.esc(item.no || "-")}</td>
        <td class="col-word"><span class="word-main${this.longClass(item.kanji, 9)}">${this.esc(item.kanji || "")}</span><span class="word-reading${showReading ? this.longClass(item.hiragana, 11) : " is-empty"}"${showReading ? "" : ' aria-hidden="true"'}>${showReading ? this.esc(item.hiragana) : "&nbsp;"}</span></td>
        <td class="col-hiragana"><span class="hiragana-text${showReading ? this.longClass(item.hiragana, 11) : " is-empty"}"${showReading ? "" : ' aria-hidden="true"'}>${showReading ? this.esc(item.hiragana) : "&nbsp;"}</span></td>
        <td class="col-meaning">${this.esc(item.meaning_burmese || "")}</td>
      `;
      this.dom.tableBody.appendChild(tr);
    });
    this.syncVocabAudioPlayer(list);
  },

  // Vocab audio: every vocab book, one MP3 per section/page
  // (JP->MM->JP->MM per word, Edge Nanami/Nilar) + timing.json word start/end.
  // Returns { dir, key, title } for the current page, or null if no audio.
  vocabAudioConfig() {
    const { level, skill, currentBook, unitIndex, sectionIndex } = this.state;
    if (skill !== "vocab" || !currentBook) return null;
    const pad = n => String(n).padStart(2, "0");
    const secData = (this.state.cache[level + "_vocab_" +
      (this.isMimikara() ? "mimikara_" : "") + unitIndex] || {}).sections;
    const secTitle = secData && secData[sectionIndex] ? (secData[sectionIndex].title || "") : "";
    if (level === "n2" && currentBook.id === "tango2500") {
      return { dir: "audio/n2-tango-full",
        key: "u" + pad(unitIndex + 1) + "s" + pad(sectionIndex + 1),
        title: `UNIT ${unitIndex + 1} · ${sectionIndex + 1} ${secTitle}` };
    }
    if (this.isMimikara()) {
      return { dir: "audio/n2-mimikara-full", key: "c" + pad(unitIndex + 1),
        title: secTitle || this.MIMIKARA_RANGES[unitIndex] || "" };
    }
    if (level === "n3") {
      return { dir: "audio/n3-vocab-full",
        key: "w" + pad(unitIndex + 1) + "d" + pad(sectionIndex + 1),
        title: `WEEK ${unitIndex + 1} · ${sectionIndex + 1} ${secTitle}` };
    }
    if (level === "n4" || level === "n5") {
      const lesson = this.lessonNo(level, unitIndex);
      return { dir: `audio/${level}-vocab-full`, key: "l" + pad(lesson),
        title: `LESSON ${lesson} ${secTitle}` };
    }
    return null;
  },
  isVocabAudioPage() {
    return !!this.vocabAudioConfig() &&
      this.state.activeMode !== "flashcard" && !this.state.searchQuery;
  },
  vocabAudio: null,
  syncVocabAudioPlayer(list) {
    if (!this.isVocabAudioPage() || !list.length) { this.stopVocabAudio(true); return; }
    this.stopVocabAudio(true);
    const words = list.map((v, i) => ({
      kanji: v.kanji || "", hiragana: (v.hiragana && v.hiragana !== v.kanji) ? v.hiragana : "",
      meaning: v.meaning_burmese || "", jp: v.hiragana || v.kanji || "", n: i + 1
    })).filter(w => w.jp);
    if (!words.length) return;
    const rows = Array.from(this.dom.tableBody.children);
    const sprout = `<svg class="vap-sprout" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21v-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M12 13c0-3.5-2.6-5.5-6.5-5.5 0 4 2.2 6 6.5 5.5z" fill="currentColor"/><path d="M12 11c0-3.8 2.7-6 7-6 0 4.3-2.4 6.5-7 6z" fill="currentColor" opacity=".72"/></svg>`;
    const label = this.state.lang === "en" ? "Listen" : "အသံနားထောင်မယ်";
    const openBtn = document.createElement("button");
    openBtn.type = "button"; openBtn.className = "vap-open";
    openBtn.innerHTML = `<span class="vap-open-sprout">${sprout}<span class="vap-open-play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg></span></span><span>${label}</span><span class="vap-eq" aria-hidden="true"><i></i><i></i><i></i></span>`;
    openBtn.setAttribute("aria-label", label);
    openBtn.setAttribute("aria-expanded", "false");
    this.dom.countTag.appendChild(openBtn);
    const cfg = this.vocabAudioConfig();
    const secKey = cfg.key;
    const audioSrc = cfg.dir + "/" + secKey + ".mp3";
    const el = document.createElement("div");
    el.className = "vocab-audio-player"; el.setAttribute("aria-hidden", "true");
    el.innerHTML = `<div class="vap-grab" aria-hidden="true"></div>
      <div class="vap-bar-top">
        <button type="button" class="vap-icon-btn vap-expand" aria-label="Expand" aria-expanded="false">
          <svg class="vap-icon-max" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6"/></svg>
          <svg class="vap-icon-min" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4M15 4v5h5M20 15h-5v5M4 15h5v5"/></svg>
        </button>
        <div class="vap-title">${this.esc(cfg.title)}</div>
        <button type="button" class="vap-icon-btn vap-close" aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
      <div class="vap-body">
        <div class="vap-now"><div class="vap-now-inner">
          <div class="vap-now-word"></div>
          <div class="vap-now-hira"></div>
          <div class="vap-now-meaning"></div>
        </div></div>
        <div class="vap-progress-wrap"><div class="vap-track"><div class="vap-fill"></div></div>
          <div class="vap-pos-row"><span class="vap-progress">1 / ${words.length}</span><span>${words.length} words</span></div></div>
        <div class="vap-controls">
            <button type="button" class="vap-play" aria-label="Play">
              <img class="vap-play-img" src="mascot-play.png" alt="" aria-hidden="true">
              <span class="vap-pause-badge" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg></span>
            </button>
          <div class="vap-speeds" role="group" aria-label="Speed">${[0.75,1,1.25,1.5].map(v =>
            `<button type="button" class="vap-speed${v === 1 ? " on" : ""}" data-speed="${v}">${v}×</button>`).join("")}</div>
        </div>
      </div>`;
    document.body.appendChild(el);
    const audio = new Audio(audioSrc); audio.preload = "auto";
    audio.preservesPitch = true; audio.webkitPreservesPitch = true;
    const A = this.vocabAudio = { el, openBtn, audio, words, rows, idx: 0, speed: 1,
      playing: false, paused: false, open: false, full: false, runId: 0, shownIdx: -1,
      timing: null, raf: 0, finished: false,
      playBtn: el.querySelector(".vap-play"), fill: el.querySelector(".vap-fill"),
      progress: el.querySelector(".vap-progress"), nowInner: el.querySelector(".vap-now-inner"),
      nowWord: el.querySelector(".vap-now-word"), nowHira: el.querySelector(".vap-now-hira"),
      nowMeaning: el.querySelector(".vap-now-meaning") };
    if (!this._vapTimingPromises) this._vapTimingPromises = {};
    if (!this._vapTimingPromises[cfg.dir]) {
      this._vapTimingPromises[cfg.dir] = fetch(cfg.dir + "/timing.json")
        .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .catch(() => null);
    }
    this._vapTimingPromises[cfg.dir].then(t => { if (t && t[secKey]) A.timing = t[secKey]; });
    const setPlayingUI = () => {
      const on = A.playing && !A.paused;
      el.classList.toggle("is-playing", on);
      openBtn.classList.toggle("is-playing", on);
      A.playBtn.setAttribute("aria-label", on ? "Pause" : "Play");
    };
    const showWord = i => {
      const w = words[Math.min(i, words.length - 1)]; if (!w) return;
      const apply = () => {
        A.nowWord.textContent = w.kanji;
        A.nowHira.textContent = w.hiragana || "\u00a0";
        A.nowHira.classList.toggle("is-empty", !w.hiragana);
        A.nowMeaning.textContent = w.meaning;
        A.nowInner.classList.remove("flip");
      };
      if (A.shownIdx !== -1 && A.shownIdx !== i && A.open) {
        A.nowInner.classList.add("flip"); setTimeout(apply, 190);
      } else apply();
      A.shownIdx = i;
    };
    const setRow = i => {
      rows.forEach(r => r.classList.remove("vap-current"));
      if (i < words.length && rows[i]) {
        rows[i].classList.add("vap-current");
        if (!A.full) rows[i].scrollIntoView({ behavior: "smooth", block: "center" });
        showWord(i);
      }
      const done = Math.min(i + 1, words.length);
      A.progress.textContent = done + " / " + words.length;
      A.fill.style.width = (done / words.length * 100) + "%";
    };
    const tick = () => {
      if (!A.playing || A.paused || this.vocabAudio !== A) return;
      const t = A.audio.currentTime, dur = (A.timing && A.timing.duration) || A.audio.duration;
      if (dur) A.fill.style.width = Math.min(100, t / dur * 100) + "%";
      if (A.timing) {
        const ws = A.timing.words;
        let i = A.idx;
        while (i < ws.length - 1 && t >= ws[i + 1][0]) i++;
        while (i > 0 && t < ws[i][0]) i--;
        if (i !== A.idx) { A.idx = i; setRow(i); }
      }
      A.raf = requestAnimationFrame(tick);
    };
    const startOrResume = () => {
      if (A.playing && !A.paused) return;
      if (A.finished) { A.finished = false; A.idx = 0; try { A.audio.currentTime = 0; } catch (e) {} setRow(0); }
      A.playing = true; A.paused = false; A.runId++;
      A.audio.playbackRate = A.speed;
      setPlayingUI(); setRow(A.idx);
      const pr = A.audio.play();
      if (pr && pr.catch) pr.catch(() => {
        A.playing = false; A.paused = false; setPlayingUI();
        A.progress.textContent = "အသံမရပါ";
      });
      cancelAnimationFrame(A.raf); A.raf = requestAnimationFrame(tick);
    };
    const pause = () => {
      if (!A.playing || A.paused) return;
      A.paused = true; cancelAnimationFrame(A.raf);
      try { A.audio.pause(); } catch (e) {}
      setPlayingUI();
    };
    A.audio.addEventListener("ended", () => {
      if (this.vocabAudio !== A) return;
      A.playing = false; A.paused = false; A.finished = true;
      cancelAnimationFrame(A.raf); setPlayingUI();
      A.idx = words.length - 1; setRow(A.idx); A.fill.style.width = "100%";
    });
    A.audio.addEventListener("error", () => {
      if (this.vocabAudio !== A || !A.playing) return;
      A.playing = false; A.paused = false; cancelAnimationFrame(A.raf);
      setPlayingUI(); A.progress.textContent = "အသံမရပါ";
    });
    const setFull = f => {
      A.full = f; el.classList.toggle("is-full", f);
      document.body.style.overflow = f ? "hidden" : "";
      const b = el.querySelector(".vap-expand");
      b.setAttribute("aria-expanded", String(f));
      b.setAttribute("aria-label", f ? "Minimize" : "Expand");
    };
    const closePlayer = () => {
      pause(); setFull(false); A.open = false;
      el.classList.remove("is-open"); el.setAttribute("aria-hidden", "true");
      el.style.transform = "";
      openBtn.setAttribute("aria-expanded", "false");
      document.body.classList.remove("has-vocab-audio");
      rows.forEach(r => r.classList.remove("vap-current"));
    };
    A.closePlayer = closePlayer; A.setFull = setFull;
    openBtn.addEventListener("click", () => {
      if (A.open) { closePlayer(); return; }
      A.open = true; setFull(false);
      el.classList.add("is-open"); el.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.classList.add("has-vocab-audio");
      showWord(Math.min(A.idx, words.length - 1));
      startOrResume();
    });
    A.playBtn.addEventListener("click", () => {
      if (A.playing && !A.paused) pause(); else startOrResume();
    });
    el.querySelector(".vap-close").addEventListener("click", e => { e.stopPropagation(); closePlayer(); });
    el.querySelector(".vap-expand").addEventListener("click", e => { e.stopPropagation(); setFull(!A.full); });
    el.querySelectorAll(".vap-speed").forEach(btn => btn.addEventListener("click", () => {
      A.speed = parseFloat(btn.dataset.speed);
      el.querySelectorAll(".vap-speed").forEach(x => x.classList.toggle("on", x === btn));
      try { A.audio.playbackRate = A.speed; } catch (e) {}
    }));
    A.keyHandler = e => {
      if (e.key !== "Escape" || !A.open) return;
      if (A.full) setFull(false); else closePlayer();
    };
    document.addEventListener("keydown", A.keyHandler);
    let touchY = null;
    el.addEventListener("touchstart", e => { touchY = e.touches[0].clientY; }, { passive: true });
    el.addEventListener("touchmove", e => {
      if (touchY === null) return;
      const dy = e.touches[0].clientY - touchY;
      if (dy > 0 && !A.full) el.style.transform = `translateY(${dy}px)`;
    }, { passive: true });
    el.addEventListener("touchend", e => {
      if (touchY === null) return;
      const dy = e.changedTouches[0].clientY - touchY; touchY = null; el.style.transform = "";
      if (dy < -70 && !A.full) setFull(true);
      else if (dy > 70) { if (A.full) setFull(false); else closePlayer(); }
    });
    showWord(0);
    A.progress.textContent = "1 / " + words.length;
  },
  stopVocabAudio(remove) {
    const A = this.vocabAudio;
    if (!A) return;
    A.playing = false; A.paused = false; A.runId++;
    try { A.audio.pause(); A.audio.removeAttribute("src"); A.audio.load(); } catch (e) {}
    A.rows.forEach(r => r.classList.remove("vap-current"));
    if (remove) {
      if (A.keyHandler) document.removeEventListener("keydown", A.keyHandler);
      document.body.style.overflow = "";
      A.el.remove(); if (A.openBtn) A.openBtn.remove();
      document.body.classList.remove("has-vocab-audio");
      this.vocabAudio = null;
    }
  },

  updateStepper(total) {
    this.dom.stepperFooter.style.display = "flex";
    const isMinna = (this.state.level === "n5" || this.state.level === "n4") && this.state.skill === "vocab";
    this.dom.stepIndicator.textContent = this.isMimikara()
      ? this.MIMIKARA_RANGES[this.state.unitIndex]
      : isMinna
      ? this.partLabel("lesson", this.lessonNo(this.state.level, this.state.unitIndex)) + " / " + (this.state.level === "n4" ? 50 : 25)
      : this.partLabel("section", this.state.sectionIndex + 1) + " / " + total;
    this.dom.prevSectionBtn.textContent = "← " + this.t("previous");
    this.dom.nextSectionBtn.textContent = this.t("next") + " →";
    this.dom.prevSectionBtn.disabled = isMinna ? this.state.unitIndex === 0 : this.state.sectionIndex === 0;
    this.dom.nextSectionBtn.disabled = isMinna ? this.state.unitIndex === 24 : this.state.sectionIndex === total - 1;
  },

  prevSection() {
    if (this.isMimikara()) {
      if (this.state.unitIndex > 0) { this.state.unitIndex--; this.state.sectionIndex = 0; this.loadData(); }
      return;
    }
    if ((this.state.level === "n5" || this.state.level === "n4") && this.state.skill === "vocab") {
      if (this.state.unitIndex > 0) { this.state.unitIndex--; this.state.sectionIndex = 0; this.loadData(); }
      return;
    }
    if (this.state.sectionIndex > 0) {
      this.state.sectionIndex--;
      this.updateSectionHighlight();
      this.updateActiveDataset();
    }
  },

  nextSection() {
    if (this.isMimikara()) {
      if (this.state.unitIndex < 15) { this.state.unitIndex++; this.state.sectionIndex = 0; this.loadData(); }
      return;
    }
    if ((this.state.level === "n5" || this.state.level === "n4") && this.state.skill === "vocab") {
      if (this.state.unitIndex < 24) { this.state.unitIndex++; this.state.sectionIndex = 0; this.loadData(); }
      return;
    }
    const { level, skill, unitIndex } = this.state;
    const cacheKey = `${level}_${skill}_${this.isMimikara() ? "mimikara_" : ""}${unitIndex}`;
    const chapterData = this.state.cache[cacheKey];
    if (!chapterData) return;

    if (this.state.sectionIndex < chapterData.sections.length - 1) {
      this.state.sectionIndex++;
      this.updateSectionHighlight();
      this.updateActiveDataset();
    }
  },

  updateSectionHighlight() {
    Array.from(this.dom.sectionsTrack.children).forEach((b, idx) => {
      b.classList.toggle("active", idx === this.state.sectionIndex);
    });
  },

  showNotice(msg, pose) {
    if (pose) {
      this.dom.noticeBanner.innerHTML = "";
      const img = document.createElement("img");
      img.src = pose;
      img.alt = "Sprout mascot thinking";
      img.className = "notice-mascot";
      img.loading = "lazy";
      const span = document.createElement("span");
      span.textContent = msg;
      this.dom.noticeBanner.append(img, span);
      this.dom.noticeBanner.classList.add("has-mascot");
    } else {
      this.dom.noticeBanner.classList.remove("has-mascot");
      this.dom.noticeBanner.textContent = msg;
    }
    this.dom.noticeBanner.style.display = "block";
  },

  hideNotice() {
    this.dom.noticeBanner.style.display = "none";
  },

  clearContentDisplay() {
    this.stopVocabAudio(true);
    this.dom.sectionsStrip.style.display = "none";
    this.dom.tableBody.innerHTML = "";
    if (this.dom.grammarContainer) this.dom.grammarContainer.innerHTML = "";
    if (this.dom.kanjiContainer) this.dom.kanjiContainer.innerHTML = "";
    if (this.dom.flashcardContainer) this.dom.flashcardContainer.style.display = "none";
    if (this.dom.grammarFlashcardContainer) this.dom.grammarFlashcardContainer.style.display = "none";
    this.dom.countTag.textContent = "";
    this.dom.stepperFooter.style.display = "none";
  },

  formatMnemonic(text, mainMeaning = "") {
    if (!text) return "";
    // Escape first so original text displays exactly; placeholders keep
    // generated highlight markup from being re-processed.
    let formatted = text
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const quoted = [], radicals = [], entities = [];
    formatted = formatted.replace(/&(amp|lt|gt);/g, (m) => {
      entities.push(m);
      return "\u0005" + (entities.length - 1) + "\u0006";
    });
    formatted = formatted.replace(/"([^"]+)"/g, (m, inner) => {
      quoted.push(inner);
      return "\u0001" + (quoted.length - 1) + "\u0002";
    });
    formatted = formatted.replace(/\(([^)]+)\)/g, (m, inner) => {
      radicals.push(inner);
      return "\u0003" + (radicals.length - 1) + "\u0004";
    });
    formatted = formatted.replace(/\b([a-zA-Z]+)\b/g, '<span class="comp-word">$1</span>');
    if (!text.includes('"') && mainMeaning) {
      const parts = mainMeaning.split(/[\/,]/).map(x => x.trim()).filter(Boolean);
      for (const part of parts) {
        const stem = part.replace(/(သည်|တယ်|ခြင်း|မည်)$/, '').trim();
        if (stem.length >= 2 && formatted.includes(stem)) {
          const escaped = stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          formatted = formatted.replace(new RegExp(`(${escaped}[\\u1000-\\u109F]*)`, 'g'),
            '<span class="action">$1</span>');
          break;
        }
      }
    }
    formatted = formatted.replace(/\u0003(\d+)\u0004/g,
      (m, i) => '<span class="bracket">(</span><span class="radical">' + radicals[Number(i)] + '</span><span class="bracket">)</span>');
    formatted = formatted.replace(/\u0001(\d+)\u0002/g,
      (m, i) => '"<span class="action">' + quoted[Number(i)] + '</span>"');
    formatted = formatted.replace(/\u0005(\d+)\u0006/g,
      (m, i) => entities[Number(i)]);
    return formatted;
  },

  /* ---------- Shadowing (YouTube + JP subtitles + translation) ---------- */

  SHADOW_FALLBACK_VIDEOS: [
    { id: "o_9dWkRPYC0", title: "年末年始とお正月にすること　#52 | 日本語ポッドキャスト", thumb: "https://i.ytimg.com/vi/o_9dWkRPYC0/hqdefault.jpg", channel: "Speak Japanese Naturally PODCAST" },
    { id: "UFFOjORhNao", title: "日本人がよく使う「適当」ってどんな意味？🇯🇵｜Urara's Japanese Podcast　＃8", thumb: "https://i.ytimg.com/vi/UFFOjORhNao/hqdefault.jpg", channel: "Urara's Japanese Podcast" },
    { id: "tzhKbAjU9Fg", title: "今年はこんな年でした🔥日本の年末年始について話そう！日本語Podcast #73", thumb: "https://i.ytimg.com/vi/tzhKbAjU9Fg/hqdefault.jpg", channel: "RIRI Japanese Podcast" },
    { id: "52nDCYXXsiY", title: "【Ep.39】日本の職場で信頼をつくる７つの行動", thumb: "https://i.ytimg.com/vi/52nDCYXXsiY/hqdefault.jpg", channel: "Bloomy Talk" },
    { id: "5g6NvfVGH70", title: "The Emotional Ups and Downs 😺😿My Recent Story【Japanese comprehensible input】", thumb: "https://i.ytimg.com/vi/5g6NvfVGH70/hqdefault.jpg", channel: "Daily Japanese with Naoko" },
    { id: "yf4pyowtqq4", title: "日本人の使う「じゃん」って何？教科書では学べない8つの使い方 / Why Do Japanese People Say “JAN”? 8 Ways to Use It Naturally", thumb: "https://i.ytimg.com/vi/yf4pyowtqq4/hqdefault.jpg", channel: "YUYUの日本語Podcast" },
    { id: "lmAjNPEKAPE", title: "日本語が上手になる人の3つの特徴 | 3 Things Successful Japanese Learners Do | Japanese Listening", thumb: "https://i.ytimg.com/vi/lmAjNPEKAPE/hqdefault.jpg", channel: "TAKI Talks Japanese" },
    { id: "DZkbryle0Eg", title: "If you're going through a long, dark night | Japanese Podcast", thumb: "https://i.ytimg.com/vi/DZkbryle0Eg/hqdefault.jpg", channel: "Emma:)Japanese" },
    { id: "lANzLg-WyDA", title: "日本の年末｜日本人は何をする？🎍🍜｜Japanese Podcast", thumb: "https://i.ytimg.com/vi/lANzLg-WyDA/hqdefault.jpg", channel: "ほのぼの Honobono Japanese Podcast" },
    { id: "bwqnsi4vglA", title: "日本人は年末どう過ごす？ / How Japanese people sepend the year-end【日本語聴解】", thumb: "https://i.ytimg.com/vi/bwqnsi4vglA/hqdefault.jpg", channel: "FujiのJapanese Podcast" },
    { id: "s-2MbSApaOY", title: "2026年はどんな一年だった？仕事や生活を振り返る｜日本語ポッドキャスト、N2～N1聴解【中級、上級】", thumb: "https://i.ytimg.com/vi/s-2MbSApaOY/hqdefault.jpg", channel: "Haru no Nihongo" },
    { id: "-rQ8XNrD7r8", title: "2027年の干支と2026年の本音振り返り｜Happy New Year 2027! Ep.33 [Japanese Listening N3]", thumb: "https://i.ytimg.com/vi/-rQ8XNrD7r8/hqdefault.jpg", channel: "NihongoDekita Podcast" },
    { id: "_PidWJCha9k", title: "日本の年末年始とお正月の過ごし方 Ep.31 [Japanese Listening N4-N3]", thumb: "https://i.ytimg.com/vi/_PidWJCha9k/hqdefault.jpg", channel: "NihongoDekita Podcast" },
    { id: "KxSv1Qj1jUE", title: "勉強せずに日本語が上手になる方法5選 Ep.30 [日本語ポッドキャスト N4-N3]", thumb: "https://i.ytimg.com/vi/KxSv1Qj1jUE/hqdefault.jpg", channel: "NihongoDekita Podcast" },
    { id: "ONySQhlg4Tc", title: "日本のクリスマスはバレンタインみたい？ Ep.28 [Japanese Listening N4-N3]", thumb: "https://i.ytimg.com/vi/ONySQhlg4Tc/hqdefault.jpg", channel: "NihongoDekita Podcast" },
    { id: "tVNF4gWoDHU", title: "友達って必要？Japanese Listening Practice N3・N2レベル【中級】Ep.754", thumb: "https://i.ytimg.com/vi/tVNF4gWoDHU/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "noeWBLBSp-U", title: "クリスマスについて話そう！ Japanese Listening Practice N3・N2レベル【中級】Ep.753", thumb: "https://i.ytimg.com/vi/noeWBLBSp-U/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "jaN4cpFYHWo", title: "夢や目標について話そう！ Japanese Listening Practice N3・N2レベル【中級】Ep.752", thumb: "https://i.ytimg.com/vi/jaN4cpFYHWo/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "bbV9AnA6muA", title: "食べることについて話そう😋Japanese Listening Practice N3・N2レベル【中級】Ep.751", thumb: "https://i.ytimg.com/vi/bbV9AnA6muA/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "BuUoRUQZn2g", title: "日本人はなぜ本音を言わない？ Japanese Listening Practice N3・N2レベル【中級】Ep.750", thumb: "https://i.ytimg.com/vi/BuUoRUQZn2g/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "qybUttdE1qo", title: "日本の12月ってこんな感じ❄️ Japanese Listening Practice N3・N2レベル【中級】Ep.749", thumb: "https://i.ytimg.com/vi/qybUttdE1qo/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "GcG2m6duubg", title: "外国にあこがれる理由Japanese Listening Practice N3・N2レベル【中級】Ep.748", thumb: "https://i.ytimg.com/vi/GcG2m6duubg/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "8cl_QtWEeb4", title: "日本語で1時間、日常についておしゃべりしよう！ Japanese Listening Practice N3・N2レベル【中級】Ep.747", thumb: "https://i.ytimg.com/vi/8cl_QtWEeb4/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "mEXFG-imvOw", title: "仕事がある日の朝のルーティーン Japanese Listening Practice N3・N2レベル【中級】Ep.746", thumb: "https://i.ytimg.com/vi/mEXFG-imvOw/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "JO90VpiBcbo", title: "日本語学習で大切な考え方5つ📚 Japanese Listening Practice N3・N2レベル【中級】Ep.745", thumb: "https://i.ytimg.com/vi/JO90VpiBcbo/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "2xLImLhGzv0", title: "ふるさと・家について話そう！ Japanese Listening Practice N3・N2レベル【中級】Ep.744", thumb: "https://i.ytimg.com/vi/2xLImLhGzv0/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "zqgTMeR46Ck", title: "週末、何した？日本語で話そう😊 Japanese Listening Practice N3・N2レベル【中級】Ep.743", thumb: "https://i.ytimg.com/vi/zqgTMeR46Ck/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "EC-rIOJmkqE", title: "友達について話そう！大人になると友達も変わる？Japanese Listening Practice N3・N2レベル【中級】Ep.742", thumb: "https://i.ytimg.com/vi/EC-rIOJmkqE/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "u063lo9BRjM", title: "日本の11月ってこんな感じ！秋の果物、動物、自然 Japanese Listening Practice N3・N2レベル【中級】Ep.741", thumb: "https://i.ytimg.com/vi/u063lo9BRjM/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "3auz1PtBQ1g", title: "会話が上手な人の特徴５つ Japanese Listening Practice N3・N2レベル【中級】Ep.740", thumb: "https://i.ytimg.com/vi/3auz1PtBQ1g/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "ISzQgEqcJwI", title: "日本人の話し方４つの特徴 Japanese Listening Practice N3・N2レベル【中級】Ep.680", thumb: "https://i.ytimg.com/vi/ISzQgEqcJwI/hqdefault.jpg", channel: "Bite Size Japanese" },
    { id: "_JM8kVLWDLA", title: "朝のルーティーンについて- Japanese Listening Practice【中級】", thumb: "https://i.ytimg.com/vi/_JM8kVLWDLA/hqdefault.jpg", channel: "Bite Size Japanese" }
  ],

  parseYouTubeId(input) {
    const text = String(input || "").trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(text)) return text;
    const patterns = [
      /[?&]v=([A-Za-z0-9_-]{11})(?:[&#]|$)/,
      /youtu\.be\/([A-Za-z0-9_-]{11})(?:[?&#]|$)/,
      /youtube\.com\/(?:shorts|live|embed|v)\/([A-Za-z0-9_-]{11})(?:[?&#]|$)/
    ];
    for (const re of patterns) {
      const m = text.match(re);
      if (m) return m[1];
    }
    return "";
  },

  showShadowingView() {
    this.dom.viewHome.style.display = "none";
    if (this.dom.viewShelf) this.dom.viewShelf.style.display = "none";
    this.dom.viewSkills.style.display = "none";
    this.dom.viewContent.style.display = "none";
    if (this.dom.viewSettings) this.dom.viewSettings.style.display = "none";
    if (this.dom.viewReading) this.dom.viewReading.style.display = "none";
    if (this.dom.viewN2Reading) this.dom.viewN2Reading.style.display = "none";
    if (this.dom.viewShadowing) this.dom.viewShadowing.style.display = "block";
    this.dom.breadcrumbTrail.style.display = "none";
    this.setNavActive("shadowing");
    this.setView("shadowing");
    if (!this.state.shadow.videosLoaded) this.loadShadowVideos();
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  showShadowList() {
    this.pauseShadowPlayer();
    document.getElementById("shadowPlayer").style.display = "none";
    document.getElementById("shadowHome").style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
  },

  async loadShadowVideos() {
    const status = document.getElementById("shadowListStatus");
    status.textContent = this.t("shadowLoading");
    let videos = null;
    try {
      const res = await fetch("/api/videos");
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.videos) && data.videos.length) videos = data.videos;
      }
    } catch (e) {}
    if (!videos) videos = this.SHADOW_FALLBACK_VIDEOS;
    this.state.shadow.videos = videos;
    this.state.shadow.videosLoaded = true;
    status.textContent = "";
    this.renderShadowVideos();
  },

  renderShadowVideos() {
    const grid = document.getElementById("shadowVideoGrid");
    if (!grid) return;
    grid.innerHTML = "";
    const sh = this.state.shadow;
    const all = sh.videos || [];
    const groups = new Map();
    all.forEach(video => {
      const channel = video.channel || this.t("shadowOtherChannel");
      if (!groups.has(channel)) groups.set(channel, []);
      groups.get(channel).push(video);
    });
    if (sh.channelFilter && !groups.has(sh.channelFilter)) sh.channelFilter = "";
    const filter = sh.channelFilter || "";

    // Channel header when inside one channel
    if (filter) {
      const head = document.createElement("div");
      head.className = "shadow-channel-head";
      const back = document.createElement("button");
      back.type = "button";
      back.className = "shadow-channel-back";
      back.textContent = "‹ " + this.t("shadowAll");
      back.addEventListener("click", () => {
        sh.channelFilter = "";
        this.renderShadowVideos();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      const name = document.createElement("h3");
      name.className = "shadow-channel-name";
      name.textContent = filter;
      const count = document.createElement("span");
      count.className = "shadow-channel-count";
      count.textContent = this.t("shadowVideoCount").replace("{n}", groups.get(filter).length);
      head.appendChild(back);
      head.appendChild(name);
      head.appendChild(count);
      grid.appendChild(head);
    }

    // Mixed feed (round-robin across channels) or single-channel list
    let list;
    if (filter) {
      list = groups.get(filter).slice();
    } else {
      list = [];
      const queues = Array.from(groups.values()).map(v => v.slice());
      let added = true;
      while (added) {
        added = false;
        queues.forEach(q => { if (q.length) { list.push(q.shift()); added = true; } });
      }
    }

    const wrap = document.createElement("div");
    wrap.className = "shadow-channel-grid";
    list.forEach(video => {
      const channel = video.channel || this.t("shadowOtherChannel");
      const card = document.createElement("article");
      card.className = "shadow-video-card";
      const main = document.createElement("button");
      main.type = "button";
      main.className = "shadow-video-main";
      main.innerHTML =
        '<span class="shadow-thumb"><img src="' + this.esc(video.thumb) +
        '" alt="" loading="lazy" /></span>' +
        '<span class="shadow-video-title">' + this.esc(video.title) + "</span>";
      main.addEventListener("click", () => this.openShadowVideo(video.id, video.title));
      card.appendChild(main);
      if (!filter) {
        const chBtn = document.createElement("button");
        chBtn.type = "button";
        chBtn.className = "shadow-video-channel";
        chBtn.textContent = channel;
        chBtn.addEventListener("click", () => {
          sh.channelFilter = channel;
          this.renderShadowVideos();
          window.scrollTo({ top: 0, behavior: "smooth" });
        });
        card.appendChild(chBtn);
      }
      wrap.appendChild(card);
    });
    grid.appendChild(wrap);
  },

  openShadowFromInput() {
    const input = document.getElementById("shadowUrlInput");
    const status = document.getElementById("shadowListStatus");
    const id = this.parseYouTubeId(input.value);
    if (!id) {
      status.textContent = this.t("shadowBadLink");
      input.focus();
      return;
    }
    status.textContent = "";
    this.openShadowVideo(id, "");
  },

  async openShadowVideo(videoId, title) {
    const sh = this.state.shadow;
    const token = ++sh.openToken;
    sh.videoId = videoId;
    sh.title = title || "";
    sh.lines = [];
    sh.translations = {};
    sh.activeIndex = -1;
    document.getElementById("shadowHome").style.display = "none";
    document.getElementById("shadowPlayer").style.display = "block";
    document.getElementById("shadowTitle").textContent = sh.title;
    document.getElementById("shadowLines").innerHTML = "";
    const status = document.getElementById("shadowStatus");
    status.textContent = this.t("shadowLoading");
    window.scrollTo({ top: 0 });
    this.loadShadowPlayer(videoId);
    let data = null, errorCode = "";
    // Prefetched captions first (instant, guaranteed for listed videos);
    // pasted links fall through to the live API, best effort.
    try {
      const res = await fetch("data/shadowing/" + encodeURIComponent(videoId) + ".json");
      if (res.ok) {
        const json = await res.json().catch(() => null);
        if (json && Array.isArray(json.lines) && json.lines.length) data = json;
      }
    } catch (e) {}
    if (!data) {
      // Live captions can fail transiently; retry before giving up.
      for (let attempt = 0; attempt < 3 && !data; attempt++) {
        if (attempt) await new Promise(r => setTimeout(r, 1200 * attempt));
        if (token !== sh.openToken) return;
        try {
          const res = await fetch("/api/captions?v=" + encodeURIComponent(videoId));
          const json = await res.json().catch(() => null);
          if (res.ok && json && Array.isArray(json.lines) && json.lines.length) {
            data = json; errorCode = "";
          } else {
            errorCode = (json && json.error && json.error.code) || "upstream";
            if (errorCode === "no_captions" || errorCode === "invalid_id") break;
          }
        } catch (e) { errorCode = "upstream"; }
      }
    }
    if (token !== sh.openToken) return;
    if (errorCode || !data || !Array.isArray(data.lines) || !data.lines.length) {
      status.textContent = this.t(errorCode === "no_captions" || errorCode === "invalid_id"
        ? "shadowNoCaptions" : "shadowBlocked");
      return;
    }
    if (data.title) {
      sh.title = data.title;
      document.getElementById("shadowTitle").textContent = sh.title;
    }
    sh.lines = data.lines;
    // Preloaded Myanmar/English translations shipped with the caption
    // file (data/shadowing/<id>.json) show instantly, no API needed.
    ["my", "en"].forEach(lang => {
      if (Array.isArray(data[lang]) && data[lang].length === sh.lines.length) {
        sh.translations[lang] = data[lang];
      }
    });
    if (!sh.translations.my && sh.lines.some(l => l && l.my)) {
      sh.translations.my = sh.lines.map(l => (l && l.my) || "");
    }
    status.textContent = "";
    this.renderShadowLines();
    this.startShadowPolling();
    if (sh.trLang !== "off") this.loadShadowTranslation(sh.trLang);
  },

  renderShadowLines() {
    const sh = this.state.shadow;
    const wrap = document.getElementById("shadowLines");
    wrap.innerHTML = "";
    const tr = sh.translations[sh.trLang] || [];
    sh.lines.forEach((line, i) => {
      const btn = document.createElement("button");
      btn.className = "shadow-line" + (i === sh.activeIndex ? " active" : "");
      btn.type = "button";
      btn.dataset.index = String(i);
      let html = '<span class="shadow-line-jp">' + this.esc(line.text) + "</span>";
      if (sh.trLang !== "off") {
        html += '<span class="shadow-line-tr">' + this.esc(tr[i] || "") + "</span>";
      }
      btn.innerHTML = html;
      btn.addEventListener("click", () => this.seekShadowLine(i, true));
      wrap.appendChild(btn);
    });
  },

  updateShadowTranslationText() {
    const sh = this.state.shadow;
    const tr = sh.translations[sh.trLang] || [];
    document.querySelectorAll("#shadowLines .shadow-line").forEach((el, i) => {
      const span = el.querySelector(".shadow-line-tr");
      if (span) span.textContent = tr[i] || "";
    });
  },

  setShadowTranslation(lang) {
    const sh = this.state.shadow;
    sh.trLang = lang;
    document.querySelectorAll("[data-shadow-tr]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.shadowTr === lang);
    });
    this.renderShadowLines();
    if (lang !== "off" && sh.lines.length) this.loadShadowTranslation(lang);
  },

  async loadShadowTranslation(lang) {
    const sh = this.state.shadow;
    if (Array.isArray(sh.translations[lang]) &&
        sh.translations[lang].length === sh.lines.length &&
        sh.translations[lang].some(t => t)) {
      if (sh.trLang === lang) this.updateShadowTranslationText();
      return;
    }
    const token = ++sh.trToken;
    const cacheKey = "ybmm-shadow-tr-" + sh.videoId + "-" + lang;
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
      if (Array.isArray(cached) && cached.length === sh.lines.length) {
        sh.translations[lang] = cached;
        if (sh.trLang === lang) this.updateShadowTranslationText();
        return;
      }
    } catch (e) {}
    const status = document.getElementById("shadowStatus");
    status.textContent = this.t("shadowTrLoading");
    const out = new Array(sh.lines.length).fill("");
    sh.translations[lang] = out;
    let failed = false;
    const CHUNK = 40;
    for (let start = 0; start < sh.lines.length; start += CHUNK) {
      if (token !== sh.trToken) return;
      const slice = sh.lines.slice(start, start + CHUNK);
      let translated = null;
      for (let attempt = 0; attempt < 2 && !translated; attempt++) {
        try {
          translated = await this.translateShadowChunk(slice.map(l => l.text), lang);
        } catch (e) {
          if (attempt === 0) await new Promise(r => setTimeout(r, 700));
        }
      }
      if (!translated) { failed = true; continue; }
      translated.forEach((text, j) => { out[start + j] = text; });
      if (sh.trLang === lang) this.updateShadowTranslationText();
    }
    if (token !== sh.trToken) return;
    if (failed) {
      status.textContent = this.t("shadowTrFailed");
    } else {
      status.textContent = "";
      try { localStorage.setItem(cacheKey, JSON.stringify(out)); } catch (e) {}
    }
  },

  // Google Translate GTX endpoint, one request per ~20 lines joined by
  // newlines. If the reply does not split back into the same number of
  // lines, fall back to translating that chunk line by line.
  async translateShadowChunk(texts, lang) {
    // Server proxy first (Microsoft Edge translate, aligned array);
    // direct Google GTX is rate-limited (429) for many users.
    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lang, texts })
      });
      if (res.ok) {
        const json = await res.json().catch(() => null);
        if (json && Array.isArray(json.texts) && json.texts.length === texts.length) {
          return json.texts;
        }
      }
    } catch (e) {}
    const joined = await this.gtxTranslate(texts.join("\n"), lang);
    const parts = joined.split("\n");
    if (parts.length === texts.length) return parts.map(p => p.trim());
    const out = [];
    for (const text of texts) out.push((await this.gtxTranslate(text, lang)).trim());
    return out;
  },

  async gtxTranslate(text, lang) {
    const url = "https://translate.googleapis.com/translate_a/single" +
      "?client=gtx&sl=ja&tl=" + encodeURIComponent(lang) + "&dt=t&q=" +
      encodeURIComponent(text);
    const res = await fetch(url);
    if (!res.ok) throw new Error("gtx " + res.status);
    const data = await res.json();
    if (!Array.isArray(data) || !Array.isArray(data[0])) throw new Error("gtx shape");
    return data[0].map(seg => (seg && seg[0]) || "").join("");
  },

  loadYouTubeApi() {
    if (window.YT && window.YT.Player) return Promise.resolve();
    if (this._ytApiPromise) return this._ytApiPromise;
    this._ytApiPromise = new Promise(resolve => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prev === "function") prev();
        resolve();
      };
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(tag);
    });
    return this._ytApiPromise;
  },

  async loadShadowPlayer(videoId) {
    const sh = this.state.shadow;
    await this.loadYouTubeApi();
    if (sh.videoId !== videoId) return;
    if (sh.player && sh.playerReady) {
      sh.player.cueVideoById(videoId);
      sh.player.setPlaybackRate(sh.speed);
      return;
    }
    if (sh.player) return; // still initialising; onReady loads current video
    sh.player = new window.YT.Player("shadowPlayerMount", {
      videoId,
      playerVars: { rel: 0, playsinline: 1, cc_load_policy: 0, autoplay: 0 },
      events: {
        onReady: (e) => {
          sh.playerReady = true;
          e.target.setPlaybackRate(sh.speed);
          if (sh.videoId && sh.videoId !== videoId) e.target.cueVideoById(sh.videoId);
        }
      }
    });
  },

  pauseShadowPlayer() {
    const sh = this.state.shadow;
    if (sh.pollTimer) { clearInterval(sh.pollTimer); sh.pollTimer = null; }
    try {
      if (sh.player && sh.playerReady && sh.player.pauseVideo) sh.player.pauseVideo();
    } catch (e) {}
  },

  setShadowSpeed(speed) {
    const sh = this.state.shadow;
    sh.speed = speed;
    document.querySelectorAll("[data-shadow-speed]").forEach(btn => {
      btn.classList.toggle("active", Number(btn.dataset.shadowSpeed) === speed);
    });
    try {
      if (sh.player && sh.playerReady) sh.player.setPlaybackRate(speed);
    } catch (e) {}
  },

  seekShadowLine(index, play) {
    const sh = this.state.shadow;
    if (index < 0 || index >= sh.lines.length) return;
    sh.activeIndex = index;
    this.markActiveShadowLine(false);
    try {
      if (sh.player && sh.playerReady) {
        sh.player.seekTo(Math.max(0, sh.lines[index].start), true);
        if (play) sh.player.playVideo();
      }
    } catch (e) {}
  },

  stepShadowLine(delta) {
    const sh = this.state.shadow;
    const next = Math.min(sh.lines.length - 1, Math.max(0, sh.activeIndex + delta));
    this.seekShadowLine(next, true);
  },

  markActiveShadowLine(autoScroll) {
    const sh = this.state.shadow;
    let activeEl = null;
    document.querySelectorAll("#shadowLines .shadow-line").forEach((el, i) => {
      const on = i === sh.activeIndex;
      el.classList.toggle("active", on);
      if (on) activeEl = el;
    });
    if (autoScroll && activeEl && Date.now() > sh.userScrollUntil &&
        this.state.view === "shadowing") {
      const sticky = document.querySelector(".shadow-player-sticky");
      const offset = (sticky ? sticky.getBoundingClientRect().height : 0) + 24;
      const y = activeEl.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: Math.max(0, y),
        behavior: this.reducedMotion() ? "auto" : "smooth" });
    }
  },

  startShadowPolling() {
    const sh = this.state.shadow;
    if (sh.pollTimer) clearInterval(sh.pollTimer);
    sh.pollTimer = setInterval(() => {
      if (this.state.view !== "shadowing" || !sh.player || !sh.playerReady) return;
      let t = 0, playing = false;
      try {
        t = sh.player.getCurrentTime() || 0;
        playing = sh.player.getPlayerState() === 1;
      } catch (e) { return; }
      // Loop the current line.
      if (sh.loop && playing && sh.activeIndex >= 0) {
        const line = sh.lines[sh.activeIndex];
        const end = line.start + (line.dur || 0);
        if (line.dur && t >= end - 0.05) {
          try { sh.player.seekTo(line.start, true); } catch (e) {}
          return;
        }
      }
      let idx = -1;
      for (let i = 0; i < sh.lines.length; i++) {
        if (sh.lines[i].start <= t + 0.05) idx = i; else break;
      }
      if (idx !== sh.activeIndex) {
        sh.activeIndex = idx;
        this.markActiveShadowLine(true);
      }
    }, 250);
  },

  capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
};

/* ---------- Home design (banner / stories / shadowing / animation) ---------- */
Object.assign(APP, {
  HOME_STORY_POOL: [
    ["n5-01","N5","タカシのふしぎな昼ごはん","Takashi's Strange Lunch"],["n5-02","N5","アオイの新しい電話","Aoi's New Phone"],
    ["n5-04","N5","ケンジのなくなった傘","Kenji's Lost Umbrella"],["n5-09","N5","コンビニのアルバイト","Convenience Store Part-time Job"],
    ["n4-01","N4","ナツキのまちがえた荷物","Natsuki's Wrong Parcel"],["n4-03","N4","ユイのふしぎなメモ","Yui's Strange Memo"],
    ["n4-06","N4","シェアハウスの台所","The Share House Kitchen"],["n4-19","N4","古本屋の隅で","In the Corner of a Used Bookstore"],
    ["n3-01","N3","コンビニ人間","Convenience Store Woman"],["n3-02","N3","コーヒーが冷めないうちに","Before the Coffee Gets Cold"],
    ["n3-10","N3","キッチン","Kitchen"],["n3-14","N3","深夜食堂","Midnight Diner"],
    ["n2-01","N2","舟を編む","The Great Passage"],["n2-03","N2","火花","Spark"],
    ["n2-10","N2","容疑者Xの献身","The Devotion of Suspect X"],["n2-13","N2","蜜蜂と遠雷","Honeybees and Distant Thunder"],
    ["n1-01","N1","嫌われる勇気","The Courage to Be Disliked"],["n1-04","N1","人間失格","No Longer Human"],
    ["n1-05","N1","メモの魔力","The Magic of Memos"],["n1-13","N1","雨上がりの駅前書店","The Bookshop After the Rain"]
  ],
  HOME_STORIES: {
    N5:[["n5-01","タカシのふしぎな昼ごはん","Takashi's Strange Lunch"],["n5-02","アオイの新しい電話","Aoi's New Phone"],["n5-04","ケンジのなくなった傘","Kenji's Lost Umbrella"],["n5-09","コンビニのアルバイト","Convenience Store Part-time Job"],["n5-20","夏祭りの帰り道","The Way Home from the Summer Festival"]],
    N4:[["n4-01","ナツキのまちがえた荷物","Natsuki's Wrong Parcel"],["n4-03","ユイのふしぎなメモ","Yui's Strange Memo"],["n4-06","シェアハウスの台所","The Share House Kitchen"],["n4-19","古本屋の隅で","In the Corner of a Used Bookstore"],["n4-20","給料日の夕ごはん","Payday Dinner"]],
    N3:[["n3-01","コンビニ人間","Convenience Store Woman"],["n3-02","コーヒーが冷めないうちに","Before the Coffee Gets Cold"],["n3-10","キッチン","Kitchen"],["n3-14","深夜食堂","Midnight Diner"],["n3-19","ツバキ文具店","The Stationery Shop Tsubaki"]],
    N2:[["n2-01","舟を編む","The Great Passage"],["n2-03","火花","Spark"],["n2-10","容疑者Xの献身","The Devotion of Suspect X"],["n2-13","蜜蜂と遠雷","Honeybees and Distant Thunder"],["n2-15","流浪の月","Wandering Moon"]],
    N1:[["n1-01","嫌われる勇気","The Courage to Be Disliked"],["n1-04","人間失格","No Longer Human"],["n1-05","メモの魔力","The Magic of Memos"],["n1-13","雨上がりの駅前書店","The Bookshop After the Rain"],["n1-18","記憶を売る店","The Shop That Sells Memories"]]
  },
  HOME_NOVELS: [
    ["mystery","霧の図書館と消えた鍵","Mystery"],["romance","四季を待つ手紙","Romance"],
    ["life","母の手帳と焼きたての朝","Life"],["fantasy","空の地図と風の鍵","Fantasy"],
    ["horror","存在しない四〇四号室","Horror"],["scifi","三十年後の周波数","Sci-fi"]
  ],
  HOME_COVERS: {"n5-01":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#F7DC8F\"/><g transform=\"translate(34 38) rotate(-8)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -17 Q17 4 14 14 Q0 19 -14 14 Q-17 4 0 -17Z\" fill=\"#FFFDF8\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"12\" rx=\"2.5\" fill=\"#3B3B44\"/></g><g transform=\"translate(92 38) rotate(5)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"0\" cy=\"1\" r=\"16\" fill=\"#FFFDF8\"/><path d=\"M-13 -8 l-4 -12 l11 5 M13 -8 l4 -12 l-11 5\" fill=\"#FFFDF8\"/><circle cx=\"-5.5\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"6\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M-2 6 q2.5 2.5 5 0\" fill=\"none\"/></g><g transform=\"translate(150 38) rotate(1)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"-19\" y=\"-6\" width=\"38\" height=\"22\" rx=\"5\" fill=\"#B5654A\"/><rect x=\"-19\" y=\"-13\" width=\"38\" height=\"10\" rx=\"5\" fill=\"#F2A65A\"/><circle cx=\"-8\" cy=\"-8\" r=\"3\" fill=\"#F2706B\"/><circle cx=\"3\" cy=\"-8\" r=\"3\" fill=\"#7FB069\"/><circle cx=\"12\" cy=\"-8\" r=\"3\" fill=\"#FFF3DC\"/></g><g transform=\"translate(208 38) rotate(-3)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -16 l4.5 10 11 1.2 -8.2 7.4 2.4 10.8 L0 8.4 l-9.7 5 2.4 -10.8 -8.2 -7.4 11 -1.2Z\" fill=\"#F28B74\"/></g><g transform=\"translate(266 38) rotate(-7)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -17 Q17 4 14 14 Q0 19 -14 14 Q-17 4 0 -17Z\" fill=\"#FFFDF8\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"12\" rx=\"2.5\" fill=\"#3B3B44\"/></g><g transform=\"translate(60 94) rotate(-1)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"0\" cy=\"1\" r=\"16\" fill=\"#FFFDF8\"/><path d=\"M-13 -8 l-4 -12 l11 5 M13 -8 l4 -12 l-11 5\" fill=\"#FFFDF8\"/><circle cx=\"-5.5\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"6\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M-2 6 q2.5 2.5 5 0\" fill=\"none\"/></g><g transform=\"translate(118 94) rotate(-5)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"-19\" y=\"-6\" width=\"38\" height=\"22\" rx=\"5\" fill=\"#B5654A\"/><rect x=\"-19\" y=\"-13\" width=\"38\" height=\"10\" rx=\"5\" fill=\"#F2A65A\"/><circle cx=\"-8\" cy=\"-8\" r=\"3\" fill=\"#F2706B\"/><circle cx=\"3\" cy=\"-8\" r=\"3\" fill=\"#7FB069\"/><circle cx=\"12\" cy=\"-8\" r=\"3\" fill=\"#FFF3DC\"/></g><g transform=\"translate(176 94) rotate(8)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -16 l4.5 10 11 1.2 -8.2 7.4 2.4 10.8 L0 8.4 l-9.7 5 2.4 -10.8 -8.2 -7.4 11 -1.2Z\" fill=\"#F28B74\"/></g><g transform=\"translate(234 94) rotate(4)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -17 Q17 4 14 14 Q0 19 -14 14 Q-17 4 0 -17Z\" fill=\"#FFFDF8\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"12\" rx=\"2.5\" fill=\"#3B3B44\"/></g><g transform=\"translate(34 150) rotate(6)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"0\" cy=\"1\" r=\"16\" fill=\"#FFFDF8\"/><path d=\"M-13 -8 l-4 -12 l11 5 M13 -8 l4 -12 l-11 5\" fill=\"#FFFDF8\"/><circle cx=\"-5.5\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"6\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M-2 6 q2.5 2.5 5 0\" fill=\"none\"/></g><g transform=\"translate(92 150) rotate(2)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"-19\" y=\"-6\" width=\"38\" height=\"22\" rx=\"5\" fill=\"#B5654A\"/><rect x=\"-19\" y=\"-13\" width=\"38\" height=\"10\" rx=\"5\" fill=\"#F2A65A\"/><circle cx=\"-8\" cy=\"-8\" r=\"3\" fill=\"#F2706B\"/><circle cx=\"3\" cy=\"-8\" r=\"3\" fill=\"#7FB069\"/><circle cx=\"12\" cy=\"-8\" r=\"3\" fill=\"#FFF3DC\"/></g><g transform=\"translate(150 150) rotate(-2)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -16 l4.5 10 11 1.2 -8.2 7.4 2.4 10.8 L0 8.4 l-9.7 5 2.4 -10.8 -8.2 -7.4 11 -1.2Z\" fill=\"#F28B74\"/></g><g transform=\"translate(208 150) rotate(-6)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -17 Q17 4 14 14 Q0 19 -14 14 Q-17 4 0 -17Z\" fill=\"#FFFDF8\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"12\" rx=\"2.5\" fill=\"#3B3B44\"/></g><g transform=\"translate(266 150) rotate(7)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"0\" cy=\"1\" r=\"16\" fill=\"#FFFDF8\"/><path d=\"M-13 -8 l-4 -12 l11 5 M13 -8 l4 -12 l-11 5\" fill=\"#FFFDF8\"/><circle cx=\"-5.5\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"6\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M-2 6 q2.5 2.5 5 0\" fill=\"none\"/></g><g transform=\"translate(60 206) rotate(-4)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"-19\" y=\"-6\" width=\"38\" height=\"22\" rx=\"5\" fill=\"#B5654A\"/><rect x=\"-19\" y=\"-13\" width=\"38\" height=\"10\" rx=\"5\" fill=\"#F2A65A\"/><circle cx=\"-8\" cy=\"-8\" r=\"3\" fill=\"#F2706B\"/><circle cx=\"3\" cy=\"-8\" r=\"3\" fill=\"#7FB069\"/><circle cx=\"12\" cy=\"-8\" r=\"3\" fill=\"#FFF3DC\"/></g><g transform=\"translate(118 206) rotate(-8)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -16 l4.5 10 11 1.2 -8.2 7.4 2.4 10.8 L0 8.4 l-9.7 5 2.4 -10.8 -8.2 -7.4 11 -1.2Z\" fill=\"#F28B74\"/></g><g transform=\"translate(176 206) rotate(5)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -17 Q17 4 14 14 Q0 19 -14 14 Q-17 4 0 -17Z\" fill=\"#FFFDF8\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"12\" rx=\"2.5\" fill=\"#3B3B44\"/></g><g transform=\"translate(234 206) rotate(1)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"0\" cy=\"1\" r=\"16\" fill=\"#FFFDF8\"/><path d=\"M-13 -8 l-4 -12 l11 5 M13 -8 l4 -12 l-11 5\" fill=\"#FFFDF8\"/><circle cx=\"-5.5\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"6\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M-2 6 q2.5 2.5 5 0\" fill=\"none\"/></g><g transform=\"translate(34 262) rotate(3)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"-19\" y=\"-6\" width=\"38\" height=\"22\" rx=\"5\" fill=\"#B5654A\"/><rect x=\"-19\" y=\"-13\" width=\"38\" height=\"10\" rx=\"5\" fill=\"#F2A65A\"/><circle cx=\"-8\" cy=\"-8\" r=\"3\" fill=\"#F2706B\"/><circle cx=\"3\" cy=\"-8\" r=\"3\" fill=\"#7FB069\"/><circle cx=\"12\" cy=\"-8\" r=\"3\" fill=\"#FFF3DC\"/></g><g transform=\"translate(92 262) rotate(-1)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -16 l4.5 10 11 1.2 -8.2 7.4 2.4 10.8 L0 8.4 l-9.7 5 2.4 -10.8 -8.2 -7.4 11 -1.2Z\" fill=\"#F28B74\"/></g><g transform=\"translate(150 262) rotate(-5)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -17 Q17 4 14 14 Q0 19 -14 14 Q-17 4 0 -17Z\" fill=\"#FFFDF8\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"12\" rx=\"2.5\" fill=\"#3B3B44\"/></g><g transform=\"translate(208 262) rotate(8)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"0\" cy=\"1\" r=\"16\" fill=\"#FFFDF8\"/><path d=\"M-13 -8 l-4 -12 l11 5 M13 -8 l4 -12 l-11 5\" fill=\"#FFFDF8\"/><circle cx=\"-5.5\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"6\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M-2 6 q2.5 2.5 5 0\" fill=\"none\"/></g><g transform=\"translate(266 262) rotate(4)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"-19\" y=\"-6\" width=\"38\" height=\"22\" rx=\"5\" fill=\"#B5654A\"/><rect x=\"-19\" y=\"-13\" width=\"38\" height=\"10\" rx=\"5\" fill=\"#F2A65A\"/><circle cx=\"-8\" cy=\"-8\" r=\"3\" fill=\"#F2706B\"/><circle cx=\"3\" cy=\"-8\" r=\"3\" fill=\"#7FB069\"/><circle cx=\"12\" cy=\"-8\" r=\"3\" fill=\"#FFF3DC\"/></g><g transform=\"translate(60 318) rotate(-7)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -16 l4.5 10 11 1.2 -8.2 7.4 2.4 10.8 L0 8.4 l-9.7 5 2.4 -10.8 -8.2 -7.4 11 -1.2Z\" fill=\"#F28B74\"/></g><g transform=\"translate(118 318) rotate(6)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -17 Q17 4 14 14 Q0 19 -14 14 Q-17 4 0 -17Z\" fill=\"#FFFDF8\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"12\" rx=\"2.5\" fill=\"#3B3B44\"/></g><g transform=\"translate(176 318) rotate(2)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"0\" cy=\"1\" r=\"16\" fill=\"#FFFDF8\"/><path d=\"M-13 -8 l-4 -12 l11 5 M13 -8 l4 -12 l-11 5\" fill=\"#FFFDF8\"/><circle cx=\"-5.5\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"6\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M-2 6 q2.5 2.5 5 0\" fill=\"none\"/></g><g transform=\"translate(234 318) rotate(-2)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"-19\" y=\"-6\" width=\"38\" height=\"22\" rx=\"5\" fill=\"#B5654A\"/><rect x=\"-19\" y=\"-13\" width=\"38\" height=\"10\" rx=\"5\" fill=\"#F2A65A\"/><circle cx=\"-8\" cy=\"-8\" r=\"3\" fill=\"#F2706B\"/><circle cx=\"3\" cy=\"-8\" r=\"3\" fill=\"#7FB069\"/><circle cx=\"12\" cy=\"-8\" r=\"3\" fill=\"#FFF3DC\"/></g><g transform=\"translate(34 374) rotate(0)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -16 l4.5 10 11 1.2 -8.2 7.4 2.4 10.8 L0 8.4 l-9.7 5 2.4 -10.8 -8.2 -7.4 11 -1.2Z\" fill=\"#F28B74\"/></g><g transform=\"translate(92 374) rotate(-4)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -17 Q17 4 14 14 Q0 19 -14 14 Q-17 4 0 -17Z\" fill=\"#FFFDF8\"/><rect x=\"-7\" y=\"3\" width=\"14\" height=\"12\" rx=\"2.5\" fill=\"#3B3B44\"/></g><g transform=\"translate(150 374) rotate(-8)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"0\" cy=\"1\" r=\"16\" fill=\"#FFFDF8\"/><path d=\"M-13 -8 l-4 -12 l11 5 M13 -8 l4 -12 l-11 5\" fill=\"#FFFDF8\"/><circle cx=\"-5.5\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"6\" cy=\"0\" r=\"1.9\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M-2 6 q2.5 2.5 5 0\" fill=\"none\"/></g><g transform=\"translate(208 374) rotate(5)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"-19\" y=\"-6\" width=\"38\" height=\"22\" rx=\"5\" fill=\"#B5654A\"/><rect x=\"-19\" y=\"-13\" width=\"38\" height=\"10\" rx=\"5\" fill=\"#F2A65A\"/><circle cx=\"-8\" cy=\"-8\" r=\"3\" fill=\"#F2706B\"/><circle cx=\"3\" cy=\"-8\" r=\"3\" fill=\"#7FB069\"/><circle cx=\"12\" cy=\"-8\" r=\"3\" fill=\"#FFF3DC\"/></g><g transform=\"translate(266 374) rotate(1)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -16 l4.5 10 11 1.2 -8.2 7.4 2.4 10.8 L0 8.4 l-9.7 5 2.4 -10.8 -8.2 -7.4 11 -1.2Z\" fill=\"#F28B74\"/></g>\n<g transform=\"rotate(-2 150 200)\"><rect x=\"52\" y=\"138\" width=\"196\" height=\"126\" rx=\"20\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"3.2\"/>\n<text x=\"150\" y=\"182\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"27\" font-weight=\"800\" letter-spacing=\"2\" fill=\"#8A5A2B\">タカシの</text>\n<text x=\"150\" y=\"216\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"27\" font-weight=\"800\" letter-spacing=\"2\" fill=\"#8A5A2B\">ふしぎな</text>\n<text x=\"150\" y=\"250\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"27\" font-weight=\"800\" letter-spacing=\"2\" fill=\"#E26D55\">昼ごはん</text></g><defs><filter id=\"gr-n5-01\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n5-01)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FDF0D5\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N5</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n5-02":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#D9EAD3\"/>\n<text x=\"30\" y=\"58\" text-anchor=\"start\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"28\" font-weight=\"800\" fill=\"#3E6B4F\"><tspan x=\"30\" dy=\"0\">アオイの</tspan><tspan x=\"30\" dy=\"35\">新しい電話</tspan></text>\n<path d=\"M238 105.9 Q240.2 115.8 250.1 118 Q240.2 120.2 238 130.1 Q235.8 120.2 225.9 118 Q235.8 115.8 238 105.9Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M52 157 C 40 146 46 136 52 143 C 58 136 64 146 52 157Z\" fill=\"#F28B9B\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><g fill=\"#FFD93B\" stroke=\"#33302B\" stroke-width=\"2.2\"><ellipse cx=\"248\" cy=\"196\" rx=\"6.3\" ry=\"4.95\" transform=\"rotate(-18 248 196)\"/><path d=\"M253.85 194.2 L253.85 178 Q260.6 180.7 259.7 187.9\" fill=\"none\" stroke-linecap=\"round\"/></g>\n<ellipse cx=\"150\" cy=\"344\" rx=\"76\" ry=\"13\" fill=\"#B9D8AE\"/>\n<g transform=\"rotate(5 150 240)\" stroke=\"#33302B\" stroke-width=\"2.8\" stroke-linejoin=\"round\"><rect x=\"101.28\" y=\"151.84\" width=\"97.44\" height=\"176.32\" rx=\"18.56\" fill=\"#FF8FA3\"/><rect x=\"111.72\" y=\"170.4\" width=\"76.55999999999999\" height=\"125.27999999999999\" rx=\"9.28\" fill=\"#FFFDF8\"/><circle cx=\"134.92000000000002\" cy=\"221.44\" r=\"3.9439999999999995\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"165.07999999999998\" cy=\"221.44\" r=\"3.9439999999999995\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M139.56 237.68 Q150 249.28 160.44 237.68\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"124.48\" cy=\"236.52\" rx=\"6.959999999999999\" ry=\"4.176\" fill=\"#FFB3A7\" stroke=\"none\"/><ellipse cx=\"175.52\" cy=\"236.52\" rx=\"6.959999999999999\" ry=\"4.176\" fill=\"#FFB3A7\" stroke=\"none\"/><path d=\"M136.08 311.92 L163.92 311.92\" stroke-linecap=\"round\"/></g>\n<path d=\"M66 252.1 Q67.8 260.2 75.9 262 Q67.8 263.8 66 271.9 Q64.2 263.8 56.1 262 Q64.2 260.2 66 252.1Z\" fill=\"#FFF3DC\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M240 305.95 C 229.8 296.6 234.9 288.1 240 294.05 C 245.1 288.1 250.2 296.6 240 305.95Z\" fill=\"#FFB3C7\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n<text x=\"30\" y=\"382\" text-anchor=\"start\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"10.5\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#3E6B4F\">AOI'S NEW PHONE</text><defs><filter id=\"gr-n5-02\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n5-02)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FDF0D5\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N5</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n5-04":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#BFE3F2\"/>\n<path d=\"M213.3 111.6 Q209.5 98.3 224.7 97.35 Q230.4 86.9 241.8 90.7 Q253.2 86.9 257 98.3 Q268.4 100.2 262.7 111.6Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M47.8 133.6 Q45 123.8 56.2 123.1 Q60.4 115.4 68.8 118.2 Q77.2 115.4 80 123.8 Q88.4 125.2 84.2 133.6Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n<text x=\"28\" y=\"56\" text-anchor=\"start\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"27\" font-weight=\"800\" fill=\"#2E5E7E\"><tspan x=\"28\" dy=\"0\">ケンジの</tspan><tspan x=\"28\" dy=\"33.75\">なくなった傘</tspan></text>\n<g stroke=\"#5B8DEF\" stroke-width=\"2.7\" stroke-linecap=\"round\"><line x1=\"48.4\" y1=\"168\" x2=\"43.9\" y2=\"178.8\"/><line x1=\"62.8\" y1=\"175.2\" x2=\"58.3\" y2=\"186\"/><line x1=\"77.2\" y1=\"168\" x2=\"72.7\" y2=\"178.8\"/><line x1=\"91.6\" y1=\"175.2\" x2=\"87.1\" y2=\"186\"/><line x1=\"55.6\" y1=\"187.8\" x2=\"51.099999999999994\" y2=\"198.6\"/><line x1=\"70\" y1=\"195\" x2=\"65.5\" y2=\"205.8\"/><line x1=\"84.4\" y1=\"187.8\" x2=\"79.9\" y2=\"198.6\"/></g><g stroke=\"#5B8DEF\" stroke-width=\"2.7\" stroke-linecap=\"round\"><line x1=\"206.4\" y1=\"168\" x2=\"201.9\" y2=\"178.8\"/><line x1=\"220.8\" y1=\"175.2\" x2=\"216.3\" y2=\"186\"/><line x1=\"235.2\" y1=\"168\" x2=\"230.7\" y2=\"178.8\"/><line x1=\"249.6\" y1=\"175.2\" x2=\"245.1\" y2=\"186\"/><line x1=\"213.6\" y1=\"187.8\" x2=\"209.1\" y2=\"198.6\"/><line x1=\"228\" y1=\"195\" x2=\"223.5\" y2=\"205.8\"/><line x1=\"242.4\" y1=\"187.8\" x2=\"237.9\" y2=\"198.6\"/></g>\n<g opacity=\"0.62\" stroke-dasharray=\"6 6\"><g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M94.9 238 Q97.80000000000001 188.7 150 185.8 Q202.2 188.7 205.1 238 Q187.7 224.95 168.85 238 Q150 224.95 131.15 238 Q112.30000000000001 224.95 94.9 238Z\" fill=\"#FFFDF8\"/><path d=\"M150 185.8 L150 281.5 Q150 296 164.5 293.1\" fill=\"none\" stroke-linecap=\"round\"/></g></g>\n<text x=\"150\" y=\"222\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"40\" font-weight=\"800\" fill=\"#2E5E7E\">?</text>\n<g stroke=\"#33302B\" stroke-width=\"2.3\"><ellipse cx=\"88\" cy=\"338\" rx=\"34\" ry=\"9\" fill=\"#BFE3F2\"/><path d=\"M70 338 q9 -5 18 0 M92 340 q8 -4 15 0\" fill=\"none\" stroke=\"#7FC8E8\" stroke-linecap=\"round\"/></g><g stroke=\"#33302B\" stroke-width=\"2.3\"><ellipse cx=\"212\" cy=\"352\" rx=\"27.200000000000003\" ry=\"7.2\" fill=\"#BFE3F2\"/><path d=\"M197.6 352 q9 -4 18 0 M215.2 353.6 q8 -3.2 15 0\" fill=\"none\" stroke=\"#7FC8E8\" stroke-linecap=\"round\"/></g>\n<g fill=\"#2E5E7E\" opacity=\"0.5\"><ellipse cx=\"118\" cy=\"318\" rx=\"6\" ry=\"9\" transform=\"rotate(-18 118 318)\"/><ellipse cx=\"142\" cy=\"334\" rx=\"6\" ry=\"9\" transform=\"rotate(14 142 334)\"/><ellipse cx=\"168\" cy=\"318\" rx=\"6\" ry=\"9\" transform=\"rotate(-18 168 318)\"/></g>\n<text x=\"28\" y=\"384\" text-anchor=\"start\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"10.5\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#2E5E7E\">THE LOST UMBRELLA</text><defs><filter id=\"gr-n5-04\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n5-04)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FDF0D5\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N5</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n5-09":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#FFF8EC\"/><rect x=\"0\" y=\"0\" width=\"75\" height=\"66.66666666666667\" fill=\"#A8D8B9\"/><rect x=\"150\" y=\"0\" width=\"75\" height=\"66.66666666666667\" fill=\"#A8D8B9\"/><rect x=\"75\" y=\"66.66666666666667\" width=\"75\" height=\"66.66666666666667\" fill=\"#A8D8B9\"/><rect x=\"225\" y=\"66.66666666666667\" width=\"75\" height=\"66.66666666666667\" fill=\"#A8D8B9\"/><rect x=\"0\" y=\"133.33333333333334\" width=\"75\" height=\"66.66666666666667\" fill=\"#A8D8B9\"/><rect x=\"150\" y=\"133.33333333333334\" width=\"75\" height=\"66.66666666666667\" fill=\"#A8D8B9\"/><rect x=\"75\" y=\"200\" width=\"75\" height=\"66.66666666666667\" fill=\"#A8D8B9\"/><rect x=\"225\" y=\"200\" width=\"75\" height=\"66.66666666666667\" fill=\"#A8D8B9\"/><rect x=\"0\" y=\"266.6666666666667\" width=\"75\" height=\"66.66666666666667\" fill=\"#A8D8B9\"/><rect x=\"150\" y=\"266.6666666666667\" width=\"75\" height=\"66.66666666666667\" fill=\"#A8D8B9\"/><rect x=\"75\" y=\"333.33333333333337\" width=\"75\" height=\"66.66666666666667\" fill=\"#A8D8B9\"/><rect x=\"225\" y=\"333.33333333333337\" width=\"75\" height=\"66.66666666666667\" fill=\"#A8D8B9\"/>\n<g transform=\"rotate(-2 129 78)\"><rect x=\"28\" y=\"28\" width=\"202\" height=\"100\" rx=\"16\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.8\"/>\n<text x=\"129\" y=\"66\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"25\" font-weight=\"800\" fill=\"#2E6B4F\"><tspan x=\"129\" dy=\"0\">コンビニの</tspan><tspan x=\"129\" dy=\"31.25\">アルバイト</tspan></text>\n<text x=\"129\" y=\"116\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"9\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#7AA88C\">CONVENIENCE STORE</text></g>\n<g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path d=\"M58 175 Q62.2 172.9 65.35 179.2 L79 210.7 Q80.05 217 72.7 217 L43.3 217 Q35.95 217 37 210.7 L50.65 179.2 Q53.8 172.9 58 175Z\" fill=\"#FFFDF8\"/><rect x=\"49.6\" y=\"200.2\" width=\"16.8\" height=\"16.8\" rx=\"3.1500000000000004\" fill=\"#2E4A3E\"/></g><g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M127.2 186.7 L172.8 186.7 Q170.9 217.1 159.5 219 L140.5 219 Q129.1 217.1 127.2 186.7Z\" fill=\"#F28B9B\"/><ellipse cx=\"150\" cy=\"186.7\" rx=\"22.799999999999997\" ry=\"5.699999999999999\" fill=\"#6B4226\"/><path d=\"M172.8 194.3 Q188 196.2 184.2 207.6 Q181.35 215.2 170.9 212.35\" fill=\"none\"/><path d=\"M142.4 175.3 Q137.65 167.7 142.4 160.1 M156.65 175.3 Q151.9 167.7 156.65 160.1\" fill=\"none\" stroke-linecap=\"round\" opacity=\"0.65\"/></g><g stroke=\"#33302B\" stroke-width=\"2.4\"><circle cx=\"242\" cy=\"194\" r=\"15.75\" fill=\"#FFD93B\"/><circle cx=\"242\" cy=\"194\" r=\"10.5\" fill=\"none\" stroke=\"#E8A400\"/><text x=\"242\" y=\"199.25\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"13.65\" font-weight=\"800\" fill=\"#B97E06\" stroke=\"none\">¥</text></g>\n<g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M30 306 L58 262 L86 306 Q58 316 30 306Z\" fill=\"#FFF3DC\"/><path d=\"M40 292 Q58 300 76 292\" fill=\"none\" stroke=\"#A8D8B9\" stroke-width=\"5\"/><circle cx=\"52\" cy=\"282\" r=\"3\" fill=\"#F2706B\" stroke=\"none\"/><circle cx=\"65\" cy=\"286\" r=\"3\" fill=\"#F2706B\" stroke=\"none\"/></g>\n<g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M128 274 L172 274 L168 314 Q150 318 132 314Z\" fill=\"#7FC8E8\"/><path d=\"M139 274 Q140 258 150 258 Q160 258 161 274\" fill=\"none\"/><circle cx=\"144\" cy=\"292\" r=\"2.2\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"156\" cy=\"292\" r=\"2.2\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M146 299 Q150 303 154 299\" fill=\"none\" stroke-linecap=\"round\"/></g><path d=\"M242 290.4 C 227.6 277.2 234.8 265.2 242 273.6 C 249.2 265.2 256.4 277.2 242 290.4Z\" fill=\"#F2706B\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n<g transform=\"rotate(-6 92 356)\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path d=\"M63.5 341.75 L107.2 341.75 L122.4 356 L107.2 370.25 L63.5 370.25Z\" fill=\"#2E9E7B\"/><circle cx=\"112.9\" cy=\"356\" r=\"3.23\" fill=\"#FFFDF8\"/><text x=\"86.3\" y=\"361.7\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14.25\" font-weight=\"800\" fill=\"#FFFDF8\" stroke=\"none\">24h</text></g><path d=\"M206 347.55 Q207.9 356.1 216.45 358 Q207.9 359.9 206 368.45 Q204.1 359.9 195.55 358 Q204.1 356.1 206 347.55Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><defs><filter id=\"gr-n5-09\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n5-09)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FDF0D5\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N5</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n5-20":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#3E3A6B\"/>\n<g stroke=\"#FFB3C7\" stroke-width=\"2.8499999999999996\" stroke-linecap=\"round\"><line x1=\"63.4\" y1=\"128\" x2=\"76.7\" y2=\"128\"/><circle cx=\"81.45\" cy=\"128\" r=\"2.4699999999999998\" fill=\"#FFB3C7\" stroke=\"none\"/><line x1=\"60.06101730552664\" y1=\"136.06101730552663\" x2=\"69.46553749530773\" y2=\"145.46553749530773\"/><circle cx=\"72.82429470594383\" cy=\"148.82429470594383\" r=\"2.4699999999999998\" fill=\"#FFB3C7\" stroke=\"none\"/><line x1=\"52\" y1=\"139.4\" x2=\"52\" y2=\"152.7\"/><circle cx=\"52\" cy=\"157.45\" r=\"2.4699999999999998\" fill=\"#FFB3C7\" stroke=\"none\"/><line x1=\"43.93898269447336\" y1=\"136.06101730552663\" x2=\"34.53446250469228\" y2=\"145.46553749530773\"/><circle cx=\"31.175705294056176\" cy=\"148.82429470594383\" r=\"2.4699999999999998\" fill=\"#FFB3C7\" stroke=\"none\"/><line x1=\"40.6\" y1=\"128\" x2=\"27.3\" y2=\"128\"/><circle cx=\"22.55\" cy=\"128\" r=\"2.4699999999999998\" fill=\"#FFB3C7\" stroke=\"none\"/><line x1=\"43.93898269447336\" y1=\"119.93898269447337\" x2=\"34.53446250469227\" y2=\"110.53446250469227\"/><circle cx=\"31.17570529405617\" cy=\"107.17570529405617\" r=\"2.4699999999999998\" fill=\"#FFB3C7\" stroke=\"none\"/><line x1=\"52\" y1=\"116.6\" x2=\"51.99999999999999\" y2=\"103.3\"/><circle cx=\"51.99999999999999\" cy=\"98.55\" r=\"2.4699999999999998\" fill=\"#FFB3C7\" stroke=\"none\"/><line x1=\"60.06101730552664\" y1=\"119.93898269447335\" x2=\"69.46553749530771\" y2=\"110.53446250469227\"/><circle cx=\"72.82429470594383\" cy=\"107.17570529405617\" r=\"2.4699999999999998\" fill=\"#FFB3C7\" stroke=\"none\"/><circle cx=\"52\" cy=\"128\" r=\"3.23\" fill=\"#FFF3DC\" stroke=\"none\"/></g><g stroke=\"#7FC8E8\" stroke-width=\"2.55\" stroke-linecap=\"round\"><line x1=\"260.2\" y1=\"108\" x2=\"272.1\" y2=\"108\"/><circle cx=\"276.35\" cy=\"108\" r=\"2.21\" fill=\"#7FC8E8\" stroke=\"none\"/><line x1=\"257.21248916810276\" y1=\"115.21248916810278\" x2=\"265.6270598642227\" y2=\"123.6270598642227\"/><circle cx=\"268.6322636842655\" cy=\"126.63226368426552\" r=\"2.21\" fill=\"#7FC8E8\" stroke=\"none\"/><line x1=\"250\" y1=\"118.2\" x2=\"250\" y2=\"130.1\"/><circle cx=\"250\" cy=\"134.35\" r=\"2.21\" fill=\"#7FC8E8\" stroke=\"none\"/><line x1=\"242.7875108318972\" y1=\"115.21248916810279\" x2=\"234.3729401357773\" y2=\"123.6270598642227\"/><circle cx=\"231.36773631573448\" cy=\"126.63226368426552\" r=\"2.21\" fill=\"#7FC8E8\" stroke=\"none\"/><line x1=\"239.8\" y1=\"108\" x2=\"227.9\" y2=\"108\"/><circle cx=\"223.65\" cy=\"108\" r=\"2.21\" fill=\"#7FC8E8\" stroke=\"none\"/><line x1=\"242.7875108318972\" y1=\"100.78751083189722\" x2=\"234.3729401357773\" y2=\"92.3729401357773\"/><circle cx=\"231.36773631573448\" cy=\"89.36773631573448\" r=\"2.21\" fill=\"#7FC8E8\" stroke=\"none\"/><line x1=\"250\" y1=\"97.8\" x2=\"250\" y2=\"85.9\"/><circle cx=\"250\" cy=\"81.65\" r=\"2.21\" fill=\"#7FC8E8\" stroke=\"none\"/><line x1=\"257.21248916810276\" y1=\"100.78751083189721\" x2=\"265.6270598642227\" y2=\"92.3729401357773\"/><circle cx=\"268.6322636842655\" cy=\"89.36773631573448\" r=\"2.21\" fill=\"#7FC8E8\" stroke=\"none\"/><circle cx=\"250\" cy=\"108\" r=\"2.8899999999999997\" fill=\"#FFF3DC\" stroke=\"none\"/></g><g stroke=\"#FFE9A8\" stroke-width=\"1.7999999999999998\" stroke-linecap=\"round\"><line x1=\"213.2\" y1=\"176\" x2=\"221.6\" y2=\"176\"/><circle cx=\"224.6\" cy=\"176\" r=\"1.56\" fill=\"#FFE9A8\" stroke=\"none\"/><line x1=\"211.09116882454313\" y1=\"181.09116882454313\" x2=\"217.03086578651013\" y2=\"187.03086578651013\"/><circle cx=\"219.1521861300698\" cy=\"189.1521861300698\" r=\"1.56\" fill=\"#FFE9A8\" stroke=\"none\"/><line x1=\"206\" y1=\"183.2\" x2=\"206\" y2=\"191.6\"/><circle cx=\"206\" cy=\"194.6\" r=\"1.56\" fill=\"#FFE9A8\" stroke=\"none\"/><line x1=\"200.90883117545687\" y1=\"181.09116882454313\" x2=\"194.96913421348987\" y2=\"187.03086578651013\"/><circle cx=\"192.8478138699302\" cy=\"189.1521861300698\" r=\"1.56\" fill=\"#FFE9A8\" stroke=\"none\"/><line x1=\"198.8\" y1=\"176\" x2=\"190.4\" y2=\"176\"/><circle cx=\"187.4\" cy=\"176\" r=\"1.56\" fill=\"#FFE9A8\" stroke=\"none\"/><line x1=\"200.90883117545687\" y1=\"170.90883117545687\" x2=\"194.96913421348987\" y2=\"164.96913421348987\"/><circle cx=\"192.8478138699302\" cy=\"162.8478138699302\" r=\"1.56\" fill=\"#FFE9A8\" stroke=\"none\"/><line x1=\"206\" y1=\"168.8\" x2=\"206\" y2=\"160.4\"/><circle cx=\"206\" cy=\"157.4\" r=\"1.56\" fill=\"#FFE9A8\" stroke=\"none\"/><line x1=\"211.09116882454313\" y1=\"170.90883117545687\" x2=\"217.03086578651013\" y2=\"164.96913421348987\"/><circle cx=\"219.1521861300698\" cy=\"162.8478138699302\" r=\"1.56\" fill=\"#FFE9A8\" stroke=\"none\"/><circle cx=\"206\" cy=\"176\" r=\"2.04\" fill=\"#FFF3DC\" stroke=\"none\"/></g>\n<text x=\"150\" y=\"54\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"28\" font-weight=\"800\" fill=\"#FFF3DC\"><tspan x=\"150\" dy=\"0\">夏祭りの</tspan><tspan x=\"150\" dy=\"35\">帰り道</tspan></text>\n<path d=\"M-4 196 Q75 228 150 204 Q225 228 304 192\" fill=\"none\" stroke=\"#FFF3DC\" stroke-width=\"2.4\"/>\n<g stroke=\"#33302B\" stroke-width=\"2.3\" stroke-linejoin=\"round\"><path d=\"M38 199.1 v6\" stroke-linecap=\"round\"/><ellipse cx=\"38\" cy=\"220\" rx=\"14.25\" ry=\"16.15\" fill=\"#F2706B\"/><path d=\"M30.4 205.75 Q26.6 220 30.4 234.25 M45.6 205.75 Q49.4 220 45.6 234.25\" fill=\"none\" opacity=\"0.55\"/><rect x=\"32.3\" y=\"235.2\" width=\"11.399999999999999\" height=\"4.75\" fill=\"#8A5A2B\"/></g><g stroke=\"#33302B\" stroke-width=\"2.3\" stroke-linejoin=\"round\"><path d=\"M94 211.1 v6\" stroke-linecap=\"round\"/><ellipse cx=\"94\" cy=\"232\" rx=\"14.25\" ry=\"16.15\" fill=\"#FFD93B\"/><path d=\"M86.4 217.75 Q82.6 232 86.4 246.25 M101.6 217.75 Q105.4 232 101.6 246.25\" fill=\"none\" opacity=\"0.55\"/><rect x=\"88.3\" y=\"247.2\" width=\"11.399999999999999\" height=\"4.75\" fill=\"#8A5A2B\"/></g><g stroke=\"#33302B\" stroke-width=\"2.3\" stroke-linejoin=\"round\"><path d=\"M150 205.1 v6\" stroke-linecap=\"round\"/><ellipse cx=\"150\" cy=\"226\" rx=\"14.25\" ry=\"16.15\" fill=\"#7FC8E8\"/><path d=\"M142.4 211.75 Q138.6 226 142.4 240.25 M157.6 211.75 Q161.4 226 157.6 240.25\" fill=\"none\" opacity=\"0.55\"/><rect x=\"144.3\" y=\"241.2\" width=\"11.399999999999999\" height=\"4.75\" fill=\"#8A5A2B\"/></g><g stroke=\"#33302B\" stroke-width=\"2.3\" stroke-linejoin=\"round\"><path d=\"M206 211.1 v6\" stroke-linecap=\"round\"/><ellipse cx=\"206\" cy=\"232\" rx=\"14.25\" ry=\"16.15\" fill=\"#FFB3C7\"/><path d=\"M198.4 217.75 Q194.6 232 198.4 246.25 M213.6 217.75 Q217.4 232 213.6 246.25\" fill=\"none\" opacity=\"0.55\"/><rect x=\"200.3\" y=\"247.2\" width=\"11.399999999999999\" height=\"4.75\" fill=\"#8A5A2B\"/></g><g stroke=\"#33302B\" stroke-width=\"2.3\" stroke-linejoin=\"round\"><path d=\"M262 197.1 v6\" stroke-linecap=\"round\"/><ellipse cx=\"262\" cy=\"218\" rx=\"14.25\" ry=\"16.15\" fill=\"#A8D8B9\"/><path d=\"M254.4 203.75 Q250.6 218 254.4 232.25 M269.6 203.75 Q273.4 218 269.6 232.25\" fill=\"none\" opacity=\"0.55\"/><rect x=\"256.3\" y=\"233.2\" width=\"11.399999999999999\" height=\"4.75\" fill=\"#8A5A2B\"/></g>\n<path d=\"M0 336 Q100 322 200 334 T300 330 L300 400 L0 400Z\" fill=\"#2E2A52\"/><circle cx=\"150\" cy=\"302\" r=\"54\" fill=\"#FFF3DC\" opacity=\"0.13\"/><g fill=\"#4A4478\"><ellipse cx=\"112\" cy=\"368\" rx=\"16\" ry=\"6\"/><ellipse cx=\"150\" cy=\"380\" rx=\"18\" ry=\"6\"/><ellipse cx=\"190\" cy=\"368\" rx=\"16\" ry=\"6\"/></g>\n<g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\" opacity=\"0.92\">\n<path d=\"M8 336 L8 292 L66 292 L66 336Z\" fill=\"#232046\"/><path d=\"M2 292 L72 292 L60 272 L14 272Z\" fill=\"#4A4478\"/>\n<path d=\"M236 336 L236 296 L294 296 L294 336Z\" fill=\"#232046\"/><path d=\"M230 296 L300 296 L288 276 L242 276Z\" fill=\"#4A4478\"/></g>\n<g stroke=\"#33302B\" stroke-width=\"2.6\" stroke-linejoin=\"round\">\n<path d=\"M150 268 L122 344 Q150 354 178 344Z\" fill=\"#F28B9B\"/>\n<path d=\"M138 282 L150 300 L162 282\" fill=\"none\" stroke=\"#FFFDF8\"/>\n<rect x=\"132\" y=\"302\" width=\"36\" height=\"13\" fill=\"#FFD93B\"/>\n<g stroke=\"#33302B\" stroke-width=\"2.3\"><ellipse cx=\"142.62\" cy=\"330\" rx=\"3.78\" ry=\"2.94\" fill=\"#FFF3DC\" transform=\"rotate(0 142.62 330)\"/><ellipse cx=\"139.42765851401225\" cy=\"334.3938811052836\" rx=\"3.78\" ry=\"2.94\" fill=\"#FFF3DC\" transform=\"rotate(72 139.42765851401225 334.3938811052836)\"/><ellipse cx=\"134.26234148598775\" cy=\"332.71556786559125\" rx=\"3.78\" ry=\"2.94\" fill=\"#FFF3DC\" transform=\"rotate(144 134.26234148598775 332.71556786559125)\"/><ellipse cx=\"134.26234148598775\" cy=\"327.2844321344088\" rx=\"3.78\" ry=\"2.94\" fill=\"#FFF3DC\" transform=\"rotate(216 134.26234148598775 327.2844321344088)\"/><ellipse cx=\"139.42765851401225\" cy=\"325.6061188947164\" rx=\"3.78\" ry=\"2.94\" fill=\"#FFF3DC\" transform=\"rotate(288 139.42765851401225 325.6061188947164)\"/><circle cx=\"138\" cy=\"330\" r=\"2.94\" fill=\"#F2706B\"/></g><g stroke=\"#33302B\" stroke-width=\"2.3\"><ellipse cx=\"168.18\" cy=\"322\" rx=\"3.42\" ry=\"2.66\" fill=\"#FFF3DC\" transform=\"rotate(0 168.18 322)\"/><ellipse cx=\"165.2916910364873\" cy=\"325.9754162381137\" rx=\"3.42\" ry=\"2.66\" fill=\"#FFF3DC\" transform=\"rotate(72 165.2916910364873 325.9754162381137)\"/><ellipse cx=\"160.61830896351273\" cy=\"324.45694235458257\" rx=\"3.42\" ry=\"2.66\" fill=\"#FFF3DC\" transform=\"rotate(144 160.61830896351273 324.45694235458257)\"/><ellipse cx=\"160.61830896351273\" cy=\"319.54305764541743\" rx=\"3.42\" ry=\"2.66\" fill=\"#FFF3DC\" transform=\"rotate(216 160.61830896351273 319.54305764541743)\"/><ellipse cx=\"165.2916910364873\" cy=\"318.0245837618863\" rx=\"3.42\" ry=\"2.66\" fill=\"#FFF3DC\" transform=\"rotate(288 165.2916910364873 318.0245837618863)\"/><circle cx=\"164\" cy=\"322\" r=\"2.66\" fill=\"#7FC8E8\"/></g>\n<circle cx=\"150\" cy=\"248\" r=\"17\" fill=\"#FFDFC4\"/>\n<path d=\"M133 246 Q132 228 150 228 Q168 228 167 246 Q158 236 150 237 Q141 236 133 246Z\" fill=\"#2E2E3A\"/>\n<circle cx=\"166\" cy=\"230\" r=\"7\" fill=\"#2E2E3A\"/>\n<circle cx=\"144\" cy=\"250\" r=\"2.1\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"156\" cy=\"250\" r=\"2.1\" fill=\"#33302B\" stroke=\"none\"/>\n<path d=\"M146 257 Q150 261 154 257\" fill=\"none\" stroke-linecap=\"round\"/>\n<ellipse cx=\"139\" cy=\"256\" rx=\"4.4\" ry=\"2.7\" fill=\"#FFB3A7\" stroke=\"none\"/><ellipse cx=\"161\" cy=\"256\" rx=\"4.4\" ry=\"2.7\" fill=\"#FFB3A7\" stroke=\"none\"/></g>\n<text x=\"28\" y=\"384\" text-anchor=\"start\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"10.5\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#C9CFF2\">SUMMER FESTIVAL</text><defs><filter id=\"gr-n5-20\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n5-20)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FDF0D5\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N5</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n4-01":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#FFE3C2\"/>\n<text x=\"132\" y=\"56\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"29\" font-weight=\"800\" fill=\"#8A5A2B\"><tspan x=\"132\" dy=\"0\">ナツキの</tspan><tspan x=\"132\" dy=\"36.25\">まちがえた荷物</tspan></text>\n<text x=\"132\" y=\"122\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"9.5\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#B08968\">MIXED-UP PACKAGE</text>\n<path d=\"M44 149 Q46 158 55 160 Q46 162 44 171 Q42 162 33 160 Q42 158 44 149Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M258 140.65 Q259.7 148.3 267.35 150 Q259.7 151.7 258 159.35 Q256.3 151.7 248.65 150 Q256.3 148.3 258 140.65Z\" fill=\"#FF8FA3\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M48 322.3 C 37.2 312.4 42.6 303.4 48 309.7 C 53.4 303.4 58.8 312.4 48 322.3Z\" fill=\"#FF8FA3\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n<text x=\"238\" y=\"216\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"34\" font-weight=\"800\" fill=\"#E4573D\" transform=\"rotate(12 238 216)\">?</text>\n<text x=\"36\" y=\"238\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"26\" font-weight=\"800\" fill=\"#00979A\" transform=\"rotate(-12 36 238)\">?</text>\n<ellipse cx=\"150\" cy=\"348\" rx=\"86\" ry=\"13\" fill=\"#F2C48D\" opacity=\"0.65\"/>\n<g stroke=\"#33302B\" stroke-width=\"3\" stroke-linejoin=\"round\">\n<path d=\"M82 252 q-26 6 -30 26 M218 252 q26 6 30 26\" fill=\"none\" stroke-linecap=\"round\"/>\n<rect x=\"78\" y=\"172\" width=\"144\" height=\"132\" rx=\"15\" fill=\"#F2C48D\"/>\n<path d=\"M78 202 h144 M150 172 v132\" fill=\"none\" opacity=\"0.55\"/>\n<rect x=\"136\" y=\"172\" width=\"28\" height=\"132\" fill=\"#FF8FA3\" opacity=\"0.75\" stroke=\"none\"/>\n<rect x=\"78\" y=\"188\" width=\"144\" height=\"26\" fill=\"#FF8FA3\" opacity=\"0.55\" stroke=\"none\"/>\n<rect x=\"168\" y=\"262\" width=\"42\" height=\"30\" rx=\"5\" fill=\"#FFFDF8\" transform=\"rotate(-4 189 277)\"/>\n<path d=\"M176 273 h26 M176 282 h18\" stroke=\"#B08968\" stroke-width=\"2.6\" stroke-linecap=\"round\" fill=\"none\"/>\n<ellipse cx=\"112\" cy=\"322\" rx=\"17\" ry=\"9\" fill=\"#E4573D\"/><ellipse cx=\"190\" cy=\"322\" rx=\"17\" ry=\"9\" fill=\"#E4573D\"/>\n</g><circle cx=\"115.65\" cy=\"238\" r=\"3.2199999999999998\" fill=\"#33302B\"/><circle cx=\"136.35\" cy=\"238\" r=\"3.2199999999999998\" fill=\"#33302B\"/><path d=\"M117.95 249.5 q4 -4.6 7 0 q4 4.6 7 0\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><ellipse cx=\"105.3\" cy=\"247.2\" rx=\"6.8999999999999995\" ry=\"4.14\" fill=\"#FFB3A7\"/><ellipse cx=\"146.7\" cy=\"247.2\" rx=\"6.8999999999999995\" ry=\"4.14\" fill=\"#FFB3A7\"/><defs><filter id=\"gr-n4-01\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n4-01)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FCE4EC\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N4</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n4-03":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#CDE6F2\"/>\n<text x=\"128\" y=\"50\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"22.5\" font-weight=\"800\" fill=\"#2E5E7E\"><tspan x=\"128\" dy=\"0\">ユイのふしぎなメモ</tspan></text>\n<text x=\"132\" y=\"74\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"9.5\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#5B8DEF\">MYSTERIOUS NOTE</text>\n<rect x=\"34\" y=\"86\" width=\"232\" height=\"272\" rx=\"16\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.6\"/><path d=\"M34 128 L266 128 M150 86 L150 128\" stroke=\"#33302B\" stroke-width=\"2\" opacity=\"0.35\"/>\n<circle cx=\"62\" cy=\"107\" r=\"8\" fill=\"#FF8FA3\" stroke=\"#33302B\" stroke-width=\"2.3\"/>\n<circle cx=\"238\" cy=\"107\" r=\"8\" fill=\"#FFC93C\" stroke=\"#33302B\" stroke-width=\"2.3\"/>\n<path d=\"M74 158.1 Q75.8 166.2 83.9 168 Q75.8 169.8 74 177.9 Q72.2 169.8 64.1 168 Q72.2 166.2 74 158.1Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M232 290.65 Q233.7 298.3 241.35 300 Q233.7 301.7 232 309.35 Q230.3 301.7 222.65 300 Q230.3 298.3 232 290.65Z\" fill=\"#FF8FA3\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M70 315.95 C 59.8 306.6 64.9 298.1 70 304.05 C 75.1 298.1 80.2 306.6 70 315.95Z\" fill=\"#FFB3C7\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n<g transform=\"rotate(-4 150 238)\" stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linejoin=\"round\">\n<rect x=\"92\" y=\"158\" width=\"116\" height=\"158\" rx=\"8\" fill=\"#FFF6DE\"/>\n<rect x=\"128\" y=\"146\" width=\"44\" height=\"20\" rx=\"4\" fill=\"#FFB3C7\" opacity=\"0.85\"/>\n<path d=\"M108 196 h84 M108 220 h84 M108 244 h56\" stroke=\"#C9B98F\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\"/>\n<text x=\"150\" y=\"296\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"40\" font-weight=\"800\" fill=\"#E4573D\">?</text>\n</g>\n<g transform=\"rotate(28 226 196)\" stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\">\n<rect x=\"218\" y=\"158\" width=\"15\" height=\"62\" rx=\"4\" fill=\"#FFC93C\"/>\n<path d=\"M218 220 l7 18 l8 -18Z\" fill=\"#FFE3C8\"/><path d=\"M222 231 l3 7 l4 -7Z\" fill=\"#33302B\"/>\n<rect x=\"218\" y=\"158\" width=\"15\" height=\"12\" fill=\"#FF8FA3\"/>\n</g><defs><filter id=\"gr-n4-03\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n4-03)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FCE4EC\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N4</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n4-06":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#FFF3C4\"/><rect x=\"18\" y=\"132\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#DFF3FA\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(58 168)\"><g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M-24.7 -5.6 h52 l-4 26.599999999999998 q-1 6.6499999999999995 -8.549999999999999 6.6499999999999995 h-26 q-8 0 -8.549999999999999 -6.6499999999999995Z\" fill=\"#7FC8E8\"/><path d=\"M-24.7 -5.6 q26 -15.2 52 0Z\" fill=\"#FFFDF8\"/><circle cx=\"0\" cy=\"-17\" r=\"4.75\" fill=\"#E4573D\"/><path d=\"M-28.5 3.9 q-8 3.8 0 9.5 M28.5 3.9 q8 3.8 0 9.5\" fill=\"none\"/></g></g><rect x=\"110\" y=\"132\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#FFE0E6\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(150 168)\"><g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M-20.4 -7.9 L20.4 -7.9 Q18.7 19.299999999999997 8.5 21 L-8.5 21 Q-18.7 19.299999999999997 -20.4 -7.9Z\" fill=\"#FF8FA3\"/><ellipse cx=\"0\" cy=\"-7.9\" rx=\"20.4\" ry=\"5.1\" fill=\"#6B4226\"/><path d=\"M20.4 -1.0999999999999996 Q34 0.6000000000000001 30.599999999999998 10.8 Q28.05 17.6 18.7 15.049999999999999\" fill=\"none\"/><path d=\"M-6.8 -18.099999999999998 Q-11.049999999999999 -24.9 -6.8 -31.699999999999996 M5.95 -18.099999999999998 Q1.7 -24.9 5.95 -31.699999999999996\" fill=\"none\" stroke-linecap=\"round\" opacity=\"0.65\"/></g></g><rect x=\"202\" y=\"132\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#FFF3C4\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(242 168)\"><g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path d=\"M0 -20 Q4 -22 7 -16 L20 14 Q21 20 14 20 L-14 20 Q-21 20 -20 14 L-7 -16 Q-4 -22 0 -20Z\" fill=\"#FFFDF8\"/><rect x=\"-8\" y=\"4\" width=\"16\" height=\"16\" rx=\"3\" fill=\"#2E4A3E\"/></g></g><rect x=\"18\" y=\"214\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#DFF5E1\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(58 250)\"><g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path d=\"M-22 0 Q-6 -15 10 -9 L24 -16 L20 0 L24 16 L10 9 Q-6 15 -22 0Z\" fill=\"#7FC8E8\"/><circle cx=\"-12\" cy=\"-2\" r=\"2.4\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M-2 -10 Q3 0 -2 10\" fill=\"none\"/></g></g><rect x=\"110\" y=\"214\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#E8E0F5\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(150 250)\"><g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><rect x=\"-17.099999999999998\" y=\"-28.5\" width=\"34.199999999999996\" height=\"57\" rx=\"6.6499999999999995\" fill=\"#BFE3F2\"/><path d=\"M-17.099999999999998 -7.6 h36\" fill=\"none\"/><path d=\"M10.45 -20.9 v8 M10.45 1.9 v12\" stroke-linecap=\"round\" fill=\"none\"/><path d=\"M-5.699999999999999 15.057499999999997 C -11.969999999999999 9.309999999999999 -8.834999999999999 4.084999999999999 -5.699999999999999 7.742499999999999 C -2.5649999999999995 4.084999999999999 0.5700000000000003 9.309999999999999 -5.699999999999999 15.057499999999997Z\" fill=\"#FF8FA3\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g></g><rect x=\"202\" y=\"214\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#DFF3FA\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(242 250)\"><g stroke=\"#33302B\" stroke-width=\"2.4\"><ellipse cx=\"0\" cy=\"0\" rx=\"24\" ry=\"17\" fill=\"#FFFDF8\"/><circle cx=\"-2\" cy=\"-1\" r=\"10\" fill=\"#FFC93C\"/><circle cx=\"-6.95\" cy=\"-3\" r=\"1.54\" fill=\"#33302B\"/><circle cx=\"2.95\" cy=\"-3\" r=\"1.54\" fill=\"#33302B\"/><path d=\"M-5.300000000000001 1.4000000000000004 Q-2 4.700000000000001 1.3000000000000003 1.4000000000000004\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linecap=\"round\"/><ellipse cx=\"-11.9\" cy=\"1.4000000000000004\" rx=\"3.3000000000000003\" ry=\"1.9800000000000002\" fill=\"#FFB3A7\"/><ellipse cx=\"7.9\" cy=\"1.4000000000000004\" rx=\"3.3000000000000003\" ry=\"1.9800000000000002\" fill=\"#FFB3A7\"/></g></g><rect x=\"18\" y=\"296\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#FFE0E6\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(58 332)\"><path d=\"M0 15.600000000000001 Q-16.900000000000002 -2.6 0 -18.2 Q16.900000000000002 -2.6 0 15.600000000000001Z\" fill=\"#7FB069\" stroke=\"#33302B\" stroke-width=\"2.3\" transform=\"rotate(-18 0 0)\"/><path d=\"M0 13 L0 -14.3\" stroke=\"#33302B\" stroke-width=\"1.8\" transform=\"rotate(-18 0 0)\"/></g><rect x=\"110\" y=\"296\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#FFF3C4\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(150 332)\"><g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M-19 22.9 q-4 -28.5 10 -36.1 h20 q14 7.6 10 36.1Z\" fill=\"#FFB3C7\"/><path d=\"M17.099999999999998 -5.6 l16 -11.399999999999999 q3 9.5 -7.6 16Z\" fill=\"#FFB3C7\"/><path d=\"M-11.399999999999999 -13.2 q12 -15.2 24 0\" fill=\"none\"/><circle cx=\"0\" cy=\"-17\" r=\"4.2749999999999995\" fill=\"#E4573D\"/></g></g><rect x=\"202\" y=\"296\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#DFF5E1\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(242 332)\"><path d=\"M0 10.5 C -18 -6 -9 -21 0 -10.5 C 9 -21 18 -6 0 10.5Z\" fill=\"#FF8FA3\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g>\n<text x=\"132\" y=\"50\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"26\" font-weight=\"800\" fill=\"#8A6B1F\"><tspan x=\"132\" dy=\"0\">シェアハウスの</tspan><tspan x=\"132\" dy=\"32.5\">台所</tspan></text>\n<text x=\"132\" y=\"110\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"9\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#B08968\">SHARE HOUSE KITCHEN</text><defs><filter id=\"gr-n4-06\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n4-06)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FCE4EC\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N4</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n4-19":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"300\" height=\"400\" fill=\"#FFF6DE\"/><rect x=\"0\" y=\"0\" width=\"75\" height=\"80\" fill=\"#2F8F5B\"/><rect x=\"150\" y=\"0\" width=\"75\" height=\"80\" fill=\"#2F8F5B\"/><rect x=\"75\" y=\"80\" width=\"75\" height=\"80\" fill=\"#2F8F5B\"/><rect x=\"225\" y=\"80\" width=\"75\" height=\"80\" fill=\"#2F8F5B\"/><rect x=\"0\" y=\"160\" width=\"75\" height=\"80\" fill=\"#2F8F5B\"/><rect x=\"150\" y=\"160\" width=\"75\" height=\"80\" fill=\"#2F8F5B\"/><rect x=\"75\" y=\"240\" width=\"75\" height=\"80\" fill=\"#2F8F5B\"/><rect x=\"225\" y=\"240\" width=\"75\" height=\"80\" fill=\"#2F8F5B\"/><rect x=\"0\" y=\"320\" width=\"75\" height=\"80\" fill=\"#2F8F5B\"/><rect x=\"150\" y=\"320\" width=\"75\" height=\"80\" fill=\"#2F8F5B\"/>\n<text x=\"138\" y=\"66\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"33\" font-weight=\"800\" font-style=\"italic\" letter-spacing=\"2\" fill=\"#E2483D\" stroke=\"#FFF6DE\" stroke-width=\"7\" paint-order=\"stroke\">古本屋の隅で</text>\n<g fill=\"#FFF6DE\" stroke=\"#33302B\" stroke-width=\"2.2\"><ellipse cx=\"44\" cy=\"150\" rx=\"7\" ry=\"5.5\" transform=\"rotate(-18 44 150)\"/><path d=\"M50.5 148 L50.5 130 Q58 133 57 141\" fill=\"none\" stroke-linecap=\"round\"/></g><g fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2.2\"><ellipse cx=\"256\" cy=\"140\" rx=\"5.95\" ry=\"4.675\" transform=\"rotate(-18 256 140)\"/><path d=\"M261.525 138.3 L261.525 123 Q267.9 125.55 267.05 132.35\" fill=\"none\" stroke-linecap=\"round\"/></g><path d=\"M250 290.1 Q251.8 298.2 259.9 300 Q251.8 301.8 250 309.9 Q248.2 301.8 240.1 300 Q248.2 298.2 250 290.1Z\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M46 313.95 C 35.8 304.6 40.9 296.1 46 302.05 C 51.1 296.1 56.2 304.6 46 313.95Z\" fill=\"#FBD3DC\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n<g stroke=\"#33302B\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M196 322 q34 4 40 -22 q3 -16 -8 -24\" fill=\"none\" stroke-width=\"10\" stroke=\"#FFFDF8\"/>\n<path d=\"M196 322 q34 4 40 -22 q3 -16 -8 -24\" fill=\"none\" stroke-width=\"3.2\"/>\n<path d=\"M104 330 q-6 -52 18 -78 q10 -12 28 -12 q20 0 30 13 q22 28 16 77 q-2 16 -20 17 h-52 q-18 -1 -20 -17Z\" fill=\"#FFFDF8\"/>\n<path d=\"M112 262 l-8 -30 l26 14 M188 262 l8 -30 l-26 14\" fill=\"#FFFDF8\"/>\n<path d=\"M112 250 l-3 -13 l12 7 M188 250 l3 -13 l-12 7\" fill=\"#FBD3DC\" stroke-width=\"2.4\"/>\n<circle cx=\"132\" cy=\"282\" r=\"3.4\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"150\" cy=\"282\" r=\"3.4\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"168\" cy=\"282\" r=\"3.4\" fill=\"#33302B\" stroke=\"none\"/>\n<ellipse cx=\"116\" cy=\"294\" rx=\"8\" ry=\"5\" fill=\"#FFB3A7\" stroke=\"none\"/>\n<ellipse cx=\"184\" cy=\"294\" rx=\"8\" ry=\"5\" fill=\"#FFB3A7\" stroke=\"none\"/>\n<path d=\"M150 306 q-34 -12 -56 -4 v44 q22 -8 56 4 q34 -12 56 -4 v-44 q-22 -8 -56 4Z\" fill=\"#7FB069\"/>\n<path d=\"M150 306 v44\" fill=\"none\"/>\n<path d=\"M106 314 q16 -5 32 0 M106 328 q16 -5 32 0 M162 314 q16 -5 32 0 M162 328 q16 -5 32 0\" fill=\"none\" stroke=\"#FFF6DE\" stroke-width=\"2.6\"/>\n<ellipse cx=\"100\" cy=\"330\" rx=\"13\" ry=\"9\" fill=\"#FFFDF8\" transform=\"rotate(-18 100 330)\"/>\n<ellipse cx=\"200\" cy=\"330\" rx=\"13\" ry=\"9\" fill=\"#FFFDF8\" transform=\"rotate(18 200 330)\"/>\n<ellipse cx=\"118\" cy=\"356\" rx=\"17\" ry=\"8\" fill=\"#FFFDF8\"/>\n<ellipse cx=\"184\" cy=\"356\" rx=\"17\" ry=\"8\" fill=\"#FFFDF8\"/>\n</g>\n<text x=\"138\" y=\"388\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"11\" font-weight=\"700\" letter-spacing=\"3\" fill=\"#2F8F5B\" stroke=\"#FFF6DE\" stroke-width=\"4\" paint-order=\"stroke\">USED BOOKSTORE</text><defs><filter id=\"gr-n4-19\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n4-19)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FCE4EC\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N4</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n4-20":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#FFF0E0\"/>\n<text x=\"132\" y=\"52\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"27\" font-weight=\"800\" fill=\"#8A4A2B\"><tspan x=\"132\" dy=\"0\">給料日の夕ごはん</tspan></text>\n<text x=\"132\" y=\"78\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"10\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#C97B5A\">PAYDAY DINNER</text>\n<path d=\"M150 352 C60 282 38 214 38 164 Q38 104 92 100 Q132 98 150 132 Q168 98 208 100 Q262 104 262 164 Q262 282 150 352Z\" fill=\"#E4573D\" stroke=\"#33302B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/>\n<path d=\"M96 158.1 Q97.8 166.2 105.9 168 Q97.8 169.8 96 177.9 Q94.2 169.8 86.1 168 Q94.2 166.2 96 158.1Z\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M206 154.65 Q207.7 162.3 215.35 164 Q207.7 165.7 206 173.35 Q204.3 165.7 196.65 164 Q204.3 162.3 206 154.65Z\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<path d=\"M128 190 q-7 -12 0 -22 q7 -10 0 -20 M150 194 q-7 -12 0 -22 q7 -10 0 -20 M172 190 q-7 -12 0 -22 q7 -10 0 -20\" fill=\"none\" stroke=\"#FFF3DC\" stroke-width=\"4\" stroke-linecap=\"round\"/>\n<ellipse cx=\"150\" cy=\"248\" rx=\"66\" ry=\"42\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.8\"/>\n<ellipse cx=\"150\" cy=\"248\" rx=\"50\" ry=\"30\" fill=\"#FFE9C9\" stroke=\"#33302B\" stroke-width=\"2.2\"/>\n<path d=\"M112 248 q6 -24 38 -24 q34 0 38 22 q3 20 -22 26 q-30 7 -46 -6 q-10 -8 -8 -18Z\" fill=\"#A85B3A\" stroke=\"#33302B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/>\n<path d=\"M126 240 q22 -10 44 0 M128 256 q20 8 40 -2\" fill=\"none\" stroke=\"#7A3E26\" stroke-width=\"3.4\" stroke-linecap=\"round\"/>\n<path d=\"M112 231 Q102.25 220.5 112 211.5 Q121.75 220.5 112 231Z\" fill=\"#7FB069\" stroke=\"#33302B\" stroke-width=\"2.3\" transform=\"rotate(-30 112 222)\"/><path d=\"M112 229.5 L112 213.75\" stroke=\"#33302B\" stroke-width=\"1.8\" transform=\"rotate(-30 112 222)\"/><path d=\"M192 232.4 Q182.9 222.6 192 214.2 Q201.1 222.6 192 232.4Z\" fill=\"#7FB069\" stroke=\"#33302B\" stroke-width=\"2.3\" transform=\"rotate(30 192 224)\"/><path d=\"M192 231 L192 216.3\" stroke=\"#33302B\" stroke-width=\"1.8\" transform=\"rotate(30 192 224)\"/>\n<circle cx=\"188\" cy=\"262\" r=\"9\" fill=\"#E4573D\" stroke=\"#33302B\" stroke-width=\"2.3\"/>\n<g stroke=\"#33302B\" stroke-width=\"3\" stroke-linecap=\"round\" fill=\"none\">\n<path d=\"M66 216 v64 M58 216 v18 q8 8 16 0 v-18\"/>\n<path d=\"M234 216 q12 22 0 36 v28\"/>\n</g>\n<path d=\"M150 324.65 C 138.6 314.2 144.3 304.7 150 311.35 C 155.7 304.7 161.4 314.2 150 324.65Z\" fill=\"#FFF3DC\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><defs><filter id=\"gr-n4-20\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n4-20)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FCE4EC\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N4</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n3-01":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"300\" height=\"400\" fill=\"#8B7FD4\"/>\n<text x=\"140\" y=\"54\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"34\" font-weight=\"800\" letter-spacing=\"3\" fill=\"#FFFDF8\">コンビニ人間</text>\n<text x=\"140\" y=\"78\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"11\" font-weight=\"700\" letter-spacing=\"4\" fill=\"#E4DEFF\">CONVENIENCE STORE</text>\n<g><rect x=\"24\" y=\"96\" width=\"76\" height=\"76\" rx=\"7\" fill=\"#CDE6F2\" stroke=\"#33302B\" stroke-width=\"3\"/>\n<g transform=\"translate(62 134)\" stroke=\"#33302B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M0 -24 Q24 6 20 20 Q0 27 -20 20 Q-24 6 0 -24Z\" fill=\"#FFFDF8\"/><rect x=\"-10\" y=\"4\" width=\"20\" height=\"17\" rx=\"3\" fill=\"#3B3B44\"/><circle cx=\"-6\" cy=\"-4\" r=\"2.2\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"7\" cy=\"-4\" r=\"2.2\" fill=\"#33302B\" stroke=\"none\"/></g></g><g><rect x=\"112\" y=\"96\" width=\"76\" height=\"76\" rx=\"7\" fill=\"#FBD3DC\" stroke=\"#33302B\" stroke-width=\"3\"/>\n<g transform=\"translate(150 134)\" stroke=\"#33302B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-17 -14 h34 l-4 36 h-26Z\" fill=\"#FFFDF8\"/><rect x=\"-19\" y=\"-21\" width=\"38\" height=\"9\" rx=\"4\" fill=\"#F28B74\"/><path d=\"M-6 -2 q6 6 12 0\" fill=\"none\"/><path d=\"M-4 -30 q3 -5 0 -9 M7 -30 q3 -5 0 -9\" fill=\"none\" stroke=\"#8B7FD4\"/></g></g><g><rect x=\"200\" y=\"96\" width=\"76\" height=\"76\" rx=\"7\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"3\"/>\n<g transform=\"translate(238 134)\" stroke=\"#33302B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"-26\" y=\"-8\" width=\"52\" height=\"30\" rx=\"6\" fill=\"#B5654A\"/><rect x=\"-26\" y=\"-17\" width=\"52\" height=\"12\" rx=\"6\" fill=\"#F2A65A\"/><circle cx=\"-12\" cy=\"-11\" r=\"4\" fill=\"#F2706B\"/><circle cx=\"2\" cy=\"-11\" r=\"4\" fill=\"#7FB069\"/><circle cx=\"15\" cy=\"-11\" r=\"4\" fill=\"#FFF3DC\"/><path d=\"M-14 8 h28\" stroke=\"#FFF3DC\"/></g></g><g><rect x=\"24\" y=\"184\" width=\"76\" height=\"76\" rx=\"7\" fill=\"#BFE3C8\" stroke=\"#33302B\" stroke-width=\"3\"/>\n<g transform=\"translate(62 222)\" stroke=\"#33302B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"-22\" y=\"-4\" width=\"44\" height=\"26\" rx=\"4\" fill=\"#FFFDF8\"/><rect x=\"-16\" y=\"-24\" width=\"32\" height=\"20\" rx=\"4\" fill=\"#A9BEE8\"/><path d=\"M-9 -14 h18\" stroke=\"#FFFDF8\"/><circle cx=\"-12\" cy=\"9\" r=\"3.4\" fill=\"#F2A65A\"/><circle cx=\"0\" cy=\"9\" r=\"3.4\" fill=\"#7FB8AD\"/><circle cx=\"12\" cy=\"9\" r=\"3.4\" fill=\"#F28B9B\"/></g></g><g><rect x=\"112\" y=\"184\" width=\"76\" height=\"76\" rx=\"7\" fill=\"#FFF3DC\" stroke=\"#33302B\" stroke-width=\"3\"/>\n<g transform=\"translate(150 222)\" stroke=\"#33302B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-24 8 q0 -26 24 -26 q24 0 24 26Z\" fill=\"#5FA8A0\"/><path d=\"M-30 10 q30 -8 60 0 q2 8 -8 9 h-44 q-10 -1 -8 -9Z\" fill=\"#3E7C74\"/><circle cx=\"0\" cy=\"-19\" r=\"4\" fill=\"#FFC93C\"/></g></g><g><rect x=\"200\" y=\"184\" width=\"76\" height=\"76\" rx=\"7\" fill=\"#FBD3DC\" stroke=\"#33302B\" stroke-width=\"3\"/>\n<g transform=\"translate(238 222)\" stroke=\"#33302B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-20 -6 h40 l-6 26 h-28Z\" fill=\"#FFF3DC\"/><path d=\"M-20 -6 q20 10 40 0 l-2 9 q-18 8 -36 0Z\" fill=\"#C97B4A\"/><circle cx=\"0\" cy=\"-13\" r=\"7\" fill=\"#F2706B\"/><path d=\"M0 -20 q2 -6 8 -7\" fill=\"none\" stroke=\"#4E8F63\"/></g></g><g><rect x=\"24\" y=\"272\" width=\"76\" height=\"76\" rx=\"7\" fill=\"#CDE6F2\" stroke=\"#33302B\" stroke-width=\"3\"/>\n<g transform=\"translate(62 310)\" stroke=\"#33302B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-24 14 q-8 -26 8 -30 q4 -8 16 -8 q12 0 16 8 q16 4 8 30Z\" fill=\"#F2C48D\"/><path d=\"M-12 -8 l7 8 M2 -12 l7 8 M14 -6 l6 7\" stroke=\"#C97B4A\" fill=\"none\"/></g></g><g><rect x=\"112\" y=\"272\" width=\"76\" height=\"76\" rx=\"7\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"3\"/>\n<g transform=\"translate(150 310)\" stroke=\"#33302B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-9 -26 h18 v10 q9 6 9 16 v20 q0 6 -6 6 h-24 q-6 0 -6 -6 v-20 q0 -10 9 -16Z\" fill=\"#A9D8E8\"/><rect x=\"-18\" y=\"-2\" width=\"36\" height=\"16\" fill=\"#F28B9B\"/><path d=\"M-9 -26 h18\" stroke=\"#F2706B\" stroke-width=\"6\"/><circle cx=\"0\" cy=\"6\" r=\"4\" fill=\"#FFFDF8\"/></g></g><g><rect x=\"200\" y=\"272\" width=\"76\" height=\"76\" rx=\"7\" fill=\"#BFE3C8\" stroke=\"#33302B\" stroke-width=\"3\"/>\n<g transform=\"translate(238 310)\" stroke=\"#33302B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"0\" cy=\"2\" r=\"23\" fill=\"#FFFDF8\"/><path d=\"M-19 -12 l-5 -17 l16 7 M19 -12 l5 -17 l-16 7\" fill=\"#FFFDF8\"/><circle cx=\"-8\" cy=\"0\" r=\"2.6\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"9\" cy=\"0\" r=\"2.6\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M-3 9 q3 3 7 0 M-24 8 l-9 -2 M24 8 l9 -2\" fill=\"none\"/></g></g>\n<defs><filter id=\"gr-n3-01\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n3-01)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#E9E4FB\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N3</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n3-02":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"300\" height=\"400\" fill=\"#A9BEE8\"/>\n<text x=\"30\" y=\"54\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"27\" font-weight=\"800\" letter-spacing=\"1\" fill=\"#2E3A5E\">コーヒーが</text>\n<text x=\"30\" y=\"88\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"27\" font-weight=\"800\" letter-spacing=\"1\" fill=\"#2E3A5E\">冷めないうちに</text>\n<path d=\"M248 137 C 236 126 242 116 248 123 C 254 116 260 126 248 137Z\" fill=\"#F28B9B\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M42 130.1 Q43.8 138.2 51.9 140 Q43.8 141.8 42 149.9 Q40.2 141.8 32.1 140 Q40.2 138.2 42 130.1Z\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M52 323.6 C 42.4 314.8 47.2 306.8 52 312.4 C 56.8 306.8 61.6 314.8 52 323.6Z\" fill=\"#FBD3DC\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n<g stroke=\"#33302B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M196 108 q34 -6 42 20 q7 24 -16 34 q-26 11 -44 -6 q-15 -15 -6 -34 q7 -15 24 -14Z\" fill=\"#FFFDF8\"/>\n<circle cx=\"198\" cy=\"136\" r=\"21\" fill=\"#FFF3DC\"/>\n<path d=\"M198 136 v-13 M198 136 l9 6\" fill=\"none\"/>\n<circle cx=\"198\" cy=\"136\" r=\"2.6\" fill=\"#F2706B\" stroke=\"none\"/>\n<circle cx=\"168\" cy=\"172\" r=\"7\" fill=\"#FFFDF8\"/><circle cx=\"152\" cy=\"190\" r=\"4.5\" fill=\"#FFFDF8\"/>\n</g>\n<g stroke=\"#33302B\" stroke-width=\"3.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M78 226 h118 l-12 78 q-3 18 -22 18 h-50 q-19 0 -22 -18Z\" fill=\"#F28B74\"/>\n<ellipse cx=\"137\" cy=\"226\" rx=\"59\" ry=\"13\" fill=\"#6B4632\"/>\n<path d=\"M112 224 q12 -7 25 0 q13 7 25 0\" fill=\"none\" stroke=\"#A9744F\" stroke-width=\"3\"/>\n<path d=\"M196 244 q34 -4 32 20 q-2 26 -40 24\" fill=\"none\"/>\n<path d=\"M104 268 q5 5 10 0 M158 268 q5 5 10 0\" fill=\"none\" stroke=\"#FFF3DC\" stroke-width=\"3\"/>\n<path d=\"M128 284 q9 7 18 0\" fill=\"none\" stroke=\"#FFF3DC\" stroke-width=\"3\"/>\n<ellipse cx=\"98\" cy=\"276\" rx=\"10\" ry=\"6\" fill=\"#FFB3A7\" stroke=\"none\"/>\n<ellipse cx=\"176\" cy=\"276\" rx=\"10\" ry=\"6\" fill=\"#FFB3A7\" stroke=\"none\"/>\n<path d=\"M112 202 q-8 -14 2 -24 q9 -9 2 -22 M146 202 q-8 -14 2 -24 q9 -9 2 -22\" fill=\"none\" stroke=\"#FFFDF8\" stroke-width=\"4.5\"/>\n<ellipse cx=\"137\" cy=\"338\" rx=\"74\" ry=\"13\" fill=\"#FFFDF8\"/>\n<path d=\"M84 338 q53 10 106 0\" fill=\"none\" stroke=\"#D8DEEE\"/>\n</g>\n<g stroke=\"#33302B\" stroke-width=\"2.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<rect x=\"222\" y=\"300\" width=\"24\" height=\"24\" rx=\"5\" fill=\"#FFFDF8\" transform=\"rotate(10 234 312)\"/>\n<rect x=\"244\" y=\"322\" width=\"22\" height=\"22\" rx=\"5\" fill=\"#FFF3DC\" transform=\"rotate(-8 255 333)\"/>\n<path d=\"M52 238 q-6 30 8 52\" fill=\"none\" stroke=\"#8A93B8\" stroke-width=\"4\"/>\n<ellipse cx=\"50\" cy=\"230\" rx=\"10\" ry=\"14\" fill=\"#D8DEEE\" transform=\"rotate(-14 50 230)\"/>\n<circle cx=\"248\" cy=\"226\" r=\"17\" fill=\"#3B3B44\"/>\n<path d=\"M236 216 l-4 -13 l13 6 M259 215 l6 -12 l8 11\" fill=\"#3B3B44\"/>\n<circle cx=\"242\" cy=\"225\" r=\"2.2\" fill=\"#FFF3DC\" stroke=\"none\"/><circle cx=\"254\" cy=\"225\" r=\"2.2\" fill=\"#FFF3DC\" stroke=\"none\"/>\n<path d=\"M245 233 q3 3 7 0\" fill=\"none\" stroke=\"#FFF3DC\" stroke-width=\"2\"/>\n</g>\n<path d=\"M226 357.2 Q227.6 364.4 234.8 366 Q227.6 367.6 226 374.8 Q224.4 367.6 217.2 366 Q224.4 364.4 226 357.2Z\" fill=\"#FFF3DC\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<defs><filter id=\"gr-n3-02\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n3-02)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#E9E4FB\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N3</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n3-10":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#FFF3DC\"/><rect x=\"0\" y=\"0\" width=\"75\" height=\"66.66666666666667\" fill=\"#F2A65A\"/><rect x=\"150\" y=\"0\" width=\"75\" height=\"66.66666666666667\" fill=\"#F2A65A\"/><rect x=\"75\" y=\"66.66666666666667\" width=\"75\" height=\"66.66666666666667\" fill=\"#F2A65A\"/><rect x=\"225\" y=\"66.66666666666667\" width=\"75\" height=\"66.66666666666667\" fill=\"#F2A65A\"/><rect x=\"0\" y=\"133.33333333333334\" width=\"75\" height=\"66.66666666666667\" fill=\"#F2A65A\"/><rect x=\"150\" y=\"133.33333333333334\" width=\"75\" height=\"66.66666666666667\" fill=\"#F2A65A\"/><rect x=\"75\" y=\"200\" width=\"75\" height=\"66.66666666666667\" fill=\"#F2A65A\"/><rect x=\"225\" y=\"200\" width=\"75\" height=\"66.66666666666667\" fill=\"#F2A65A\"/><rect x=\"0\" y=\"266.6666666666667\" width=\"75\" height=\"66.66666666666667\" fill=\"#F2A65A\"/><rect x=\"150\" y=\"266.6666666666667\" width=\"75\" height=\"66.66666666666667\" fill=\"#F2A65A\"/><rect x=\"75\" y=\"333.33333333333337\" width=\"75\" height=\"66.66666666666667\" fill=\"#F2A65A\"/><rect x=\"225\" y=\"333.33333333333337\" width=\"75\" height=\"66.66666666666667\" fill=\"#F2A65A\"/>\n<text x=\"140\" y=\"68\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"40\" font-weight=\"800\" letter-spacing=\"4\" fill=\"#E2483D\" stroke=\"#FFF3DC\" stroke-width=\"8\" paint-order=\"stroke\">キッチン</text>\n<rect x=\"92\" y=\"80\" width=\"96\" height=\"24\" rx=\"12\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"140\" y=\"97\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"10.5\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#33302B\">KITCHEN</text>\n<path d=\"M44 155.95 C 33.8 146.6 38.9 138.1 44 144.05 C 49.1 138.1 54.2 146.6 44 155.95Z\" fill=\"#F28B9B\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M256 138.1 Q257.8 146.2 265.9 148 Q257.8 149.8 256 157.9 Q254.2 149.8 246.1 148 Q254.2 146.2 256 138.1Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<g stroke=\"#33302B\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n<path d=\"M118 168 q-8 -14 2 -24 M150 164 q-8 -14 2 -24 M182 168 q-8 -14 2 -24\" fill=\"none\" stroke=\"#FFFDF8\" stroke-width=\"4.5\"/>\n<path d=\"M196 196 l44 -34\" stroke=\"#B08968\" stroke-width=\"7\"/><ellipse cx=\"246\" cy=\"156\" rx=\"13\" ry=\"9\" fill=\"#D8DEEE\" transform=\"rotate(-38 246 156)\"/>\n<path d=\"M104 196 l-40 -30\" stroke=\"#B08968\" stroke-width=\"7\"/><rect x=\"46\" y=\"148\" width=\"24\" height=\"30\" rx=\"7\" fill=\"#7FB069\" transform=\"rotate(36 58 163)\"/>\n<rect x=\"88\" y=\"204\" width=\"124\" height=\"94\" rx=\"18\" fill=\"#00979A\"/>\n<ellipse cx=\"150\" cy=\"204\" rx=\"62\" ry=\"13\" fill=\"#7FC8C0\"/>\n<path d=\"M104 198 q46 -26 92 0Z\" fill=\"#FFF3DC\"/><circle cx=\"150\" cy=\"180\" r=\"8\" fill=\"#E4573D\"/>\n<path d=\"M88 228 q-20 2 -18 16 q2 13 20 12 M212 228 q20 2 18 16 q-2 13 -20 12\" fill=\"none\"/>\n<circle cx=\"128\" cy=\"246\" r=\"3.4\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"172\" cy=\"246\" r=\"3.4\" fill=\"#33302B\" stroke=\"none\"/>\n<path d=\"M140 258 q10 8 20 0\" fill=\"none\"/>\n<ellipse cx=\"112\" cy=\"256\" rx=\"9\" ry=\"5.5\" fill=\"#FFB3A7\" stroke=\"none\"/><ellipse cx=\"188\" cy=\"256\" rx=\"9\" ry=\"5.5\" fill=\"#FFB3A7\" stroke=\"none\"/></g>\n<g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M44.4 316.56 L41.68 304.32 L53.92 309.76Z\" fill=\"#FFFDF8\"/><path d=\"M71.6 316.56 L74.32 304.32 L62.08 309.76Z\" fill=\"#FFFDF8\"/><ellipse cx=\"58\" cy=\"322\" rx=\"17\" ry=\"14.280000000000001\" fill=\"#FFFDF8\"/><circle cx=\"51.88\" cy=\"320.64\" r=\"1.7680000000000002\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"64.12\" cy=\"320.64\" r=\"1.7680000000000002\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M55.96 325.4 Q58 327.44 60.04 325.4\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"47.12\" cy=\"325.4\" rx=\"3.4000000000000004\" ry=\"2.04\" fill=\"#FFB3A7\" stroke=\"none\"/><ellipse cx=\"68.88\" cy=\"325.4\" rx=\"3.4000000000000004\" ry=\"2.04\" fill=\"#FFB3A7\" stroke=\"none\"/></g><g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path d=\"M242 305 Q245.4 303.3 247.95 308.4 L259 333.9 Q259.85 339 253.9 339 L230.1 339 Q224.15 339 225 333.9 L236.05 308.4 Q238.6 303.3 242 305Z\" fill=\"#FFFDF8\"/><rect x=\"235.2\" y=\"325.4\" width=\"13.6\" height=\"13.6\" rx=\"2.55\" fill=\"#2E4A3E\"/></g><path d=\"M150 341.6 C 140.4 332.8 145.2 324.8 150 330.4 C 154.8 324.8 159.6 332.8 150 341.6Z\" fill=\"#E4573D\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><defs><filter id=\"gr-n3-10\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n3-10)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#E9E4FB\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N3</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n3-14":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#F7DC8F\"/><rect x=\"34\" y=\"86\" width=\"232\" height=\"272\" rx=\"16\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.6\"/><path d=\"M34 128 L266 128 M150 86 L150 128\" stroke=\"#33302B\" stroke-width=\"2\" opacity=\"0.35\"/><text x=\"150\" y=\"119\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"29\" font-weight=\"800\" fill=\"#8E3A2E\"><tspan x=\"150\" dy=\"0\">深夜食堂</tspan></text>\n<rect x=\"56\" y=\"140\" width=\"44\" height=\"36\" fill=\"#33406B\" stroke=\"#33302B\" stroke-width=\"2.4\"/><circle cx=\"78\" cy=\"158\" r=\"7\" fill=\"none\" stroke=\"#FFF3DC\" stroke-width=\"2.2\"/><rect x=\"104\" y=\"140\" width=\"44\" height=\"36\" fill=\"#33406B\" stroke=\"#33302B\" stroke-width=\"2.4\"/><circle cx=\"126\" cy=\"158\" r=\"7\" fill=\"none\" stroke=\"#FFF3DC\" stroke-width=\"2.2\"/><rect x=\"152\" y=\"140\" width=\"44\" height=\"36\" fill=\"#33406B\" stroke=\"#33302B\" stroke-width=\"2.4\"/><circle cx=\"174\" cy=\"158\" r=\"7\" fill=\"none\" stroke=\"#FFF3DC\" stroke-width=\"2.2\"/><rect x=\"200\" y=\"140\" width=\"44\" height=\"36\" fill=\"#33406B\" stroke=\"#33302B\" stroke-width=\"2.4\"/><circle cx=\"222\" cy=\"158\" r=\"7\" fill=\"none\" stroke=\"#FFF3DC\" stroke-width=\"2.2\"/>\n<g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M78.36 240.64 Q77.44 213.04 94 211.2 Q110.56 213.04 109.64 240.64Z\" fill=\"#FFFDF8\"/><circle cx=\"94\" cy=\"194.64\" r=\"15.64\" fill=\"#FFDFC4\"/><path d=\"M78.36 192.8 Q79.28 176.24 94 178.07999999999998 Q109.64 177.16 109.64 193.72 Q101.36 186.36 94 188.2 Q85.72 186.36 78.36 192.8Z\" fill=\"#4A3528\"/><circle cx=\"88.48\" cy=\"196.48\" r=\"2.0240000000000005\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"99.52\" cy=\"196.48\" r=\"2.0240000000000005\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M90.32 202.92 Q94 206.6 97.68 202.92\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"83.88\" cy=\"202.92\" rx=\"4.140000000000001\" ry=\"2.576\" fill=\"#FFB3A7\" stroke=\"none\"/><ellipse cx=\"104.12\" cy=\"202.92\" rx=\"4.140000000000001\" ry=\"2.576\" fill=\"#FFB3A7\" stroke=\"none\"/></g>\n<path d=\"M75 187 q19 -15 38 0 l0 9 q-19 -9 -38 0Z\" fill=\"#E4573D\" stroke=\"#33302B\" stroke-width=\"2.4\"/><path d=\"M82 222 v18 M106 222 v18\" stroke=\"#33302B\" stroke-width=\"2.2\"/>\n<g stroke=\"#33302B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"><ellipse cx=\"224\" cy=\"202\" rx=\"21\" ry=\"27\" fill=\"#E4573D\"/><path d=\"M206 188 q18 8 36 0 M204 202 h40 M206 216 q18 -8 36 0\" fill=\"none\" stroke=\"#FFF3DC\" stroke-width=\"2.2\"/><path d=\"M224 175 v-8 M224 229 v10\" stroke-linecap=\"round\"/><path d=\"M216 248 h16 l-4 12 h-8Z\" fill=\"#FFC518\"/></g>\n<g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M138.5 238 Q141.05 258.4 164 259.25 Q186.95 258.4 189.5 238Z\" fill=\"#E4573D\"/><ellipse cx=\"164\" cy=\"238\" rx=\"25.5\" ry=\"5.95\" fill=\"#FFF3DC\"/><circle cx=\"155.5\" cy=\"237.15\" r=\"3.4\" fill=\"#7FB069\"/><circle cx=\"170.8\" cy=\"236.3\" r=\"3.4\" fill=\"#F2A65A\"/><path d=\"M156.35 226.1 q-6 -8 0 -15 M170.8 226.1 q-6 -8 0 -15\" fill=\"none\" opacity=\"0.6\"/></g><g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M210 235 L234 235 Q233 251 227 252 L217 252 Q211 251 210 235Z\" fill=\"#7FC8E8\"/><ellipse cx=\"222\" cy=\"235\" rx=\"12\" ry=\"3\" fill=\"#6B4226\"/><path d=\"M234 239 Q242 240 240 246 Q238.5 250 233 248.5\" fill=\"none\"/><path d=\"M218 229 Q215.5 225 218 221 M225.5 229 Q223 225 225.5 221\" fill=\"none\" stroke-linecap=\"round\" opacity=\"0.65\"/></g>\n<g stroke=\"#33302B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"><rect x=\"50\" y=\"256\" width=\"200\" height=\"15\" rx=\"5\" fill=\"#8A5A3B\"/><rect x=\"58\" y=\"271\" width=\"184\" height=\"42\" fill=\"#B08968\"/><path d=\"M96 271 v42 M134 271 v42 M172 271 v42 M210 271 v42\" stroke=\"#8A5A3B\" fill=\"none\"/></g>\n<g stroke=\"#33302B\" stroke-width=\"2.5\"><ellipse cx=\"92\" cy=\"320\" rx=\"17\" ry=\"7\" fill=\"#E4573D\"/><path d=\"M92 327 v12 M82 339 h20\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"208\" cy=\"320\" rx=\"17\" ry=\"7\" fill=\"#5FA8A0\"/><path d=\"M208 327 v12 M198 339 h20\" fill=\"none\" stroke-linecap=\"round\"/></g>\n<path d=\"M150 208.9 C 141.6 201.2 145.8 194.2 150 199.1 C 154.2 194.2 158.4 201.2 150 208.9Z\" fill=\"#F28B9B\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><text x=\"150\" y=\"350\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"9\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#33302B\">MIDNIGHT DINER</text><path d=\"M30 51.2 Q31.6 58.4 38.8 60 Q31.6 61.6 30 68.8 Q28.4 61.6 21.2 60 Q28.4 58.4 30 51.2Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M268 71.25 C 259 63 263.5 55.5 268 60.75 C 272.5 55.5 277 63 268 71.25Z\" fill=\"#F28B9B\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><defs><filter id=\"gr-n3-14\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n3-14)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#E9E4FB\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N3</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n3-19":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#F7E3B0\"/><rect x=\"18\" y=\"132\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#DFF3FA\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(58 168)\"><g stroke=\"#33302B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"><rect x=\"-27\" y=\"-18\" width=\"54\" height=\"38\" rx=\"5\" fill=\"#FFFDF8\"/><path d=\"M-27 -14 L0 6 L27 -14\" fill=\"none\"/><path d=\"M0 14.34 C -7.4399999999999995 7.52 -3.7199999999999998 1.3200000000000003 0 5.66 C 3.7199999999999998 1.3200000000000003 7.4399999999999995 7.52 0 14.34Z\" fill=\"#E4573D\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g></g><rect x=\"110\" y=\"132\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#FFE0E6\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(150 168)\"><g stroke=\"#33302B\" stroke-width=\"2.6\" stroke-linejoin=\"round\" transform=\"rotate(38)\"><rect x=\"-7\" y=\"-30\" width=\"14\" height=\"42\" rx=\"6\" fill=\"#33406B\"/><path d=\"M-7 12 L0 30 L7 12Z\" fill=\"#FFC518\"/><circle cx=\"0\" cy=\"18\" r=\"2.6\" fill=\"#33302B\" stroke=\"none\"/></g></g><rect x=\"202\" y=\"132\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#FFF3C4\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(242 168)\"><g stroke=\"#33302B\" stroke-width=\"2.3\"><ellipse cx=\"13.75\" cy=\"0\" rx=\"11.25\" ry=\"8.75\" fill=\"#E4573D\" transform=\"rotate(0 13.75 0)\"/><ellipse cx=\"4.248983672655528\" cy=\"13.07702709905836\" rx=\"11.25\" ry=\"8.75\" fill=\"#E4573D\" transform=\"rotate(72 4.248983672655528 13.07702709905836)\"/><ellipse cx=\"-11.123983672655527\" cy=\"8.082047219021508\" rx=\"11.25\" ry=\"8.75\" fill=\"#E4573D\" transform=\"rotate(144 -11.123983672655527 8.082047219021508)\"/><ellipse cx=\"-11.123983672655529\" cy=\"-8.082047219021504\" rx=\"11.25\" ry=\"8.75\" fill=\"#E4573D\" transform=\"rotate(216 -11.123983672655529 -8.082047219021504)\"/><ellipse cx=\"4.248983672655524\" cy=\"-13.077027099058363\" rx=\"11.25\" ry=\"8.75\" fill=\"#E4573D\" transform=\"rotate(288 4.248983672655524 -13.077027099058363)\"/><circle cx=\"0\" cy=\"0\" r=\"8.75\" fill=\"#FFE9A8\"/></g></g><rect x=\"18\" y=\"214\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#DFF5E1\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(58 250)\"><g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><rect x=\"-21\" y=\"-26\" width=\"42\" height=\"52\" fill=\"#FFFDF8\" stroke-dasharray=\"4 3\"/><rect x=\"-15\" y=\"-20\" width=\"30\" height=\"40\" fill=\"#CDE6F2\"/><g stroke=\"#33302B\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M-8.06 14.4 L-2.48 -2.96 M8.06 14.4 L2.48 -2.96 M-5.58 6.96 L5.58 6.96 M-6.82 14.4 L3.7199999999999998 0.76 M6.82 14.4 L-3.7199999999999998 0.76\" fill=\"none\" stroke=\"#E4573D\"/><rect x=\"-4.96\" y=\"-7.300000000000001\" width=\"9.92\" height=\"4.96\" rx=\"1.24\" fill=\"#FFF3DC\"/><path d=\"M0 -7.300000000000001 L0 -14.120000000000001\" stroke=\"#E4573D\"/><circle cx=\"0\" cy=\"-15.36\" r=\"1.8599999999999999\" fill=\"#FFC518\"/></g></g></g><rect x=\"110\" y=\"214\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#E8E0F5\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(150 250)\"><g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path d=\"M0 -12.32 Q-14.08 -19.36 -26.4 -14.08 L-26.4 14.08 Q-13.2 8.8 0 14.96 Q13.2 8.8 26.4 14.08 L26.4 -14.08 Q14.08 -19.36 0 -12.32Z\" fill=\"#7FB069\"/><path d=\"M0 -12.32 L0 14.96\" fill=\"none\"/><path d=\"M-19.36 -7.04 Q-10.56 -10.56 -5.28 -7.92 M5.28 -7.92 Q11.44 -10.56 19.36 -7.04\" fill=\"none\" opacity=\"0.6\"/></g></g><rect x=\"202\" y=\"214\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#DFF3FA\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(242 250)\"><g stroke=\"#33302B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"><rect x=\"-11\" y=\"-26\" width=\"22\" height=\"11\" rx=\"4\" fill=\"#E4573D\"/><path d=\"M-19 -14 h38 l4 34 q1 9 -9 9 h-28 q-10 0 -9 -9Z\" fill=\"#33406B\"/><circle cx=\"0\" cy=\"6\" r=\"8\" fill=\"#FFF3DC\"/><path d=\"M0 0 q6 7 0 11 q-6 -4 0 -11Z\" fill=\"#5B8DEF\"/></g></g><rect x=\"18\" y=\"296\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#FFE0E6\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(58 332)\"><g stroke=\"#33302B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"><path d=\"M-30 8 L30 -22 L8 26 L-4 10Z\" fill=\"#FFFDF8\"/><path d=\"M-4 10 L30 -22 M-4 10 L-16 24\" fill=\"none\"/></g></g><rect x=\"110\" y=\"296\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#FFF3C4\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(150 332)\"><g fill=\"#F28B9B\" stroke=\"#33302B\" stroke-width=\"2.2\"><ellipse cx=\"0\" cy=\"6\" rx=\"8.049999999999999\" ry=\"6.324999999999999\" transform=\"rotate(-18 0 6)\"/><path d=\"M7.475 3.7 L7.475 -17 Q16.099999999999998 -13.549999999999997 14.95 -4.35\" fill=\"none\" stroke-linecap=\"round\"/></g></g><rect x=\"202\" y=\"296\" width=\"80\" height=\"72\" rx=\"10\" fill=\"#DFF5E1\" stroke=\"#33302B\" stroke-width=\"2.4\"/><g transform=\"translate(242 332)\"><path d=\"M0 10.5 C -18 -6 -9 -21 0 -10.5 C 9 -21 18 -6 0 10.5Z\" fill=\"#E4573D\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/></g>\n<text x=\"150\" y=\"58\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"31\" font-weight=\"800\" fill=\"#8E3A2E\"><tspan x=\"150\" dy=\"0\">ツバキ文具店</tspan></text><text x=\"150\" y=\"86\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"10\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#B08968\">TSUBAKI STATIONERY</text>\n<path d=\"M38 96.3 Q39.4 102.6 45.7 104 Q39.4 105.4 38 111.7 Q36.6 105.4 30.3 104 Q36.6 102.6 38 96.3Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><g stroke=\"#33302B\" stroke-width=\"2.3\"><ellipse cx=\"270.05\" cy=\"104\" rx=\"4.95\" ry=\"3.8500000000000005\" fill=\"#FFB3C7\" transform=\"rotate(0 270.05 104)\"/><ellipse cx=\"265.8695528159684\" cy=\"109.75389192358568\" rx=\"4.95\" ry=\"3.8500000000000005\" fill=\"#FFB3C7\" transform=\"rotate(72 265.8695528159684 109.75389192358568)\"/><ellipse cx=\"259.10544718403156\" cy=\"107.55610077636946\" rx=\"4.95\" ry=\"3.8500000000000005\" fill=\"#FFB3C7\" transform=\"rotate(144 259.10544718403156 107.55610077636946)\"/><ellipse cx=\"259.10544718403156\" cy=\"100.44389922363054\" rx=\"4.95\" ry=\"3.8500000000000005\" fill=\"#FFB3C7\" transform=\"rotate(216 259.10544718403156 100.44389922363054)\"/><ellipse cx=\"265.8695528159684\" cy=\"98.24610807641432\" rx=\"4.95\" ry=\"3.8500000000000005\" fill=\"#FFB3C7\" transform=\"rotate(288 265.8695528159684 98.24610807641432)\"/><circle cx=\"264\" cy=\"104\" r=\"3.8500000000000005\" fill=\"#FFD93B\"/></g><defs><filter id=\"gr-n3-19\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n3-19)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#E9E4FB\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N3</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n2-01":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#FFF3DC\"/><g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linecap=\"round\"><circle cx=\"48\" cy=\"150\" r=\"15.3\" fill=\"#FFD93B\"/><line x1=\"68.7\" y1=\"150\" x2=\"75\" y2=\"150\"/><line x1=\"62.63711037056153\" y1=\"164.63711037056154\" x2=\"67.09188309203678\" y2=\"169.09188309203677\"/><line x1=\"48\" y1=\"170.7\" x2=\"48\" y2=\"177\"/><line x1=\"33.36288962943847\" y1=\"164.63711037056154\" x2=\"28.90811690796322\" y2=\"169.0918830920368\"/><line x1=\"27.3\" y1=\"150\" x2=\"21\" y2=\"150\"/><line x1=\"33.36288962943846\" y1=\"135.36288962943846\" x2=\"28.908116907963212\" y2=\"130.90811690796323\"/><line x1=\"47.99999999999999\" y1=\"129.3\" x2=\"47.99999999999999\" y2=\"123\"/><line x1=\"62.63711037056153\" y1=\"135.36288962943846\" x2=\"67.09188309203678\" y2=\"130.9081169079632\"/><circle cx=\"42.6\" cy=\"148.2\" r=\"1.8\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"53.4\" cy=\"148.2\" r=\"1.8\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M43.5 153.6 Q48 157.2 52.5 153.6\" fill=\"none\"/></g><path d=\"M217.2 144.4 Q214 133.2 226.8 132.4 Q231.6 123.6 241.2 126.8 Q250.8 123.6 254 133.2 Q263.6 134.8 258.8 144.4Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M262 187.2 Q263.6 194.4 270.8 196 Q263.6 197.6 262 204.8 Q260.4 197.6 253.2 196 Q260.4 194.4 262 187.2Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text x=\"140\" y=\"66\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"46\" font-weight=\"800\" fill=\"#33302B\"><tspan x=\"140\" dy=\"0\">舟を編む</tspan></text><text x=\"140\" y=\"94\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"10\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#8A6B4A\">THE GREAT PASSAGE</text>\n<path d=\"M0 272 Q75 256 150 270 T300 264 L300 400 L0 400Z\" fill=\"#7FC8E8\" stroke=\"#33302B\" stroke-width=\"2.6\"/>\n<g stroke=\"#33302B\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path d=\"M150 150 v128\" stroke-width=\"5\"/>\n<path d=\"M150 158 Q112 142 84 156 L84 238 Q114 226 150 240 Q186 226 216 238 L216 156 Q188 142 150 158Z\" fill=\"#FFFDF8\"/>\n<path d=\"M150 158 v82 M98 172 q18-7 38 0 M98 192 q18-7 38 0 M98 212 q18-7 38 0 M164 172 q18-7 38 0 M164 192 q18-7 38 0\" fill=\"none\" opacity=\".45\"/>\n<path d=\"M150 150 l34 10 l-34 11Z\" fill=\"#E4573D\"/>\n<path d=\"M62 286 h176 l-22 42 q-4 8-14 8 h-104 q-10 0-14-8Z\" fill=\"#B08968\"/>\n<path d=\"M62 286 h176 l-6 14 h-164Z\" fill=\"#E4573D\"/></g>\n<g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M96.4 277.6 Q95.6 253.6 110 252 Q124.4 253.6 123.6 277.6Z\" fill=\"#00979A\"/><circle cx=\"110\" cy=\"237.6\" r=\"13.600000000000001\" fill=\"#FFDFC4\"/><path d=\"M96.4 236 Q97.2 221.6 110 223.2 Q123.6 222.4 123.6 236.8 Q116.4 230.4 110 232 Q102.8 230.4 96.4 236Z\" fill=\"#4A3528\"/><circle cx=\"105.2\" cy=\"239.2\" r=\"1.7600000000000002\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"114.8\" cy=\"239.2\" r=\"1.7600000000000002\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M106.8 244.8 Q110 248 113.2 244.8\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"101.2\" cy=\"244.8\" rx=\"3.6\" ry=\"2.2399999999999998\" fill=\"#FFB3A7\" stroke=\"none\"/><ellipse cx=\"118.8\" cy=\"244.8\" rx=\"3.6\" ry=\"2.2399999999999998\" fill=\"#FFB3A7\" stroke=\"none\"/></g><g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path d=\"M196 260.3 Q187.2 255.9 179.5 259.2 L179.5 276.8 Q187.75 273.5 196 277.35 Q204.25 273.5 212.5 276.8 L212.5 259.2 Q204.8 255.9 196 260.3Z\" fill=\"#FFC518\"/><path d=\"M196 260.3 L196 277.35\" fill=\"none\"/><path d=\"M183.9 263.6 Q189.4 261.4 192.7 263.05 M199.3 263.05 Q203.15 261.4 208.1 263.6\" fill=\"none\" opacity=\"0.6\"/></g>\n<path d=\"M30 356 q11 -11 22 0 q11 11 22 0\" fill=\"none\" stroke=\"#FFFDF8\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M125.8 372 q11 -12.100000000000001 22 0 q11 12.100000000000001 22 0\" fill=\"none\" stroke=\"#FFFDF8\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M218.2 352 q11 -9.9 22 0 q11 9.9 22 0\" fill=\"none\" stroke=\"#FFFDF8\" stroke-width=\"3\" stroke-linecap=\"round\"/><g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path d=\"M30.6 322 Q41.8 311.5 53 315.7 L62.8 310.8 L60 322 L62.8 333.2 L53 328.3 Q41.8 332.5 30.6 322Z\" fill=\"#FFB3C7\"/><circle cx=\"37.6\" cy=\"320.6\" r=\"1.68\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M44.6 315 Q48.1 322 44.6 329\" fill=\"none\"/></g><g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path d=\"M238.8 318 Q248.4 309 258 312.6 L266.4 308.4 L264 318 L266.4 327.6 L258 323.4 Q248.4 327 238.8 318Z\" fill=\"#FFE9A8\"/><circle cx=\"244.8\" cy=\"316.8\" r=\"1.44\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M250.8 312 Q253.8 318 250.8 324\" fill=\"none\"/></g><defs><filter id=\"gr-n2-01\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n2-01)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FDE7E2\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N2</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n2-03":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#2E3A5E\"/>\n<path d=\"M42 111.6 L44.45 117.55 L50.4 117.9 L45.5 122.1 L47.25 127.7 L42 124.2 L36.75 127.7 L38.5 122.1 L33.6 117.9 L39.55 117.55Z\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M258 140.4 L260.8 147.2 L267.6 147.6 L262 152.4 L264 158.8 L258 154.8 L252 158.8 L254 152.4 L248.4 147.6 L255.2 147.2Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M70 183.4 L71.925 188.075 L76.6 188.35 L72.75 191.65 L74.125 196.05 L70 193.3 L65.875 196.05 L67.25 191.65 L63.4 188.35 L68.075 188.075Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M238 87.2 Q239.6 94.4 246.8 96 Q239.6 97.6 238 104.8 Q236.4 97.6 229.2 96 Q236.4 94.4 238 87.2Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M36 254.8 L38.1 259.9 L43.2 260.2 L39 263.8 L40.5 268.6 L36 265.6 L31.5 268.6 L33 263.8 L28.8 260.2 L33.9 259.9Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n<text x=\"138\" y=\"84\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"64\" font-weight=\"800\" fill=\"#FFE9A8\"><tspan x=\"138\" dy=\"0\">火花</tspan></text><text x=\"140\" y=\"112\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"11\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#A9BEE8\">SPARK</text>\n<g stroke=\"#33302B\" stroke-width=\"2.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\">\n<path d=\"M150 138 l10 34 l36 3 l-28 22 l9 35 l-27-20 l-27 20 l9-35 l-28-22 l36-3Z\" fill=\"#FFC518\"/>\n<circle cx=\"141\" cy=\"190\" r=\"3.4\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"160\" cy=\"190\" r=\"3.4\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M142 202 q8 6 17 0\" fill=\"none\"/><ellipse cx=\"132\" cy=\"200\" rx=\"6\" ry=\"3.6\" fill=\"#FF9E8A\" stroke=\"none\"/><ellipse cx=\"170\" cy=\"200\" rx=\"6\" ry=\"3.6\" fill=\"#FF9E8A\" stroke=\"none\"/>\n<path d=\"M150 232 v104 M118 344 q32-12 64 0\" fill=\"none\" stroke=\"#FFFDF8\" stroke-width=\"5\"/>\n<rect x=\"138\" y=\"222\" width=\"24\" height=\"16\" rx=\"7\" fill=\"#4A4458\"/></g>\n<g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M50.620000000000005 331.88 Q49.480000000000004 297.68 70 295.4 Q90.52 297.68 89.38 331.88Z\" fill=\"#E4573D\"/><circle cx=\"70\" cy=\"274.88\" r=\"19.38\" fill=\"#FFDFC4\"/><path d=\"M50.620000000000005 272.6 Q51.760000000000005 252.08 70 254.36 Q89.38 253.22 89.38 273.74 Q79.12 264.62 70 266.9 Q59.74 264.62 50.620000000000005 272.6Z\" fill=\"#4A3528\"/><circle cx=\"63.16\" cy=\"277.16\" r=\"2.508\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"76.84\" cy=\"277.16\" r=\"2.508\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M65.44 285.14 Q70 289.7 74.56 285.14\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"57.46\" cy=\"285.14\" rx=\"5.13\" ry=\"3.1919999999999997\" fill=\"#FFB3A7\" stroke=\"none\"/><ellipse cx=\"82.53999999999999\" cy=\"285.14\" rx=\"5.13\" ry=\"3.1919999999999997\" fill=\"#FFB3A7\" stroke=\"none\"/></g><g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M210.62 331.88 Q209.48 297.68 230 295.4 Q250.52 297.68 249.38 331.88Z\" fill=\"#00979A\"/><circle cx=\"230\" cy=\"274.88\" r=\"19.38\" fill=\"#FFDFC4\"/><path d=\"M210.62 272.6 Q211.76 252.08 230 254.36 Q249.38 253.22 249.38 273.74 Q239.12 264.62 230 266.9 Q219.74 264.62 210.62 272.6Z\" fill=\"#2B2118\"/><circle cx=\"223.16\" cy=\"277.16\" r=\"2.508\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"236.84\" cy=\"277.16\" r=\"2.508\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M225.44 285.14 Q230 289.7 234.56 285.14\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"217.46\" cy=\"285.14\" rx=\"5.13\" ry=\"3.1919999999999997\" fill=\"#FFB3A7\" stroke=\"none\"/><ellipse cx=\"242.54\" cy=\"285.14\" rx=\"5.13\" ry=\"3.1919999999999997\" fill=\"#FFB3A7\" stroke=\"none\"/></g>\n<path d=\"M0 372 Q150 352 300 372 L300 400 L0 400Z\" fill=\"#1E2742\"/>\n<g fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2.2\"><ellipse cx=\"52\" cy=\"160\" rx=\"6.3\" ry=\"4.95\" transform=\"rotate(-18 52 160)\"/><path d=\"M57.85 158.2 L57.85 142 Q64.6 144.7 63.7 151.9\" fill=\"none\" stroke-linecap=\"round\"/></g><path d=\"M252 237.6 C 242.4 228.8 247.2 220.8 252 226.4 C 256.8 220.8 261.6 228.8 252 237.6Z\" fill=\"#FFB3C7\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><defs><filter id=\"gr-n2-03\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n2-03)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FDE7E2\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N2</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n2-10":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#FFF3C4\"/><text x=\"140\" y=\"64\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"33\" font-weight=\"800\" fill=\"#33302B\"><tspan x=\"140\" dy=\"0\">容疑者Xの献身</tspan></text><text x=\"140\" y=\"92\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"11\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#B08968\">SUSPECT X</text>\n<path d=\"M46 130.65 Q47.7 138.3 55.35 140 Q47.7 141.7 46 149.35 Q44.3 141.7 36.65 140 Q44.3 138.3 46 130.65Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M254 143.6 C 244.4 134.8 249.2 126.8 254 132.4 C 258.8 126.8 263.6 134.8 254 143.6Z\" fill=\"#FFB3C7\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n<g transform=\"rotate(-4 145 238)\" stroke=\"#33302B\" stroke-width=\"3\" stroke-linejoin=\"round\">\n<rect x=\"58\" y=\"168\" width=\"174\" height=\"128\" rx=\"10\" fill=\"#FFFDF8\"/>\n<path d=\"M58 178 L145 248 L232 178 M58 288 L122 228 M232 288 L168 228\" fill=\"none\"/>\n<rect x=\"196\" y=\"182\" width=\"26\" height=\"32\" rx=\"3\" fill=\"#DFF3FA\"/></g>\n<path d=\"M209 201.04 C 200.36 193.12 204.68 185.92 209 190.96 C 213.32 185.92 217.64 193.12 209 201.04Z\" fill=\"#E4573D\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n<text x=\"128\" y=\"262\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"72\" font-weight=\"800\" fill=\"#E4573D\" transform=\"rotate(-6 128 240)\">X</text>\n<g stroke=\"#33302B\" stroke-width=\"3\" stroke-linejoin=\"round\"><circle cx=\"216\" cy=\"300\" r=\"34\" fill=\"#BFE3F2\" opacity=\".75\"/><circle cx=\"216\" cy=\"300\" r=\"34\" fill=\"none\"/><path d=\"M240 326 l30 30\" stroke-linecap=\"round\" stroke-width=\"11\" stroke=\"#B08968\"/><path d=\"M240 326 l30 30\" stroke-linecap=\"round\"/></g>\n<text x=\"52\" y=\"352\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"16\" font-weight=\"700\" fill=\"#B08968\" transform=\"rotate(-4 52 352)\">x² + y² = ?</text>\n<path d=\"M52 291.75 Q53.5 298.5 60.25 300 Q53.5 301.5 52 308.25 Q50.5 301.5 43.75 300 Q50.5 298.5 52 291.75Z\" fill=\"#FFB3C7\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><defs><filter id=\"gr-n2-10\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n2-10)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FDE7E2\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N2</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n2-13":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"300\" height=\"400\" fill=\"#F2706B\"/>\n<text x=\"146\" y=\"58\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"37\" font-weight=\"800\" letter-spacing=\"3\" fill=\"#FFE9A8\">蜜蜂と遠雷</text>\n<text x=\"146\" y=\"86\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"12.5\" font-weight=\"700\" letter-spacing=\"4\" fill=\"#FFF3E2\">HONEYBEE &amp; THUNDER</text>\n<g fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2.2\"><ellipse cx=\"38\" cy=\"128\" rx=\"7\" ry=\"5.5\" transform=\"rotate(-18 38 128)\"/><path d=\"M44.5 126 L44.5 108 Q52 111 51 119\" fill=\"none\" stroke-linecap=\"round\"/></g><g fill=\"#FFF3E2\" stroke=\"#33302B\" stroke-width=\"2.2\"><ellipse cx=\"262\" cy=\"118\" rx=\"5.95\" ry=\"4.675\" transform=\"rotate(-18 262 118)\"/><path d=\"M267.525 116.3 L267.525 101 Q273.9 103.55 273.05 110.35\" fill=\"none\" stroke-linecap=\"round\"/></g>\n<path d=\"M250 150 l-9 20 h8 l-7 18 17 -24 h-9 l8 -14Z\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n<path d=\"M44 290.1 Q45.8 298.2 53.9 300 Q45.8 301.8 44 309.9 Q42.2 301.8 34.1 300 Q42.2 298.2 44 290.1Z\" fill=\"#FFF3E2\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M52 174.3 C 41.2 164.4 46.6 155.4 52 161.7 C 57.4 155.4 62.8 164.4 52 174.3Z\" fill=\"#FFD1C2\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><circle cx=\"224\" cy=\"228\" r=\"42\" fill=\"#FFC93C\" stroke=\"#33302B\" stroke-width=\"3.2\"/><circle cx=\"209.8672575837461\" cy=\"271.49610866964304\" r=\"42\" fill=\"#FFC93C\" stroke=\"#33302B\" stroke-width=\"3.2\"/><circle cx=\"172.8672575837461\" cy=\"298.37818220584137\" r=\"42\" fill=\"#FFC93C\" stroke=\"#33302B\" stroke-width=\"3.2\"/><circle cx=\"127.1327424162539\" cy=\"298.37818220584137\" r=\"42\" fill=\"#FFC93C\" stroke=\"#33302B\" stroke-width=\"3.2\"/><circle cx=\"90.1327424162539\" cy=\"271.49610866964304\" r=\"42\" fill=\"#FFC93C\" stroke=\"#33302B\" stroke-width=\"3.2\"/><circle cx=\"76\" cy=\"228\" r=\"42\" fill=\"#FFC93C\" stroke=\"#33302B\" stroke-width=\"3.2\"/><circle cx=\"90.13274241625389\" cy=\"184.503891330357\" r=\"42\" fill=\"#FFC93C\" stroke=\"#33302B\" stroke-width=\"3.2\"/><circle cx=\"127.13274241625388\" cy=\"157.62181779415863\" r=\"42\" fill=\"#FFC93C\" stroke=\"#33302B\" stroke-width=\"3.2\"/><circle cx=\"172.8672575837461\" cy=\"157.62181779415863\" r=\"42\" fill=\"#FFC93C\" stroke=\"#33302B\" stroke-width=\"3.2\"/><circle cx=\"209.8672575837461\" cy=\"184.50389133035696\" r=\"42\" fill=\"#FFC93C\" stroke=\"#33302B\" stroke-width=\"3.2\"/>\n<ellipse cx=\"102\" cy=\"196\" rx=\"30\" ry=\"17\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"3\" transform=\"rotate(-32 102 196)\"/><ellipse cx=\"198\" cy=\"196\" rx=\"30\" ry=\"17\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"3\" transform=\"rotate(32 198 196)\"/>\n<circle cx=\"150\" cy=\"228\" r=\"63\" fill=\"#FFD94D\" stroke=\"#33302B\" stroke-width=\"3.6\"/><path d=\"M96 196 q54 -20 108 0 l0 17 q-54 -18 -108 0Z\" fill=\"#33302B\"/><path d=\"M92 252 q58 20 116 0 l-4 19 q-54 17 -108 0Z\" fill=\"#33302B\"/>\n<path d=\"M132 168 q-6 -20 -20 -26 M168 168 q6 -20 20 -26\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"3.4\" stroke-linecap=\"round\"/><circle cx=\"110\" cy=\"140\" r=\"6.5\" fill=\"#F2706B\" stroke=\"#33302B\" stroke-width=\"2.6\"/><circle cx=\"190\" cy=\"140\" r=\"6.5\" fill=\"#F2706B\" stroke=\"#33302B\" stroke-width=\"2.6\"/>\n<circle cx=\"128\" cy=\"226\" r=\"6\" fill=\"#33302B\"/><circle cx=\"172\" cy=\"226\" r=\"6\" fill=\"#33302B\"/><circle cx=\"130\" cy=\"224\" r=\"2\" fill=\"#FFFDF8\"/><circle cx=\"174\" cy=\"224\" r=\"2\" fill=\"#FFFDF8\"/><path d=\"M140 242 q10 8 20 0\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"3.2\" stroke-linecap=\"round\"/><ellipse cx=\"112\" cy=\"240\" rx=\"9\" ry=\"5.5\" fill=\"#FF9E8A\"/><ellipse cx=\"188\" cy=\"240\" rx=\"9\" ry=\"5.5\" fill=\"#FF9E8A\"/><defs><filter id=\"gr-n2-13\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n2-13)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FDE7E2\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N2</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n2-15":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#2E3A5E\"/><path d=\"M0 302 Q75 288 150 302 T300 296 L300 400 L0 400Z\" fill=\"#7C5CBF\"/>\n<path d=\"M44 132.2 L46.275 137.725 L51.8 138.05 L47.25 141.95 L48.875 147.15 L44 143.9 L39.125 147.15 L40.75 141.95 L36.2 138.05 L41.725 137.725Z\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M96 190 L97.75 194.25 L102 194.5 L98.5 197.5 L99.75 201.5 L96 199 L92.25 201.5 L93.5 197.5 L90 194.5 L94.25 194.25Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M262 218.8 L264.1 223.9 L269.2 224.2 L265 227.8 L266.5 232.6 L262 229.6 L257.5 232.6 L259 227.8 L254.8 224.2 L259.9 223.9Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M52 230.3 Q53.4 236.6 59.7 238 Q53.4 239.4 52 245.7 Q50.6 239.4 44.3 238 Q50.6 236.6 52 230.3Z\" fill=\"#FFB3C7\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text x=\"140\" y=\"66\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"42\" font-weight=\"800\" fill=\"#FFE9A8\"><tspan x=\"140\" dy=\"0\">流浪の月</tspan></text><text x=\"140\" y=\"94\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"10\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#C9B8E8\">WANDERING MOON</text>\n<g stroke=\"#33302B\" stroke-width=\"2.8\" stroke-linejoin=\"round\"><circle cx=\"196\" cy=\"188\" r=\"52\" fill=\"#FFE9A8\"/><circle cx=\"176\" cy=\"172\" r=\"9\" fill=\"#F2D98C\" stroke=\"none\"/><circle cx=\"216\" cy=\"206\" r=\"7\" fill=\"#F2D98C\" stroke=\"none\"/>\n<circle cx=\"184\" cy=\"188\" r=\"3.2\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"208\" cy=\"188\" r=\"3.2\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M188 202 q8 6 16 0\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"172\" cy=\"200\" rx=\"7\" ry=\"4\" fill=\"#FFB3A7\" stroke=\"none\"/><ellipse cx=\"220\" cy=\"200\" rx=\"7\" ry=\"4\" fill=\"#FFB3A7\" stroke=\"none\"/></g>\n<path d=\"M30 400 Q90 330 150 322 Q220 314 300 348 L300 400Z\" fill=\"#5B4A8A\" opacity=\".7\"/>\n<g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M78.28 322.72 Q77.12 287.92 98 285.6 Q118.88 287.92 117.72 322.72Z\" fill=\"#FF8FA3\"/><circle cx=\"98\" cy=\"264.72\" r=\"19.72\" fill=\"#FFDFC4\"/><path d=\"M78.28 262.4 Q79.44 241.52 98 243.84 Q117.72 242.68 117.72 263.56 Q107.28 254.28 98 256.6 Q87.56 254.28 78.28 262.4Z\" fill=\"#4A3528\"/><circle cx=\"91.04\" cy=\"267.04\" r=\"2.552\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"104.96\" cy=\"267.04\" r=\"2.552\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M93.36 275.16 Q98 279.8 102.64 275.16\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"85.24\" cy=\"275.16\" rx=\"5.22\" ry=\"3.2479999999999998\" fill=\"#FFB3A7\" stroke=\"none\"/><ellipse cx=\"110.76\" cy=\"275.16\" rx=\"5.22\" ry=\"3.2479999999999998\" fill=\"#FFB3A7\" stroke=\"none\"/></g>\n<g stroke=\"#33302B\" stroke-width=\"2.7\" stroke-linejoin=\"round\"><rect x=\"138\" y=\"312\" width=\"42\" height=\"34\" rx=\"7\" fill=\"#F2C48D\"/><path d=\"M150 312 q9-14 18 0 M138 328 h42\" fill=\"none\"/><circle cx=\"148\" cy=\"350\" r=\"5\" fill=\"#4A4458\"/><circle cx=\"170\" cy=\"350\" r=\"5\" fill=\"#4A4458\"/></g>\n<path d=\"M216 305.6 C 206.4 296.8 211.2 288.8 216 294.4 C 220.8 288.8 225.6 296.8 216 305.6Z\" fill=\"#FFB3C7\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><defs><filter id=\"gr-n2-15\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n2-15)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#FDE7E2\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N2</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n1-01":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#FBE7E4\"/><g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linecap=\"round\"><circle cx=\"46\" cy=\"120\" r=\"14.45\" fill=\"#FFD93B\"/><line x1=\"65.55\" y1=\"120\" x2=\"71.5\" y2=\"120\"/><line x1=\"59.823937572197\" y1=\"133.823937572197\" x2=\"64.03122292025697\" y2=\"138.03122292025697\"/><line x1=\"46\" y1=\"139.55\" x2=\"46\" y2=\"145.5\"/><line x1=\"32.176062427803\" y1=\"133.823937572197\" x2=\"27.96877707974304\" y2=\"138.03122292025697\"/><line x1=\"26.45\" y1=\"120\" x2=\"20.5\" y2=\"120\"/><line x1=\"32.17606242780299\" y1=\"106.176062427803\" x2=\"27.968777079743035\" y2=\"101.96877707974303\"/><line x1=\"45.99999999999999\" y1=\"100.45\" x2=\"45.99999999999999\" y2=\"94.5\"/><line x1=\"59.823937572196996\" y1=\"106.17606242780299\" x2=\"64.03122292025695\" y2=\"101.96877707974303\"/><circle cx=\"40.9\" cy=\"118.3\" r=\"1.7\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"51.1\" cy=\"118.3\" r=\"1.7\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M41.75 123.4 Q46 126.8 50.25 123.4\" fill=\"none\"/></g><path d=\"M224.5 156 Q221.5 145.5 233.5 144.75 Q238 136.5 247 139.5 Q256 136.5 259 145.5 Q268 147 263.5 156Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M52 291.2 Q53.6 298.4 60.8 300 Q53.6 301.6 52 308.8 Q50.4 301.6 43.2 300 Q50.4 298.4 52 291.2Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text x=\"140\" y=\"74\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"42\" font-weight=\"800\" fill=\"#8E2434\"><tspan x=\"140\" dy=\"0\">嫌われる</tspan><tspan x=\"140\" dy=\"52.5\">勇気</tspan></text><text x=\"140\" y=\"138\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"9\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#C98A92\">COURAGE TO BE DISLIKED</text>\n<g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M124.5 301 Q123 256 150 253 Q177 256 175.5 301Z\" fill=\"#C73E54\"/><circle cx=\"150\" cy=\"226\" r=\"25.5\" fill=\"#FFDFC4\"/><path d=\"M124.5 223 Q126 196 150 199 Q175.5 197.5 175.5 224.5 Q162 212.5 150 215.5 Q136.5 212.5 124.5 223Z\" fill=\"#4A3528\"/><circle cx=\"141\" cy=\"229\" r=\"3.3000000000000003\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"159\" cy=\"229\" r=\"3.3000000000000003\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M144 239.5 Q150 245.5 156 239.5\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"133.5\" cy=\"239.5\" rx=\"6.75\" ry=\"4.199999999999999\" fill=\"#FFB3A7\" stroke=\"none\"/><ellipse cx=\"166.5\" cy=\"239.5\" rx=\"6.75\" ry=\"4.199999999999999\" fill=\"#FFB3A7\" stroke=\"none\"/></g>\n<path d=\"M84 220.3 C 73.2 210.4 78.6 201.4 84 207.7 C 89.4 201.4 94.8 210.4 84 220.3Z\" fill=\"#FFB3C7\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M222 211.25 C 213 203 217.5 195.5 222 200.75 C 226.5 195.5 231 203 222 211.25Z\" fill=\"#FF8FA3\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M226 282.65 Q227.7 290.3 235.35 292 Q227.7 293.7 226 301.35 Q224.3 293.7 216.65 292 Q224.3 290.3 226 282.65Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><g stroke=\"#33302B\" stroke-width=\"2.3\"><ellipse cx=\"75.9\" cy=\"344\" rx=\"8.1\" ry=\"6.3\" fill=\"#FFB3C7\" transform=\"rotate(0 75.9 344)\"/><ellipse cx=\"69.05926824431198\" cy=\"353.415459511322\" rx=\"8.1\" ry=\"6.3\" fill=\"#FFB3C7\" transform=\"rotate(72 69.05926824431198 353.415459511322)\"/><ellipse cx=\"57.99073175568802\" cy=\"349.8190739976955\" rx=\"8.1\" ry=\"6.3\" fill=\"#FFB3C7\" transform=\"rotate(144 57.99073175568802 349.8190739976955)\"/><ellipse cx=\"57.99073175568802\" cy=\"338.18092600230455\" rx=\"8.1\" ry=\"6.3\" fill=\"#FFB3C7\" transform=\"rotate(216 57.99073175568802 338.18092600230455)\"/><ellipse cx=\"69.05926824431198\" cy=\"334.584540488678\" rx=\"8.1\" ry=\"6.3\" fill=\"#FFB3C7\" transform=\"rotate(288 69.05926824431198 334.584540488678)\"/><circle cx=\"66\" cy=\"344\" r=\"6.3\" fill=\"#FFD93B\"/></g><g stroke=\"#33302B\" stroke-width=\"2.3\"><ellipse cx=\"246.8\" cy=\"350\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFD93B\" transform=\"rotate(0 246.8 350)\"/><ellipse cx=\"240.71934955049954\" cy=\"358.36929734339736\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFD93B\" transform=\"rotate(72 240.71934955049954 358.36929734339736)\"/><ellipse cx=\"230.88065044950045\" cy=\"355.17251022017376\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFD93B\" transform=\"rotate(144 230.88065044950045 355.17251022017376)\"/><ellipse cx=\"230.88065044950045\" cy=\"344.82748977982624\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFD93B\" transform=\"rotate(216 230.88065044950045 344.82748977982624)\"/><ellipse cx=\"240.71934955049954\" cy=\"341.63070265660264\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFD93B\" transform=\"rotate(288 240.71934955049954 341.63070265660264)\"/><circle cx=\"238\" cy=\"350\" r=\"5.6000000000000005\" fill=\"#FF8FA3\"/></g><defs><filter id=\"gr-n1-01\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n1-01)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#E6F2FB\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N1</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n1-04":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#2B2B3A\"/><path d=\"M262.7 93.2 A19.95 19.95 0 1 0 262.7 126.8 A15.75 15.75 0 1 1 262.7 93.2Z\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M46 142.8 L48.1 147.9 L53.2 148.2 L49 151.8 L50.5 156.6 L46 153.6 L41.5 156.6 L43 151.8 L38.8 148.2 L43.9 147.9Z\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M84 234 L85.75 238.25 L90 238.5 L86.5 241.5 L87.75 245.5 L84 243 L80.25 245.5 L81.5 241.5 L78 238.5 L82.25 238.25Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M258 243.4 L259.925 248.075 L264.6 248.35 L260.75 251.65 L262.125 256.05 L258 253.3 L253.875 256.05 L255.25 251.65 L251.4 248.35 L256.075 248.075Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\n<text x=\"140\" y=\"80\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"44\" font-weight=\"800\" fill=\"#E8E0F5\"><tspan x=\"140\" dy=\"0\">人間失格</tspan></text><text x=\"140\" y=\"112\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"10\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#9A92B8\">NO LONGER HUMAN</text>\n<g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M125.35 312.9 Q123.9 269.4 150 266.5 Q176.1 269.4 174.65 312.9Z\" fill=\"#4A4458\"/><circle cx=\"150\" cy=\"240.4\" r=\"24.65\" fill=\"#F2E4D8\"/><path d=\"M125.35 237.5 Q126.8 211.4 150 214.3 Q174.65 212.85 174.65 238.95 Q161.6 227.35 150 230.25 Q136.95 227.35 125.35 237.5Z\" fill=\"#1E1E28\"/><circle cx=\"141.3\" cy=\"243.3\" r=\"3.19\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"158.7\" cy=\"243.3\" r=\"3.19\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M144.2 253.45 Q150 259.25 155.8 253.45\" fill=\"none\" stroke-linecap=\"round\"/><ellipse cx=\"134.05\" cy=\"253.45\" rx=\"6.5249999999999995\" ry=\"4.06\" fill=\"#FFB3A7\" stroke=\"none\"/><ellipse cx=\"165.95\" cy=\"253.45\" rx=\"6.5249999999999995\" ry=\"4.06\" fill=\"#FFB3A7\" stroke=\"none\"/></g>\n<path d=\"M104 218 q46 26 92 0 l-6 44 q-40 18-80 0Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.6\"/>\n<circle cx=\"128\" cy=\"238\" r=\"3.2\" fill=\"#33302B\"/><circle cx=\"172\" cy=\"238\" r=\"3.2\" fill=\"#33302B\"/><path d=\"M136 254 q14 8 28 0\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"2.6\" stroke-linecap=\"round\"/>\n<path d=\"M0 374 Q150 354 300 374 L300 400 L0 400Z\" fill=\"#1E1E28\"/><path d=\"M66 322.3 Q67.4 328.6 73.7 330 Q67.4 331.4 66 337.7 Q64.6 331.4 58.3 330 Q64.6 328.6 66 322.3Z\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><defs><filter id=\"gr-n1-04\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n1-04)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#E6F2FB\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N1</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n1-05":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#FFF8EC\"/>\n<text x=\"140\" y=\"70\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"40\" font-weight=\"800\" fill=\"#8E2434\"><tspan x=\"140\" dy=\"0\">メモの魔力</tspan></text><text x=\"140\" y=\"100\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"10\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#C98A92\">THE MAGIC OF MEMOS</text>\n<rect x=\"34\" y=\"86\" width=\"232\" height=\"272\" rx=\"16\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.6\"/><path d=\"M34 128 L266 128 M150 86 L150 128\" stroke=\"#33302B\" stroke-width=\"2\" opacity=\"0.35\"/><g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path d=\"M150 190.2 Q122.8 176.6 99 186.8 L99 241.2 Q124.5 231 150 242.9 Q175.5 231 201 241.2 L201 186.8 Q177.2 176.6 150 190.2Z\" fill=\"#FFC518\"/><path d=\"M150 190.2 L150 242.9\" fill=\"none\"/><path d=\"M112.6 200.4 Q129.6 193.6 139.8 198.7 M160.2 198.7 Q172.1 193.6 187.4 200.4\" fill=\"none\" opacity=\"0.6\"/></g>\n<path d=\"M196 150 l34 34 M230 150 l-8 26 l-26-8Z\" fill=\"#F2A65A\" stroke=\"#33302B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/>\n<path d=\"M92 148.1 Q93.8 156.2 101.9 158 Q93.8 159.8 92 167.9 Q90.2 159.8 82.1 158 Q90.2 156.2 92 148.1Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M216 272.65 Q217.7 280.3 225.35 282 Q217.7 283.7 216 291.35 Q214.3 283.7 206.65 282 Q214.3 280.3 216 272.65Z\" fill=\"#FFB3C7\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M96 293.6 C 86.4 284.8 91.2 276.8 96 282.4 C 100.8 276.8 105.6 284.8 96 293.6Z\" fill=\"#FF8FA3\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M150 290.4 L152.8 297.2 L159.6 297.6 L154 302.4 L156 308.8 L150 304.8 L144 308.8 L146 302.4 L140.4 297.6 L147.2 297.2Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><defs><filter id=\"gr-n1-05\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n1-05)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#E6F2FB\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N1</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n1-13":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#BFE3F2\"/><path d=\"M33.900000000000006 134.8 Q30.5 122.9 44.1 122.05 Q49.2 112.7 59.4 116.1 Q69.6 112.7 73 122.9 Q83.2 124.6 78.1 134.8Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M225.8 123.6 Q223 113.8 234.2 113.1 Q238.4 105.4 246.8 108.2 Q255.2 105.4 258 113.8 Q266.4 115.2 262.2 123.6Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linecap=\"round\"><circle cx=\"150\" cy=\"150\" r=\"15.3\" fill=\"#FFD93B\"/><line x1=\"170.7\" y1=\"150\" x2=\"177\" y2=\"150\"/><line x1=\"164.63711037056154\" y1=\"164.63711037056154\" x2=\"169.0918830920368\" y2=\"169.09188309203677\"/><line x1=\"150\" y1=\"170.7\" x2=\"150\" y2=\"177\"/><line x1=\"135.36288962943846\" y1=\"164.63711037056154\" x2=\"130.90811690796323\" y2=\"169.0918830920368\"/><line x1=\"129.3\" y1=\"150\" x2=\"123\" y2=\"150\"/><line x1=\"135.36288962943846\" y1=\"135.36288962943846\" x2=\"130.9081169079632\" y2=\"130.90811690796323\"/><line x1=\"150\" y1=\"129.3\" x2=\"150\" y2=\"123\"/><line x1=\"164.63711037056154\" y1=\"135.36288962943846\" x2=\"169.09188309203677\" y2=\"130.9081169079632\"/><circle cx=\"144.6\" cy=\"148.2\" r=\"1.8\" fill=\"#33302B\" stroke=\"none\"/><circle cx=\"155.4\" cy=\"148.2\" r=\"1.8\" fill=\"#33302B\" stroke=\"none\"/><path d=\"M145.5 153.6 Q150 157.2 154.5 153.6\" fill=\"none\"/></g>\n<text x=\"140\" y=\"70\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"36\" font-weight=\"800\" fill=\"#2E5E7E\"><tspan x=\"140\" dy=\"0\">雨上がりの</tspan><tspan x=\"140\" dy=\"45\">駅前書店</tspan></text><text x=\"140\" y=\"138\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"9\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#7FA8C9\">BOOKSHOP AFTER THE RAIN</text>\n<g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><rect x=\"100.6\" y=\"250.6\" width=\"98.8\" height=\"76\" fill=\"#FFF3D6\"/><path d=\"M87.30000000000001 250.6 L150 201.2 L212.7 250.6Z\" fill=\"#C73E54\"/><rect x=\"134.8\" y=\"284.8\" width=\"30.4\" height=\"41.8\" fill=\"#B08968\"/><rect x=\"110.1\" y=\"267.7\" width=\"22.799999999999997\" height=\"22.799999999999997\" fill=\"#BFE3F2\"/><rect x=\"169\" y=\"267.7\" width=\"22.799999999999997\" height=\"22.799999999999997\" fill=\"#BFE3F2\"/></g><g stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"><path d=\"M150 286 Q134 278 120 284 L120 316 Q135 310 150 317 Q165 310 180 316 L180 284 Q166 278 150 286Z\" fill=\"#00979A\"/><path d=\"M150 286 L150 317\" fill=\"none\"/><path d=\"M128 292 Q138 288 144 291 M156 291 Q163 288 172 292\" fill=\"none\" opacity=\"0.6\"/></g>\n<g stroke=\"#5B8DEF\" stroke-width=\"2.4000000000000004\" stroke-linecap=\"round\"><line x1=\"44.8\" y1=\"330\" x2=\"40.8\" y2=\"339.6\"/><line x1=\"57.6\" y1=\"336.4\" x2=\"53.6\" y2=\"346\"/><line x1=\"70.4\" y1=\"330\" x2=\"66.4\" y2=\"339.6\"/><line x1=\"83.2\" y1=\"336.4\" x2=\"79.2\" y2=\"346\"/><line x1=\"51.2\" y1=\"347.6\" x2=\"47.2\" y2=\"357.2\"/><line x1=\"64\" y1=\"354\" x2=\"60\" y2=\"363.6\"/><line x1=\"76.8\" y1=\"347.6\" x2=\"72.8\" y2=\"357.2\"/></g><g stroke=\"#5B8DEF\" stroke-width=\"2.4000000000000004\" stroke-linecap=\"round\"><line x1=\"218.8\" y1=\"330\" x2=\"214.8\" y2=\"339.6\"/><line x1=\"231.6\" y1=\"336.4\" x2=\"227.6\" y2=\"346\"/><line x1=\"244.4\" y1=\"330\" x2=\"240.4\" y2=\"339.6\"/><line x1=\"257.2\" y1=\"336.4\" x2=\"253.2\" y2=\"346\"/><line x1=\"225.2\" y1=\"347.6\" x2=\"221.2\" y2=\"357.2\"/><line x1=\"238\" y1=\"354\" x2=\"234\" y2=\"363.6\"/><line x1=\"250.8\" y1=\"347.6\" x2=\"246.8\" y2=\"357.2\"/></g><path d=\"M84 205.75 Q85.5 212.5 92.25 214 Q85.5 215.5 84 222.25 Q82.5 215.5 75.75 214 Q82.5 212.5 84 205.75Z\" fill=\"#FFC518\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M220 201.75 Q221.5 208.5 228.25 210 Q221.5 211.5 220 218.25 Q218.5 211.5 211.75 210 Q218.5 208.5 220 201.75Z\" fill=\"#FFB3C7\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><g stroke=\"#33302B\" stroke-width=\"2.3\"><ellipse cx=\"74.8\" cy=\"372\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFB3C7\" transform=\"rotate(0 74.8 372)\"/><ellipse cx=\"68.71934955049954\" cy=\"380.36929734339736\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFB3C7\" transform=\"rotate(72 68.71934955049954 380.36929734339736)\"/><ellipse cx=\"58.880650449500465\" cy=\"377.17251022017376\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFB3C7\" transform=\"rotate(144 58.880650449500465 377.17251022017376)\"/><ellipse cx=\"58.880650449500465\" cy=\"366.82748977982624\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFB3C7\" transform=\"rotate(216 58.880650449500465 366.82748977982624)\"/><ellipse cx=\"68.71934955049953\" cy=\"363.63070265660264\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFB3C7\" transform=\"rotate(288 68.71934955049953 363.63070265660264)\"/><circle cx=\"66\" cy=\"372\" r=\"5.6000000000000005\" fill=\"#FFD93B\"/></g><g stroke=\"#33302B\" stroke-width=\"2.3\"><ellipse cx=\"246.8\" cy=\"372\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFD93B\" transform=\"rotate(0 246.8 372)\"/><ellipse cx=\"240.71934955049954\" cy=\"380.36929734339736\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFD93B\" transform=\"rotate(72 240.71934955049954 380.36929734339736)\"/><ellipse cx=\"230.88065044950045\" cy=\"377.17251022017376\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFD93B\" transform=\"rotate(144 230.88065044950045 377.17251022017376)\"/><ellipse cx=\"230.88065044950045\" cy=\"366.82748977982624\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFD93B\" transform=\"rotate(216 230.88065044950045 366.82748977982624)\"/><ellipse cx=\"240.71934955049954\" cy=\"363.63070265660264\" rx=\"7.2\" ry=\"5.6000000000000005\" fill=\"#FFD93B\" transform=\"rotate(288 240.71934955049954 363.63070265660264)\"/><circle cx=\"238\" cy=\"372\" r=\"5.6000000000000005\" fill=\"#FF8FA3\"/></g><defs><filter id=\"gr-n1-13\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n1-13)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#E6F2FB\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N1</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>","n1-18":"<svg viewBox=\"0 0 300 400\" preserveAspectRatio=\"xMidYMid slice\" role=\"img\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"300\" height=\"400\" fill=\"#3B2E5E\"/><path d=\"M261.3 88.8 A18.05 18.05 0 1 0 261.3 119.2 A14.25 14.25 0 1 1 261.3 88.8Z\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/><path d=\"M46 132.8 L48.1 137.9 L53.2 138.2 L49 141.8 L50.5 146.6 L46 143.6 L41.5 146.6 L43 141.8 L38.8 138.2 L43.9 137.9Z\" fill=\"#FFE9A8\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M76 254 L77.75 258.25 L82 258.5 L78.5 261.5 L79.75 265.5 L76 263 L72.25 265.5 L73.5 261.5 L70 258.5 L74.25 258.25Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><path d=\"M240 277.2 Q241.6 284.4 248.8 286 Q241.6 287.6 240 294.8 Q238.4 287.6 231.2 286 Q238.4 284.4 240 277.2Z\" fill=\"#FFB3C7\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n<text x=\"140\" y=\"80\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"40\" font-weight=\"800\" fill=\"#FFE9A8\"><tspan x=\"140\" dy=\"0\">記憶を売る店</tspan></text><text x=\"140\" y=\"112\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"8\" font-weight=\"700\" letter-spacing=\"2.5\" fill=\"#C9B8E8\">THE SHOP THAT SELLS MEMORIES</text>\n<g stroke=\"#33302B\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><rect x=\"103.19999999999999\" y=\"241.2\" width=\"93.60000000000001\" height=\"72\" fill=\"#5B4A8A\"/><path d=\"M90.6 241.2 L150 194.4 L209.4 241.2Z\" fill=\"#2B2118\"/><rect x=\"135.6\" y=\"273.6\" width=\"28.8\" height=\"39.6\" fill=\"#B08968\"/><rect x=\"112.19999999999999\" y=\"257.4\" width=\"21.6\" height=\"21.6\" fill=\"#BFE3F2\"/><rect x=\"168\" y=\"257.4\" width=\"21.6\" height=\"21.6\" fill=\"#BFE3F2\"/></g>\n<circle cx=\"150\" cy=\"286\" r=\"30\" fill=\"#BFE3F2\" stroke=\"#33302B\" stroke-width=\"2.6\" opacity=\".92\"/>\n<path d=\"M138 267.2 Q139.6 274.4 146.8 276 Q139.6 277.6 138 284.8 Q136.4 277.6 129.2 276 Q136.4 274.4 138 267.2Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M162 298.9 C 153.6 291.2 157.8 284.2 162 289.1 C 166.2 284.2 170.4 291.2 162 298.9Z\" fill=\"#FF8FA3\" stroke=\"#33302B\" stroke-width=\"2.4\" stroke-linejoin=\"round\"/>\n<path d=\"M120 212 L106 254 L156 216Z\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><ellipse cx=\"150\" cy=\"176\" rx=\"74\" ry=\"44\" fill=\"#FFFDF8\" stroke=\"#33302B\" stroke-width=\"2.6\"/><text x=\"150\" y=\"178\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"24\" font-weight=\"800\" fill=\"#4A3A6E\"><tspan x=\"150\" dy=\"0\">思い出</tspan></text><defs><filter id=\"gr-n1-18\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"2\" seed=\"7\" stitchTiles=\"stitch\"/><feColorMatrix type=\"matrix\" values=\"0 0 0 0 0.2 0 0 0 0 0.15 0 0 0 0 0.1 0 0 0 0.5 0\"/></filter></defs><rect width=\"300\" height=\"400\" filter=\"url(#gr-n1-18)\" opacity=\"0.05\"/><g transform=\"rotate(3 262 30)\"><rect x=\"238\" y=\"17\" width=\"46\" height=\"25\" rx=\"12.5\" fill=\"#E6F2FB\" stroke=\"#33302B\" stroke-width=\"2.4\"/><text x=\"261\" y=\"35\" text-anchor=\"middle\" font-family=\"'Hiragino Maru Gothic ProN','M PLUS Rounded 1c','Noto Sans JP',sans-serif\" font-size=\"14\" font-weight=\"800\" fill=\"#33302B\">N1</text></g><g><circle cx=\"266\" cy=\"364\" r=\"21\" fill=\"#FDF6EC\" stroke=\"#33302B\" stroke-width=\"2.6\"/><g transform=\"translate(266 364)\"><path d=\"M0 -10 Q-3 -17 -9 -18 Q-8 -11 0 -10Z\" fill=\"#A8D86E\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M0 -10 Q3 -18 10 -19 Q9 -11 0 -10Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M-13 11 Q-15 -7 0 -10 Q15 -7 13 11 Q7 15 0 15 Q-7 15 -13 11Z\" fill=\"#7FB539\" stroke=\"#33302B\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><ellipse cx=\"0\" cy=\"3\" rx=\"8.5\" ry=\"7.5\" fill=\"#FFF3DC\"/><circle cx=\"-3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><circle cx=\"3\" cy=\"2\" r=\"1.4\" fill=\"#33302B\"/><path d=\"M-2.5 5.5 Q0 7.5 2.5 5.5\" fill=\"none\" stroke=\"#33302B\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><ellipse cx=\"-6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/><ellipse cx=\"6\" cy=\"5\" rx=\"2\" ry=\"1.3\" fill=\"#FFB3A7\" opacity=\"0.85\"/></g></g></svg>"},
  ROT_CARDS: [
    {label:{my:"နေ့စဉ်စကားလုံး",en:"Word of the day"},title:"図書館（としょかん）",sub:{my:"library · စာကြည့်တိုက်",en:"library"}},
    {label:{my:"Grammar အချက်",en:"Grammar point"},title:"〜てしまう",sub:{my:"宿題を忘れてしまった。· မေ့သွားမိတယ်",en:"宿題を忘れてしまった。· I ended up forgetting"}},
    {label:{my:"Kanji မှတ်နည်း",en:"Kanji မှတ်နည်း"},title:"休 = 人 + 木",sub:{my:"လူ သစ်ပင်အောက် နားနေတာ = အနားယူတယ်",en:"လူ သစ်ပင်အောက် နားနေတာ = အနားယူတယ်"}}
  ],
  homeTab: "Random", homeRandom: null, rotIndex: 0, rotTimer: null,

  shuffledHome(arr){ const a=arr.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; },

  initHomeDesign(){
    if(!document.getElementById("homeStoryGrid")) return;
    this.homeRandom=this.shuffledHome(this.HOME_STORY_POOL).slice(0,4);
    const study=document.getElementById("heroStudyBtn"), stories=document.getElementById("heroStoriesBtn");
    if(study) study.addEventListener("click",()=>{ const g=document.querySelector(".level-grid"); if(g) g.scrollIntoView({behavior:"smooth",block:"center"}); });
    if(stories) stories.addEventListener("click",()=>this.showReadingView());
    const see=document.getElementById("homeStoriesSeeAll");
    if(see) see.addEventListener("click",()=>this.openReadingTarget(
      this.homeTab==="Novel Series" ? w=>w.openSeriesAll() :
      this.homeTab==="Random" ? w=>w.goHome() : w=>w.openAllLevel(this.homeTab.toLowerCase())));
    const sh=document.getElementById("homeShadowSeeAll");
    if(sh) sh.addEventListener("click",()=>this.showShadowingView());
    const rot=document.getElementById("rotCard");
    if(rot){ rot.addEventListener("click",()=>this.nextRotCard(true));
      rot.addEventListener("mouseenter",()=>this.stopRotTimer());
      rot.addEventListener("mouseleave",()=>this.startRotTimer()); }
    this.renderHomeDesign(); this.startRotTimer(); this.initReveal(); this.loadRandomRotCards();
  },


  pickRandom(arr, avoidKey){
    if(!arr || !arr.length) return null;
    let last=""; try{ last=localStorage.getItem(avoidKey)||""; }catch(e){}
    let item=arr[Math.floor(Math.random()*arr.length)];
    for(let i=0;i<8 && arr.length>1;i++){
      const key=String(item.title||item.kanji||item.Grammar||JSON.stringify(item));
      if(key!==last) break;
      item=arr[Math.floor(Math.random()*arr.length)];
    }
    try{ localStorage.setItem(avoidKey,String(item.title||item.kanji||item.Grammar||"")); }catch(e){}
    return item;
  },
  async loadRandomRotCards(){
    const get=async u=>{ const r=await fetch(u); if(!r.ok) throw 0; return r.json(); };
    const ri=n=>Math.floor(Math.random()*n);
    try{ // Word: random N5/N4 lesson
      const lv=Math.random()<0.5?["n5",25]:["n4",25];
      const num=lv[0]==="n5"?ri(25)+1:ri(25)+26;
      const d=await get(`data/${lv[0]}/vocab/lesson${String(num).padStart(2,"0")}.json`);
      const words=(d.sections||[]).flatMap(x=>x.vocab||[]).filter(v=>v.kanji&&v.meaning_burmese);
      const v=this.pickRandom(words.map(w=>({title:w.kanji,...w})),"rotWord");
      if(v) this.ROT_CARDS[0]={label:{my:"နေ့စဉ်စကားလုံး",en:"Word of the day"},
        title:v.hiragana&&v.hiragana!==v.kanji?`${v.kanji}（${v.hiragana}）`:v.kanji,
        sub:{my:v.meaning_burmese,en:v.meaning_burmese}};
    }catch(e){}
    try{ // Grammar: random level
      const files=["data/n5/grammar.json","data/n4/grammar.json","data/n3/grammar.json","data/n2/grammar.json","data/n1/grammar/grammar.json"];
      const d=await get(files[ri(files.length)]);
      const items=(Array.isArray(d)?d:[]).filter(g=>g.Grammar);
      const g=this.pickRandom(items.map(x=>({title:x.Grammar,...x})),"rotGrammar");
      if(g){ const mm=g["မြန်မာဘာသာပြန်"]||"", ex=g["Example Sentence (Japanese)"]||"";
        this.ROT_CARDS[1]={label:{my:"Grammar အချက်",en:"Grammar point"},title:g.Grammar,
          sub:{my:[ex,mm].filter(Boolean).join(" · "),en:[ex,mm].filter(Boolean).join(" · ")}}; }
    }catch(e){}
    try{ // Kanji: random level, mnemonic always Burmese
      const files=["data/n5/kanji.json","data/n4/kanji.json","data/n3/kanji.json"];
      const d=await get(files[ri(files.length)]);
      const cards=(d.weeks||[]).flatMap(w=>w.cards||[]).filter(k=>k.kanji&&k.mnemonic);
      const k=this.pickRandom(cards.map(x=>({title:x.kanji,...x})),"rotKanji");
      if(k) this.ROT_CARDS[2]={label:{my:"Kanji မှတ်နည်း",en:"Kanji မှတ်နည်း"},
        title:k.meaning?`${k.kanji} · ${k.meaning}`:k.kanji,
        sub:{my:k.mnemonic,en:k.mnemonic}};
    }catch(e){}
    this.renderRotCard();
  },
  startRotTimer(){ this.stopRotTimer(); if(this.reducedMotion()) return;
    this.rotTimer=setInterval(()=>this.nextRotCard(false),3500); },
  stopRotTimer(){ if(this.rotTimer){clearInterval(this.rotTimer);this.rotTimer=null;} },
  nextRotCard(manual){
    const fade=document.getElementById("rotFade"); if(!fade) return;
    fade.classList.add("out");
    setTimeout(()=>{ this.rotIndex=(this.rotIndex+1)%this.ROT_CARDS.length; this.renderRotCard(); fade.classList.remove("out"); }, manual?180:320);
    if(manual) this.startRotTimer();
  },
  renderRotCard(){
    const c=this.ROT_CARDS[this.rotIndex], lang=this.state.lang;
    const l=document.getElementById("rotLabel"),t=document.getElementById("rotTitle"),s=document.getElementById("rotSub"),d=document.getElementById("rotDots");
    if(!l) return;
    const useLang=this.rotIndex===2?"my":lang; l.textContent=c.label[useLang]; t.textContent=c.title; s.textContent=c.sub[useLang];
    d.innerHTML=this.ROT_CARDS.map((_,i)=>'<i class="'+(i===this.rotIndex?"on":"")+'"></i>').join("");
  },

  openReadingTarget(fn){
    this.showReadingView();
    const frame=this.dom.readingFrame; let tries=0;
    const attempt=()=>{ try{ const w=frame.contentWindow;
      if(w && typeof w.openStory==="function" && typeof w.goHome==="function"){
        fn(w); setTimeout(()=>{ try{fn(w);}catch(e){} },1800); return; } }catch(e){}
      if(++tries<40) setTimeout(attempt,250); };
    setTimeout(attempt,60);
  },

  renderHomeDesign(){
    if(!document.getElementById("homeStoryGrid")) return;
    if(!this.homeRandom) this.homeRandom=this.shuffledHome(this.HOME_STORY_POOL).slice(0,4);
    this.renderRotCard();
    const tabs=document.getElementById("homeStoryTabs");
    const names=["Random","N5","N4","N3","N2","N1","Novel Series"];
    tabs.innerHTML="";
    names.forEach(name=>{
      const b=document.createElement("button"); b.type="button";
      b.className="story-tab"+(name===this.homeTab?" on":"");
      b.textContent=name==="Random"?this.t("random"):name==="Novel Series"?this.t("novelSeries"):name;
      b.addEventListener("click",()=>{this.homeTab=name;this.renderHomeDesign();});
      tabs.appendChild(b);
    });
    const sh=document.createElement("button"); sh.type="button"; sh.className="story-tab shuffle";
    sh.textContent="⟳ "+this.t("shuffleStories");
    sh.addEventListener("click",()=>{this.homeRandom=this.shuffledHome(this.HOME_STORY_POOL).slice(0,4);this.homeTab="Random";this.renderHomeDesign();});
    tabs.appendChild(sh);

    const grid=document.getElementById("homeStoryGrid"); grid.innerHTML="";
    const addCard=(cover,lv,ja,en,onclick)=>{
      const b=document.createElement("button"); b.type="button"; b.className="home-story reveal";
      const art=cover.startsWith("<svg")?cover:'<img src="'+cover+'" alt="" loading="lazy">';
      b.innerHTML='<span class="hs-cover">'+art+'<span class="hs-pill">'+lv+'</span></span><b>'+this.esc(ja)+'</b><span class="hs-en">'+this.esc(en)+'</span>';
      b.addEventListener("click",onclick); grid.appendChild(b);
    };
    const svgCover=id=>this.HOME_COVERS[id]||this.HOME_COVERS["n5-01"];
    if(this.homeTab==="Random"){
      this.homeRandom.forEach(s=>addCard(svgCover(s[0]),s[1],s[2],s[3],
        ()=>this.openReadingTarget(w=>w.openStory(s[0],"home"))));
    } else if(this.homeTab==="Novel Series"){
      this.HOME_NOVELS.forEach(n=>addCard("cover-series-"+n[0]+".jpg","N1",n[1],n[2]+" · "+this.t("chapters5"),
        ()=>this.openReadingTarget(w=>w.openSeries(n[0]))));
    } else {
      this.HOME_STORIES[this.homeTab].slice(0,4).forEach(s=>addCard(svgCover(s[0]),this.homeTab,s[1],s[2],
        ()=>this.openReadingTarget(w=>w.openStory(s[0],"home"))));
    }
    const list=document.getElementById("homeShadowList"); list.innerHTML="";
    this.SHADOW_FALLBACK_VIDEOS.slice(0,4).forEach(v=>{
      const m=v.title.match(/Ep\.(\d+)/), ep=m?("Ep."+m[1]+" · "):"";
      const clean=v.title.replace(/Japanese Listening Practice.*$/,"").trim();
      const b=document.createElement("button"); b.type="button"; b.className="home-shadow reveal";
      b.innerHTML='<span class="hsh-thumb"><img src="'+this.esc(v.thumb)+'" alt="" loading="lazy"><span class="hsh-play">▶</span>'+(m?'<span class="hsh-ep">EP '+m[1]+'</span>':"")+'</span><span class="hsh-text"><b>'+this.esc(clean)+'</b><span>'+ep+'Listening N3–N2</span></span><span class="hsh-go">▶</span>';
      b.addEventListener("click",()=>{ this.showShadowingView(); this.openShadowVideo(v.id,v.title); });
      list.appendChild(b);
    });
    this.initReveal();
  },

  initReveal(){
    const els=document.querySelectorAll("#viewHome .reveal:not(.in), #viewHome .level-card:not(.in), #viewHome .home-sec-head:not(.in)");
    if(this.reducedMotion() || !("IntersectionObserver" in window)){ els.forEach(e=>e.classList.add("in")); return; }
    if(!this._revealIO){ this._revealIO=new IntersectionObserver(es=>{
      es.forEach((e,i)=>{ if(e.isIntersecting){ e.target.style.transitionDelay=(Math.min(i,6)*70)+"ms";
        e.target.classList.add("in"); this._revealIO.unobserve(e.target); } });
    },{threshold:.12}); }
    els.forEach(e=>this._revealIO.observe(e));
  }
});

document.addEventListener("DOMContentLoaded", () => APP.init());
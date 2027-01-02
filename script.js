/**
 * YomiBako MM
 * Supports: N2 & N3 (Vocab, Kanji from single/multi JSONs, and Day-segmented Grammar)
 */

const APP = {
  AVAILABLE_SKILLS: {
    n5: ["kanji", "vocab", "grammar"], n4: ["kanji", "vocab", "grammar"],
    n3: ["kanji", "vocab", "grammar"],
    n2: ["vocab", "kanji", "grammar"],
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
      videosLoaded: false, videoId: "", title: "", lines: [],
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
    document.querySelectorAll(".lang-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.lang === this.state.lang);
    });
    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = this.t(el.dataset.i18n);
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
      content: this.dom.viewContent, reading: this.dom.viewReading, shadowing: this.dom.viewShadowing, settings: this.dom.viewSettings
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
    if (frame && !frame.getAttribute("src")) frame.setAttribute("src", frame.dataset.src);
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

  bindEvents() {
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
        btn.addEventListener("click", () => this.openContentView(this.state.skill, { book: books[i] }));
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
    { id: "tVNF4gWoDHU", title: "友達って必要？Japanese Listening Practice N3・N2レベル【中級】Ep.754", thumb: "https://i.ytimg.com/vi/tVNF4gWoDHU/hqdefault.jpg" },
    { id: "noeWBLBSp-U", title: "クリスマスについて話そう！ Japanese Listening Practice N3・N2レベル【中級】Ep.753", thumb: "https://i.ytimg.com/vi/noeWBLBSp-U/hqdefault.jpg" },
    { id: "jaN4cpFYHWo", title: "夢や目標について話そう！ Japanese Listening Practice N3・N2レベル【中級】Ep.752", thumb: "https://i.ytimg.com/vi/jaN4cpFYHWo/hqdefault.jpg" },
    { id: "bbV9AnA6muA", title: "食べることについて話そう😋Japanese Listening Practice N3・N2レベル【中級】Ep.751", thumb: "https://i.ytimg.com/vi/bbV9AnA6muA/hqdefault.jpg" },
    { id: "BuUoRUQZn2g", title: "日本人はなぜ本音を言わない？ Japanese Listening Practice N3・N2レベル【中級】Ep.750", thumb: "https://i.ytimg.com/vi/BuUoRUQZn2g/hqdefault.jpg" },
    { id: "qybUttdE1qo", title: "日本の12月ってこんな感じ❄️ Japanese Listening Practice N3・N2レベル【中級】Ep.749", thumb: "https://i.ytimg.com/vi/qybUttdE1qo/hqdefault.jpg" },
    { id: "GcG2m6duubg", title: "外国にあこがれる理由Japanese Listening Practice N3・N2レベル【中級】Ep.748", thumb: "https://i.ytimg.com/vi/GcG2m6duubg/hqdefault.jpg" },
    { id: "8cl_QtWEeb4", title: "日本語で1時間、日常についておしゃべりしよう！ Japanese Listening Practice N3・N2レベル【中級】Ep.747", thumb: "https://i.ytimg.com/vi/8cl_QtWEeb4/hqdefault.jpg" },
    { id: "mEXFG-imvOw", title: "仕事がある日の朝のルーティーン Japanese Listening Practice N3・N2レベル【中級】Ep.746", thumb: "https://i.ytimg.com/vi/mEXFG-imvOw/hqdefault.jpg" },
    { id: "JO90VpiBcbo", title: "日本語学習で大切な考え方5つ📚 Japanese Listening Practice N3・N2レベル【中級】Ep.745", thumb: "https://i.ytimg.com/vi/JO90VpiBcbo/hqdefault.jpg" },
    { id: "2xLImLhGzv0", title: "ふるさと・家について話そう！ Japanese Listening Practice N3・N2レベル【中級】Ep.744", thumb: "https://i.ytimg.com/vi/2xLImLhGzv0/hqdefault.jpg" },
    { id: "zqgTMeR46Ck", title: "週末、何した？日本語で話そう😊 Japanese Listening Practice N3・N2レベル【中級】Ep.743", thumb: "https://i.ytimg.com/vi/zqgTMeR46Ck/hqdefault.jpg" },
    { id: "EC-rIOJmkqE", title: "友達について話そう！大人になると友達も変わる？Japanese Listening Practice N3・N2レベル【中級】Ep.742", thumb: "https://i.ytimg.com/vi/EC-rIOJmkqE/hqdefault.jpg" },
    { id: "u063lo9BRjM", title: "日本の11月ってこんな感じ！秋の果物、動物、自然 Japanese Listening Practice N3・N2レベル【中級】Ep.741", thumb: "https://i.ytimg.com/vi/u063lo9BRjM/hqdefault.jpg" },
    { id: "3auz1PtBQ1g", title: "会話が上手な人の特徴５つ Japanese Listening Practice N3・N2レベル【中級】Ep.740", thumb: "https://i.ytimg.com/vi/3auz1PtBQ1g/hqdefault.jpg" },
    { id: "ISzQgEqcJwI", title: "日本人の話し方４つの特徴 Japanese Listening Practice N3・N2レベル【中級】Ep.680", thumb: "https://i.ytimg.com/vi/ISzQgEqcJwI/hqdefault.jpg" },
    { id: "_JM8kVLWDLA", title: "朝のルーティーンについて- Japanese Listening Practice【中級】", thumb: "https://i.ytimg.com/vi/_JM8kVLWDLA/hqdefault.jpg" }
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
    this.state.shadow.videosLoaded = true;
    status.textContent = "";
    const grid = document.getElementById("shadowVideoGrid");
    grid.innerHTML = "";
    videos.forEach(video => {
      const btn = document.createElement("button");
      btn.className = "shadow-video-card";
      btn.type = "button";
      btn.innerHTML =
        '<span class="shadow-thumb"><img src="' + this.esc(video.thumb) +
        '" alt="" loading="lazy" /></span>' +
        '<span class="shadow-video-title">' + this.esc(video.title) + "</span>";
      btn.addEventListener("click", () => this.openShadowVideo(video.id, video.title));
      grid.appendChild(btn);
    });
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
      try {
        const res = await fetch("/api/captions?v=" + encodeURIComponent(videoId));
        data = await res.json().catch(() => null);
        if (!res.ok) errorCode = (data && data.error && data.error.code) || "upstream";
      } catch (e) { errorCode = "upstream"; }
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
    const CHUNK = 20;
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
      sh.player.loadVideoById(videoId);
      sh.player.setPlaybackRate(sh.speed);
      return;
    }
    if (sh.player) return; // still initialising; onReady loads current video
    sh.player = new window.YT.Player("shadowPlayerMount", {
      videoId,
      playerVars: { rel: 0, playsinline: 1, cc_load_policy: 0 },
      events: {
        onReady: (e) => {
          sh.playerReady = true;
          e.target.setPlaybackRate(sh.speed);
          if (sh.videoId && sh.videoId !== videoId) e.target.loadVideoById(sh.videoId);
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
      activeEl.scrollIntoView({
        block: "center",
        behavior: this.reducedMotion() ? "auto" : "smooth"
      });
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
  ROT_CARDS: [
    {label:{my:"နေ့စဉ်စကားလုံး",en:"Word of the day"},title:"図書館（としょかん）",sub:{my:"library · စာကြည့်တိုက်",en:"library"}},
    {label:{my:"Grammar အချက်",en:"Grammar point"},title:"〜てしまう",sub:{my:"宿題を忘れてしまった。· မေ့သွားမိတယ်",en:"宿題を忘れてしまった。· I ended up forgetting"}},
    {label:{my:"Kanji မှတ်နည်း",en:"Kanji mnemonic"},title:"休 = 人 + 木",sub:{my:"လူ သစ်ပင်အောက် နားနေတာ = အနားယူတယ်",en:"A person resting by a tree = to rest"}}
  ],
  homeTab: "Random", homeRandom: null, rotIndex: 0, rotTimer: null,

  shuffledHome(arr){ const a=arr.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; },

  initHomeDesign(){
    if(!document.getElementById("homeStoryGrid")) return;
    this.homeRandom=this.shuffledHome(this.HOME_STORY_POOL).slice(0,5);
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
    this.renderHomeDesign(); this.startRotTimer(); this.initReveal();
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
    l.textContent=c.label[lang]; t.textContent=c.title; s.textContent=c.sub[lang];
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
    if(!this.homeRandom) this.homeRandom=this.shuffledHome(this.HOME_STORY_POOL).slice(0,5);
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
    sh.addEventListener("click",()=>{this.homeRandom=this.shuffledHome(this.HOME_STORY_POOL).slice(0,5);this.homeTab="Random";this.renderHomeDesign();});
    tabs.appendChild(sh);

    const grid=document.getElementById("homeStoryGrid"); grid.innerHTML="";
    const addCard=(img,lv,ja,en,onclick)=>{
      const b=document.createElement("button"); b.type="button"; b.className="home-story reveal";
      b.innerHTML='<span class="hs-cover"><img src="'+img+'" alt="" loading="lazy"><span class="hs-pill">'+lv+'</span></span><b>'+this.esc(ja)+'</b><span class="hs-en">'+this.esc(en)+'</span>';
      b.addEventListener("click",onclick); grid.appendChild(b);
    };
    if(this.homeTab==="Random"){
      this.homeRandom.forEach(s=>addCard("cover-story-"+s[0]+".jpg",s[1],s[2],s[3],
        ()=>this.openReadingTarget(w=>w.openStory(s[0],"home"))));
    } else if(this.homeTab==="Novel Series"){
      this.HOME_NOVELS.forEach(n=>addCard("cover-series-"+n[0]+".jpg","N1",n[1],n[2]+" · "+this.t("chapters5"),
        ()=>this.openReadingTarget(w=>w.openSeries(n[0]))));
    } else {
      this.HOME_STORIES[this.homeTab].forEach(s=>addCard("cover-story-"+s[0]+".jpg",this.homeTab,s[1],s[2],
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
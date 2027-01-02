"use strict";

// GET /api/videos
// Latest Bite Size Japanese + NihongoDekita Podcast uploads for the Shadowing list, from the
// channel RSS feed (no API key needed). Falls back to two known videos
// if the feed cannot be read.
//   { videos: [{ id, title, thumb, published }] }

const CHANNELS = [
  { id: "UCc8QJqwkWe9RcKYZTY2Ezuw", name: "Bite Size Japanese" },
  { id: "UCL2NYF_7eCmGqR1EGtWkfBw", name: "NihongoDekita Podcast",
    keep: /Ep\.|Japanese Listening|日本語リスニング|日本語ポッドキャスト|日本語Podcast/i },
  { id: "UCauyM-A8JIJ9NQcw5_jF00Q", name: "Haru no Nihongo" },
  { id: "UCYplMQuf0KfXROLzagRadDA", name: "FujiのJapanese Podcast" },
  { id: "UC2FXl-ZsuWkuCrapSziP21Q", name: "ほのぼの Honobono Japanese Podcast" },
  { id: "UClnn3a7Uc2tmJtqsILGDwEw", name: "Emma:)Japanese" },
  { id: "UCOmG4qAPlxdRRqg2HAij8-Q", name: "TAKI Talks Japanese" },
  { id: "UC8dWfySP_cKDMFj6aFfQbFA", name: "YUYUの日本語Podcast" },
  { id: "UCMNVKIaw8hV8ln3dDE5z-hA", name: "Daily Japanese with Naoko" },
  { id: "UCLTnevjNtp2u7K_qZQLAoyQ", name: "Bloomy Talk" },
  { id: "UC4DEFeTCWPYgdoEax9r4lMA", name: "RIRI Japanese Podcast" },
  { id: "UCcXRoIFst_pk5bcvT0ejQ2A", name: "Urara's Japanese Podcast" }
,
  { id: "UC_NROu3WWx1KZ7tNl275F7A", name: "Speak Japanese Naturally PODCAST" }
];
const FALLBACK = [
  {
    id: "o_9dWkRPYC0",
    title: "年末年始とお正月にすること　#52 | 日本語ポッドキャスト",
    thumb: "https://i.ytimg.com/vi/o_9dWkRPYC0/hqdefault.jpg",
    published: "", channel: "Speak Japanese Naturally PODCAST"
  },
  {
    id: "UFFOjORhNao",
    title: "日本人がよく使う「適当」ってどんな意味？🇯🇵｜Urara's Japanese Podcast　＃8",
    thumb: "https://i.ytimg.com/vi/UFFOjORhNao/hqdefault.jpg",
    published: "2026-12-07T07:48:19+00:00", channel: "Urara's Japanese Podcast"
  },
  {
    id: "tzhKbAjU9Fg",
    title: "今年はこんな年でした🔥日本の年末年始について話そう！日本語Podcast #73",
    thumb: "https://i.ytimg.com/vi/tzhKbAjU9Fg/hqdefault.jpg",
    published: "2026-12-30T14:06:10+00:00", channel: "RIRI Japanese Podcast"
  },
  {
    id: "52nDCYXXsiY",
    title: "【Ep.39】日本の職場で信頼をつくる７つの行動",
    thumb: "https://i.ytimg.com/vi/52nDCYXXsiY/hqdefault.jpg",
    published: "2026-12-13T10:00:35+00:00", channel: "Bloomy Talk"
  },
  {
    id: "5g6NvfVGH70",
    title: "The Emotional Ups and Downs 😺😿My Recent Story【Japanese comprehensible input】",
    thumb: "https://i.ytimg.com/vi/5g6NvfVGH70/hqdefault.jpg",
    published: "", channel: "Daily Japanese with Naoko"
  },
  {
    id: "yf4pyowtqq4",
    title: "日本人の使う「じゃん」って何？教科書では学べない8つの使い方 / Why Do Japanese People Say “JAN”? 8 Ways to Use It Naturally",
    thumb: "https://i.ytimg.com/vi/yf4pyowtqq4/hqdefault.jpg",
    published: "", channel: "YUYUの日本語Podcast"
  },
  {
    id: "lmAjNPEKAPE",
    title: "日本語が上手になる人の3つの特徴 | 3 Things Successful Japanese Learners Do | Japanese Listening",
    thumb: "https://i.ytimg.com/vi/lmAjNPEKAPE/hqdefault.jpg",
    published: "2026-10-17T10:30:15+00:00", channel: "TAKI Talks Japanese"
  },
  {
    id: "DZkbryle0Eg",
    title: "If you're going through a long, dark night | Japanese Podcast",
    thumb: "https://i.ytimg.com/vi/DZkbryle0Eg/hqdefault.jpg",
    published: "2026-12-31T12:11:47+00:00", channel: "Emma:)Japanese"
  },
  {
    id: "lANzLg-WyDA",
    title: "日本の年末｜日本人は何をする？🎍🍜｜Japanese Podcast",
    thumb: "https://i.ytimg.com/vi/lANzLg-WyDA/hqdefault.jpg",
    published: "", channel: "ほのぼの Honobono Japanese Podcast"
  },
  {
    id: "bwqnsi4vglA",
    title: "日本人は年末どう過ごす？ / How Japanese people sepend the year-end【日本語聴解】",
    thumb: "https://i.ytimg.com/vi/bwqnsi4vglA/hqdefault.jpg",
    published: "", channel: "FujiのJapanese Podcast"
  },
  {
    id: "s-2MbSApaOY",
    title: "2026年はどんな一年だった？仕事や生活を振り返る｜日本語ポッドキャスト、N2～N1聴解【中級、上級】",
    thumb: "https://i.ytimg.com/vi/s-2MbSApaOY/hqdefault.jpg",
    published: "2026-12-30T10:00:24+00:00", channel: "Haru no Nihongo"
  },
  {
    id: "-rQ8XNrD7r8",
    title: "2027年の干支と2026年の本音振り返り｜Happy New Year 2027! Zodiac & Honest 2026 Recap Ep.33 [Japanese Listening N3]",
    thumb: "https://i.ytimg.com/vi/-rQ8XNrD7r8/hqdefault.jpg",
    published: "2027-01-01T11:00:08+00:00", channel: "NihongoDekita Podcast"
  },
  {
    id: "_PidWJCha9k",
    title: "日本の年末年始とお正月の過ごし方｜How Japanese People Celebrate New Year's Ep.31 [Japanese Listening N4-N3]",
    thumb: "https://i.ytimg.com/vi/_PidWJCha9k/hqdefault.jpg",
    published: "2026-12-28T11:00:28+00:00", channel: "NihongoDekita Podcast"
  },
  {
    id: "KxSv1Qj1jUE",
    title: "勉強せずに日本語が上手になる方法5選｜How to Study Japanese Without Studying (Immersion Tips) Ep.30 [日本語ポッドキャスト N4-N3]",
    thumb: "https://i.ytimg.com/vi/KxSv1Qj1jUE/hqdefault.jpg",
    published: "2026-12-25T11:00:06+00:00", channel: "NihongoDekita Podcast"
  },
  {
    id: "ONySQhlg4Tc",
    title: "日本のクリスマスはバレンタインみたい？｜Christmas in Japan: KFC, Cake & Dating Culture Ep.28 [Japanese Listening N4-N3]",
    thumb: "https://i.ytimg.com/vi/ONySQhlg4Tc/hqdefault.jpg",
    published: "2026-12-21T11:00:26+00:00", channel: "NihongoDekita Podcast"
  },
  {
    id: "tVNF4gWoDHU",
    title: "友達って必要？Japanese Listening Practice N3・N2レベル【中級】Ep.754",
    thumb: "https://i.ytimg.com/vi/tVNF4gWoDHU/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "noeWBLBSp-U",
    title: "クリスマスについて話そう！ Japanese Listening Practice N3・N2レベル【中級】Ep.753",
    thumb: "https://i.ytimg.com/vi/noeWBLBSp-U/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "jaN4cpFYHWo",
    title: "夢や目標について話そう！ Japanese Listening Practice N3・N2レベル【中級】Ep.752",
    thumb: "https://i.ytimg.com/vi/jaN4cpFYHWo/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "bbV9AnA6muA",
    title: "食べることについて話そう😋Japanese Listening Practice N3・N2レベル【中級】Ep.751",
    thumb: "https://i.ytimg.com/vi/bbV9AnA6muA/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "BuUoRUQZn2g",
    title: "日本人はなぜ本音を言わない？ Japanese Listening Practice N3・N2レベル【中級】Ep.750",
    thumb: "https://i.ytimg.com/vi/BuUoRUQZn2g/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "qybUttdE1qo",
    title: "日本の12月ってこんな感じ❄️ Japanese Listening Practice N3・N2レベル【中級】Ep.749",
    thumb: "https://i.ytimg.com/vi/qybUttdE1qo/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "GcG2m6duubg",
    title: "外国にあこがれる理由Japanese Listening Practice N3・N2レベル【中級】Ep.748",
    thumb: "https://i.ytimg.com/vi/GcG2m6duubg/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "8cl_QtWEeb4",
    title: "日本語で1時間、日常についておしゃべりしよう！ Japanese Listening Practice N3・N2レベル【中級】Ep.747",
    thumb: "https://i.ytimg.com/vi/8cl_QtWEeb4/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "mEXFG-imvOw",
    title: "仕事がある日の朝のルーティーン Japanese Listening Practice N3・N2レベル【中級】Ep.746",
    thumb: "https://i.ytimg.com/vi/mEXFG-imvOw/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "JO90VpiBcbo",
    title: "日本語学習で大切な考え方5つ📚 Japanese Listening Practice N3・N2レベル【中級】Ep.745",
    thumb: "https://i.ytimg.com/vi/JO90VpiBcbo/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "2xLImLhGzv0",
    title: "ふるさと・家について話そう！ Japanese Listening Practice N3・N2レベル【中級】Ep.744",
    thumb: "https://i.ytimg.com/vi/2xLImLhGzv0/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "zqgTMeR46Ck",
    title: "週末、何した？日本語で話そう😊 Japanese Listening Practice N3・N2レベル【中級】Ep.743",
    thumb: "https://i.ytimg.com/vi/zqgTMeR46Ck/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "EC-rIOJmkqE",
    title: "友達について話そう！大人になると友達も変わる？Japanese Listening Practice N3・N2レベル【中級】Ep.742",
    thumb: "https://i.ytimg.com/vi/EC-rIOJmkqE/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "u063lo9BRjM",
    title: "日本の11月ってこんな感じ！秋の果物、動物、自然 Japanese Listening Practice N3・N2レベル【中級】Ep.741",
    thumb: "https://i.ytimg.com/vi/u063lo9BRjM/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "3auz1PtBQ1g",
    title: "会話が上手な人の特徴５つ Japanese Listening Practice N3・N2レベル【中級】Ep.740",
    thumb: "https://i.ytimg.com/vi/3auz1PtBQ1g/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "ISzQgEqcJwI",
    title: "日本人の話し方４つの特徴 Japanese Listening Practice N3・N2レベル【中級】Ep.680",
    thumb: "https://i.ytimg.com/vi/ISzQgEqcJwI/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  },
  {
    id: "_JM8kVLWDLA",
    title: "朝のルーティーンについて- Japanese Listening Practice【中級】",
    thumb: "https://i.ytimg.com/vi/_JM8kVLWDLA/hqdefault.jpg",
    published: "", channel: "Bite Size Japanese"
  }
];

function sendJson(res, status, body, cacheControl) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (cacheControl) res.setHeader("Cache-Control", cacheControl);
  res.end(JSON.stringify(body));
}

function decodeEntities(text) {
  return String(text || "")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => safeCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => safeCodePoint(parseInt(dec, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .trim();
}

function safeCodePoint(n) {
  try { return String.fromCodePoint(n); } catch (e) { return ""; }
}

function tagText(block, tag) {
  const m = block.match(new RegExp("<" + tag + "(?:\\s[^>]*)?>([\\s\\S]*?)</" + tag + ">"));
  return m ? decodeEntities(m[1].replace(/<!\[CDATA\[|\]\]>/g, "")) : "";
}

function parseRss(xml, limit) {
  const videos = [];
  const entryRe = /<entry>([\s\S]*?)<\/entry>/g;
  let m;
  while ((m = entryRe.exec(xml)) !== null && videos.length < (limit || 15)) {
    const block = m[1];
    const id = tagText(block, "yt:videoId");
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) continue;
    const thumbMatch = block.match(/<media:thumbnail[^>]*\burl="([^"]+)"/);
    videos.push({
      id,
      title: tagText(block, "title") || "Bite Size Japanese",
      thumb: thumbMatch ? decodeEntities(thumbMatch[1])
        : "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg",
      published: tagText(block, "published")
    });
  }
  return videos;
}

module.exports = async function handler(req, res) {
  if (req.method && req.method !== "GET") {
    return sendJson(res, 405,
      { error: { code: "method_not_allowed", message: "GET only." } }, "no-store");
  }
  try {
    const lists = await Promise.all(CHANNELS.map(async (ch) => {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      try {
        const feedRes = await fetch(
          "https://www.youtube.com/feeds/videos.xml?channel_id=" + ch.id, {
          headers: { "User-Agent": "Mozilla/5.0 (compatible; YomiBakoMM/1.0)" },
          signal: controller.signal
        });
        if (!feedRes.ok) throw new Error("rss " + feedRes.status);
        return parseRss(await feedRes.text(), 15)
          .filter(v => !ch.keep || ch.keep.test(v.title))
          .map(v => ({ ...v, title: v.title.replace(new RegExp("J"+"LPT\\s*","gi"), ""), channel: ch.name }));
      } catch (e) { return []; } finally { clearTimeout(timer); }
    }));
    const seen = new Set();
    const videos = lists.flat()
      .filter(v => !seen.has(v.id) && seen.add(v.id))
      .sort((a, b) => String(b.published).localeCompare(String(a.published)))
      .slice(0, 240);
    if (!videos.length) throw new Error("rss empty");
    return sendJson(res, 200, { videos },
      "public, s-maxage=3600, stale-while-revalidate=86400");
  } catch (e) {
    // The list must never be empty: serve the known videos instead.
    return sendJson(res, 200, { videos: FALLBACK, fallback: true },
      "public, s-maxage=300, stale-while-revalidate=3600");
  }
};

module.exports.parseRss = parseRss;
module.exports.FALLBACK = FALLBACK;

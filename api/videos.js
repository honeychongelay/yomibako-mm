"use strict";

// GET /api/videos
// Latest Bite Size Japanese uploads for the Shadowing list, from the
// channel RSS feed (no API key needed). Falls back to two known videos
// if the feed cannot be read.
//   { videos: [{ id, title, thumb, published }] }

const CHANNEL_ID = "UCc8QJqwkWe9RcKYZTY2Ezuw";
const RSS_URL =
  "https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL_ID;
const FALLBACK = [
  {
    id: "tVNF4gWoDHU",
    title: "友達って必要？Japanese Listening Practice N3・N2レベル【中級】Ep.754",
    thumb: "https://i.ytimg.com/vi/tVNF4gWoDHU/hqdefault.jpg",
    published: ""
  },
  {
    id: "noeWBLBSp-U",
    title: "クリスマスについて話そう！ Japanese Listening Practice N3・N2レベル【中級】Ep.753",
    thumb: "https://i.ytimg.com/vi/noeWBLBSp-U/hqdefault.jpg",
    published: ""
  },
  {
    id: "jaN4cpFYHWo",
    title: "夢や目標について話そう！ Japanese Listening Practice N3・N2レベル【中級】Ep.752",
    thumb: "https://i.ytimg.com/vi/jaN4cpFYHWo/hqdefault.jpg",
    published: ""
  },
  {
    id: "bbV9AnA6muA",
    title: "食べることについて話そう😋Japanese Listening Practice N3・N2レベル【中級】Ep.751",
    thumb: "https://i.ytimg.com/vi/bbV9AnA6muA/hqdefault.jpg",
    published: ""
  },
  {
    id: "BuUoRUQZn2g",
    title: "日本人はなぜ本音を言わない？ Japanese Listening Practice N3・N2レベル【中級】Ep.750",
    thumb: "https://i.ytimg.com/vi/BuUoRUQZn2g/hqdefault.jpg",
    published: ""
  },
  {
    id: "qybUttdE1qo",
    title: "日本の12月ってこんな感じ❄️ Japanese Listening Practice N3・N2レベル【中級】Ep.749",
    thumb: "https://i.ytimg.com/vi/qybUttdE1qo/hqdefault.jpg",
    published: ""
  },
  {
    id: "GcG2m6duubg",
    title: "外国にあこがれる理由Japanese Listening Practice N3・N2レベル【中級】Ep.748",
    thumb: "https://i.ytimg.com/vi/GcG2m6duubg/hqdefault.jpg",
    published: ""
  },
  {
    id: "8cl_QtWEeb4",
    title: "日本語で1時間、日常についておしゃべりしよう！ Japanese Listening Practice N3・N2レベル【中級】Ep.747",
    thumb: "https://i.ytimg.com/vi/8cl_QtWEeb4/hqdefault.jpg",
    published: ""
  },
  {
    id: "mEXFG-imvOw",
    title: "仕事がある日の朝のルーティーン Japanese Listening Practice N3・N2レベル【中級】Ep.746",
    thumb: "https://i.ytimg.com/vi/mEXFG-imvOw/hqdefault.jpg",
    published: ""
  },
  {
    id: "JO90VpiBcbo",
    title: "日本語学習で大切な考え方5つ📚 Japanese Listening Practice N3・N2レベル【中級】Ep.745",
    thumb: "https://i.ytimg.com/vi/JO90VpiBcbo/hqdefault.jpg",
    published: ""
  },
  {
    id: "2xLImLhGzv0",
    title: "ふるさと・家について話そう！ Japanese Listening Practice N3・N2レベル【中級】Ep.744",
    thumb: "https://i.ytimg.com/vi/2xLImLhGzv0/hqdefault.jpg",
    published: ""
  },
  {
    id: "zqgTMeR46Ck",
    title: "週末、何した？日本語で話そう😊 Japanese Listening Practice N3・N2レベル【中級】Ep.743",
    thumb: "https://i.ytimg.com/vi/zqgTMeR46Ck/hqdefault.jpg",
    published: ""
  },
  {
    id: "EC-rIOJmkqE",
    title: "友達について話そう！大人になると友達も変わる？Japanese Listening Practice N3・N2レベル【中級】Ep.742",
    thumb: "https://i.ytimg.com/vi/EC-rIOJmkqE/hqdefault.jpg",
    published: ""
  },
  {
    id: "u063lo9BRjM",
    title: "日本の11月ってこんな感じ！秋の果物、動物、自然 Japanese Listening Practice N3・N2レベル【中級】Ep.741",
    thumb: "https://i.ytimg.com/vi/u063lo9BRjM/hqdefault.jpg",
    published: ""
  },
  {
    id: "3auz1PtBQ1g",
    title: "会話が上手な人の特徴５つ Japanese Listening Practice N3・N2レベル【中級】Ep.740",
    thumb: "https://i.ytimg.com/vi/3auz1PtBQ1g/hqdefault.jpg",
    published: ""
  },
  {
    id: "ISzQgEqcJwI",
    title: "日本人の話し方４つの特徴 Japanese Listening Practice N3・N2レベル【中級】Ep.680",
    thumb: "https://i.ytimg.com/vi/ISzQgEqcJwI/hqdefault.jpg",
    published: ""
  },
  {
    id: "_JM8kVLWDLA",
    title: "朝のルーティーンについて- Japanese Listening Practice【中級】",
    thumb: "https://i.ytimg.com/vi/_JM8kVLWDLA/hqdefault.jpg",
    published: ""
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
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    let xml = "";
    try {
      const feedRes = await fetch(RSS_URL, {
        headers: { "User-Agent": "Mozilla/5.0 (compatible; YomiBakoMM/1.0)" },
        signal: controller.signal
      });
      if (!feedRes.ok) throw new Error("rss " + feedRes.status);
      xml = await feedRes.text();
    } finally {
      clearTimeout(timer);
    }
    const videos = parseRss(xml, 15);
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

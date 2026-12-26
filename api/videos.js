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
    id: "ISzQgEqcJwI",
    title: "日本人の話し方４つの特徴 Japanese Listening Practice N3・N2レベル【中級】Ep.680",
    thumb: "https://i.ytimg.com/vi/ISzQgEqcJwI/hqdefault.jpg",
    published: ""
  },
  {
    id: "_JM8kVLWDLA",
    title: "Bite Size Japanese",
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

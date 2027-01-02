"use strict";

// GET /api/captions?v=VIDEO_ID
// Returns Japanese caption lines for the Shadowing player:
//   { videoId, title, lang, auto, lines: [{ start, dur, text }] }
// start/dur are seconds. Errors: { error: { code, message } }
//
// Route (proven feasible): watch page -> INNERTUBE_API_KEY ->
// ANDROID-client player POST -> signed caption baseUrl -> srv3 XML.
// YouTube may block datacenter IPs (Vercel), so failures return a
// friendly code the UI can explain, and successes are CDN-cached.

const VIDEO_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const ANDROID_CLIENT_VERSION = "20.10.38";
const DESKTOP_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
  "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const ANDROID_UA =
  "com.google.android.youtube/" + ANDROID_CLIENT_VERSION +
  " (Linux; U; Android 11) gzip";

function sendJson(res, status, body, cacheControl) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (cacheControl) res.setHeader("Cache-Control", cacheControl);
  res.end(JSON.stringify(body));
}

function sendError(res, status, code, message) {
  sendJson(res, status, { error: { code, message } }, "no-store");
}

async function fetchWithTimeout(url, options, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms || 12000);
  try {
    return await fetch(url, Object.assign({}, options, { signal: controller.signal }));
  } finally {
    clearTimeout(timer);
  }
}

function decodeEntities(text) {
  return String(text || "")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => safeCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => safeCodePoint(parseInt(dec, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

function safeCodePoint(n) {
  try { return String.fromCodePoint(n); } catch (e) { return ""; }
}

function cleanCaptionText(raw) {
  return decodeEntities(String(raw || "").replace(/<[^>]*>/g, ""))
    .replace(/\s+/g, " ")
    .trim();
}

// srv3: <p t="1234" d="2500"><s>word</s> ...</p>  (t/d in ms)
// Also tolerate the older <text start="1.2" dur="2.5"> form.
function parseCaptionXml(xml) {
  const lines = [];
  const pRe = /<p\b([^>]*)>([\s\S]*?)<\/p>/g;
  let m;
  while ((m = pRe.exec(xml)) !== null) {
    const t = m[1].match(/\bt="(\d+)"/);
    if (!t) continue;
    const d = m[1].match(/\bd="(\d+)"/);
    const text = cleanCaptionText(m[2]);
    if (!text) continue;
    lines.push({
      start: Number(t[1]) / 1000,
      dur: d ? Number(d[1]) / 1000 : 0,
      text
    });
  }
  if (lines.length) return fillDurations(lines);
  const textRe = /<text\b[^>]*\bstart="([\d.]+)"[^>]*?(?:\bdur="([\d.]+)")?[^>]*>([\s\S]*?)<\/text>/g;
  while ((m = textRe.exec(xml)) !== null) {
    const text = cleanCaptionText(m[3]);
    if (!text) continue;
    lines.push({ start: Number(m[1]), dur: m[2] ? Number(m[2]) : 0, text });
  }
  return fillDurations(lines);
}

function fillDurations(lines) {
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].dur && lines[i + 1]) {
      lines[i].dur = Math.max(0, lines[i + 1].start - lines[i].start);
    }
  }
  return lines;
}

function pickJapaneseTrack(tracks) {
  if (!Array.isArray(tracks) || !tracks.length) return null;
  const ja = tracks.filter(t => t && typeof t.languageCode === "string" &&
    (t.languageCode === "ja" || t.languageCode.indexOf("ja-") === 0) && t.baseUrl);
  if (!ja.length) return null;
  // Manual Japanese first, then auto-generated (ASR).
  return ja.find(t => t.kind !== "asr") || ja[0];
}

async function fetchPlayer(videoId) {
  const watchRes = await fetchWithTimeout(
    "https://www.youtube.com/watch?v=" + encodeURIComponent(videoId) + "&hl=ja",
    { headers: { "User-Agent": DESKTOP_UA, "Accept-Language": "ja,en;q=0.8" } }
  );
  if (!watchRes.ok) {
    const err = new Error("watch page " + watchRes.status);
    err.code = watchRes.status === 429 || watchRes.status === 403 ? "youtube_blocked" : "upstream";
    throw err;
  }
  const html = await watchRes.text();
  const keyMatch = html.match(/"INNERTUBE_API_KEY":"([^"]+)"/) ||
    html.match(/INNERTUBE_API_KEY["']?\s*[:=]\s*["']([^"']+)["']/);
  if (!keyMatch) {
    const err = new Error("innertube key not found");
    err.code = "youtube_blocked";
    throw err;
  }
  const visitorMatch = html.match(/"visitorData":"([^"]+)"/);
  const client = {
    clientName: "ANDROID",
    clientVersion: ANDROID_CLIENT_VERSION,
    androidSdkVersion: 30,
    hl: "ja",
    gl: "JP",
    utcOffsetMinutes: 390
  };
  if (visitorMatch) client.visitorData = visitorMatch[1];
  const playerRes = await fetchWithTimeout(
    "https://www.youtube.com/youtubei/v1/player?key=" + encodeURIComponent(keyMatch[1]) +
      "&prettyPrint=false",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": ANDROID_UA,
        "X-YouTube-Client-Name": "3",
        "X-YouTube-Client-Version": ANDROID_CLIENT_VERSION
      },
      body: JSON.stringify({
        context: { client },
        videoId,
        playbackContext: {
          contentPlaybackContext: { html5Preference: "HTML5_PREF_WANTS" }
        },
        racyCheckOk: true,
        contentCheckOk: true
      })
    }
  );
  if (!playerRes.ok) {
    const err = new Error("player " + playerRes.status);
    err.code = playerRes.status === 429 || playerRes.status === 403 ? "youtube_blocked" : "upstream";
    throw err;
  }
  return playerRes.json();
}

module.exports = async function handler(req, res) {
  if (req.method && req.method !== "GET") {
    return sendError(res, 405, "method_not_allowed", "GET only.");
  }
  let videoId = "";
  try {
    const url = new URL(req.url || "", "https://yomibako-mm.vercel.app");
    videoId = url.searchParams.get("v") || "";
  } catch (e) { videoId = ""; }
  if (!VIDEO_ID_RE.test(videoId)) {
    return sendError(res, 400, "invalid_id", "That does not look like a YouTube video link.");
  }
  try {
    const player = await fetchPlayer(videoId);
    const status = player && player.playabilityStatus && player.playabilityStatus.status;
    const tracks = player && player.captions &&
      player.captions.playerCaptionsTracklistRenderer &&
      player.captions.playerCaptionsTracklistRenderer.captionTracks;
    const track = pickJapaneseTrack(tracks);
    if (!track) {
      if (status && status !== "OK") {
        return sendError(res, 502, "youtube_blocked",
          "Subtitles could not be loaded right now. Please try again later.");
      }
      return sendError(res, 404, "no_captions",
        "This video has no Japanese subtitles.");
    }
    let captionUrl = track.baseUrl;
    if (!/[?&]fmt=/.test(captionUrl)) {
      captionUrl += (captionUrl.indexOf("?") === -1 ? "?" : "&") + "fmt=srv3";
    }
    const capRes = await fetchWithTimeout(captionUrl, {
      headers: { "User-Agent": DESKTOP_UA }
    });
    if (!capRes.ok) {
      return sendError(res, 502, "youtube_blocked",
        "Subtitles could not be loaded right now. Please try again later.");
    }
    const lines = parseCaptionXml(await capRes.text());
    if (!lines.length) {
      return sendError(res, 404, "no_captions", "This video has no Japanese subtitles.");
    }
    const title = player.videoDetails && player.videoDetails.title
      ? String(player.videoDetails.title) : "";
    // YouTube auto-translated Myanmar track, aligned by start time.
    let my = null;
    try {
      const myRes = await fetchWithTimeout(captionUrl + "&tlang=my", {
        headers: { "User-Agent": DESKTOP_UA }
      });
      if (myRes.ok) {
        const myLines = parseCaptionXml(await myRes.text());
        if (myLines.length) {
          const byStart = new Map(myLines.map(l => [Math.round(l.start * 10), l.text]));
          my = lines.map((l, i) =>
            byStart.get(Math.round(l.start * 10)) ||
            (myLines[i] && Math.abs(myLines[i].start - l.start) < 1.5 ? myLines[i].text : ""));
          if (!my.some(t => t)) my = null;
        }
      }
    } catch (e) { my = null; }
    const payload = {
      videoId,
      title,
      lang: track.languageCode,
      auto: track.kind === "asr",
      lines
    };
    if (my) payload.my = my;
    return sendJson(res, 200, payload,
      "public, s-maxage=86400, stale-while-revalidate=604800");
  } catch (e) {
    if (e && e.code === "youtube_blocked") {
      return sendError(res, 502, "youtube_blocked",
        "Subtitles could not be loaded right now. Please try again later.");
    }
    return sendError(res, 502, "upstream",
      "Subtitles could not be loaded right now. Please try again later.");
  }
};

// Exported for local tests only; Vercel uses the default export above.
module.exports.parseCaptionXml = parseCaptionXml;
module.exports.pickJapaneseTrack = pickJapaneseTrack;
module.exports.decodeEntities = decodeEntities;

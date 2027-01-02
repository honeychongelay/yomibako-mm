"use strict";

// POST /api/translate  { lang: "my"|"en", texts: ["...", ...] }
// Returns { texts: [...] } aligned 1:1 with the input (Japanese -> lang).
// Primary: Microsoft Edge translate endpoint (no key, aligned array).
// Fallback: Google GTX. Direct browser GTX calls get 429 for many
// users, which left the Shadowing player without Myanmar subtitles.

const MAX_TEXTS = 60;
const MAX_CHARS = 12000;

function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(body));
}

async function fetchWithTimeout(url, options, ms) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms || 15000);
  try {
    return await fetch(url, Object.assign({}, options, { signal: controller.signal }));
  } finally {
    clearTimeout(timer);
  }
}

async function edgeTranslate(texts, lang) {
  const res = await fetchWithTimeout(
    "https://edge.microsoft.com/translate/translatetext?from=ja&to=" +
      encodeURIComponent(lang),
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0"
      },
      body: JSON.stringify(texts)
    }
  );
  if (!res.ok) throw new Error("edge " + res.status);
  const data = await res.json();
  if (!Array.isArray(data) || data.length !== texts.length) {
    throw new Error("edge shape");
  }
  return data.map(item =>
    item && item.translations && item.translations[0]
      ? String(item.translations[0].text || "")
      : "");
}

async function gtxTranslate(texts, lang) {
  const out = [];
  for (const text of texts) {
    const url = "https://translate.googleapis.com/translate_a/single" +
      "?client=gtx&sl=ja&tl=" + encodeURIComponent(lang) + "&dt=t&q=" +
      encodeURIComponent(text);
    const res = await fetchWithTimeout(url, {
      headers: { "User-Agent": "Mozilla/5.0" }
    });
    if (!res.ok) throw new Error("gtx " + res.status);
    const data = await res.json();
    if (!Array.isArray(data) || !Array.isArray(data[0])) throw new Error("gtx shape");
    out.push(data[0].map(seg => (seg && seg[0]) || "").join("").trim());
  }
  return out;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return sendJson(res, 405, { error: { code: "method_not_allowed", message: "POST only." } });
  }
  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (e) { body = null; }
  }
  if (!body || typeof body !== "object") {
    // Vercel usually parses JSON, but tolerate a raw stream.
    try {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch (e) { body = null; }
  }
  const lang = body && (body.lang === "my" || body.lang === "en") ? body.lang : "";
  const texts = body && Array.isArray(body.texts)
    ? body.texts.map(t => String(t || ""))
    : null;
  if (!lang || !texts || !texts.length || texts.length > MAX_TEXTS ||
      texts.join("").length > MAX_CHARS) {
    return sendJson(res, 400, { error: { code: "bad_request", message: "lang and texts required." } });
  }
  try {
    return sendJson(res, 200, { texts: await edgeTranslate(texts, lang) });
  } catch (e) {
    try {
      return sendJson(res, 200, { texts: await gtxTranslate(texts, lang) });
    } catch (e2) {
      return sendJson(res, 502, { error: { code: "translate_failed", message: "Translation unavailable right now." } });
    }
  }
};

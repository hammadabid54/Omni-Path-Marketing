/* eslint-disable */
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// mygudpet's GA4 property lives in a Google account owned by the client, so the
// property id and an authorised token are supplied per-client once access lands.
const GA4_PROPERTY = process.env.MYGUDPET_GA4_PROPERTY_ID || "524234311";
const GSC_PROPERTY = "https://www.mygudpet.com/";
const MANGOOLS_BASE = "https://api.mangools.com/v3";
const CACHE_TTL_MS = 10 * 60 * 1000;
const CACHE_PREFIX = "mygudpet/";

const TRACKINGS = [
  {
    trackingId: process.env.MYGUDPET_DESKTOP_TRACKING_ID || "6a9ef30d556f519f568cbc54",
    platform: "Desktop",
  },
  {
    trackingId: process.env.MYGUDPET_MOBILE_TRACKING_ID || "6a9ef30f556f519f568cbc5d",
    platform: "Mobile",
  },
];

const BOOTSTRAP_KEYWORDS = {
  "6a9ef30f556f519f568cbc55": "pet care app",
  "6ad522509f43ae335c4f75e6": "vet records app",
  "6ad522509f43ae335c4f75e9": "dog health app",
  "6ad522509f43ae335c4f75ea": "pet health record app",
  "6ad522509f43ae335c4f75eb": "pet health tracking app",
  "6ad522509f43ae335c4f75ec": "pet schedule app",
  "6ad522509f43ae335c4f75ee": "dog vaccine schedule",
  "6ad522509f43ae335c4f75f6": "dog health records",
  "6ad522509f43ae335c4f75f9": "digital pet id",
  "6ad522509f43ae335c4f75fb": "pet health tracker app",
  "6ad522509f43ae335c4f75fc": "pet records app",
  "6ad522509f43ae335c4f75fd": "pet care planner",
  "6ad522509f43ae335c4f75fe": "best apps for pet owners",
  "6ad522509f43ae335c4f75ff": "cat health app",
  "6ad522509f43ae335c4f7600": "pet reminder app",
  "6ad522509f43ae335c4f7601": "gudpet",
  "6ae3f878e85efa379733ebee": "pet parent app",
  "6a9ef312556f519f568cbc5e": "pet care app",
  "6ad522519f43ae335c4f7605": "vet records app",
  "6ad522519f43ae335c4f7606": "pet grooming software",
  "6ad522519f43ae335c4f7607": "shelter management software",
  "6ad522519f43ae335c4f7608": "dog health app",
  "6ad522519f43ae335c4f7609": "pet health record app",
  "6ad522519f43ae335c4f760a": "pet health tracking app",
  "6ad522519f43ae335c4f760b": "pet schedule app",
  "6ad522519f43ae335c4f760c": "puppy vaccination schedule",
  "6ad522519f43ae335c4f760d": "dog vaccine schedule",
  "6ad522519f43ae335c4f760e": "leptospirosis vaccine dogs",
  "6ad522519f43ae335c4f760f": "dhpp vaccine dogs",
  "6ad522519f43ae335c4f7610": "bordetella vaccine dogs",
  "6ad522519f43ae335c4f7611": "core vaccines for puppies",
  "6ad522519f43ae335c4f7612": "adult dog vaccination schedule",
  "6ad522519f43ae335c4f7613": "kitten vaccination schedule",
  "6ad522519f43ae335c4f7614": "cat vaccination schedule",
  "6ad522519f43ae335c4f7615": "dog health records",
  "6ad522519f43ae335c4f7616": "what to bring to the vet",
  "6ad522519f43ae335c4f7617": "pet health record book",
  "6ad522519f43ae335c4f7618": "digital pet id",
  "6ad522519f43ae335c4f7619": "animal rescue software",
  "6ad522519f43ae335c4f761a": "pet health tracker app",
  "6ad522519f43ae335c4f761b": "pet records app",
  "6ad522519f43ae335c4f761c": "pet care planner",
  "6ad522519f43ae335c4f761d": "best apps for pet owners",
  "6ad522519f43ae335c4f761e": "cat health app",
  "6ad522519f43ae335c4f761f": "pet reminder app",
  "6ad522519f43ae335c4f7620": "gudpet",
};

const CACHE = new Map();
const DETAIL_MEM = new Map();
const INFLIGHT = new Map();
const SHARED_CACHE_ORIGIN = "https://client-dashboard-cache.internal/";

async function readSharedCache(key) {
  try {
    if (typeof caches !== "undefined" && caches && caches.default) {
      const res = await caches.default.match(new Request(SHARED_CACHE_ORIGIN + CACHE_PREFIX + key));
      if (res) return await res.json();
    }
  } catch (e) {
    // shared cache unavailable; fall back to in-memory cache
  }
  return null;
}

async function writeSharedCache(key, value, ttlMs) {
  try {
    if (typeof caches !== "undefined" && caches && caches.default) {
      const ttlSec = Math.max(60, Math.round(ttlMs / 1000));
      const res = new Response(JSON.stringify(value), {
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "max-age=" + ttlSec,
        },
      });
      await caches.default.put(new Request(SHARED_CACHE_ORIGIN + CACHE_PREFIX + key), res);
    }
  } catch (e) {
    // shared cache unavailable; in-memory cache still works
  }
}

const pad = (n) => String(n).padStart(2, "0");
const toNum = (v, d = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};
const toInt = (v) => Math.trunc(toNum(v, 0));
const roundTo = (v, dp = 2) => {
  const f = 10 ** dp;
  return Math.round(toNum(v, 0) * f) / f;
};

function dateInTz(tz, base = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .formatToParts(base)
    .reduce((acc, p) => {
      acc[p.type] = p.value;
      return acc;
    }, {});
  return parts.year + "-" + parts.month + "-" + parts.day;
}

function addDays(iso, delta) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + delta));
  return dt.getUTCFullYear() + "-" + pad(dt.getUTCMonth() + 1) + "-" + pad(dt.getUTCDate());
}

function gaDate(v) {
  const s = String(v || "");
  return s.length === 8 ? s.slice(0, 4) + "-" + s.slice(4, 6) + "-" + s.slice(6, 8) : s;
}

async function jsonOrThrow(res, label) {
  const text = await res.text();
  let body = null;
  try {
    body = text ? JSON.parse(text) : null;
  } catch (e) {
    body = null;
  }
  if (!res.ok) {
    let msg = text.slice(0, 240);
    if (body && body.error) {
      msg = String(body.error.message || body.error.type || JSON.stringify(body.error)).slice(0, 240);
    }
    const err = new Error(label + " failed (" + res.status + "): " + msg);
    err.status = res.status;
    err.body = body;
    throw err;
  }
  return body;
}

async function cachedSource(key, ttlMs, fn) {
  const hit = CACHE.get(key);
  if (hit && Date.now() - hit.at < ttlMs) return hit.value;
  if (INFLIGHT.has(key)) return INFLIGHT.get(key);
  const p = (async () => {
    const shared = await readSharedCache(key);
    if (shared != null) {
      CACHE.set(key, { at: Date.now(), value: shared });
      return shared;
    }
    const value = await fn();
    CACHE.set(key, { at: Date.now(), value });
    await writeSharedCache(key, value, ttlMs);
    return value;
  })().finally(() => {
    INFLIGHT.delete(key);
  });
  INFLIGHT.set(key, p);
  return p;
}

function googleCreds() {
  // The güdpet GA4 property lives in a Google account the shared agency token
  // cannot see, so this client needs its own OAuth token (authorised by the
  // account that owns the property). The shared token is still tried as a
  // fallback, in case that account has since been granted the property.
  const raw = process.env.MYGUDPET_GOOGLE_OAUTH_TOKEN_JSON;
  if (raw) {
    try {
      const t = JSON.parse(raw);
      if (t && t.client_id && t.client_secret && t.refresh_token) {
        return { clientId: String(t.client_id), clientSecret: String(t.client_secret), refreshToken: String(t.refresh_token), own: true };
      }
      return { invalid: "JSON is missing client_id, client_secret or refresh_token" };
    } catch (e) {
      return { invalid: "value is not valid JSON" };
    }
  }
  if (process.env.GOOGLE_OAUTH_TOKEN_JSON) {
    try {
      const t = JSON.parse(process.env.GOOGLE_OAUTH_TOKEN_JSON);
      if (t && t.client_id && t.client_secret && t.refresh_token) {
        return { clientId: String(t.client_id), clientSecret: String(t.client_secret), refreshToken: String(t.refresh_token), own: false };
      }
    } catch (e) {
      // fall through to the explicit field form
    }
  }
  if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET && process.env.GOOGLE_REFRESH_TOKEN) {
    return {
      clientId: String(process.env.GOOGLE_CLIENT_ID),
      clientSecret: String(process.env.GOOGLE_CLIENT_SECRET),
      refreshToken: String(process.env.GOOGLE_REFRESH_TOKEN),
      own: false,
    };
  }
  return null;
}

async function fetchGa4Live() {
  if (!GA4_PROPERTY) {
    throw new Error("GA4 property id is not configured for mygudpet.com (set MYGUDPET_GA4_PROPERTY_ID)");
  }
  const creds = googleCreds();
  if (!creds) {
    throw new Error(
      "GA4 is not connected for mygudpet.com yet. The property (524234311) sits in a Google account the shared agency token cannot see, so this client needs its own OAuth token: set MYGUDPET_GOOGLE_OAUTH_TOKEN_JSON in the Worker environment to the token authorised by the account that owns the property. The dashboard is showing the last saved snapshot in the meantime.",
    );
  }
  if (creds.invalid) throw new Error("MYGUDPET_GOOGLE_OAUTH_TOKEN_JSON is invalid: " + creds.invalid);
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: creds.clientId,
      client_secret: creds.clientSecret,
      refresh_token: creds.refreshToken,
      grant_type: "refresh_token",
    }).toString(),
    cache: "no-store",
  });
  const tokenData = await jsonOrThrow(tokenRes, "Google token refresh");
  if (!tokenData || !tokenData.access_token) throw new Error("Google token refresh returned no access token");
  const bearer = "Bearer " + tokenData.access_token;
  const authHeaders = { Authorization: bearer, "Content-Type": "application/json" };
  // The güdpet property's own time zone is America/Los_Angeles, so the
  // reporting window is cut in the property's days, not UTC days.
  const to = dateInTz("America/Los_Angeles");
  const from = addDays(to, -181);
  const dateRanges = [{ startDate: from, endDate: to }];

  const report = (payload) =>
    fetch("https://analyticsdata.googleapis.com/v1beta/properties/" + GA4_PROPERTY + ":runReport", {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify(payload),
      cache: "no-store",
    }).then((r) => jsonOrThrow(r, "GA4 report"));

  const [dailyJ, pagesJ, eventsJ, channelsJ, devicesJ, storeJ, formsJ, metaJ] = await Promise.all([
    report({ dateRanges, dimensions: [{ name: "date" }], metrics: [{ name: "activeUsers" }, { name: "newUsers" }, { name: "sessions" }, { name: "screenPageViews" }, { name: "engagedSessions" }, { name: "keyEvents" }], limit: 1000 }),
    report({ dateRanges, dimensions: [{ name: "date" }, { name: "pagePath" }], metrics: [{ name: "screenPageViews" }, { name: "activeUsers" }], limit: 25000 }),
    report({ dateRanges, dimensions: [{ name: "date" }, { name: "eventName" }], metrics: [{ name: "eventCount" }, { name: "totalUsers" }], limit: 25000 }),
    report({ dateRanges, dimensions: [{ name: "date" }, { name: "sessionDefaultChannelGroup" }], metrics: [{ name: "sessions" }, { name: "activeUsers" }], limit: 10000 }),
    report({ dateRanges, dimensions: [{ name: "date" }, { name: "deviceCategory" }], metrics: [{ name: "sessions" }, { name: "activeUsers" }, { name: "screenPageViews" }], limit: 10000 }),
    // Outbound clicks, so the app-store hand-off (App Store / Google Play) can be counted.
    report({
      dateRanges,
      dimensions: [{ name: "date" }, { name: "pagePath" }, { name: "eventName" }, { name: "linkUrl" }],
      metrics: [{ name: "eventCount" }],
      dimensionFilter: { filter: { fieldName: "eventName", inListFilter: { values: ["click"] } } },
      limit: 25000,
    }),
    report({
      dateRanges,
      dimensions: [{ name: "date" }, { name: "pagePath" }, { name: "eventName" }],
      metrics: [{ name: "eventCount" }],
      dimensionFilter: { filter: { fieldName: "eventName", inListFilter: { values: ["form_start", "form_submit"] } } },
      limit: 25000,
    }),
    fetch("https://analyticsadmin.googleapis.com/v1beta/properties/" + GA4_PROPERTY, {
      headers: { Authorization: bearer },
      cache: "no-store",
    })
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
  ]);

  const rowsFrom = (j) => {
    const dims = (j && j.dimensionHeaders ? j.dimensionHeaders : []).map((h) => h.name);
    const mets = (j && j.metricHeaders ? j.metricHeaders : []).map((h) => h.name);
    return (j && j.rows ? j.rows : []).map((row) => {
      const o = {};
      dims.forEach((name, i) => {
        o[name] = row.dimensionValues && row.dimensionValues[i] ? row.dimensionValues[i].value : "";
      });
      mets.forEach((name, i) => {
        o[name] = toNum(row.metricValues && row.metricValues[i] ? row.metricValues[i].value : 0, 0);
      });
      return o;
    });
  };

  const daily = rowsFrom(dailyJ)
    .map((r) => ({
      date: gaDate(r.date),
      activeUsers: toInt(r.activeUsers),
      newUsers: toInt(r.newUsers),
      sessions: toInt(r.sessions),
      views: toInt(r.screenPageViews),
      engagedSessions: toInt(r.engagedSessions),
      keyEvents: toInt(r.keyEvents),
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  const pages = rowsFrom(pagesJ).map((r) => ({
    date: gaDate(r.date),
    pagePath: String(r.pagePath || ""),
    views: toInt(r.screenPageViews),
    users: toInt(r.activeUsers),
  }));

  const events = rowsFrom(eventsJ).map((r) => ({
    date: gaDate(r.date),
    eventName: String(r.eventName || ""),
    count: toInt(r.eventCount),
    users: toInt(r.totalUsers),
  }));

  const channels = rowsFrom(channelsJ).map((r) => ({
    date: gaDate(r.date),
    channel: String(r.sessionDefaultChannelGroup || ""),
    sessions: toInt(r.sessions),
    users: toInt(r.activeUsers),
  }));

  const devices = rowsFrom(devicesJ).map((r) => ({
    date: gaDate(r.date),
    device: String(r.deviceCategory || ""),
    sessions: toInt(r.sessions),
    users: toInt(r.activeUsers),
    views: toInt(r.screenPageViews),
  }));

  const storeOf = (url) => {
    const u = String(url || "").toLowerCase();
    if (u.indexOf("apps.apple.com") >= 0) return "App Store";
    if (u.indexOf("play.google.com") >= 0) return "Google Play";
    return "";
  };
  const appStoreClicks = rowsFrom(storeJ)
    .map((r) => ({
      date: gaDate(r.date),
      pagePath: String(r.pagePath || ""),
      store: storeOf(r.linkUrl),
      linkUrl: String(r.linkUrl || ""),
      count: toInt(r.eventCount),
    }))
    .filter((r) => r.store);

  const formEvents = rowsFrom(formsJ).map((r) => ({
    date: gaDate(r.date),
    pagePath: String(r.pagePath || ""),
    eventName: String(r.eventName || ""),
    count: toInt(r.eventCount),
  }));

  const meta = metaJ || {};
  return {
    property: String(meta.displayName || "mygudpet.com"),
    propertyId: GA4_PROPERTY,
    timeZone: String(meta.timeZone || "Etc/GMT"),
    currency: String(meta.currencyCode || "USD"),
    propertyCreatedUtc: String(meta.createTime || ""),
    pulledUtc: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
    firstDate: daily.length ? daily[0].date : null,
    lastDate: daily.length ? daily[daily.length - 1].date : null,
    daily,
    pages,
    events,
    channels,
    devices,
    appStoreClicks,
    formEvents,
  };
}

// Mangools allows 3 GSC requests per 30 s per pool and every client dashboard
// shares that pool, so a refresh can be rate-limited by another dashboard.
// Retry the same call instead of failing the source.
const GSC_MAX_RETRIES = 3;
const GSC_RETRY_FALLBACK_MS = 10000;
const GSC_RETRY_MAX_MS = 20000;
const sleepMs = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchGscLive() {
  const key = process.env.MANGOOLS_API_KEY;
  if (!key) throw new Error("MANGOOLS_API_KEY not configured");
  const today = dateInTz("America/Los_Angeles");
  const to = addDays(today, -1);
  const from = addDays(to, -181);
  const base = MANGOOLS_BASE + "/mangools/google/search-console/search-analytics";

  // One combined call (date,query,page) instead of three: the Mangools GSC
  // pool allows 3 requests / 30 s and every client dashboard shares it, so one
  // refresh per dashboard keeps the burst inside the limit.
  const dimensions = "date,query,page";
  const rowLimit = 25000;
  const qs = new URLSearchParams({
    property: GSC_PROPERTY,
    from,
    to,
    dimensions,
    row_limit: String(rowLimit),
  });
  const raw = await (async () => {
    for (let attempt = 0; ; attempt++) {
      const res = await fetch(base + "?" + qs.toString(), {
        headers: { "x-access-token": key },
        cache: "no-store",
      });
      if (res.status !== 429 || attempt >= GSC_MAX_RETRIES) {
        const body = await jsonOrThrow(res, "Search Console " + dimensions);
        return body && Array.isArray(body.rows) ? body.rows : [];
      }
      // The Mangools GSC pool is shared by every client dashboard, so a refresh
      // can collide with another one. Wait for as long as the API asks and
      // repeat the same call instead of failing the source.
      const retryAfter = Number(res.headers.get("Retry-After"));
      const waitMs = Math.min(
        Number.isFinite(retryAfter) && retryAfter > 0 ? retryAfter * 1000 : GSC_RETRY_FALLBACK_MS,
        GSC_RETRY_MAX_MS
      );
      await sleepMs(waitMs);
    }
  })();

  // Aggregate the combined rows into the per-dimension series the dashboard
  // uses. Clicks and impressions are summed, CTR = clicks / impressions and
  // position is impression-weighted - the same definitions Search Console uses.
  const dim = (r, name, idx) => {
    if (r[name] !== undefined && r[name] !== null && r[name] !== "") return String(r[name]);
    const dv = Array.isArray(r.dimensionValues) ? r.dimensionValues : null;
    if (dv && dv[idx] && dv[idx].value !== undefined && dv[idx].value !== null) return String(dv[idx].value);
    return "";
  };
  const metricValue = (r, name, idx) => {
    if (r[name] !== undefined && r[name] !== null) return toNum(r[name]);
    const mv = Array.isArray(r.metricValues) ? r.metricValues : null;
    if (mv && mv[idx] && mv[idx].value !== undefined) return toNum(mv[idx].value);
    return 0;
  };
  const bucket = () => ({ clicks: 0, impressions: 0, positionSum: 0, positionWeight: 0 });
  const dailyMap = {};
  const queryMap = {};
  const pageMap = {};
  const add = (map, key, r) => {
    const clicks = metricValue(r, "clicks", 0);
    const impressions = metricValue(r, "impressions", 1);
    const position = metricValue(r, "position", 3);
    const g = map[key] || (map[key] = bucket());
    g.clicks += clicks;
    g.impressions += impressions;
    g.positionSum += position * impressions;
    g.positionWeight += impressions;
  };
  for (const r of raw) {
    const date = dim(r, "date", 0);
    const query = dim(r, "query", 1);
    const page = dim(r, "page", 2);
    if (date) add(dailyMap, date, r);
    if (query) add(queryMap, query, r);
    if (page) add(pageMap, page, r);
  }
  const finish = (g) => ({
    clicks: g.clicks,
    impressions: g.impressions,
    ctr: g.impressions > 0 ? g.clicks / g.impressions : 0,
    position: g.positionWeight > 0 ? g.positionSum / g.positionWeight : 0,
  });

  const daily = Object.keys(dailyMap)
    .sort()
    .map((d) => ({ date: d, ...finish(dailyMap[d]) }));
  const queries = Object.keys(queryMap)
    .map((q) => ({ query: q, ...finish(queryMap[q]) }))
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);
  const pages = Object.keys(pageMap)
    .map((p) => ({ page: p, ...finish(pageMap[p]) }))
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions);

  return {
    property: GSC_PROPERTY,
    checkedFrom: from,
    checkedTo: to,
    checkedAt: today,
    returnedRows: daily.length + queries.length + pages.length,
    sourceRows: raw.length,
    truncated: raw.length >= rowLimit,
    daily,
    queries,
    pages,
  };
}

async function fetchMangoolsLive() {
  const key = process.env.MANGOOLS_API_KEY;
  if (!key) throw new Error("MANGOOLS_API_KEY not configured");
  const baseHeaders = { "x-access-token": key };

  const statsResults = [];
  for (const t of TRACKINGS) {
    const res = await fetch(
      MANGOOLS_BASE + "/serpwatcher/trackings/" + encodeURIComponent(t.trackingId) + "/stats",
      {
        method: "POST",
        headers: { ...baseHeaders, "Content-Type": "application/json" },
        body: JSON.stringify({}),
        cache: "no-store",
      },
    );
    const stats = await jsonOrThrow(res, "SERPWatcher stats (" + t.platform + ")");
    statsResults.push([t, stats]);
  }

  // SERPWatcher allows ~3 requests / 30s: two stats calls are already spent, so
  // at most one detail call runs per refresh. Details are cached for 24h, so
  // both trackings are named after the first two refreshes.
  const budget = { details: 0 };
  const getDetail = async (t) => {
    const cacheKey = "detail/" + t.trackingId;
    const memHit = DETAIL_MEM.get(cacheKey);
    if (memHit && Date.now() - memHit.at < 24 * 60 * 60 * 1000) return memHit.value;
    const shared = await readSharedCache(cacheKey);
    if (shared != null) {
      DETAIL_MEM.set(cacheKey, { at: Date.now(), value: shared });
      return shared;
    }
    if (budget.details >= 1) return null;
    budget.details += 1;
    try {
      const res = await fetch(
        MANGOOLS_BASE + "/serpwatcher/trackings/" + encodeURIComponent(t.trackingId) + "/detail",
        { headers: baseHeaders, cache: "no-store" },
      );
      const d = await jsonOrThrow(res, "SERPWatcher detail (" + t.platform + ")");
      DETAIL_MEM.set(cacheKey, { at: Date.now(), value: d });
      await writeSharedCache(cacheKey, d, 24 * 60 * 60 * 1000);
      return d;
    } catch (e) {
      console.error("[mygudpet-dashboard] SERPWatcher detail skipped:", String(e && e.message ? e.message : e).slice(0, 200));
      return null;
    }
  };

  const projects = [];
  for (const [t, stats] of statsResults) {
    const detail = await getDetail(t);
    const tracking = (detail && detail.tracking) || {};
    const kwDetail = {};
    ((detail && detail.keywords) || []).forEach((k) => {
      kwDetail[String(k._id || k.id)] = k;
    });

    const tf = (stats && stats.stats && stats.stats.timeframes) || {};
    const daily = Object.keys(tf)
      .sort()
      .map((date) => {
        const row = tf[date] || {};
        const rd = row.rank_distribution || {};
        return {
          date,
          visibility: roundTo(row.visibility_index, 2),
          performance: roundTo(row.performance_index, 2),
          visits: toInt(row.estimated_visits),
          b1: toInt(rd["1"]),
          b3: toInt(rd["3"]),
          b10: toInt(rd["10"]),
          b20: toInt(rd["20"]),
          b100: toInt(rd["100"]),
          rest: toInt(rd["rest"]),
        };
      });

    const keywords = ((stats && stats.keywords) || []).map((k) => {
      const id = String(k._id || k.id);
      const m = kwDetail[id];
      const vol = k.search_volume != null ? toInt(k.search_volume) : 0;
      const hist = (Array.isArray(k.rank_history) ? k.rank_history : []).map((h) => {
        if (h == null) return 101;
        const v = toInt(h);
        return v <= 0 ? 101 : v;
      });
      const rankObj = k.rank && typeof k.rank === "object" ? k.rank : null;
      const lastRaw = rankObj ? rankObj.last : k.rank;
      const bestRaw = rankObj ? rankObj.best : k.best_rank;
      const avgRaw = rankObj ? rankObj.avg : k.average_rank;
      const last = lastRaw != null && toNum(lastRaw) > 0 ? toInt(lastRaw) : 101;
      const best = bestRaw != null && toNum(bestRaw) > 0 ? toInt(bestRaw) : (last <= 100 ? last : 101);
      const avg = avgRaw != null ? roundTo(avgRaw, 1) : null;
      const change = k.rank_change != null ? toInt(k.rank_change) : 0;
      const detailName = m && (m.kw || m.keyword) ? String(m.kw || m.keyword) : "";
      return {
        id,
        kw: detailName || BOOTSTRAP_KEYWORDS[id] || "(untitled)",
        volume: vol,
        rank: last,
        best,
        avg,
        change,
        pending: Boolean(k.rank_check_pending),
        history: hist,
      };
    });

    const sampleDates =
      daily.length && Array.isArray(stats.history_dates) ? stats.history_dates.slice().reverse() : [];
    const loc =
      tracking.location && tracking.location.label
        ? String(tracking.location.label)
        : "United States";
    const platform =
      toInt(tracking.platform_id) === 2
        ? "Mobile"
        : toInt(tracking.platform_id) === 1
          ? "Desktop"
          : t.platform;

    projects.push({
      id: String(tracking.domain || "mygudpet.com"),
      domain: String(tracking.domain || "mygudpet.com"),
      location: loc,
      platform,
      trackingId: t.trackingId,
      createdAt: null,
      firstDate: daily.length ? daily[0].date : null,
      lastDate: daily.length ? daily[daily.length - 1].date : null,
      pending: daily.length === 0,
      sampleDates,
      keywordCount: keywords.length,
      keywords,
      daily,
    });
  }

  return { test: false, projects };
}

export async function GET() {
  const started = Date.now();
  const sources = [
    ["ga4", () => cachedSource("ga4", CACHE_TTL_MS, fetchGa4Live)],
    ["gsc", () => cachedSource("gsc", CACHE_TTL_MS, fetchGscLive)],
    ["mangools", () => cachedSource("mangools", CACHE_TTL_MS, fetchMangoolsLive)],
  ];
  const results = await Promise.all(
    sources.map(async ([name, fn]) => {
      try {
        const value = await fn();
        return [name, { ok: true, value }];
      } catch (e) {
        const message = String(e && e.message ? e.message : e).slice(0, 400);
        console.error("[mygudpet-dashboard] " + name + " fetch failed:", message);
        return [name, { ok: false, error: message }];
      }
    }),
  );

  const payload = {
    generatedAt: new Date().toISOString().replace(/\.\d{3}Z$/, "Z"),
    client: { name: "güdpet", domain: "mygudpet.com" },
    live: true,
    elapsedMs: Date.now() - started,
    sources: {},
    errors: {},
  };

  for (const [name, r] of results) {
    if (r.ok) {
      payload[name] = r.value;
      payload.sources[name] = "live";
    } else {
      payload.sources[name] = "error";
      payload.errors[name] = r.error;
    }
  }

  return NextResponse.json(payload, {
    status: 200,
    headers: { "Cache-Control": "no-store" },
  });
}

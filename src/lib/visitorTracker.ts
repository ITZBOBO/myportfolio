export interface VisitorRecord {
  id: string;
  timestamp: string;
  city: string;
  country: string;
  countryCode: string;
  isp: string;
  device: 'Desktop' | 'Mobile' | 'Tablet';
  os: string;
  browser: string;
  referrer: string;
  path: string;
  actions: string[];
  isCurrentSession?: boolean;
}

export interface VisitorStats {
  /** Live aggregate visit count from the analytics backend, or null if unavailable. */
  globalViews: number | null;
  records: VisitorRecord[];
  currentSession: VisitorRecord | null;
  cloudConnected: boolean;
  clarityActive: boolean;
}

const LOCAL_LOGS_KEY = 'itzbobo_visitor_logs_v1';
const SESSION_ID_KEY = 'itzbobo_session_id_v1';
const VISIT_COUNTED_KEY = 'itzbobo_visit_counted_v1';

// Live CORS-enabled serverless counter backend (Abacus)
const COUNTER_NAMESPACE = 'itzbobo-portfolio-2026';
const COUNTER_KEY = 'visits';
const COUNTER_BASE = 'https://abacus.jasoncameron.dev';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
const CLARITY_ID = import.meta.env.VITE_CLARITY_ID as string | undefined;

export const isCloudSyncConfigured = () =>
  Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((fn) => fn());

export const subscribeVisitorUpdates = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

function detectDevice(): 'Desktop' | 'Mobile' | 'Tablet' {
  const ua = navigator.userAgent;
  if (/iPad|Tablet|PlayBook|Silk/i.test(ua)) return 'Tablet';
  if (/Mobi|Android|iPhone|iPod/i.test(ua)) return 'Mobile';
  return 'Desktop';
}

function detectOS(): string {
  const ua = navigator.userAgent;
  if (/Windows/i.test(ua)) return 'Windows';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iOS';
  if (/Mac OS X/i.test(ua)) return 'macOS';
  if (/Android/i.test(ua)) return 'Android';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'Unknown OS';
}

function detectBrowser(): string {
  const ua = navigator.userAgent;
  if (/Edg\//i.test(ua)) return 'Edge';
  if (/OPR\//i.test(ua)) return 'Opera';
  if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) return 'Chrome';
  if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) return 'Safari';
  if (/Firefox\//i.test(ua)) return 'Firefox';
  return 'Browser';
}

function parseReferrer(): string {
  const ref = document.referrer;
  if (!ref) return 'Direct';
  try {
    const url = new URL(ref);
    if (url.hostname === window.location.hostname) return 'Direct';
    return url.hostname.replace(/^www\./, '');
  } catch {
    return 'Direct';
  }
}

function readLocalLogs(): VisitorRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_LOGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalLogs(records: VisitorRecord[]) {
  try {
    localStorage.setItem(LOCAL_LOGS_KEY, JSON.stringify(records.slice(0, 50)));
  } catch {
    // Ignore storage quota errors
  }
}

async function fetchGeoLocation(): Promise<{
  city: string;
  country: string;
  countryCode: string;
  isp: string;
}> {
  try {
    const res = await fetch('https://ipapi.co/json/', {
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const data = await res.json();
      if (!data.error) {
        return {
          city: data.city || 'Unknown',
          country: data.country_name || 'Unknown',
          countryCode: data.country_code || '',
          isp: data.org || 'Unknown ISP',
        };
      }
    }
  } catch {
    // Try secondary endpoint
  }

  try {
    const res = await fetch('https://ipwho.is/', {
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.success !== false) {
        return {
          city: data.city || 'Unknown',
          country: data.country || 'Unknown',
          countryCode: data.country_code || '',
          isp: data.connection?.isp || 'Unknown ISP',
        };
      }
    }
  } catch {
    // Fallback offline/blocked
  }

  return {
    city: 'Local / Private',
    country: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown',
    countryCode: '',
    isp: 'Direct Connection',
  };
}

/**
 * Fetches exact aggregate visit count from Supabase if configured,
 * otherwise uses the live Abacus serverless counter API.
 * Returns null if the analytics backend is unreachable — never fabricates a number.
 */
async function syncGlobalCounter(shouldIncrement: boolean): Promise<number | null> {
  // 1. If Supabase is configured, read exact total visit count directly from table
  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
      const res = await fetch(
        `${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/portfolio_visits?select=id&limit=1`,
        {
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            Prefer: 'count=exact',
          },
          signal: AbortSignal.timeout(4500),
        }
      );
      if (res.ok) {
        const range = res.headers.get('content-range');
        const total = range ? Number(range.split('/')[1]) : NaN;
        if (Number.isFinite(total) && total >= 0) {
          return total;
        }
      }
    } catch {
      // Fall through to Abacus counter API
    }
  }

  // 2. Live serverless counter API (CORS: *)
  const action = shouldIncrement ? 'hit' : 'get';
  const url = `${COUNTER_BASE}/${action}/${COUNTER_NAMESPACE}/${COUNTER_KEY}`;

  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(4500) });
    if (res.ok) {
      const data = await res.json();
      if (typeof data.value === 'number' && Number.isFinite(data.value) && data.value > 0) {
        return data.value;
      }
    } else if (!shouldIncrement && res.status === 404) {
      // Key doesn't exist yet on first-ever visit — initialize cleanly with hit
      const initRes = await fetch(
        `${COUNTER_BASE}/hit/${COUNTER_NAMESPACE}/${COUNTER_KEY}`,
        { signal: AbortSignal.timeout(4500) }
      );
      if (initRes.ok) {
        const initData = await initRes.json();
        if (typeof initData.value === 'number' && Number.isFinite(initData.value)) {
          return initData.value;
        }
      }
    }
  } catch {
    // Backend unavailable — return null so UI hides gracefully
  }

  return null;
}

async function pushRecordToSupabase(record: VisitorRecord): Promise<void> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return;
  try {
    await fetch(`${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/portfolio_visits`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
        Prefer: 'resolution=merge-duplicates',
      },
      body: JSON.stringify({
        id: record.id,
        timestamp: record.timestamp,
        city: record.city,
        country: record.country,
        country_code: record.countryCode,
        isp: record.isp,
        device: record.device,
        os: record.os,
        browser: record.browser,
        referrer: record.referrer,
        path: record.path,
        actions: record.actions,
      }),
    });
  } catch {
    // Fail silently if table not created yet
  }
}

async function fetchRecordsFromSupabase(): Promise<VisitorRecord[] | null> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  try {
    const res = await fetch(
      `${SUPABASE_URL.replace(/\/$/, '')}/rest/v1/portfolio_visits?select=*&order=timestamp.desc&limit=50`,
      {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
        signal: AbortSignal.timeout(5000),
      }
    );
    if (!res.ok) return null;
    const rows = await res.json();
    if (!Array.isArray(rows)) return null;
    return rows.map((r: any) => ({
      id: String(r.id),
      timestamp: String(r.timestamp),
      city: r.city || 'Unknown',
      country: r.country || 'Unknown',
      countryCode: r.country_code || '',
      isp: r.isp || '',
      device: r.device || 'Desktop',
      os: r.os || 'Unknown',
      browser: r.browser || 'Browser',
      referrer: r.referrer || 'Direct',
      path: r.path || '/',
      actions: Array.isArray(r.actions) ? r.actions : [],
    }));
  } catch {
    return null;
  }
}

function injectClarityIfConfigured() {
  if (!CLARITY_ID || typeof window === 'undefined') return;
  if ((window as any).__clarityInjected) return;
  (window as any).__clarityInjected = true;
  (function (c: any, l: Document, a: string, r: string, i: string) {
    c[a] =
      c[a] ||
      function (...args: any[]) {
        (c[a].q = c[a].q || []).push(args);
      };
    const t = l.createElement(r) as HTMLScriptElement;
    t.async = true;
    t.src = 'https://www.clarity.ms/tag/' + i;
    const y = l.getElementsByTagName(r)[0];
    y?.parentNode?.insertBefore(t, y);
  })(window, document, 'clarity', 'script', CLARITY_ID);
}

let initPromise: Promise<VisitorStats> | null = null;
let cachedStats: VisitorStats = {
  globalViews: null,
  records: readLocalLogs(),
  currentSession: null,
  cloudConnected: isCloudSyncConfigured(),
  clarityActive: Boolean(CLARITY_ID),
};

export function getVisitorStats(): VisitorStats {
  return cachedStats;
}

export function initVisitorTracking(): Promise<VisitorStats> {
  if (initPromise) return initPromise;

  initPromise = (async () => {
    injectClarityIfConfigured();

    const existingSessionId = sessionStorage.getItem(SESSION_ID_KEY);
    const alreadyCounted = sessionStorage.getItem(VISIT_COUNTED_KEY) === '1';
    const shouldIncrement = !alreadyCounted;

    const sessionId =
      existingSessionId ||
      `vis_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

    if (!existingSessionId) {
      sessionStorage.setItem(SESSION_ID_KEY, sessionId);
    }
    if (shouldIncrement) {
      sessionStorage.setItem(VISIT_COUNTED_KEY, '1');
    }

    const localLogs = readLocalLogs();
    let currentRecord = localLogs.find((r) => r.id === sessionId) || null;

    // Create/push visitor record before reading Supabase count so count includes this session
    if (!currentRecord) {
      const geo = await fetchGeoLocation();
      currentRecord = {
        id: sessionId,
        timestamp: new Date().toISOString(),
        city: geo.city,
        country: geo.country,
        countryCode: geo.countryCode,
        isp: geo.isp,
        device: detectDevice(),
        os: detectOS(),
        browser: detectBrowser(),
        referrer: parseReferrer(),
        path: window.location.pathname + window.location.hash,
        actions: ['Entered Portfolio'],
        isCurrentSession: true,
      };

      const updated = [currentRecord, ...localLogs.filter((r) => r.id !== sessionId)];
      writeLocalLogs(updated);
      await pushRecordToSupabase(currentRecord);
    }

    const [globalViews, cloudRecords] = await Promise.all([
      syncGlobalCounter(shouldIncrement),
      fetchRecordsFromSupabase(),
    ]);

    const mergedRecords = (
      cloudRecords && cloudRecords.length > 0 ? cloudRecords : readLocalLogs()
    ).map((r) => ({ ...r, isCurrentSession: r.id === sessionId }));

    cachedStats = {
      globalViews,
      records: mergedRecords,
      currentSession: { ...currentRecord, isCurrentSession: true },
      cloudConnected: Boolean(cloudRecords !== null),
      clarityActive: Boolean(CLARITY_ID),
    };

    notify();
    return cachedStats;
  })();

  return initPromise;
}

export async function refreshVisitorStats(): Promise<VisitorStats> {
  const sessionId = sessionStorage.getItem(SESSION_ID_KEY);
  const [globalViews, cloudRecords] = await Promise.all([
    syncGlobalCounter(false),
    fetchRecordsFromSupabase(),
  ]);
  const records = (
    cloudRecords && cloudRecords.length > 0 ? cloudRecords : readLocalLogs()
  ).map((r) => ({ ...r, isCurrentSession: r.id === sessionId }));

  cachedStats = {
    ...cachedStats,
    globalViews,
    records,
    cloudConnected: Boolean(cloudRecords !== null),
  };
  notify();
  return cachedStats;
}

export function trackVisitorAction(actionLabel: string) {
  const sessionId = sessionStorage.getItem(SESSION_ID_KEY);
  if (!sessionId) return;

  const logs = readLocalLogs();
  const idx = logs.findIndex((r) => r.id === sessionId);
  if (idx === -1) return;

  const target = logs[idx];
  if (!target.actions.includes(actionLabel)) {
    target.actions = [...target.actions, actionLabel].slice(0, 12);
    logs[idx] = target;
    writeLocalLogs(logs);

    cachedStats = {
      ...cachedStats,
      currentSession: { ...target, isCurrentSession: true },
      records: cachedStats.records.map((r) =>
        r.id === sessionId ? { ...target, isCurrentSession: true } : r
      ),
    };
    notify();
    void pushRecordToSupabase(target);
  }
}

export function clearLocalVisitorLogs() {
  localStorage.removeItem(LOCAL_LOGS_KEY);
  sessionStorage.removeItem(SESSION_ID_KEY);
  cachedStats = {
    ...cachedStats,
    records: [],
    currentSession: null,
  };
  notify();
}

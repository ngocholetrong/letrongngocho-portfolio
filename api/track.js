function safeDecode(val, fallback) {
  if (!val || typeof val !== 'string') return fallback;
  try {
    return decodeURIComponent(val).trim() || fallback;
  } catch {
    return val.trim() || fallback;
  }
}

function clampStr(val, maxLen) {
  if (val === null || val === undefined) return '';
  return String(val).trim().slice(0, maxLen);
}

function parseUserAgent(uaRaw) {
  const ua = String(uaRaw || '');
  const isBot = /bot|crawler|spider|headless|lighthouse|preview|curl|wget|pingdom|uptimerobot/i.test(ua);

  let deviceType = 'Desktop';
  if (/ipad|tablet|playbook|silk/i.test(ua)) deviceType = 'Tablet';
  else if (/mobi|iphone|ipod|android.*mobile|windows phone|zalo/i.test(ua)) deviceType = 'Mobile';

  let os = 'Other';
  if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS';
  else if (/android/i.test(ua)) os = 'Android';
  else if (/windows/i.test(ua)) os = 'Windows';
  else if (/mac os x|macintosh/i.test(ua)) os = 'macOS';
  else if (/linux/i.test(ua)) os = 'Linux';

  let browser = 'Other';
  if (/zalo/i.test(ua)) browser = 'Zalo In-App';
  else if (/fban|fbav|fb_iab/i.test(ua)) browser = 'Facebook In-App';
  else if (/edg\//i.test(ua)) browser = 'Edge';
  else if (/chrome|crios/i.test(ua)) browser = 'Chrome';
  else if (/safari/i.test(ua)) browser = 'Safari';
  else if (/firefox|fxios/i.test(ua)) browser = 'Firefox';

  return { isBot, deviceType, os, browser };
}

function readBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'object') return req.body;
  try {
    return JSON.parse(req.body);
  } catch {
    return {};
  }
}

module.exports = async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (!supabaseUrl || !serviceKey) {
    // Gracefully no-op before Supabase is wired up
    return res.status(204).end();
  }

  const ua = req.headers['user-agent'] || '';
  const { isBot, deviceType, os, browser } = parseUserAgent(ua);
  if (isBot) return res.status(204).end();

  const body = readBody(req);
  const allowedTypes = new Set(['pageview', 'click', 'engagement']);
  const eventType = clampStr(body.event_type, 20);
  if (!allowedTypes.has(eventType)) {
    return res.status(400).json({ error: 'Invalid event_type' });
  }

  const sessionId = clampStr(body.session_id, 80);
  const visitorId = clampStr(body.visitor_id, 80);
  if (!sessionId || !visitorId) {
    return res.status(400).json({ error: 'Missing session_id or visitor_id' });
  }

  const rawDuration = Number(body.duration_sec);
  const durationSec = Number.isFinite(rawDuration)
    ? Math.max(0, Math.min(3600, Math.round(rawDuration)))
    : 0;

  let source = clampStr(body.source, 40) || 'Direct';
  if (source === 'Direct' && browser === 'Zalo In-App') {
    source = 'Zalo';
  } else if (source === 'Direct' && browser === 'Facebook In-App') {
    source = 'Facebook';
  }

  const row = {
    event_type: eventType,
    event_name: clampStr(body.event_name, 80) || null,
    event_label: clampStr(body.event_label, 180) || null,
    page_path: clampStr(body.page_path, 200) || '/',
    session_id: sessionId,
    visitor_id: visitorId,
    is_returning: Boolean(body.is_returning),
    referrer: clampStr(body.referrer, 300) || null,
    source,
    country: safeDecode(req.headers['x-vercel-ip-country'], 'Unknown').slice(0, 12),
    city: safeDecode(req.headers['x-vercel-ip-city'], 'Unknown').slice(0, 80),
    device_type: deviceType,
    os,
    browser,
    duration_sec: durationSec
  };

  try {
    const endpoint = `${supabaseUrl.replace(/\/+$/, '')}/rest/v1/analytics_events`;
    const headers = {
      apikey: serviceKey,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal'
    };
    if (/^eyJ/.test(serviceKey)) {
      headers.Authorization = `Bearer ${serviceKey}`;
    }
    const resp = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(row)
    });

    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      console.error('Supabase insert failed:', resp.status, errText.slice(0, 200));
      return res.status(204).end();
    }
    return res.status(204).end();
  } catch (err) {
    console.error('Track error:', err && err.message);
    return res.status(204).end();
  }
};

const { verifySession } = require('./_auth');

function getVietnamDateKey(isoStr) {
  const ms = new Date(isoStr).getTime();
  if (!Number.isFinite(ms)) return '1970-01-01';
  const vn = new Date(ms + 7 * 60 * 60 * 1000);
  return vn.toISOString().slice(0, 10);
}

function getRangeStartIso(range) {
  const now = Date.now();
  if (range === 'today') {
    const vnNow = new Date(now + 7 * 60 * 60 * 1000);
    const vnMidnight = Date.UTC(vnNow.getUTCFullYear(), vnNow.getUTCMonth(), vnNow.getUTCDate()) - 7 * 60 * 60 * 1000;
    return new Date(vnMidnight).toISOString();
  }
  if (range === '7d') return new Date(now - 7 * 86400000).toISOString();
  if (range === '30d') return new Date(now - 30 * 86400000).toISOString();
  if (range === '90d') return new Date(now - 90 * 86400000).toISOString();
  return null;
}

function sortTopMap(map, limit = 10) {
  return Array.from(map.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const session = verifySession(req);
  if (!session) {
    return res.status(401).json({ authenticated: false });
  }

  const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  const missing = [];
  if (!supabaseUrl) missing.push('SUPABASE_URL');
  if (!serviceKey) missing.push('SUPABASE_SERVICE_ROLE_KEY');

  if (missing.length > 0) {
    return res.status(200).json({
      authenticated: true,
      configured: false,
      username: session.u,
      missing
    });
  }

  const rawRange = String((req.query && req.query.range) || '30d').toLowerCase();
  const range = ['today', '7d', '30d', '90d', 'all'].includes(rawRange) ? rawRange : '30d';
  const startIso = getRangeStartIso(range);

  let url = `${supabaseUrl.replace(/\/+$/, '')}/rest/v1/analytics_events?select=*&order=created_at.desc&limit=10000`;
  if (startIso) {
    url += `&created_at=gte.${encodeURIComponent(startIso)}`;
  }

  try {
    const headers = {
      apikey: serviceKey,
      Accept: 'application/json'
    };
    if (/^eyJ/.test(serviceKey)) {
      headers.Authorization = `Bearer ${serviceKey}`;
    }
    const resp = await fetch(url, { headers });

    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      const keyType = serviceKey.startsWith('sb_secret_')
        ? 'sb_secret'
        : serviceKey.startsWith('sb_publishable_')
        ? 'sb_publishable (SAI LOẠI KEY!)'
        : serviceKey.startsWith('eyJ')
        ? 'legacy_jwt'
        : `unknown(len=${serviceKey.length})`;
      console.error('Supabase query failed:', resp.status, keyType, errText.slice(0, 200));
      return res.status(502).json({
        authenticated: true,
        configured: true,
        error: `Lỗi truy vấn Supabase (${resp.status}) [${keyType}]: ${errText.slice(0, 180)}`
      });
    }

    const rows = await resp.json();

    let totalPageviews = 0;
    let totalClicks = 0;
    let ctaClicks = 0;
    const visitors = new Set();
    const returningVisitors = new Set();
    const sessionMaxDuration = new Map();
    const dailyMap = new Map();
    const locationMap = new Map();
    const sourceMap = new Map();
    const deviceMap = new Map([['Mobile', 0], ['Desktop', 0], ['Tablet', 0]]);
    const browserMap = new Map();
    const featureMap = new Map();
    const pageMap = new Map();
    const inquiries = [];

    for (const r of rows) {
      const dateKey = getVietnamDateKey(r.created_at);
      if (!dailyMap.has(dateKey)) {
        dailyMap.set(dateKey, { date: dateKey, views: 0, visitors: new Set(), clicks: 0 });
      }
      const day = dailyMap.get(dateKey);

      if (r.visitor_id) {
        visitors.add(r.visitor_id);
        if (r.is_returning) returningVisitors.add(r.visitor_id);
        day.visitors.add(r.visitor_id);
      }

      if (r.event_type === 'pageview') {
        totalPageviews += 1;
        day.views += 1;

        const city = (r.city && r.city !== 'Unknown') ? r.city : 'Không rõ';
        const country = (r.country && r.country !== 'Unknown') ? r.country : '—';
        const locKey = `${city}||${country}`;
        locationMap.set(locKey, (locationMap.get(locKey) || 0) + 1);

        const src = r.source || 'Direct';
        sourceMap.set(src, (sourceMap.get(src) || 0) + 1);

        const dev = deviceMap.has(r.device_type) ? r.device_type : 'Desktop';
        deviceMap.set(dev, (deviceMap.get(dev) || 0) + 1);

        const br = r.browser || 'Other';
        browserMap.set(br, (browserMap.get(br) || 0) + 1);

        const page = r.page_path || '/';
        pageMap.set(page, (pageMap.get(page) || 0) + 1);
      } else if (r.event_type === 'click') {
        totalClicks += 1;
        day.clicks += 1;
        if (r.event_name === 'cta_contact' || r.event_name === 'email_inquiry') ctaClicks += 1;

        let displayLabel = r.event_label || r.page_path || 'Khác';
        if (r.event_name === 'email_inquiry') {
          try {
            const parsed = JSON.parse(r.event_label || '{}');
            displayLabel = `Email Form: ${parsed.topic || 'Liên hệ'}`;
            if (inquiries.length < 20) {
              inquiries.push({
                created_at: r.created_at,
                name: parsed.name || 'Khách liên hệ',
                email: parsed.email || '',
                phone: parsed.phone || '',
                topic: parsed.topic || 'Liên hệ',
                message: parsed.message || '',
                city: (r.city && r.city !== 'Unknown') ? r.city : 'Không rõ',
                country: (r.country && r.country !== 'Unknown') ? r.country : '—'
              });
            }
          } catch {
            displayLabel = 'Email Form';
          }
        }
        const fKey = `${r.event_name || 'click'}||${displayLabel}`;
        featureMap.set(fKey, (featureMap.get(fKey) || 0) + 1);
      } else if (r.event_type === 'engagement' && r.session_id) {
        const dur = Number(r.duration_sec) || 0;
        if (dur > 0) {
          const prev = sessionMaxDuration.get(r.session_id) || 0;
          if (dur > prev) sessionMaxDuration.set(r.session_id, dur);
        }
      }
    }

    const durationValues = Array.from(sessionMaxDuration.values());
    const avgDurationSec = durationValues.length
      ? Math.round(durationValues.reduce((a, b) => a + b, 0) / durationValues.length)
      : 0;

    const uniqueCount = visitors.size;
    const returningCount = returningVisitors.size;
    const returningRate = uniqueCount ? Math.round((returningCount / uniqueCount) * 100) : 0;
    const ctaRate = uniqueCount ? Math.round((ctaClicks / uniqueCount) * 100) : 0;

    const dailySeries = Array.from(dailyMap.values())
      .sort((a, b) => a.date.localeCompare(b.date))
      .map((d) => ({
        date: d.date,
        views: d.views,
        visitors: d.visitors.size,
        clicks: d.clicks
      }));

    const locations = Array.from(locationMap.entries())
      .map(([k, count]) => {
        const [city, country] = k.split('||');
        return { city, country, count };
      })
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    const topFeatures = Array.from(featureMap.entries())
      .map(([k, count]) => {
        const [name, label] = k.split('||');
        return { name, label, count };
      })
      .sort((a, b) => b.count - a.count)
      .slice(0, 12);

    const recentActivity = rows.slice(0, 25).map((r) => {
      let label = r.event_label || '';
      if (r.event_name === 'email_inquiry') {
        try {
          const p = JSON.parse(r.event_label || '{}');
          label = `Email Form: ${p.name || 'Khách'} (${p.topic || 'Liên hệ'})`;
        } catch {
          label = 'Email Form';
        }
      }
      return {
        created_at: r.created_at,
        event_type: r.event_type,
        event_name: r.event_name || '',
        event_label: label,
        page_path: r.page_path || '/',
        city: (r.city && r.city !== 'Unknown') ? r.city : 'Không rõ',
        country: (r.country && r.country !== 'Unknown') ? r.country : '—',
        device_type: r.device_type || 'Desktop',
        browser: r.browser || 'Other',
        source: r.source || 'Direct',
        duration_sec: r.duration_sec || 0
      };
    });

    return res.status(200).json({
      authenticated: true,
      configured: true,
      username: session.u,
      range,
      summary: {
        totalPageviews,
        uniqueVisitors: uniqueCount,
        returningVisitors: returningCount,
        returningRate,
        avgDurationSec,
        totalClicks,
        ctaClicks,
        ctaRate
      },
      dailySeries,
      locations,
      sources: sortTopMap(sourceMap, 8),
      devices: {
        Mobile: deviceMap.get('Mobile') || 0,
        Desktop: deviceMap.get('Desktop') || 0,
        Tablet: deviceMap.get('Tablet') || 0
      },
      browsers: sortTopMap(browserMap, 8),
      topFeatures,
      topPages: sortTopMap(pageMap, 8),
      inquiries,
      recentActivity
    });
  } catch (err) {
    console.error('Admin stats error:', err && err.message);
    return res.status(500).json({
      authenticated: true,
      configured: true,
      error: 'Không thể kết nối máy chủ thống kê.'
    });
  }
};

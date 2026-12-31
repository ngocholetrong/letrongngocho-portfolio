const TO_EMAIL = 'holtn@vietglobalsupply.vn';

function readBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'object') return req.body;
  try {
    return JSON.parse(req.body);
  } catch {
    return {};
  }
}

function clamp(val, maxLen) {
  if (val === null || val === undefined) return '';
  return String(val).trim().slice(0, maxLen);
}

async function logEmailEvent(req, topic) {
  const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (!supabaseUrl || !serviceKey) return;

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
    const cityRaw = req.headers['x-vercel-ip-city'] || 'Unknown';
    const countryRaw = req.headers['x-vercel-ip-country'] || 'Unknown';
    let city = 'Unknown';
    try { city = decodeURIComponent(String(cityRaw)).slice(0, 80) || 'Unknown'; } catch {}

    await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        event_type: 'click',
        event_name: 'cta_contact',
        event_label: `Email Form Sent (${clamp(topic, 60) || 'Inquiry'})`,
        page_path: '/',
        session_id: 'email_form',
        visitor_id: 'email_form',
        is_returning: false,
        source: 'Direct',
        country: String(countryRaw).slice(0, 12),
        city,
        device_type: /mobi|iphone|android/i.test(req.headers['user-agent'] || '') ? 'Mobile' : 'Desktop',
        os: 'Other',
        browser: 'Email Form',
        duration_sec: 0
      })
    });
  } catch {
    // Non-blocking telemetry
  }
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const body = readBody(req);

  // Honeypot spam protection
  if (body._gotcha && String(body._gotcha).trim() !== '') {
    return res.status(200).json({ ok: true });
  }

  const name = clamp(body.name, 120);
  const email = clamp(body.email, 160);
  const phone = clamp(body.phone, 40);
  const topic = clamp(body.topic, 120) || 'B2B Partnership Inquiry';
  const message = clamp(body.message, 3000);

  if (name.length < 2) {
    return res.status(400).json({ error: 'Vui lòng nhập họ tên hợp lệ.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Vui lòng nhập địa chỉ email hợp lệ.' });
  }
  if (message.length < 5) {
    return res.status(400).json({ error: 'Vui lòng nhập nội dung trao đổi (tối thiểu 5 ký tự).' });
  }

  const subject = `[letrongngocho.cv] ${topic} — ${name}`;

  try {
    // Option A: Resend API (if RESEND_API_KEY is configured on Vercel)
    const resendKey = (process.env.RESEND_API_KEY || '').trim();
    if (resendKey) {
      const fromAddr = (process.env.RESEND_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>').trim();
      const textBody = [
        `Họ tên: ${name}`,
        `Email: ${email}`,
        `SĐT/Zalo: ${phone || '—'}`,
        `Chủ đề: ${topic}`,
        '',
        'Nội dung:',
        message
      ].join('\n');

      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: fromAddr,
          to: [TO_EMAIL],
          reply_to: email,
          subject,
          text: textBody
        })
      });

      if (!r.ok) {
        const errText = await r.text().catch(() => '');
        console.error('Resend error:', r.status, errText.slice(0, 200));
        return res.status(502).json({ error: 'Không gửi được email lúc này. Vui lòng thử lại hoặc gửi qua mailto.' });
      }
      await logEmailEvent(req, topic);
      return res.status(200).json({ ok: true });
    }

    // Option B: Zero-config FormSubmit AJAX delivery to holtn@vietglobalsupply.vn
    const fsResp = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(TO_EMAIL)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: 'https://letrongngocho.cv',
        Referer: 'https://letrongngocho.cv/'
      },
      body: JSON.stringify({
        name,
        email,
        phone: phone || '—',
        topic,
        message,
        _subject: subject,
        _replyto: email,
        _template: 'table'
      })
    });

    const fsData = await fsResp.json().catch(() => ({}));
    if (!fsResp.ok || fsData.success === 'false' || fsData.success === false) {
      console.error('FormSubmit error:', fsResp.status, JSON.stringify(fsData).slice(0, 200));
      return res.status(502).json({
        error: 'Hệ thống gửi email đang bận hoặc chờ kích hoạt. Vui lòng thử lại hoặc bấm "Mở ứng dụng Mail".'
      });
    }

    await logEmailEvent(req, topic);
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Send email error:', err && err.message);
    return res.status(502).json({ error: 'Không thể kết nối máy chủ gửi email. Vui lòng thử lại.' });
  }
};

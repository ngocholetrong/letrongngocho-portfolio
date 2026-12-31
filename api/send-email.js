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

async function saveInquiryToSupabase(req, inquiry) {
  const supabaseUrl = (process.env.SUPABASE_URL || '').trim();
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (!supabaseUrl || !serviceKey) return false;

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

    const resp = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        event_type: 'click',
        event_name: 'email_inquiry',
        event_label: JSON.stringify(inquiry),
        page_path: '/',
        session_id: 'email_form',
        visitor_id: inquiry.email.toLowerCase().slice(0, 80),
        is_returning: false,
        source: 'Email Form',
        country: String(countryRaw).slice(0, 12),
        city,
        device_type: /mobi|iphone|android/i.test(req.headers['user-agent'] || '') ? 'Mobile' : 'Desktop',
        os: 'Other',
        browser: 'Email Form',
        duration_sec: 0
      })
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      console.error('Supabase inquiry insert failed:', resp.status, errText.slice(0, 200));
      return false;
    }
    return true;
  } catch (err) {
    console.error('Supabase inquiry error:', err && err.message);
    return false;
  }
}

async function forwardEmail(inquiry, subject) {
  const { name, email, phone, topic, message } = inquiry;

  // Option A: Resend API (if RESEND_API_KEY is set on Vercel)
  const resendKey = (process.env.RESEND_API_KEY || '').trim();
  if (resendKey) {
    try {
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
      if (r.ok) return true;
      console.error('Resend error:', r.status, (await r.text().catch(() => '')).slice(0, 200));
    } catch (err) {
      console.error('Resend exception:', err && err.message);
    }
  }

  // Option B: Web3Forms API (if WEB3FORMS_ACCESS_KEY is set on Vercel)
  const web3Key = (process.env.WEB3FORMS_ACCESS_KEY || '').trim();
  if (web3Key) {
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: web3Key,
          subject,
          from_name: name,
          replyto: email,
          name,
          email,
          phone: phone || '—',
          topic,
          message
        })
      });
      const data = await r.json().catch(() => ({}));
      if (r.ok && data.success) return true;
      console.error('Web3Forms error:', r.status, JSON.stringify(data).slice(0, 200));
    } catch (err) {
      console.error('Web3Forms exception:', err && err.message);
    }
  }

  return false;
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
  if (body._gotcha && String(body._gotcha).trim() !== '') {
    return res.status(200).json({ ok: true });
  }

  const name = clamp(body.name, 120);
  const email = clamp(body.email, 160);
  const phone = clamp(body.phone, 40);
  const topic = clamp(body.topic, 120) || 'B2B Partnership Inquiry';
  const message = clamp(body.message, 2000);

  if (name.length < 2) {
    return res.status(400).json({ error: 'Vui lòng nhập họ tên hợp lệ.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Vui lòng nhập địa chỉ email hợp lệ.' });
  }
  if (message.length < 5) {
    return res.status(400).json({ error: 'Vui lòng nhập nội dung trao đổi (tối thiểu 5 ký tự).' });
  }

  const inquiry = { name, email, phone: phone || '', topic, message };
  const subject = `[letrongngocho.cv] ${topic} — ${name}`;

  const [savedToDb, emailSent] = await Promise.all([
    saveInquiryToSupabase(req, inquiry),
    forwardEmail(inquiry, subject)
  ]);

  if (!savedToDb && !emailSent) {
    return res.status(502).json({
      error: 'Chưa thể lưu tin nhắn lúc này. Vui lòng thử lại hoặc bấm "Mở ứng dụng Mail".'
    });
  }

  return res.status(200).json({ ok: true, saved: savedToDb, forwarded: emailSent });
};

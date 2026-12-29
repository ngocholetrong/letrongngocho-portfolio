const { createSessionToken, safeEqual, setSessionCookie } = require('./_auth');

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
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const adminUser = process.env.ADMIN_USERNAME;
  const adminPass = process.env.ADMIN_PASSWORD;
  const sessionSecret = process.env.ADMIN_SESSION_SECRET;

  if (!adminUser || !adminPass || !sessionSecret) {
    return res.status(503).json({
      error: 'Chưa cấu hình biến môi trường Admin trên Vercel (ADMIN_USERNAME, ADMIN_PASSWORD, ADMIN_SESSION_SECRET).'
    });
  }

  const body = readBody(req);
  const username = String(body.username || '').trim();
  const password = String(body.password || '');

  const userOk = safeEqual(username, adminUser);
  const passOk = safeEqual(password, adminPass);

  if (!userOk || !passOk) {
    await new Promise((r) => setTimeout(r, 350));
    return res.status(401).json({ error: 'Tài khoản hoặc mật khẩu không đúng.' });
  }

  const token = createSessionToken(adminUser, sessionSecret);
  setSessionCookie(req, res, token);
  return res.status(200).json({ ok: true, username: adminUser });
};

(function () {
  // Optional: paste your GA4 Measurement ID (e.g. 'G-XXXXXXXXXX') here
  // to collect Age & Gender demographics via Google Signals alongside self-hosted realtime tracking.
  window.HO_GA4_ID = window.HO_GA4_ID || '';

  if (window.HO_GA4_ID && /^G-[A-Z0-9]+$/i.test(window.HO_GA4_ID)) {
    const gs = document.createElement('script');
    gs.async = true;
    gs.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(window.HO_GA4_ID)}`;
    document.head.appendChild(gs);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', window.HO_GA4_ID);
  }

  // Skip tracking on localhost, file://, or when opted out
  const host = window.location.hostname || '';
  if (
    window.location.protocol === 'file:' ||
    host === 'localhost' ||
    host === '127.0.0.1' ||
    localStorage.getItem('ho_notrack') === '1'
  ) {
    return;
  }

  function makeId(prefix) {
    if (window.crypto && crypto.randomUUID) return `${prefix}_${crypto.randomUUID()}`;
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
  }

  const VISITOR_KEY = 'ho_vid';
  const SESSION_KEY = 'ho_sid';

  let visitorId = localStorage.getItem(VISITOR_KEY);
  let isReturning = true;
  if (!visitorId) {
    visitorId = makeId('v');
    isReturning = false;
    try { localStorage.setItem(VISITOR_KEY, visitorId); } catch {}
  }

  let sessionId = sessionStorage.getItem(SESSION_KEY);
  if (!sessionId) {
    sessionId = makeId('s');
    try { sessionStorage.setItem(SESSION_KEY, sessionId); } catch {}
  }

  function detectSource() {
    try {
      const params = new URLSearchParams(window.location.search);
      const utm = (params.get('utm_source') || '').toLowerCase();
      if (utm.includes('zalo')) return 'Zalo';
      if (utm.includes('fb') || utm.includes('facebook') || utm.includes('meta')) return 'Facebook';
      if (utm.includes('linkedin')) return 'LinkedIn';
      if (utm.includes('tiktok')) return 'TikTok';
      if (utm.includes('google')) return 'Google';
      if (utm) return utm.slice(0, 32);
    } catch {}

    const ua = navigator.userAgent || '';
    if (/zalo/i.test(ua)) return 'Zalo';
    if (/fban|fbav|fb_iab/i.test(ua)) return 'Facebook';

    const ref = (document.referrer || '').toLowerCase();
    if (!ref) return 'Direct';
    if (ref.includes('letrongngocho.cv')) return 'Direct';
    if (ref.includes('zalo.me') || ref.includes('zalo.vn') || ref.includes('chat.zalo')) return 'Zalo';
    if (ref.includes('facebook.com') || ref.includes('fb.com') || ref.includes('l.facebook')) return 'Facebook';
    if (ref.includes('linkedin.com') || ref.includes('lnkd.in')) return 'LinkedIn';
    if (ref.includes('google.')) return 'Google';
    if (ref.includes('tiktok.com')) return 'TikTok';
    return 'Other';
  }

  const pagePath = (window.location.pathname || '/') + (window.location.search && window.location.pathname !== '/' ? window.location.search.slice(0, 60) : '');
  const source = detectSource();
  const referrer = (document.referrer || '').slice(0, 300);

  function send(payload, useBeacon) {
    const body = JSON.stringify(Object.assign({
      page_path: pagePath,
      session_id: sessionId,
      visitor_id: visitorId,
      is_returning: isReturning,
      referrer,
      source
    }, payload));

    if (useBeacon && navigator.sendBeacon) {
      try {
        const blob = new Blob([body], { type: 'application/json' });
        if (navigator.sendBeacon('/api/track', blob)) return;
      } catch {}
    }

    try {
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true
      }).catch(() => {});
    } catch {}
  }

  // 1. Pageview
  send({ event_type: 'pageview', event_name: 'page_view', event_label: document.title.slice(0, 120) }, false);

  // 2. Engagement timer (active foreground seconds)
  let activeMs = 0;
  let visibleStart = document.visibilityState === 'visible' ? Date.now() : 0;
  let lastSentSec = 0;

  function flushEngagement() {
    if (visibleStart > 0) {
      activeMs += Date.now() - visibleStart;
      visibleStart = document.visibilityState === 'visible' ? Date.now() : 0;
    }
    const totalSec = Math.round(activeMs / 1000);
    if (totalSec >= 3 && totalSec > lastSentSec) {
      lastSentSec = totalSec;
      send({ event_type: 'engagement', event_name: 'time_on_page', duration_sec: Math.min(3600, totalSec) }, true);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      flushEngagement();
      visibleStart = 0;
    } else {
      visibleStart = Date.now();
    }
  });
  window.addEventListener('pagehide', flushEngagement);

  // 3. Feature & CTA click tracking
  function cleanLabel(str) {
    return String(str || '').replace(/\s+/g, ' ').trim().slice(0, 100);
  }

  document.addEventListener('click', (e) => {
    const target = e.target;
    if (!target || !target.closest) return;

    // Solution switcher tabs
    const solTab = target.closest('#solutionTabs button');
    if (solTab) {
      const label = cleanLabel(solTab.textContent) || solTab.dataset.solutionId || 'Tab giải pháp';
      send({ event_type: 'click', event_name: 'solution_tab', event_label: label }, true);
      return;
    }

    // Contact & social CTAs
    const ctaLink = target.closest('a[href]');
    if (ctaLink) {
      const href = ctaLink.getAttribute('href') || '';
      if (/^tel:/i.test(href)) {
        send({ event_type: 'click', event_name: 'cta_contact', event_label: 'Gọi điện (0868 645 346)' }, true);
        return;
      }
      if (/zalo\.me/i.test(href)) {
        send({ event_type: 'click', event_name: 'cta_contact', event_label: 'Nhắn Zalo' }, true);
        return;
      }
      if (/^mailto:/i.test(href)) {
        send({ event_type: 'click', event_name: 'cta_contact', event_label: 'Gửi Email' }, true);
        return;
      }
      if (/wa\.me|whatsapp/i.test(href)) {
        send({ event_type: 'click', event_name: 'cta_contact', event_label: 'WhatsApp' }, true);
        return;
      }
      if (/linkedin\.com/i.test(href)) {
        send({ event_type: 'click', event_name: 'cta_contact', event_label: 'LinkedIn' }, true);
        return;
      }
      if (/facebook\.com/i.test(href)) {
        send({ event_type: 'click', event_name: 'cta_contact', event_label: 'Facebook' }, true);
        return;
      }
      if (/solution\.html/i.test(href)) {
        const label = cleanLabel(ctaLink.textContent) || href;
        send({ event_type: 'click', event_name: 'solution_detail', event_label: label }, true);
        return;
      }
      if (/case-study\.html/i.test(href)) {
        const label = cleanLabel(ctaLink.closest('article')?.querySelector('h3,h4')?.textContent || ctaLink.textContent) || href;
        send({ event_type: 'click', event_name: 'case_study_open', event_label: label }, true);
        return;
      }
      if (target.closest('#osSidebar a, #mobileTabBar a')) {
        const label = cleanLabel(ctaLink.getAttribute('aria-label') || ctaLink.textContent || href);
        send({ event_type: 'click', event_name: 'nav_click', event_label: label }, true);
        return;
      }
    }

    // Events modal click
    const eventCard = target.closest('#eventsList [data-event-id], #eventsList article');
    if (eventCard) {
      const label = cleanLabel(eventCard.querySelector('h3,h4')?.textContent) || 'Sự kiện B2B';
      send({ event_type: 'click', event_name: 'event_open', event_label: label }, true);
    }
  });
})();

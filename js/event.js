/**
 * ============================================================================
 * DEDICATED EVENT PAGE CONTROLLER (js/event.js)
 * Reads ?id=<event-id> and renders the event detail page from
 * DATA.socialProof.events, sorted newest first.
 * ============================================================================
 */
(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA || !DATA.socialProof || !DATA.socialProof.events || !DATA.socialProof.events.length) return;

  let currentLang = 'vi';

  function t(key) {
    return (DATA.i18n[currentLang] && DATA.i18n[currentLang][key]) || key;
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
    document.querySelectorAll('svg.lucide').forEach((svg) => {
      if (!svg.hasAttribute('aria-label')) svg.setAttribute('aria-hidden', 'true');
    });
  }

  function getEvents() {
    return DATA.socialProof.events.slice().sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  }

  function getSelectedEvent() {
    const events = getEvents();
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const idx = events.findIndex((e) => e.id === id);
    return idx >= 0 ? { event: events[idx], index: idx, events } : { event: events[0], index: 0, events };
  }

  function renderEvent() {
    const root = document.getElementById('eventRoot');
    const nav = document.getElementById('eventNav');
    if (!root || !nav) return;

    const { event: e, index, events } = getSelectedEvent();
    const c = e[currentLang] || e.vi;
    document.title = `${c.title} — Lê Trọng Ngọc Hồ`;

    const parts = (e.date || '').split('-');
    const dateLabel = parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : e.date;

    const imgHtml = e.image
      ? `<div class="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 shadow-lg">
           <img src="${e.image}" alt="${c.title}" class="w-full max-h-[420px] object-cover" />
         </div>`
      : '';

    const highlightsHtml = c.highlights && c.highlights.length
      ? `<section class="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 p-6 sm:p-7 print-card">
           <h2 class="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-3">${t('ev_highlights')}</h2>
           <ul class="space-y-2.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
             ${c.highlights.map((item) => `<li>${item}</li>`).join('')}
           </ul>
         </section>`
      : '';

    root.innerHTML = `
      <header class="space-y-4">
        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs font-bold px-3 py-1 rounded-md bg-sky-50 dark:bg-cyan-950/60 text-sky-700 dark:text-cyan-300 border border-sky-200/80 dark:border-cyan-500/30">${c.tag}</span>
          <span class="text-xs font-semibold px-3 py-1 rounded-md bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700">${dateLabel}</span>
        </div>

        <h1 class="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">${c.title}</h1>
        <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">${c.caption}</p>
        <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">${c.meta}</p>
      </header>

      ${imgHtml}

      <div class="grid md:grid-cols-2 gap-6">
        <section class="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 p-6 print-card">
          <h2 class="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400 mb-2.5">${t('ev_overview')}</h2>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${c.overview}</p>
        </section>

        <section class="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 p-6 print-card">
          <h2 class="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2.5">${t('ev_role')}</h2>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${c.role}</p>
          <h2 class="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-5 mb-2.5">${t('ev_facts')}</h2>
          <p class="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${c.meta}</p>
        </section>
      </div>

      ${highlightsHtml}

      <section class="rounded-2xl bg-slate-900 dark:bg-[#0D1424] border border-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white no-print">
        <div>
          <h2 class="text-lg sm:text-xl font-extrabold">${t('ev_cta_title')}</h2>
          <p class="text-xs sm:text-sm text-slate-300 mt-1">${c.tag} · ${dateLabel}</p>
        </div>
        <div class="flex flex-wrap gap-2.5 shrink-0">
          ${
            e.link
              ? `<a href="${e.link}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition-colors">
                   <span>${t('ev_source')}</span>
                   <i data-lucide="external-link" class="w-3.5 h-3.5" aria-hidden="true"></i>
                 </a>`
              : ''
          }
          <a href="https://zalo.me/${encodeURIComponent(DATA.profile.phone)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs sm:text-sm font-bold transition-colors">
            <i data-lucide="message-circle" class="w-4 h-4" aria-hidden="true"></i>
            <span>${t('ev_cta_btn')}</span>
          </a>
          <a href="index.html#contact" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs sm:text-sm font-semibold transition-colors">
            <span>${t('ev_cta_contact')}</span>
            <i data-lucide="arrow-right" class="w-4 h-4" aria-hidden="true"></i>
          </a>
        </div>
      </section>
    `;

    const prev = events[(index - 1 + events.length) % events.length];
    const next = events[(index + 1) % events.length];

    nav.innerHTML = `
      <a href="event.html?id=${encodeURIComponent(prev.id)}" class="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 p-4 hover:border-sky-500 dark:hover:border-cyan-400 transition-colors">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">${t('ev_prev')}</span>
        <p class="font-bold text-sm text-slate-900 dark:text-white mt-1 line-clamp-1">${prev[currentLang].title}</p>
      </a>
      <a href="event.html?id=${encodeURIComponent(next.id)}" class="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 p-4 hover:border-sky-500 dark:hover:border-cyan-400 transition-colors text-left sm:text-right">
        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-400">${t('ev_next')}</span>
        <p class="font-bold text-sm text-slate-900 dark:text-white mt-1 line-clamp-1">${next[currentLang].title}</p>
      </a>
    `;

    refreshIcons();
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
      langToggle.textContent = lang === 'vi' ? 'EN' : 'VI';
      langToggle.setAttribute('aria-pressed', String(lang === 'en'));
    }
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (DATA.i18n[lang][key]) el.textContent = DATA.i18n[lang][key];
    });
    renderEvent();
    try {
      sessionStorage.setItem('portfolio_lang', lang);
    } catch (e) {}
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(isDark));
    try {
      sessionStorage.setItem('portfolio_theme', theme);
    } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('yearNow');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    let savedTheme = 'dark';
    let savedLang = 'vi';
    try {
      savedTheme = sessionStorage.getItem('portfolio_theme') === 'light' ? 'light' : 'dark';
      savedLang = sessionStorage.getItem('portfolio_lang') === 'en' ? 'en' : 'vi';
    } catch (e) {}

    applyTheme(savedTheme);
    applyLanguage(savedLang);

    document.getElementById('themeToggle').addEventListener('click', () => {
      const isDark = document.documentElement.classList.contains('dark');
      applyTheme(isDark ? 'light' : 'dark');
    });

    document.getElementById('langToggle').addEventListener('click', () => {
      applyLanguage(currentLang === 'vi' ? 'en' : 'vi');
    });
  });
})();

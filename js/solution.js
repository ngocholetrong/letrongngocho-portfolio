/**
 * ============================================================================
 * DEDICATED SOLUTION PROPOSAL PAGE CONTROLLER (js/solution.js)
 * Reads ?id=vihat|vgs|vcc and renders full bilingual proposal details
 * ============================================================================
 */
(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA || !DATA.solutions || !DATA.solutions.length) return;

  const ACCENT_MAP = {
    sky: {
      badge: 'bg-sky-50 dark:bg-cyan-950/60 text-sky-700 dark:text-cyan-300 border border-sky-200/80 dark:border-cyan-500/30',
      icon: 'bg-sky-50 dark:bg-cyan-950/60 text-sky-700 dark:text-cyan-300',
      text: 'text-sky-700 dark:text-cyan-400',
      activeTab: 'bg-sky-600 dark:bg-cyan-400 text-white dark:text-slate-950 shadow-sm'
    },
    amber: {
      badge: 'bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-500/30',
      icon: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300',
      text: 'text-amber-700 dark:text-amber-400',
      activeTab: 'bg-amber-500 text-slate-950 shadow-sm'
    },
    emerald: {
      badge: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-500/30',
      icon: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300',
      text: 'text-emerald-700 dark:text-emerald-400',
      activeTab: 'bg-emerald-500 text-slate-950 shadow-sm'
    }
  };

  let currentLang = 'vi';
  let lastTrigger = null;
  let toastTimer = null;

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

  function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toastText');
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    toast.classList.remove('opacity-0', 'translate-y-2');
    toast.classList.add('opacity-100', 'translate-y-0');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      toast.classList.remove('opacity-100', 'translate-y-0');
    }, 2600);
  }

  function copyText(text) {
    const onDone = () => showToast(`${t('toast_copied')} ${text}`);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, cb) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch (e) {}
    document.body.removeChild(ta);
    cb();
  }

  function getSelectedSolution() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const idx = DATA.solutions.findIndex((s) => s.id === id);
    return idx >= 0 ? { sol: DATA.solutions[idx], index: idx } : { sol: DATA.solutions[0], index: 0 };
  }

  function updateUnitSwitcher(activeId, accent) {
    const tone = ACCENT_MAP[accent] || ACCENT_MAP.sky;
    document.querySelectorAll('#unitSwitcher .unit-tab').forEach((tab) => {
      const isActive = tab.getAttribute('data-unit') === activeId;
      tab.className = `unit-tab px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
        isActive
          ? tone.activeTab
          : 'text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800'
      }`;
      if (isActive) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
  }

  function openLightbox(item, triggerEl) {
    const modal = document.getElementById('solLightboxModal');
    const img = document.getElementById('solLightboxImg');
    const tag = document.getElementById('solLightboxTag');
    const title = document.getElementById('solLightboxTitle');
    const caption = document.getElementById('solLightboxCaption');
    if (!modal || !img || !item) return;

    lastTrigger = triggerEl || document.activeElement;
    img.src = item.src;
    img.alt = item.title;
    tag.textContent = item.tag || '';
    title.textContent = item.title || '';
    caption.textContent = item.caption || '';
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    const closeBtn = document.getElementById('closeSolLightboxBtn');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const modal = document.getElementById('solLightboxModal');
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
  }

  function renderSolution() {
    const root = document.getElementById('solutionRoot');
    const otherNav = document.getElementById('otherSolutionsNav');
    if (!root || !otherNav) return;

    const { sol, index } = getSelectedSolution();
    const copy = sol[currentLang];
    const detail = sol.detail[currentLang];
    const tone = ACCENT_MAP[sol.accent] || ACCENT_MAP.sky;

    updateUnitSwitcher(sol.id, sol.accent);
    document.title = `${copy.shortTitle} — ${copy.title} · Lê Trọng Ngọc Hồ`;

    const secondarySiteBtn = sol.secondaryWebsite
      ? `<a href="${sol.secondaryWebsite}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-cyan-400 text-xs font-bold text-slate-700 dark:text-slate-100 transition-colors">
           <span>${sol.secondaryWebsiteLabel}</span>
           <i data-lucide="external-link" class="w-3.5 h-3.5" aria-hidden="true"></i>
         </a>`
      : '';

    const kpisHtml = detail.kpis
      .map(
        (k) => `
        <div class="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 p-4 flex items-center gap-3 shadow-sm print-card">
          <span class="w-10 h-10 rounded-xl ${tone.icon} flex items-center justify-center shrink-0">
            <i data-lucide="${k.icon}" class="w-5 h-5" aria-hidden="true"></i>
          </span>
          <div class="min-w-0">
            <p class="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white truncate">${k.value}</p>
            <p class="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 leading-tight">${k.label}</p>
          </div>
        </div>
      `
      )
      .join('');

    const pillarsHtml = detail.pillars
      .map(
        (pl) => `
        <article class="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm print-card">
          <div class="flex items-center gap-3 mb-4">
            <span class="w-10 h-10 rounded-xl ${tone.icon} flex items-center justify-center shrink-0">
              <i data-lucide="${pl.icon}" class="w-5 h-5" aria-hidden="true"></i>
            </span>
            <h3 class="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">${pl.title}</h3>
          </div>
          <div class="flex flex-wrap gap-2">
            ${pl.items
              .map(
                (item) =>
                  `<span class="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#060A14] border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-200">
                     <span class="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0"></span>
                     <span>${item}</span>
                   </span>`
              )
              .join('')}
          </div>
        </article>
      `
      )
      .join('');

    const showcasesHtml = detail.showcases
      .map(
        (sc, scIdx) => `
        <article class="group rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm flex flex-col print-card">
          <button type="button" data-showcase-idx="${scIdx}" class="showcase-zoom-btn relative aspect-[16/10] w-full overflow-hidden bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 cursor-zoom-in text-left">
            <img src="${sc.image}" alt="${sc.brand}" loading="lazy" class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500" />
            <span class="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-950/80 text-white text-[11px] font-semibold border border-white/15 backdrop-blur-sm no-print">
              <i data-lucide="zoom-in" class="w-3 h-3 text-cyan-300" aria-hidden="true"></i>
              <span>Zoom</span>
            </span>
          </button>
          <div class="p-5 space-y-2.5 flex-1">
            <h3 class="font-extrabold text-base text-slate-900 dark:text-white">${sc.brand}</h3>
            <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <span class="font-bold text-slate-800 dark:text-slate-100">${t('case_problem_label')}:</span> ${sc.challenge}
            </p>
            <p class="text-xs sm:text-sm text-emerald-700 dark:text-emerald-300 font-semibold leading-relaxed">
              <span class="font-bold">${t('case_solution_label')}:</span> ${sc.solution}
            </p>
          </div>
        </article>
      `
      )
      .join('');

    const highlightsHtml = detail.highlights
      .map(
        (hl) => `
        <article class="rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 p-5 shadow-sm print-card">
          <span class="inline-block font-mono-code text-[11px] font-extrabold px-2.5 py-1 rounded-md ${tone.badge} mb-2.5">${hl.badge}</span>
          <h3 class="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white mb-1">${hl.title}</h3>
          <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${hl.desc}</p>
        </article>
      `
      )
      .join('');

    const galleryHtml = detail.gallery
      .map(
        (g, gIdx) => `
        <button type="button" data-gallery-idx="${gIdx}" class="gallery-zoom-btn group rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 overflow-hidden text-left shadow-sm hover:border-cyan-400 transition-all cursor-zoom-in print-card">
          <div class="aspect-[4/3] w-full overflow-hidden bg-slate-900 relative">
            <img src="${g.src}" alt="${g.title}" loading="lazy" class="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500" />
            <span class="absolute top-2.5 left-2.5 text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-950/85 text-cyan-300 border border-white/15">${g.tag}</span>
          </div>
          <div class="p-3.5">
            <p class="font-bold text-xs sm:text-sm text-slate-900 dark:text-white line-clamp-1">${g.title}</p>
            <p class="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">${g.caption}</p>
          </div>
        </button>
      `
      )
      .join('');

    const clientsHtml = detail.clients
      .map(
        (c) =>
          `<span class="px-3 py-1.5 rounded-xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 shadow-sm">${c}</span>`
      )
      .join('');

    root.innerHTML = `
      <!-- Section A · Executive Proposal Hero -->
      <section class="rounded-3xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-lg print-card">
        <div class="grid lg:grid-cols-12 items-stretch">
          <div class="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div class="space-y-3">
              <div class="flex flex-wrap items-center gap-2">
                <span class="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full ${tone.badge}">
                  <i data-lucide="${sol.icon}" class="w-3.5 h-3.5" aria-hidden="true"></i>
                  <span>${copy.tag}</span>
                </span>
                <span class="font-mono-code text-xs font-bold px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${sol.num} · ${copy.shortTitle}</span>
              </div>
              <h1 class="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">${copy.title}</h1>
              <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">${detail.heroSummary}</p>
            </div>

            <div class="flex flex-wrap items-center gap-2.5 pt-2 no-print">
              <a href="${DATA.profile.zaloUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-cyan-400 text-white dark:text-slate-950 hover:bg-sky-700 dark:hover:bg-cyan-300 text-xs sm:text-sm font-extrabold transition-colors">
                <i data-lucide="message-circle" class="w-4 h-4" aria-hidden="true"></i>
                <span>${copy.ctaLabel}</span>
              </a>
              <a href="tel:${DATA.profile.phone}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors">
                <i data-lucide="phone-call" class="w-4 h-4" aria-hidden="true"></i>
                <span>${DATA.profile.phoneDisplay}</span>
              </a>
              <a href="${sol.website}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-cyan-400 text-xs font-bold text-slate-700 dark:text-slate-100 transition-colors">
                <span>${sol.websiteLabel}</span>
                <i data-lucide="external-link" class="w-3.5 h-3.5" aria-hidden="true"></i>
              </a>
              ${secondarySiteBtn}
            </div>
          </div>

          <div class="lg:col-span-5 relative min-h-[240px] bg-slate-900 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800">
            <img src="${sol.image}" alt="${copy.title}" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-[#060A14]/70 via-transparent to-transparent"></div>
          </div>
        </div>
      </section>

      <!-- 4 KPI Tiles -->
      <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
        ${kpisHtml}
      </section>

      <!-- Section B · Solution Architecture / Product Lines -->
      <section class="space-y-4">
        <div class="flex items-center gap-2.5">
          <span class="w-8 h-8 rounded-lg ${tone.icon} flex items-center justify-center shrink-0">
            <i data-lucide="layers" class="w-4 h-4" aria-hidden="true"></i>
          </span>
          <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">${t('sol_pillars_title')}</h2>
        </div>
        <div class="grid md:grid-cols-2 gap-5">
          ${pillarsHtml}
        </div>
      </section>

      <!-- Section C · Competitive Edge, Awards / Process / Standards -->
      <section class="space-y-4">
        <div class="flex items-center gap-2.5">
          <span class="w-8 h-8 rounded-lg ${tone.icon} flex items-center justify-center shrink-0">
            <i data-lucide="award" class="w-4 h-4" aria-hidden="true"></i>
          </span>
          <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">${t('sol_highlights_title')}</h2>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${highlightsHtml}
        </div>
      </section>

      <!-- Section D · Verified Execution Showcase -->
      <section class="space-y-4">
        <div class="flex items-center gap-2.5">
          <span class="w-8 h-8 rounded-lg ${tone.icon} flex items-center justify-center shrink-0">
            <i data-lucide="briefcase" class="w-4 h-4" aria-hidden="true"></i>
          </span>
          <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">${t('sol_cases_title')}</h2>
        </div>
        <div class="grid md:grid-cols-2 gap-5">
          ${showcasesHtml}
        </div>
      </section>

      <!-- Section E · Extracted Proposal Visuals & Proof Gallery -->
      <section class="space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-lg ${tone.icon} flex items-center justify-center shrink-0">
              <i data-lucide="images" class="w-4 h-4" aria-hidden="true"></i>
            </span>
            <h2 class="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">${t('sol_gallery_title')}</h2>
          </div>
          <p class="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 no-print">
            <i data-lucide="zoom-in" class="w-3.5 h-3.5 text-cyan-500" aria-hidden="true"></i>
            <span>${t('sol_gallery_hint')}</span>
          </p>
        </div>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${galleryHtml}
        </div>
      </section>

      <!-- Section F · Notable Clients & Standards -->
      <section class="space-y-3">
        <h2 class="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">${t('sol_partners_title')}</h2>
        <div class="flex flex-wrap gap-2">
          ${clientsHtml}
        </div>
      </section>

      <!-- Section G · Direct Conversion Card -->
      <section class="rounded-3xl bg-slate-900 dark:bg-[#0D1424] border border-slate-800 p-6 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6 print-card">
        <div class="space-y-2 max-w-2xl">
          <p class="text-xs font-bold uppercase tracking-widest text-cyan-400">${t('sol_contact_kicker')}</p>
          <h2 class="text-xl sm:text-2xl font-extrabold">${DATA.profile.fullName} · ${detail.roleLabel}</h2>
          <p class="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
            <i data-lucide="map-pin" class="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true"></i>
            <span>${detail.officeAddress}</span>
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2.5 shrink-0 no-print">
          <a href="${DATA.profile.zaloUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs sm:text-sm font-extrabold transition-colors">
            <i data-lucide="message-circle" class="w-4 h-4" aria-hidden="true"></i>
            <span>${t('cta_zalo')}</span>
          </a>
          <a href="tel:${DATA.profile.phone}" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-colors">
            <i data-lucide="phone-call" class="w-4 h-4" aria-hidden="true"></i>
            <span>${DATA.profile.phoneDisplay}</span>
          </a>
          <button type="button" data-copy="${sol.email}" class="copy-btn inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition-colors cursor-pointer">
            <i data-lucide="copy" class="w-3.5 h-3.5 text-cyan-400" aria-hidden="true"></i>
            <span>${sol.email}</span>
          </button>
        </div>
      </section>
    `;

    // Bind zoom buttons for both showcases and gallery
    root.querySelectorAll('.showcase-zoom-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sc = detail.showcases[Number(btn.getAttribute('data-showcase-idx'))];
        if (sc) openLightbox({ src: sc.image, tag: copy.shortTitle, title: sc.brand, caption: sc.solution }, btn);
      });
    });

    root.querySelectorAll('.gallery-zoom-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const g = detail.gallery[Number(btn.getAttribute('data-gallery-idx'))];
        if (g) openLightbox(g, btn);
      });
    });

    const others = DATA.solutions.filter((_, i) => i !== index);
    otherNav.innerHTML = others
      .map((o) => {
        const oc = o[currentLang];
        const oTone = ACCENT_MAP[o.accent] || ACCENT_MAP.sky;
        return `
          <a href="solution.html?id=${encodeURIComponent(o.id)}" class="group rounded-2xl bg-white dark:bg-[#0D1424] border border-slate-200 dark:border-slate-800 p-4 hover:border-sky-500 dark:hover:border-cyan-400 transition-colors flex items-center justify-between gap-3">
            <div class="min-w-0">
              <span class="text-[11px] font-bold uppercase tracking-wider ${oTone.text}">${o.num} · ${oc.shortTitle}</span>
              <p class="font-bold text-sm text-slate-900 dark:text-white mt-0.5 line-clamp-1">${oc.title}</p>
            </div>
            <i data-lucide="arrow-right" class="w-4 h-4 text-slate-400 group-hover:text-cyan-400 shrink-0" aria-hidden="true"></i>
          </a>
        `;
      })
      .join('');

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
    renderSolution();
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

    const printBtn = document.getElementById('printSolBtn');
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    const closeBtn = document.getElementById('closeSolLightboxBtn');
    const modal = document.getElementById('solLightboxModal');
    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target.id === 'solLightboxModal') closeLightbox();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('.copy-btn');
      if (btn) copyText(btn.getAttribute('data-copy'));
    });
  });
})();

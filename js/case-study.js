/**
 * ============================================================================
 * DEDICATED CASE STUDY PAGE CONTROLLER (js/case-study.js)
 * Reads ?id=<project-id> and renders 7 structured Case Study chapters
 * ============================================================================
 */
(() => {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA || !DATA.projects || !DATA.projects.length) return;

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

  function getSelectedProject() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const idx = DATA.projects.findIndex((p) => p.id === id);
    return idx >= 0 ? { project: DATA.projects[idx], index: idx } : { project: DATA.projects[0], index: 0 };
  }

  function renderCaseStudy() {
    const root = document.getElementById('caseStudyRoot');
    const nav = document.getElementById('caseStudyNav');
    if (!root || !nav) return;

    const { project: p, index } = getSelectedProject();
    const content = p[currentLang];
    const statusLabel = p.statusBadge ? p.statusBadge[currentLang] : '';
    document.title = `${content.title} — Lê Trọng Ngọc Hồ`;

    const isContain = p.imgClass && p.imgClass.includes('object-contain');
    const imgHtml = p.image
      ? `<div class="rounded-[24px] overflow-hidden border border-zinc-200 dark:border-white/[0.1] ${isContain ? 'bg-[#09090D] p-2' : 'bg-zinc-950'} shadow-lg">
           <img src="${p.image}" alt="${content.title}" class="w-full max-h-[380px] ${isContain ? 'object-contain mx-auto' : 'object-cover'}" />
         </div>`
      : '';

    const workflowHtml =
      content.workflow && content.workflow.length
        ? `<section class="rounded-[24px] bg-white dark:bg-[#0E0E12] border border-zinc-200 dark:border-white/[0.09] p-6 print-card">
             <h2 class="font-mono-code text-[11px] font-bold uppercase tracking-wider text-lime-700 dark:text-[#BEF264] mb-3">${t('cs_workflow')}</h2>
             <div class="flex flex-wrap items-center gap-2">
               ${content.workflow
                 .map((step, i) => {
                   const arrow =
                     i < content.workflow.length - 1
                       ? `<i data-lucide="arrow-right" class="w-3.5 h-3.5 text-lime-700 dark:text-[#BEF264] shrink-0" aria-hidden="true"></i>`
                       : '';
                   return `<span class="px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/[0.1] text-xs font-semibold text-zinc-800 dark:text-zinc-100">${step}</span>${arrow}`;
                 })
                 .join('')}
             </div>
           </section>`
        : '';

    const scopeNoteHtml = content.scopeNote
      ? `<div class="mt-4 rounded-xl bg-amber-50/90 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-400/30 p-4">
           <p class="text-xs sm:text-sm text-amber-950 dark:text-amber-200 leading-relaxed">
             <span class="font-bold">${t('cs_scope_label')}</span> ${content.scopeNote}
           </p>
         </div>`
      : '';

    root.innerHTML = `
      <header class="grid lg:grid-cols-12 gap-5 items-stretch rounded-[28px] bg-white dark:bg-[#0E0E12] border border-zinc-200 dark:border-white/[0.1] p-6 sm:p-8 shadow-sm">
        <div class="${p.image ? 'lg:col-span-7' : 'lg:col-span-12'} flex flex-col justify-between space-y-4">
          <div class="space-y-4">
            <div class="flex flex-wrap items-center gap-2">
              <span class="font-mono-code text-xs font-bold px-3 py-1 rounded-full bg-[#BEF264] text-zinc-950">${p.badge}</span>
              ${
                statusLabel
                  ? `<span class="text-xs font-semibold px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-white/[0.1]">${statusLabel}</span>`
                  : ''
              }
              <span class="font-mono-code text-xs font-semibold text-zinc-500 dark:text-zinc-400">${p.org}</span>
            </div>

            <h1 class="font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white leading-tight">${content.title}</h1>
            <p class="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">${content.summary}</p>
          </div>

          <div class="flex flex-wrap gap-2 pt-2">
            ${p.tags
              .map(
                (tag) =>
                  `<span class="text-xs font-medium px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/[0.05] border border-zinc-200 dark:border-white/[0.09] text-zinc-700 dark:text-zinc-300">${tag}</span>`
              )
              .join('')}
          </div>
        </div>
        ${p.image ? `<div class="lg:col-span-5 flex items-center">${imgHtml}</div>` : ''}
      </header>

      ${workflowHtml}

      <div class="grid md:grid-cols-2 gap-4">
        <section class="rounded-[24px] bg-white dark:bg-[#0E0E12] border border-zinc-200 dark:border-white/[0.09] p-6 print-card">
          <h2 class="font-mono-code text-[11px] font-bold uppercase tracking-wider text-lime-700 dark:text-[#BEF264] mb-2.5">${t('cs_overview')}</h2>
          <p class="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">${content.overview}</p>
        </section>

        <section class="rounded-[24px] bg-white dark:bg-[#0E0E12] border border-zinc-200 dark:border-white/[0.09] p-6 print-card">
          <h2 class="font-mono-code text-[11px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-2.5">${t('cs_challenge')}</h2>
          <p class="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">${content.challenge}</p>
        </section>

        <section class="rounded-[24px] bg-white dark:bg-[#0E0E12] border border-zinc-200 dark:border-white/[0.09] p-6 print-card">
          <h2 class="font-mono-code text-[11px] font-bold uppercase tracking-wider text-lime-700 dark:text-[#BEF264] mb-2.5">${t('cs_role')}</h2>
          <p class="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">${content.role}</p>
        </section>

        <section class="rounded-[24px] bg-white dark:bg-[#0E0E12] border border-zinc-200 dark:border-white/[0.09] p-6 print-card">
          <h2 class="font-mono-code text-[11px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-2.5">${t('cs_strategy')}</h2>
          <p class="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">${content.strategy}</p>
        </section>
      </div>

      <section class="rounded-[24px] bg-white dark:bg-[#0E0E12] border border-zinc-200 dark:border-white/[0.09] p-6 sm:p-7 print-card">
        <h2 class="font-mono-code text-[11px] font-bold uppercase tracking-wider text-lime-700 dark:text-[#BEF264] mb-3">${t('cs_execution')}</h2>
        <ul class="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5">
          ${content.execution.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </section>

      <div class="grid md:grid-cols-2 gap-4">
        <section class="rounded-[24px] bg-lime-100/80 dark:bg-[#BEF264]/10 border border-lime-300 dark:border-[#BEF264]/30 p-6 print-card">
          <h2 class="font-mono-code text-[11px] font-bold uppercase tracking-wider text-lime-900 dark:text-[#BEF264] mb-3">${t('cs_results')}</h2>
          <ul class="space-y-2 text-sm text-zinc-900 dark:text-zinc-100 font-medium list-disc pl-5">
            ${content.results.map((r) => `<li>${r}</li>`).join('')}
          </ul>
          ${scopeNoteHtml}
        </section>

        <section class="rounded-[24px] bg-white dark:bg-[#0E0E12] border border-zinc-200 dark:border-white/[0.09] p-6 print-card">
          <h2 class="font-mono-code text-[11px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-3">${t('cs_takeaways')}</h2>
          <ul class="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5">
            ${content.takeaways.map((tk) => `<li>${tk}</li>`).join('')}
          </ul>
        </section>
      </div>

      <section class="rounded-[28px] bg-[#BEF264] text-zinc-950 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
        <div>
          <h2 class="font-display text-lg sm:text-2xl font-bold">${t('cs_cta_title')}</h2>
          <p class="font-mono-code text-xs font-semibold text-zinc-800 mt-1">${p.org} · ${p.badge}</p>
        </div>
        <div class="flex flex-wrap gap-2.5 shrink-0">
          ${
            p.link
              ? `<a href="${p.link}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-zinc-950 hover:bg-zinc-100 text-xs font-bold transition-colors">
                   <span>${t('modal_visit') || 'Service Page'}</span>
                   <i data-lucide="external-link" class="w-3.5 h-3.5" aria-hidden="true"></i>
                 </a>`
              : ''
          }
          <a href="https://zalo.me/${encodeURIComponent(DATA.profile.phone)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-[#BEF264] text-xs sm:text-sm font-extrabold transition-colors">
            <i data-lucide="message-circle" class="w-4 h-4" aria-hidden="true"></i>
            <span>${t('cs_cta_btn')}</span>
          </a>
          <a href="index.html#contact" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-950/10 hover:bg-zinc-950/20 border border-zinc-950/20 text-zinc-950 text-xs sm:text-sm font-bold transition-colors">
            <span>${t('cs_cta_contact')}</span>
            <i data-lucide="arrow-right" class="w-4 h-4" aria-hidden="true"></i>
          </a>
        </div>
      </section>
    `;

    const prev = DATA.projects[(index - 1 + DATA.projects.length) % DATA.projects.length];
    const next = DATA.projects[(index + 1) % DATA.projects.length];

    nav.innerHTML = `
      <a href="case-study.html?id=${encodeURIComponent(prev.id)}" class="rounded-2xl bg-white dark:bg-[#0E0E12] border border-zinc-200 dark:border-white/[0.09] p-4 hover:border-lime-600 dark:hover:border-[#BEF264] transition-colors">
        <span class="font-mono-code text-[10px] font-bold uppercase tracking-wider text-zinc-400">${t('cs_prev')}</span>
        <p class="font-display font-bold text-sm text-zinc-950 dark:text-white mt-1 line-clamp-1">${prev[currentLang].title}</p>
      </a>
      <a href="case-study.html?id=${encodeURIComponent(next.id)}" class="rounded-2xl bg-white dark:bg-[#0E0E12] border border-zinc-200 dark:border-white/[0.09] p-4 hover:border-lime-600 dark:hover:border-[#BEF264] transition-colors text-left sm:text-right">
        <span class="font-mono-code text-[10px] font-bold uppercase tracking-wider text-zinc-400">${t('cs_next')}</span>
        <p class="font-display font-bold text-sm text-zinc-950 dark:text-white mt-1 line-clamp-1">${next[currentLang].title}</p>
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
    renderCaseStudy();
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
